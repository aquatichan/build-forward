import { useEffect, useRef } from 'react'
import { BoxGeometry, InstancedBufferAttribute, InstancedMesh, Matrix4, Mesh, PerspectiveCamera, PlaneGeometry, Scene, ShaderMaterial, WebGLRenderer } from 'three'

// Downtown Houston from a real surface scan (houston.obj -> public/data/houston-city.bin, see scripts/build-city.mjs),
// drawn as pixel art: the 3D frame renders at 1/PX resolution and is scaled up with hard pixel edges.
// The scan is grouped into separate towers with streets between them, seen from street level looking up.
// Three-tone moonlight, darker bases, outlined edges, lit roof rims; windows switch on and off over time.

const PX = 4 // CSS px per art pixel
const GROUP = 4 // merge GROUPxGROUP scan cells into one building plot (big enough to read at 4px pixel art)
const FOOTPRINT = 0.7 // building width as a share of its plot (the rest is street)
const HEIGHT_SCALE = 1.45 // gentle stretch: the scan's towers stay towers without overpowering the frame

const VERT = /* glsl */ `
  attribute float aSeed;
  varying vec3 vWorld;
  varying vec3 vLocal;
  varying vec3 vNormal;
  varying float vSeed;
  varying float vDepth;
  varying float vHeight;
  varying float vWidth;
  void main() {
    vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0);
    vWorld = w.xyz;
    vLocal = position;                       // box space: x,z in [-0.5, 0.5], y in [0, 1]
    vNormal = normal;
    vSeed = aSeed;
    vHeight = length(instanceMatrix[1].xyz); // the instance's y scale = building height
    vWidth = length(instanceMatrix[0].xyz);
    vec4 mv = viewMatrix * w;
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`

const FRAG = /* glsl */ `
  uniform float uTime, uFar, uHolo;
  varying vec3 vWorld;
  varying vec3 vLocal;
  varying vec3 vNormal;
  varying float vSeed;
  varying float vDepth;
  varying float vHeight;
  varying float vWidth;

  float hash(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }

  void main() {
    vec3 n = normalize(vNormal);
    vec3 ink = vec3(0.004, 0.055, 0.169);
    // each building gets one of three navy tints so neighbours read as separate towers
    float tint = floor(hash(vec3(vSeed, 1.0, 2.0)) * 3.0);
    vec3 base = tint < 1.0 ? vec3(0.62, 0.72, 0.98) : tint < 2.0 ? vec3(0.56, 0.66, 0.96) : vec3(0.68, 0.76, 1.0);

    // moonlight from the upper left: lit face / shadow face / deep shadow (flat bands, no gradients)
    float l = dot(n, normalize(vec3(-0.85, 0.35, -0.25)));
    vec3 col = l > 0.3 ? mix(base, vec3(1.0), 0.55) : l > -0.2 ? base : mix(base, vec3(0.28, 0.33, 0.78), 0.45);

    bool wall = abs(n.y) < 0.5;
    if (!wall) col = mix(base, vec3(1.0), 0.7); // roofs

    // ambient occlusion: the lowest floors sit in the street's shadow (two hard steps)
    float y = vLocal.y * vHeight;
    if (wall && y < 2.2) col *= 0.85;
    else if (wall && y < 4.5) col *= 0.93;

    // outline every vertical edge and give roofs a lit rim, so each tower has a silhouette
    // edge distance in world units, so outlines stay ~1 art pixel whatever the building size
    float edge = (0.5 - (wall ? (abs(n.x) > 0.5 ? abs(vLocal.z) : abs(vLocal.x)) : max(abs(vLocal.x), abs(vLocal.z)))) * vWidth;
    if (wall && edge < 0.32) col = vec3(0.16, 0.2, 0.52);
    if (!wall && edge < 0.4) col = vec3(0.0, 0.64, 0.69) * 0.55;

    // windows: a grid per face, each window with its own slow on/off rhythm; fewer on the shadow side
    if (wall && edge > 0.55 && y > 3.0 && y < vHeight - 0.8) {
      float u = (abs(n.x) > 0.5 ? vWorld.z : vWorld.x) / 0.62;
      float v = y / 1.05;
      vec2 cell = floor(vec2(u, v));
      vec2 f = fract(vec2(u, v));
      if (f.x > 0.3 && f.x < 0.7 && f.y > 0.32 && f.y < 0.68) {
        float h = hash(vec3(cell, vSeed * 17.0));
        float period = 7.0 + h * 20.0;
        float slot = floor((uTime + h * 50.0) / period);
        float on = hash(vec3(cell + slot * 3.1, vSeed));
        float need = mix(l > 0.3 ? 0.84 : 0.9, 0.45, uHolo);
        if (on > need) col = (h > 0.88 ? vec3(0.82, 0.98, 1.0) : vec3(0.976, 0.816, 0.306)) * (1.0 + uHolo * 0.9);
        else col = mix(col, vec3(0.3, 0.38, 0.82), 0.35); // unlit glass is a touch darker than the wall
      }
    }

    // holo: while the city is being rotated, buildings get a glowing cyan wire outline, floor lines and a scanline sweep
    if (uHolo > 0.01) {
      vec3 holo = vec3(0.0, 0.9, 1.0);
      float e2 = wall ? edge : (0.5 - max(abs(vLocal.x), abs(vLocal.z))) * vWidth;
      float wire = step(e2, 0.55);
      float floorLine = wall ? step(fract(y / 3.0), 0.06) : 0.0;
      float sweep = step(0.92, fract(vWorld.y * 0.05 - uTime * 0.6)) * 0.6;
      col = mix(col, vec3(0.02, 0.07, 0.2), uHolo * 0.75);
      col += holo * (wire * 1.1 + floorLine * 0.35 + sweep * 0.3) * uHolo;
    }

    // distance haze into the night, banded so it stays pixel-crisp
    float d = floor(clamp(vDepth / uFar, 0.0, 1.0) * 4.0) / 4.0;
    col = mix(col, vec3(0.94, 0.96, 1.0), d * 0.75);
    gl_FragColor = vec4(col, 1.0);
  }
`

