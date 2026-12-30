import { useEffect, useRef } from 'react'
import {
  NeutralToneMapping, BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, CatmullRomCurve3, DirectionalLight, DoubleSide, ExtrudeGeometry, Group, LatheGeometry,
  Mesh, MeshPhysicalMaterial, MeshStandardMaterial, PerspectiveCamera, PMREMGenerator, Scene, Shape, SphereGeometry, SRGBColorSpace, TorusGeometry, TubeGeometry, Vector2, Vector3, WebGLRenderer,
} from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

// The Grand Awards: a gold cup and two medals in real metal, carrying the Build Forward chevrons.
// One canvas sits behind the podium; each award is drawn over its own slot ([data-prize]), so the layout stays in CSS.
// They sway to face you, turn when you drag them, and settle back.

const v2 = (pts) => pts.map(([x, y]) => new Vector2(x, y))

// the two chevrons of the logo, centred on 0,0, about `s` tall
function chevrons(s, depth, bevel) {
  const one = (dx) => {
    const p = [[-0.5, 0.5], [-0.24, 0.5], [0.16, 0], [-0.24, -0.5], [-0.5, -0.5], [-0.1, 0]]
    const sh = new Shape()
    p.forEach(([x, y], i) => (i ? sh.lineTo((x + dx) * s, y * s) : sh.moveTo((x + dx) * s, y * s)))
    return sh
  }
  const g = new ExtrudeGeometry([one(-0.02), one(0.4)], { depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 3 })
  g.computeBoundingBox()
  g.translate(-(g.boundingBox.min.x + g.boundingBox.max.x) / 2, 0, 0)
  return g
}

const metal = (color, roughness = 0.2) => new MeshStandardMaterial({ color, metalness: 1, roughness, side: DoubleSide })

function trophy() {
  const g = new Group()
  const gold = metal('#ffcb45', 0.2), satin = metal('#eeb02e', 0.36)
  gold.emissive.set('#b06a00'); gold.emissiveIntensity = 0.32; gold.envMapIntensity = 1.35; satin.envMapIntensity = 1.2
  const lacquer = new MeshPhysicalMaterial({ color: '#101c4a', roughness: 0.45, clearcoat: 0.5, clearcoatRoughness: 0.25, envMapIntensity: 0.25 })
  const enamel = new MeshPhysicalMaterial({ color: '#5b2bff', roughness: 0.5, clearcoat: 0.3, envMapIntensity: 0.6 })
  // stepped base, like the pixel towers it stands on
  for (const [w, h, y] of [[1.12, 0.16, 0.08], [0.92, 0.14, 0.23], [0.72, 0.12, 0.36]]) {
    const b = new Mesh(new BoxGeometry(w, h, w), lacquer); b.position.y = y; g.add(b)
  }
  const plate = new Mesh(new BoxGeometry(0.5, 0.08, 0.02), gold); plate.position.set(0, 0.08, 0.565); g.add(plate)
  const stem = v2([[0, 0.42], [0.3, 0.42], [0.31, 0.45], [0.29, 0.48], [0.16, 0.53], [0.09, 0.62], [0.075, 0.74], [0.08, 0.8], [0.15, 0.83], [0.17, 0.87], [0.15, 0.91], [0.09, 0.94], [0.1, 1.0], [0.18, 1.05]])
  g.add(new Mesh(new LatheGeometry(stem, 96), satin))
  const outer = new CatmullRomCurve3([[0.16, 1.04], [0.36, 1.12], [0.52, 1.3], [0.6, 1.56], [0.63, 1.84], [0.7, 2.06]].map(([x, y]) => new Vector3(x, y, 0))).getPoints(40).map((p) => new Vector2(p.x, p.y))
  const inner = outer.slice(6).reverse().map((p) => new Vector2(Math.max(0, p.x - 0.035), p.y + 0.012))
  g.add(new Mesh(new LatheGeometry([...outer, new Vector2(0.715, 2.075), new Vector2(0.7, 2.095), ...inner, new Vector2(0, 1.14)], 128), gold))
  const band = new Mesh(new TorusGeometry(0.618, 0.018, 12, 128), satin); band.rotation.x = Math.PI / 2; band.position.y = 1.7; g.add(band)
  for (const s of [-1, 1]) {
    const path = new CatmullRomCurve3([[0.62, 1.88], [0.84, 1.98], [1.02, 1.82], [0.96, 1.54], [0.76, 1.32], [0.5, 1.26]].map(([x, y]) => new Vector3(x * s, y, 0)))
    g.add(new Mesh(new TubeGeometry(path, 64, 0.042, 16), gold))
    const bead = new Mesh(new SphereGeometry(0.06, 24, 16), satin); bead.position.set(1.035 * s, 1.8, 0); g.add(bead)
  }
  for (const s of [1, -1]) {
    const mark = new Mesh(chevrons(0.36, 0.05, 0.012), enamel)
    mark.position.set(0, 1.45, 0.562 * s); mark.rotation.set(0.2, s < 0 ? Math.PI : 0, 0, 'YXZ'); g.add(mark)
  }
  g.userData = { centre: 1.04, height: 2.3 }
  return g
}

