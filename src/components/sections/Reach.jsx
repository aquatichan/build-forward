import { useEffect, useRef, useState } from 'react'
import { AmbientLight, CanvasTexture, DirectionalLight, Mesh, MeshLambertMaterial, PerspectiveCamera, Raycaster, Scene, SphereGeometry, Vector2, WebGLRenderer, LinearFilter } from 'three'
import { geoEquirectangular, geoPath, geoContains, geoCentroid, geoGraticule10 } from 'd3-geo'
import { feature } from 'topojson-client'
import world from 'world-atlas/countries-110m.json'

// Placeholder participants: edit this list (country names as in world-atlas).
const PARTICIPANTS = [
  { name: 'United States of America', label: 'United States', schools: 'Houston ISD, and more' },
  { name: 'Canada', label: 'Canada', schools: 'Placeholder' },
  { name: 'United Kingdom', label: 'United Kingdom', schools: 'Placeholder' },
  { name: 'India', label: 'India', schools: 'Placeholder' },
  { name: 'Nigeria', label: 'Nigeria', schools: 'Placeholder' },
  { name: 'Brazil', label: 'Brazil', schools: 'Placeholder' },
  { name: 'Australia', label: 'Australia', schools: 'Placeholder' },
]
const countries = feature(world, world.objects.countries).features
const active = new Map(PARTICIPANTS.map((p) => [p.name, p]))

function paintMap(selected) {
  const W = 2048, H = 1024
  const c = document.createElement('canvas')
  c.width = W; c.height = H
  const g = c.getContext('2d')
  const proj = geoEquirectangular().fitSize([W, H], { type: 'Sphere' })
  const path = geoPath(proj, g)
  const ocean = g.createLinearGradient(0, 0, 0, H)
  ocean.addColorStop(0, '#e9f4ff'); ocean.addColorStop(1, '#dfe8ff')
  g.fillStyle = ocean; g.fillRect(0, 0, W, H)
  g.beginPath(); path(geoGraticule10()); g.strokeStyle = 'rgb(37 99 255 / 0.14)'; g.lineWidth = 1; g.stroke()
  for (const f of countries) {
    const on = active.has(f.properties.name), sel = f.properties.name === selected
    g.beginPath(); path(f)
    if (sel) { const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, '#00c8ff'); gr.addColorStop(1, '#7a1cff'); g.fillStyle = gr }
    else g.fillStyle = on ? '#6f8dff' : '#c9d6f2'
    g.fill(); g.strokeStyle = '#ffffff'; g.lineWidth = 1.2; g.stroke()
  }
  return { canvas: c }
}

