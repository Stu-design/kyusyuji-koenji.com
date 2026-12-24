// A full-screen triangle needs no vertex buffer.
const vertex = `#version 300 es
void main() {
  vec2 xy = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(xy * 2.0 - 1.0, 0.0, 1.0);
}
`;

const fragment = `#version 300 es
precision highp float;
uniform vec2 resolution;
uniform float time;
uniform vec3 drops[3];
out vec4 color;

// Project the surface at a shallow angle. Screen and drop positions share
// the same current, so the first wave always starts at the point of impact.
vec2 surface(vec2 uv) {
  vec2 p = (uv - 0.5) * resolution / mix(resolution.x, resolution.y, 0.72);
  p.y = (p.y + 0.13 * p.x) * 1.68;
  p /= 1.0 + 0.18 * p.y;
  p += 0.007 * sin(p.yx * 9.0 + vec2(0.33,-0.26) * time + 2.0 * p);
  p += 0.0025 * sin(p.yx * 22.0 + vec2(-0.39,0.45) * time + 6.0 * p);
  p += 0.00085 * sin(43.0 * p.yx + 15.0 * p + sin(p * 24.0) - time * 0.56);
  return p;
}

// xy is the slope, z the curvature that concentrates light along the crest.
// Longer waves travel ahead of the short, rapidly fading wake.
vec3 ripple(vec2 p, vec2 origin, float age) {
  if (age < 0.0 || age > 14.0) return vec3(0.0);
  vec2 delta = p - surface(origin);
  float r = length(delta);
  float radius = age * 0.071;
  float d = radius - r;
  float width = 0.055 + 0.012 * age;
  float offset = d / width;
  if (abs(offset) > 3.0) return vec3(0.0);
  float envelope = exp(-offset * offset);
  envelope *= smoothstep(0.0, 0.04, r) * smoothstep(0.0, 0.55, age);
  envelope *= (1.0 - smoothstep(4.0, 14.0, age));
  float phase = (d + 1.05 * d * d) * 122.0 / (1.0 + age * 0.05);
  return vec3(delta / max(r, 0.001) * sin(phase), cos(phase)) * envelope;
}

void main() {
  vec2 uv = vec2(gl_FragCoord.x, resolution.y - gl_FragCoord.y) / resolution;
  vec2 p = surface(uv);
  float t = time;
  vec3 wave = ripple(p, vec2(0.765, 0.26), mod(t + 2.95, 17.0))
            + ripple(p, vec2(0.215, 0.735), mod(t + 6.85, 17.0))
            + ripple(p, vec2(0.12, 0.16), mod(t + 11.7, 17.0))
            + ripple(p, vec2(0.92, 0.81), mod(t + 15.55, 17.0));
  for (int i = 0; i < 3; i++) {
    float age = (t - drops[i].z) * 1.65;
    wave += ripple(p, drops[i].xy, age) * (1.0 - smoothstep(1.5, 6.0, age));
  }

  // Soft reflections of the surrounding light on the undulating surface.
  vec2 swell = sin(8.0 * p + 3.0 * p.yx + vec2(-0.39,0.29) * t);
  swell += 0.55 * sin(14.0 * p.yx - 5.0 * p + 1.6 * swell + t * 0.26);
  swell += 0.18 * sin(27.0 * p + 3.0 * swell - t * 0.36);
  vec2 facets = sin(49.0 * p + 3.0 * swell + 4.0 * p.yx + t * 0.62);
  vec2 slope = wave.xy + swell * 0.29 + facets * 0.042;
  float light = dot(slope, vec2(-0.48, -0.88));
  float focus = wave.z + 0.42 * light;
  // Widen subpixel reflections to avoid flicker as a crest travels.
  float spread = 0.008 + 0.2 * pow(fwidth(light), 2.0);
  float glint = exp(-(light + 0.67) * (light + 0.67) / spread);
  float caustic = exp(-43.0 * (focus - 0.86) * (focus - 0.86));
  float reflection = exp(-14.0 * (light - 0.45) * (light - 0.45));
  float value = 0.34 * light + 0.23 * focus + 0.79 * glint + 0.75 * caustic + 0.25 * reflection;
  value -= 0.405 * dot(slope, slope);
  float edge = smoothstep(0.06, 0.52, length(p));
  vec3 ivory = mix(vec3(254.,253.,251.), vec3(245.,244.,241.), edge);
  vec3 rgb = ivory + max(-1.2,value) * mix(4., 28., edge) * vec3(1.0,0.96,0.86);
  // Sub-pixel dithering keeps the nearly white gradients free of bands.
  float grain = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(0.06711, 0.00584))));
  color = vec4((rgb + grain - 0.5) / 255.0, 1.0);
}
`;

export function createWaterProgram(gl: WebGL2RenderingContext) {
  const program = gl.createProgram();
  if (!program) return null;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) {
      gl.deleteProgram(program);
      return null;
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  return program;
}
