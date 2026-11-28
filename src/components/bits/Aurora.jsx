import { useEffect, useRef } from 'react'
import { Renderer, Program, Mesh, Color, Triangle } from 'ogl'

// React Bits "Aurora" background (ogl), coloured from the Build Forward logo.
const VERT = `#version 300 es
in vec2 position;
void main(){ gl_Position = vec4(position, 0.0, 1.0); }`
const FRAG = `#version 300 es
precision highp float;
uniform float uTime; uniform float uAmplitude; uniform vec3 uColorStops[3]; uniform vec2 uResolution; uniform float uBlend;
out vec4 fragColor;
vec3 permute(vec3 x){ return mod(((x*34.0)+1.0)*x, 289.0); }
float snoise(vec2 v){
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy)); vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz; x12.xy -= i1; i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0); m = m*m; m = m*m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0; vec3 h = abs(x) - 0.5; vec3 ox = floor(x + 0.5); vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
  vec3 g; g.x = a0.x * x0.x + h.x * x0.y; g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}
void main(){
  vec2 uv = gl_FragCoord.xy / uResolution;
  vec3 c = mix(mix(uColorStops[0], uColorStops[1], smoothstep(0.0, 0.5, uv.x)), uColorStops[2], smoothstep(0.5, 1.0, uv.x));
  float height = snoise(vec2(uv.x * 2.0 + uTime * 0.1, uTime * 0.25)) * 0.5 * uAmplitude;
  height = exp(height);
  height = (uv.y * 2.0 - height + 0.2);
  float intensity = 0.6 * height;
  float mid = 0.20;
  float a = smoothstep(mid - uBlend * 0.5, mid + uBlend * 0.5, intensity);
  vec3 col = mix(c, vec3(1.0), 0.15);
  fragColor = vec4(col * a, a);
}`
const hex = (h) => { const c = new Color(h); return [c.r, c.g, c.b] }

export default function Aurora({ colorStops = ['#00d4ff', '#2563ff', '#7a1cff'], amplitude = 1, blend = 0.6, speed = 0.6, className = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const host = ref.current
    const renderer = new Renderer({ alpha: true, premultipliedAlpha: true, antialias: true })
    const gl = renderer.gl
    gl.clearColor(0, 0, 0, 0)
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
    gl.canvas.style.cssText = 'width:100%;height:100%;display:block'
    const geometry = new Triangle(gl)
    delete geometry.attributes.uv
    const program = new Program(gl, {
      vertex: VERT, fragment: FRAG,
      uniforms: { uTime: { value: 0 }, uAmplitude: { value: amplitude }, uColorStops: { value: colorStops.map(hex) }, uResolution: { value: [1, 1] }, uBlend: { value: blend } },
    })
    const mesh = new Mesh(gl, { geometry, program })
    host.appendChild(gl.canvas)
    const resize = () => { renderer.setSize(host.offsetWidth, host.offsetHeight); program.uniforms.uResolution.value = [gl.canvas.width, gl.canvas.height] }
    const ro = new ResizeObserver(resize); ro.observe(host); resize()
    let raf = 0
    const loop = (t) => { raf = requestAnimationFrame(loop); program.uniforms.uTime.value = t * 0.001 * speed; renderer.render({ scene: mesh }) }
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); gl.canvas.remove(); gl.getExtension('WEBGL_lose_context')?.loseContext() }
  }, [])
  return <div ref={ref} className={`aurora ${className}`} aria-hidden="true" />
}