export default function Reach() {
  const stageRef = useRef(null), hostRef = useRef(null)
  const [sel, setSel] = useState('United States of America')
  const api = useRef({})

  useEffect(() => {
    const host = hostRef.current
    let renderer
    try { renderer = new WebGLRenderer({ antialias: true, alpha: true }) } catch { return }
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1))
    const canvas = renderer.domElement
    canvas.style.cssText = 'display:block;width:100%;height:100%;cursor:grab;touch-action:pan-y'
    host.appendChild(canvas)
    const scene = new Scene(), camera = new PerspectiveCamera(30, 1, 0.1, 50)
    camera.position.z = 7.6
    scene.add(new AmbientLight(0xffffff, 2.4))
    const sun = new DirectionalLight(0xffffff, 0.9); sun.position.set(-2, 1.5, 5); scene.add(sun)
    const tex = new CanvasTexture(paintMap(sel).canvas); tex.anisotropy = 8; tex.minFilter = LinearFilter
    const mat = new MeshLambertMaterial({ map: tex })
    const globe = new Mesh(new SphereGeometry(1.7, 96, 64), mat)
    globe.rotation.set(0.3, -Math.PI / 2 + 1.6, 0)
    scene.add(globe)
    let target = null
    api.current.focus = (name) => {
      const f = countries.find((x) => x.properties.name === name); if (!f) return
      const [lon, lat] = geoCentroid(f)
      target = { y: -Math.PI / 2 - (lon * Math.PI) / 180, x: (lat * Math.PI) / 180 * 0.8 }
    }
    api.current.repaint = (name) => { tex.image = paintMap(name).canvas; tex.needsUpdate = true }

    const resize = () => { const w = host.clientWidth || 1, h = host.clientHeight || 1; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix() }
    resize(); const ro = new ResizeObserver(resize); ro.observe(host)

    const ray = new Raycaster(), m = new Vector2()
    let drag = false, moved = 0, lx = 0, ly = 0, vx = 0.002
    const pick = (e) => {
      const r = canvas.getBoundingClientRect()
      m.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1)
      ray.setFromCamera(m, camera)
      const hit = ray.intersectObject(globe)[0]; if (!hit) return
      const p = globe.worldToLocal(hit.point.clone()).normalize()
      const lat = (Math.asin(p.y) * 180) / Math.PI, lon = (Math.atan2(-p.z, p.x) * 180) / Math.PI
      const f = countries.find((x) => geoContains(x, [lon, lat]))
      if (f && active.has(f.properties.name)) setSel(f.properties.name)
    }
    const down = (e) => { drag = true; moved = 0; target = null; lx = e.clientX; ly = e.clientY; canvas.setPointerCapture(e.pointerId); canvas.style.cursor = 'grabbing' }
    const move = (e) => { if (!drag) return; vx = (e.clientX - lx) * 0.006; moved += Math.abs(e.clientX - lx) + Math.abs(e.clientY - ly); globe.rotation.y += vx; globe.rotation.x = Math.max(-1.1, Math.min(1.1, globe.rotation.x + (e.clientY - ly) * 0.004)); lx = e.clientX; ly = e.clientY }
    const up = (e) => { drag = false; canvas.style.cursor = 'grab'; if (moved < 5) pick(e) }
    canvas.addEventListener('pointerdown', down); canvas.addEventListener('pointermove', move); canvas.addEventListener('pointerup', up)

    let raf = 0, visible = true
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting)); io.observe(host)
    const frame = () => {
      raf = requestAnimationFrame(frame); if (!visible) return
      if (target) { globe.rotation.y += (target.y - globe.rotation.y) * 0.08; globe.rotation.x += (target.x - globe.rotation.x) * 0.08 }
      else if (!drag) { globe.rotation.y += vx; vx += (0.002 - vx) * 0.02 }
      renderer.render(scene, camera)
    }
    raf = requestAnimationFrame(frame)

    // scroll: the globe slides left as the section scrolls past
    const stage = stageRef.current
    const onScroll = () => { const r = stage.getBoundingClientRect(); const p = Math.max(0, Math.min(1, -r.top / Math.max(1, r.height - innerHeight) * 1.6)); stage.style.setProperty('--p', p.toFixed(3)) }
    onScroll(); addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); renderer.dispose(); renderer.forceContextLoss(); canvas.remove() }
  }, [])

  useEffect(() => { api.current.repaint?.(sel); api.current.focus?.(sel) }, [sel])

  const cur = active.get(sel)
  return (
    <section id="reach" className="reach" ref={stageRef}>
      <div className="reach__sticky">
        <div className="reach__globe" ref={hostRef} />
        <div className="reach__panel">
          <p className="reach__kicker">Where we build</p>
          <h2 className="reach__title">Students on <em>every</em> continent.</h2>
          <p className="reach__lede">Drag the globe, or pick a shaded country to see who is building there.</p>
          <label className="reach__select">
            <span className="sr-only">Choose a country</span>
            <select value={sel} onChange={(e) => setSel(e.target.value)}>
              {PARTICIPANTS.map((p) => <option key={p.name} value={p.name}>{p.label}</option>)}
            </select>
          </label>
          <ul className="reach__list">
            {PARTICIPANTS.map((p) => (
              <li key={p.name}>
                <button type="button" className={p.name === sel ? 'is-on' : ''} onClick={() => setSel(p.name)}>
                  <span>{p.label}</span><small>{p.schools}</small>
                </button>
              </li>
            ))}
          </ul>
          {cur && (
            <div className="reach__card"><strong>{cur.label}</strong><span>{cur.schools}</span></div>
          )}
        </div>
      </div>
    </section>
  )
}
