import { useEffect, useRef } from 'react'

/*
 * Honey mesh gradient, a WebGL2 port of the core of Figma's first party
 * "Moving gradient" shader fill: domain warped 3D Perlin fBm, OKLab blended
 * colour stops and satin lighting, flattened to a single full screen pass so
 * it stays light enough for a marketing page.
 */

const VERTEX = `#version 300 es
in vec2 aPosition;
void main() { gl_Position = vec4(aPosition, 0.0, 1.0); }
`

const FRAGMENT = `#version 300 es
precision highp float;

uniform vec2 uResolution;
uniform float uTime;
uniform vec3 uColors[5];
uniform float uStops[5];

out vec4 fragColor;

const float FREQUENCY = 0.78;
const float WARP = 0.5;
const float BUMP = 0.11;

vec3 hash33(vec3 p) {
  vec3 q = vec3(
    dot(p, vec3(127.1, 311.7, 74.7)),
    dot(p, vec3(269.5, 183.3, 246.1)),
    dot(p, vec3(113.5, 271.9, 124.6))
  );
  return fract(sin(q) * 43758.5453) * 2.0 - 1.0;
}

vec3 smootherCurve(vec3 t) {
  return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
}

float gradDot(vec3 cell, vec3 offset, vec3 local) {
  return dot(hash33(cell + offset), local - offset);
}

float perlin3(vec3 p) {
  vec3 cell = floor(p);
  vec3 local = fract(p);
  vec3 w = smootherCurve(local);
  float n000 = gradDot(cell, vec3(0.0, 0.0, 0.0), local);
  float n100 = gradDot(cell, vec3(1.0, 0.0, 0.0), local);
  float n010 = gradDot(cell, vec3(0.0, 1.0, 0.0), local);
  float n110 = gradDot(cell, vec3(1.0, 1.0, 0.0), local);
  float n001 = gradDot(cell, vec3(0.0, 0.0, 1.0), local);
  float n101 = gradDot(cell, vec3(1.0, 0.0, 1.0), local);
  float n011 = gradDot(cell, vec3(0.0, 1.0, 1.0), local);
  float n111 = gradDot(cell, vec3(1.0, 1.0, 1.0), local);
  float nx00 = mix(n000, n100, w.x);
  float nx10 = mix(n010, n110, w.x);
  float nx01 = mix(n001, n101, w.x);
  float nx11 = mix(n011, n111, w.x);
  float nxy0 = mix(nx00, nx10, w.y);
  float nxy1 = mix(nx01, nx11, w.y);
  return mix(nxy0, nxy1, w.z) * 1.1547;
}

vec3 rotateOctave(vec3 p) {
  return vec3(
     0.00 * p.x + 0.80 * p.y + 0.60 * p.z,
    -0.80 * p.x + 0.36 * p.y - 0.48 * p.z,
    -0.60 * p.x - 0.48 * p.y + 0.64 * p.z
  );
}

float fbm(vec3 p) {
  vec3 q = p;
  float total = 0.0;
  float amplitude = 1.0;
  float weight = 0.0;
  for (int i = 0; i < 3; i++) {
    total += perlin3(q) * amplitude;
    weight += amplitude;
    q = rotateOctave(q) * 2.02 + vec3(3.7, 1.9, 6.3);
    amplitude *= 0.48;
  }
  return total / max(weight, 0.0001);
}

vec3 warpVector(vec3 p) {
  return vec3(
    perlin3(p),
    perlin3(p + vec3(5.2, 1.3, 2.8)),
    perlin3(p + vec3(1.7, 9.2, 4.4))
  );
}

vec3 curvedMotion(float t, vec3 rates, vec3 phases) {
  return vec3(sin(t * rates.x + phases.x), sin(t * rates.y + phases.y), cos(t * rates.z + phases.z));
}

vec3 primaryMotion(float t) {
  vec3 a = normalize(vec3(0.73, -0.41, 0.55));
  vec3 b = normalize(vec3(-0.28, 0.91, 0.31));
  return a * t * 0.105 + b * t * 0.023 + curvedMotion(t, vec3(0.071, 0.043, 0.029), vec3(0.0, 1.73, 4.11)) * 0.16;
}

vec3 warpMotion(float t) {
  vec3 a = normalize(vec3(-0.46, 0.38, 0.80));
  vec3 b = normalize(vec3(0.84, 0.51, -0.18));
  return a * t * 0.137 + b * t * 0.031 + curvedMotion(t, vec3(0.089, 0.053, 0.034), vec3(2.21, 5.07, 0.83)) * 0.12;
}

float heightField(vec2 uv, float t) {
  vec3 p = vec3(uv * FREQUENCY, 0.0) + vec3(1.7, 3.1, 5.3) + primaryMotion(t);
  vec3 warp = warpVector(p * 0.55 + warpMotion(t) * 0.42 + vec3(0.7, -1.1, 0.4)) * WARP;
  return fbm(p + warp);
}

vec3 srgbToLinear(vec3 c) {
  vec3 v = max(c, vec3(0.0));
  return mix(v / 12.92, pow((v + 0.055) / 1.055, vec3(2.4)), step(vec3(0.04045), v));
}

vec3 linearToSrgb(vec3 c) {
  vec3 v = max(c, vec3(0.0));
  return mix(v * 12.92, 1.055 * pow(v, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), v));
}

vec3 linearToOklab(vec3 c) {
  float l = 0.4122214708 * c.r + 0.5363325363 * c.g + 0.0514459929 * c.b;
  float m = 0.2119034982 * c.r + 0.6806995451 * c.g + 0.1073969566 * c.b;
  float s = 0.0883024619 * c.r + 0.2817188376 * c.g + 0.6299787005 * c.b;
  float lc = pow(max(l, 0.0), 1.0 / 3.0);
  float mc = pow(max(m, 0.0), 1.0 / 3.0);
  float sc = pow(max(s, 0.0), 1.0 / 3.0);
  return vec3(
    0.2104542553 * lc + 0.7936177850 * mc - 0.0040720468 * sc,
    1.9779984951 * lc - 2.4285922050 * mc + 0.4505937099 * sc,
    0.0259040371 * lc + 0.7827717662 * mc - 0.8086757660 * sc
  );
}

vec3 oklabToLinear(vec3 c) {
  float lc = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float mc = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float sc = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  float l = lc * lc * lc;
  float m = mc * mc * mc;
  float s = sc * sc * sc;
  return vec3(
     4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  );
}

vec3 gradientAt(float t) {
  int low = 0;
  for (int i = 0; i < 4; i++) {
    if (t >= uStops[i]) low = i;
  }
  int high = min(low + 1, 4);
  float amount = clamp((t - uStops[low]) / max(uStops[high] - uStops[low], 0.0001), 0.0, 1.0);
  amount = amount * amount * (3.0 - 2.0 * amount);
  vec3 a = linearToOklab(srgbToLinear(uColors[low]));
  vec3 b = linearToOklab(srgbToLinear(uColors[high]));
  return linearToSrgb(oklabToLinear(mix(a, b, amount)));
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution) / uResolution.y;
  float t = uTime;

  float field = heightField(uv, t);
  float e = 0.01;
  float fx = heightField(uv + vec2(e, 0.0), t);
  float fy = heightField(uv + vec2(0.0, e), t);
  vec3 normal = normalize(vec3((field - fx) * BUMP / e, (field - fy) * BUMP / e, 1.0));

  float coordinate = clamp(field * 1.05 + 0.5, 0.0, 1.0);
  vec3 base = gradientAt(coordinate);

  // Satin material from the original shader, with a brighter ambient term.
  vec3 view = vec3(0.0, 0.0, 1.0);
  vec3 keyDirection = normalize(vec3(-0.45, 0.7, 0.65));
  vec3 fillDirection = normalize(vec3(0.5, -0.3, 0.4));
  vec3 halfDirection = normalize(keyDirection + view);
  float key = max(dot(normal, keyDirection), 0.0);
  float fill = max(dot(normal, fillDirection), 0.0) * 0.22;
  float facing = max(dot(normal, view), 0.0);
  float specular = pow(max(dot(normal, halfDirection), 0.0), 22.0) * 0.14;
  float rim = pow(1.0 - facing, 2.8) * 0.07;
  vec3 lit = base * (0.56 + (key + fill) * 0.62) + vec3(specular + rim);
  vec3 color = mix(base, lit, 0.5);

  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`