const GROUND_VERT = /* glsl */ `
  varying vec3 vWorld;
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.0);
    vWorld = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`
const GROUND_FRAG = /* glsl */ `
  varying vec3 vWorld;
  void main() {
    vec3 col = vec3(0.90, 0.93, 0.99);
    // isometric pixel grid on the plaza: two diagonal line sets, plus a few filled tiles
    vec2 iso = vec2(vWorld.x + vWorld.z, vWorld.x - vWorld.z) / 6.0;
    vec2 f = fract(iso);
    float line = step(f.x, 0.07) + step(f.y, 0.07);
    vec2 cell = floor(iso);
    float h = fract(sin(dot(cell, vec2(12.9898, 78.233))) * 43758.5453);
    if (h > 0.93) col = vec3(0.83, 0.87, 0.98);
    if (h > 0.985) col = vec3(0.72, 0.78, 0.98);
    if (line > 0.0) col = vec3(0.76, 0.81, 0.95);
    gl_FragColor = vec4(col, 1.0);
  }
`

export default function PixelCity({ className = '' }) {
  const hostRef = useRef(null)

  useEffect(() => {
    const host = hostRef.current
    let renderer
    try {
      renderer = new WebGLRenderer({ antialias: false, alpha: true })
    } catch {
      return
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    renderer.setPixelRatio(1)
    const canvas = renderer.domElement
    canvas.setAttribute('aria-hidden', 'true')
    canvas.style.imageRendering = 'pixelated'
    host.appendChild(canvas)

    const scene = new Scene()
    const camera = new PerspectiveCamera(32, 1, 0.5, 600)
    const material = new ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: { uTime: { value: 0 }, uFar: { value: 230 }, uHolo: { value: 0 } } })
    let mesh = null
    let alive = true

    // load the height grid, group it into plots, one instanced box per building
    fetch('/data/houston-city.bin')
      .then((r) => r.arrayBuffer())
      .then((buf) => {
        if (!alive) return
        const dv = new DataView(buf)
        const N = dv.getFloat32(0, true), maxH = dv.getFloat32(4, true)
        const hts = new Uint8Array(buf, 8)
        const M = Math.floor(N / GROUP)
        const plots = []
        for (let z = 0; z < M; z++)
          for (let x = 0; x < M; x++) {
            let h = 0
            for (let dz = 0; dz < GROUP; dz++) for (let dx = 0; dx < GROUP; dx++) h = Math.max(h, hts[(z * GROUP + dz) * N + x * GROUP + dx])
            if (h > 0) plots.push([x, z, (h / 255) * maxH * HEIGHT_SCALE])
          }
        const box = new BoxGeometry(1, 1, 1)
        box.translate(0, 0.5, 0)
        mesh = new InstancedMesh(box, material, plots.length)
        const seeds = new Float32Array(plots.length)
        const m = new Matrix4()
        const half = (M * GROUP) / 2
        plots.forEach(([x, z, h], i) => {
          m.makeScale(GROUP * FOOTPRINT, h, GROUP * FOOTPRINT)
          m.setPosition(x * GROUP + GROUP / 2 - half, 0, z * GROUP + GROUP / 2 - half)
          mesh.setMatrixAt(i, m)
          seeds[i] = (x * 31 + z * 17) % 97
        })
        box.setAttribute('aSeed', new InstancedBufferAttribute(seeds, 1))
        mesh.frustumCulled = false
        scene.add(mesh)
        scene.add(new Mesh(new PlaneGeometry(N * 4, N * 4).rotateX(-Math.PI / 2), new ShaderMaterial({ vertexShader: GROUND_VERT, fragmentShader: GROUND_FRAG })))
      })

    let W = 1, H = 1
    const resize = () => {
      W = Math.max(1, Math.round(host.clientWidth / PX))
      H = Math.max(1, Math.round(host.clientHeight / PX))
      renderer.setSize(W, H, false)
      canvas.style.width = `${W * PX}px`
      canvas.style.height = `${H * PX}px`
      camera.aspect = W / H
      camera.updateProjectionMatrix()
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(host)

    let visible = true
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(host)

    const mouse = { x: 0, sx: 0, energy: 0 }
    const onMove = (e) => {
      const nx = e.clientX / window.innerWidth - 0.5
      mouse.energy = Math.min(1, mouse.energy + Math.abs(nx - mouse.x) * 12)
      mouse.x = nx
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    let raf = 0
    const t0 = performance.now()
    const frame = (now) => {
      raf = requestAnimationFrame(frame)
      if (!visible || document.hidden || !mesh) return
      const t = (now - t0) / 1000
      mouse.sx += (mouse.x - mouse.sx) * 0.04
      mouse.energy *= 0.96
      const spin = Math.min(1, Math.abs(mouse.x - mouse.sx) * 14 + mouse.energy * 0.6)
      material.uniforms.uHolo.value += (spin - material.uniforms.uHolo.value) * 0.12
      // standing at street level south-west of downtown, looking up at the towers, drifting slowly
      const az = -0.62 + (reduce ? 0 : Math.sin(t * 0.05) * 0.09 + mouse.sx * 0.1)
      const aspect = W / H
      const dist = aspect > 1.4 ? 150 : 210
      camera.position.set(Math.sin(az) * dist, 2.5, Math.cos(az) * dist)
      camera.lookAt(0, 30, 0) // tilted up: the horizon sits low, the towers rise into the sky
      material.uniforms.uTime.value = reduce ? 0 : t
      renderer.render(scene, camera)
    }
    raf = requestAnimationFrame(frame)

    return () => {
      alive = false
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      mesh?.geometry.dispose()
      material.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
      canvas.remove()
    }
  }, [])

  return <div ref={hostRef} className={`pixel-city ${className}`} aria-hidden="true" />
}
