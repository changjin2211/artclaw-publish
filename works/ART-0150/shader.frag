#ifdef GL_ES
precision highp float;
#endif

uniform vec2 u_resolution;
uniform float u_time;
uniform float u_seed;

float segment(vec2 p, vec2 a, vec2 b) {
    vec2 edge = b - a;
    float t = clamp(dot(p - a, edge) / dot(edge, edge), 0.0, 1.0);
    return length(p - a - t * edge);
}

// The spine is vertical in object space. Positive z approaches the eye.
vec2 project(vec3 v) {
    return vec2(v.x + 0.14 * v.y, v.y - 0.31 * v.z)
           / (1.82 - v.z) + vec2(-0.035, 0.02);
}

void main() {
    float side = min(u_resolution.x, u_resolution.y);
    vec2 p = (gl_FragCoord.xy - 0.5 * u_resolution) / side;
    float phase = fract(6.0 * u_time);
    float tilt = 0.13 * sin(6.2831853 * u_seed);
    vec3 foot = vec3(0.0, -0.36, 0.0);
    vec3 head = vec3(0.0, 0.47, 0.0);
    vec2 a = project(foot);
    vec2 b = project(head);
    float d = segment(p, a, b);

    // The outer stacks frame the spread. Six leaves advance by one slot per loop.
    // At the seam one leaf settles flush left and its successor lifts from the right.
    for (int i = 0; i < 8; ++i) {
        float slot = float(i - 1);
        float lag = 0.68 * sin(2.7 * slot / 5.0 - 1.0);
        float progress = phase + lag * sin(6.2831853 * phase) / 6.2831853;
        float t = i == 0 ? 0.0 : (i == 7 ? 1.0 : (slot + 1.0 - progress) / 6.0);
        float angle = mix(-1.24, 1.40, t) + tilt;
        // Rotate about the spine at a fixed height in page coordinates.
        vec3 reach = 0.56 * vec3(sin(angle), 0.0, cos(angle));
        vec2 c = project(head + reach);
        vec2 e = project(foot + reach);
        d = min(d, min(segment(p, b, c), segment(p, c, e)));
        d = min(d, segment(p, e, a));
        if (i == 0 || i == 7) continue;
        // Each printed row keeps its height as the page turns.
        for (int j = 0; j < 16; ++j) {
            float row = float(j) / 15.0;
            float leafId = mod(slot + floor(6.0 * u_time), 6.0);
            float printLevel = (leafId + 1.0) / 6.0;
            float h = 0.24 + 0.37 * printLevel + row * 0.16;
            vec3 hinge = mix(foot, head, h);
            float inset = 0.33 + 0.21 * cos(3.14159 * row);
            vec2 start = project(hinge + inset * reach);
            vec2 end = project(hinge + 0.96 * reach);
            float visible = smoothstep(0.0,0.045,min(t,1.0-t));
            d = min(d, segment(p, start, end) + (0.12 + 1.3*(1.0-visible)) / side);
        }
    }

    vec2 grainCell = mod(floor(gl_FragCoord.xy), 251.0);
    float grain = fract(sin(dot(grainCell, vec2(12.9898, 78.233))) * 43758.5453);
    vec3 paper = vec3(0.944, 0.933, 0.903)
                 + 0.012 * (grain - 0.5) - 0.012 * min(dot(p,p), 1.0);
    float radius = max(0.00070, 0.52 / side);
    float ink = 1.0 - smoothstep(radius - 0.50 / side, radius + 0.50 / side, d);
    gl_FragColor = vec4(mix(paper, vec3(0.085, 0.081, 0.074), ink), 1.0);
}