// Honey palette from the design tokens: apricot, deep honey, honey, soft sun, butter.
const COLORS = ['#efa94f', '#f4bd4f', '#f7c95c', '#fadb8a', '#fff1c4']
const STOPS = [0, 0.24, 0.5, 0.8, 1]
const RENDER_SCALE = 0.5
const FRAME_INTERVAL = 1000 / 30
const MORPH_SPEED = 0.55

function hexToRgb(hex: string) {
  const value = Number.parseInt(hex.slice(1), 16)
  return [((value >> 16) & 255) / 255, ((value >> 8) & 255) / 255, (value & 255) / 255]
}

function compile(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.warn('HoneyShader:', gl.getShaderInfoLog(shader))
    gl.deleteShader(shader)
    return null
  }
  return shader
}

export function HoneyShader({ className = '', paused = false }: { className?: string; paused?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pausedRef = useRef(paused)
  const controlRef = useRef<{ setPaused: (value: boolean) => void } | null>(null)

  useEffect(() => {
    pausedRef.current = paused
    controlRef.current?.setPaused(paused)
  }, [paused])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const gl = canvas.getContext('webgl2', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'low-power',
    })
    if (!gl) return

    const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX)
    const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT)
    if (!vertex || !fragment) return

    const program = gl.createProgram()
    gl.attachShader(program, vertex)
    gl.attachShader(program, fragment)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.warn('HoneyShader:', gl.getProgramInfoLog(program))
      return
    }
    gl.useProgram(program)

    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const position = gl.getAttribLocation(program, 'aPosition')
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)

    const uResolution = gl.getUniformLocation(program, 'uResolution')
    const uTime = gl.getUniformLocation(program, 'uTime')
    gl.uniform3fv(gl.getUniformLocation(program, 'uColors'), new Float32Array(COLORS.flatMap(hexToRgb)))
    gl.uniform1fv(gl.getUniformLocation(program, 'uStops'), new Float32Array(STOPS))

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const startedAt = performance.now()
    // Start a little into the loop so the first frame already has shape.
    const timeOffset = 18
    let frame = 0
    let lastDraw = 0
    let inView = false
    let lost = false
    // Pausing freezes the clock so the gradient resumes from the same frame.
    let isPaused = pausedRef.current
    let pauseStart = isPaused ? startedAt : 0
    let pausedTotal = 0
    const elapsed = (now: number) => ((isPaused ? pauseStart : now) - startedAt - pausedTotal) / 1000

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const scale = Math.min(window.devicePixelRatio || 1, 1.5) * RENDER_SCALE
      const width = Math.max(1, Math.round(rect.width * scale))
      const height = Math.max(1, Math.round(rect.height * scale))
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width
        canvas.height = height
        gl.viewport(0, 0, width, height)
      }
    }

    const draw = (now: number) => {
      if (lost) return
      resize()
      // Wrap the clock (about an hour) so noise inputs never lose float precision.
      const seconds = reducedMotion.matches ? 0 : elapsed(now) % 3600
      gl.uniform2f(uResolution, canvas.width, canvas.height)
      gl.uniform1f(uTime, (seconds + timeOffset) * MORPH_SPEED)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      canvas.classList.add('is-ready')
    }

    const tick = (now: number) => {
      frame = 0
      if (!inView || document.hidden || lost || isPaused) return
      if (now - lastDraw >= FRAME_INTERVAL) {
        lastDraw = now
        draw(now)
      }
      if (!reducedMotion.matches) frame = requestAnimationFrame(tick)
    }

    const start = () => {
      if (!frame) frame = requestAnimationFrame(tick)
    }
    const stop = () => {
      if (frame) cancelAnimationFrame(frame)
      frame = 0
    }

    controlRef.current = {
      setPaused(value: boolean) {
        if (value === isPaused) return
        const now = performance.now()
        if (value) {
          pauseStart = now
          isPaused = true
          stop()
        } else {
          pausedTotal += now - pauseStart
          isPaused = false
          if (inView) start()
        }
      },
    }

    const intersection = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting
        if (inView) start()
        else stop()
      },
      { rootMargin: '120px 0px' },
    )
    intersection.observe(canvas)

    const resizeObserver = new ResizeObserver(() => {
      if (reducedMotion.matches || !frame) draw(performance.now())
    })
    resizeObserver.observe(canvas)

    const onVisibility = () => (document.hidden ? stop() : inView && start())
    const onMotionChange = () => (reducedMotion.matches ? draw(performance.now()) : inView && start())
    const onLost = (event: Event) => {
      event.preventDefault()
      lost = true
      stop()
      canvas.classList.remove('is-ready')
    }

    document.addEventListener('visibilitychange', onVisibility)
    reducedMotion.addEventListener('change', onMotionChange)
    canvas.addEventListener('webglcontextlost', onLost)

    return () => {
      stop()
      intersection.disconnect()
      resizeObserver.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      reducedMotion.removeEventListener('change', onMotionChange)
      canvas.removeEventListener('webglcontextlost', onLost)
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
      gl.deleteShader(vertex)
      gl.deleteShader(fragment)
    }
  }, [])

  return <canvas ref={canvasRef} className={`honey-shader ${className}`} aria-hidden="true" />
}
