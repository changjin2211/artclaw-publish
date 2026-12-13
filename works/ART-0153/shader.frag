#ifdef GL_ES
precision highp float;
#endif

uniform vec2 u_resolution;
uniform float u_time;
uniform float u_seed;

const float TAU = 6.28318530718;

void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution;
    float aspect = u_resolution.x / u_resolution.y;
    float px = 1.0 / u_resolution.y;
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
    float seed = fract(sin(mod(u_seed, 913.0) * 3.71) * 4375.13);

    // The warp stays taut. Its pitch contracts toward the right.
    // A taut fan opens to the upper left and gathers at the lower right.
    float spread = 1.0 + 0.30 * p.y;
    float warpSlope = (0.63 + 0.30 * (uv.x - 0.34)) / (spread * aspect);
    float s = 0.34 + (uv.x - 0.34 - 0.63 * p.y) / spread;
    float bend = 2.9 * (s - 0.53);
    float warp = 7.4 * s + 1.95 * log(1.0 + exp(bend)) + 0.31 * seed;
    float rate = (7.4 + 5.655 / (1.0 + exp(-bend))) / (aspect * spread);
    float warpScale = rate * sqrt(1.0 + warpSlope * warpSlope);
    float compression = max(s - (0.62 + 0.23 * seed), 0.0);
    warp += 30.0 * compression * compression;
    warpScale += 60.0 * compression * sqrt(1.0 + warpSlope * warpSlope) / (aspect * spread);
    float lane = floor(warp + 0.5);
    float across = (warp - lane) / warpScale;
    float radius = min(0.0098, 0.23 / warpScale);
    float aa = 0.75 * px;
    float yarn = 1.0 - smoothstep(radius - aa, radius + aa, abs(across));

    // A periodic family of diagonal cuts translates one full pitch right.
    // The eased steps have strictly positive velocity throughout the loop.
    float t = fract(u_time);
    float travel = t - 0.54 * sin(TAU * 2.0 * t) / (TAU * 2.0) - 0.30 * sin(TAU * t) / TAU;
    float pitch = 0.91;
    float rake = 0.56;
    float repeatCoord = (uv.x - 0.36 + rake * p.y) / pitch
                      + 0.035 * (seed - 0.5) - travel;
    float ribbonScale = pitch / length(vec2(1.0 / aspect, rake));
    float ribbonD = (fract(repeatCoord + 0.5) - 0.5) * ribbonScale;
    float ribbonW = min(0.027, 0.034 * ribbonScale);
    float ribbon = 1.0 - smoothstep(ribbonW - aa, ribbonW + aa, abs(ribbonD));

    // At alternate crossings a shallow fold withdraws beneath the pink cord.
    float under = mod(lane + 2.0, 2.0);
    float fold = 1.0 - smoothstep(radius, radius + 0.19 / warpScale, abs(across));
    float lift = 1.0 - under * fold;

    vec2 paperCell = floor(gl_FragCoord.xy);
    float grain = fract(52.9829189 * fract(dot(paperCell, vec2(0.06711056, 0.00583715))));
    vec3 floorColor = mix(vec3(0.515, 0.218, 0.166), vec3(0.645, 0.304, 0.230),
                          clamp(0.61 - 0.22 * uv.x + 0.17 * uv.y, 0.0, 1.0));
    floorColor += (grain - 0.5) * 0.022;
    float yarnShadow = 1.0 - smoothstep(radius, radius + 0.004,
                                        abs(across - 0.003));
    vec3 color = floorColor * (1.0 - 0.23 * yarnShadow);

    float roundness = sqrt(max(0.0, 1.0 - pow(min(abs(across) / radius, 1.0), 2.0)));
    float twist = sin(TAU * (p.y * 69.0 + across / radius * 0.67 + lane * 0.37));
    vec3 rose = mix(vec3(0.78, 0.455, 0.428), vec3(1.0, 0.823, 0.782),
                    roundness * (0.90 + 0.06 * twist));
    float ribbonShadow = 1.0 - smoothstep(ribbonW, ribbonW + 0.004,
                                          abs(ribbonD - 0.003));
    color = mix(color, rose, yarn);
    color *= 1.0 - 0.25 * ribbonShadow * lift * (1.0 - under * yarn);

    float selvedge = smoothstep(0.68, 0.96, -ribbonD / ribbonW);
    float rib = cos(TAU * ribbonD / ribbonW * 2.5);
    vec3 blue = mix(vec3(0.075, 0.283, 0.690), vec3(0.354, 0.617, 0.913),
                    0.17 + 0.52 * selvedge + 0.05 * rib);
    blue *= 0.66 + 0.34 * lift;
    color = mix(color, blue, ribbon * (1.0 - under * yarn));
    gl_FragColor = vec4(color, 1.0);
}