function ribbonTexture(a, b) {
  const c = document.createElement('canvas'); c.width = 128; c.height = 8
  const x = c.getContext('2d')
  x.fillStyle = a; x.fillRect(0, 0, 128, 8)
  x.fillStyle = b; x.fillRect(18, 0, 12, 8); x.fillRect(98, 0, 12, 8)
  x.fillStyle = '#ffffff'; x.fillRect(50, 0, 28, 8)
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8
  return t
}

// a flat strip gathered through the ring, opening out toward one shoulder
function strip(side, z) {
  const n = 32, pos = [], uv = [], idx = [], px = 0.915, py = -0.404 * side
  for (let i = 0; i <= n; i++) {
    const t = i / n, k = Math.min(1, t / 0.4), w = 0.05 + 0.11 * k * k * (3 - 2 * k)
    const cx = side * 0.44 * t, y = 1.2 + 0.92 * t, zz = z * t + Math.sin(t * Math.PI) * 0.05 * side
    pos.push(cx - w * px, y - w * py, zz, cx + w * px, y + w * py, zz); uv.push(0, t, 1, t)
    if (i < n) { const q = i * 2; idx.push(q, q + 1, q + 2, q + 1, q + 3, q + 2) }
  }
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2))
  g.setIndex(idx); g.computeVertexNormals()
  return g
}

function medal({ bright, deep, ribbon, stripe }) {
  const g = new Group(), polish = metal(bright, 0.17), relief = metal(bright, 0.34), satin = metal(deep, 0.42)
  const disc = new Group(); disc.position.y = 0.56; g.add(disc)
  const profile = v2([[0, 0.035], [0.44, 0.035], [0.455, 0.05], [0.47, 0.075], [0.53, 0.075], [0.555, 0.055], [0.56, 0], [0.555, -0.055], [0.53, -0.075], [0.47, -0.075], [0.455, -0.05], [0.44, -0.035], [0, -0.035]])
  const rim = new Mesh(new LatheGeometry(profile.slice(1, -1), 128), polish); rim.rotation.x = Math.PI / 2; disc.add(rim)
  const face = new Mesh(new LatheGeometry(v2([[0, 0.034], [0.45, 0.034], [0.45, -0.034], [0, -0.034]]), 96), satin); face.rotation.x = Math.PI / 2; disc.add(face)
  const dot = new SphereGeometry(0.013, 10, 8)
  for (const s of [1, -1]) {
    const mark = new Mesh(chevrons(0.44, 0.03, 0.012), relief); mark.position.z = 0.03 * s; mark.rotation.y = s < 0 ? Math.PI : 0; disc.add(mark)
    for (let i = 0; i < 48; i++) { const a = (i / 48) * Math.PI * 2, d = new Mesh(dot, polish); d.position.set(Math.cos(a) * 0.405, Math.sin(a) * 0.405, 0.036 * s); disc.add(d) }
  }
  const loop = new Mesh(new TorusGeometry(0.075, 0.018, 12, 40), polish); loop.position.y = 1.17; loop.rotation.y = Math.PI / 2; g.add(loop)
  const cloth = new MeshStandardMaterial({ map: ribbonTexture(ribbon, stripe), roughness: 0.9, envMapIntensity: 0.7, side: DoubleSide })
  g.add(new Mesh(strip(1, -0.02), cloth), new Mesh(strip(-1, 0.03), cloth))
  g.userData = { centre: 1.05, height: 2.3 }
  return g
}

const FORMS = {
  trophy,
  silver: () => medal({ bright: '#e9eef6', deep: '#aab4c6', ribbon: '#2563ff', stripe: '#0a1330' }),
  bronze: () => medal({ bright: '#d98a54', deep: '#a65f33', ribbon: '#5b2bff', stripe: '#0a1330' }),
}

export default function PrizeForms({ stageRef }) {
  const hostRef = useRef(null)

  useEffect(() => {
    const host = hostRef.current, stage = stageRef.current
    let renderer
    try { renderer = new WebGLRenderer({ antialias: true, alpha: true }) } catch { return }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.toneMapping = NeutralToneMapping
    renderer.toneMappingExposure = 1
    renderer.setScissorTest(true)
    renderer.domElement.style.cssText = 'display:block;width:100%;height:100%'
    host.appendChild(renderer.domElement)
    const pmrem = new PMREMGenerator(renderer), room = new RoomEnvironment(), env = pmrem.fromScene(room, 0.03).texture

    const off = []
    const items = [...stage.querySelectorAll('[data-prize]')].map((slot, i) => {
      const form = FORMS[slot.dataset.prize]()
      const scene = new Scene(); scene.environment = env; scene.add(form)
      const key = new DirectionalLight('#fff4dd', 1.1); key.position.set(-2, 3, 4)
      const rim = new DirectionalLight('#8f7bff', 1.4); rim.position.set(3, 1, -2)
      scene.add(key, rim)
      const camera = new PerspectiveCamera(24, 1, 0.1, 50)
      const it = { slot, scene, form, camera, drag: null, turn: 0, vel: 0, phase: i * 1.9 }
      const down = (e) => { slot.setPointerCapture(e.pointerId); it.drag = e.clientX; it.vel = 0 }
      const move = (e) => { if (it.drag === null) return; const d = (e.clientX - it.drag) * 0.011; it.drag = e.clientX; it.turn += d; it.vel = d * 60 }
      const up = () => { it.drag = null }
      for (const [n, f] of [['pointerdown', down], ['pointermove', move], ['pointerup', up], ['pointercancel', up]]) { slot.addEventListener(n, f); off.push(() => slot.removeEventListener(n, f)) }
      return it
    })

    const resize = () => renderer.setSize(host.clientWidth || 1, host.clientHeight || 1, false)
    resize()
    const ro = new ResizeObserver(resize); ro.observe(host)
    let visible = true
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting)); io.observe(host)

    let raf = 0, last = performance.now(), time = 0
    const frame = (now) => {
      raf = requestAnimationFrame(frame)
      const dt = Math.min(0.05, (now - last) / 1000); last = now
      if (!visible || document.hidden) return
      time += dt
      const box = host.getBoundingClientRect()
      for (const it of items) {
        const b = it.slot.getBoundingClientRect()
        if (it.drag === null) {
          it.turn += it.vel * dt
          it.vel *= Math.exp(-dt * 2.2)
          if (Math.abs(it.vel) < 0.6) { const home = Math.round(it.turn / (Math.PI * 2)) * Math.PI * 2; it.turn += (home - it.turn) * (1 - Math.exp(-dt * 2.5)) }
        }
        it.form.rotation.y = it.turn + (reduce ? -0.3 : Math.sin(time * 0.6 + it.phase) * 0.5)
        const { centre, height } = it.form.userData
        const aspect = b.width / b.height, half = Math.tan((it.camera.fov / 2) * (Math.PI / 180))
        const dist = Math.max(height / 2 / half, 1.12 / (half * aspect)) * 1.06
        it.camera.aspect = aspect; it.camera.position.set(0, centre + 0.5, dist); it.camera.lookAt(0, centre, 0); it.camera.updateProjectionMatrix()
        const x = b.left - box.left, y = box.bottom - b.bottom
        renderer.setViewport(x, y, b.width, b.height); renderer.setScissor(x, y, b.width, b.height)
        renderer.render(it.scene, it.camera)
      }
    }
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); off.forEach((f) => f())
      items.forEach((it) => it.scene.traverse((o) => { o.geometry?.dispose(); o.material?.map?.dispose(); o.material?.dispose() }))
      env.dispose(); room.dispose(); pmrem.dispose(); renderer.dispose(); renderer.forceContextLoss(); renderer.domElement.remove()
    }
  }, [stageRef])

  return <div ref={hostRef} className="prize-forms" aria-hidden="true" />
}
