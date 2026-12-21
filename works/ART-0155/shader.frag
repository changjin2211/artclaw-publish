precision highp float;

uniform vec2 u_resolution;
uniform float u_time;
uniform float u_seed;

const float TAU = 6.28318530718;

float stroke(vec2 p, vec2 a, vec2 b, float r, float aa) {
    vec2 v = b - a;
    float h = clamp(dot(p - a, v) / dot(v, v), 0.0, 1.0);
    return 1.0 - smoothstep(r - aa, r + aa, length(p - a - h * v));
}

float disc(vec2 p, vec2 c, float r, float aa) {
    return 1.0 - smoothstep(r - aa, r + aa, length(p - c));
}

// Equal angular slots around the drum, assigned to shuffled tines.
float slotForTine(int tine) {
    if (tine == 0) return 2.0;
    if (tine == 1) return 6.0;
    if (tine == 2) return 8.0;
    if (tine == 3) return 1.0;
    if (tine == 4) return 9.0;
    if (tine == 5) return 4.0;
    if (tine == 6) return 10.0;
    if (tine == 7) return 3.0;
    if (tine == 8) return 0.0;
    if (tine == 9) return 7.0;
    return 5.0;
}

void main() {
    float scale = min(u_resolution.x, u_resolution.y);
    vec2 p = (gl_FragCoord.xy - 0.5 * u_resolution) / scale;
    float aa = 0.85 / scale;
    float seed = fract(sin(mod(u_seed, 751.0) + 2.4) * 971.37);
    vec3 ink = vec3(21.0, 33.0, 52.0) / 255.0;
    vec3 ivory = vec3(249.0, 232.0, 191.0) / 255.0;
    vec3 coral = vec3(248.0, 113.0, 93.0) / 255.0;
    vec3 col = ink * (0.78 + 0.22 * exp(-3.8 * dot(p,p)));

    float y = (p.y + 0.302) / 0.092;
    float face = sqrt(max(0.0, 1.0 - y * y));
    float body = (1.0 - smoothstep(0.452 - aa, 0.452 + aa, abs(p.x)))
               * (1.0 - smoothstep(0.092 - aa, 0.092 + aa, abs(p.y + 0.302)));
    float latitude = asin(clamp(y, -1.0, 1.0));
    float engraving = pow(0.5 + 0.5 * cos(15.0 * (latitude - TAU * u_time)
                                      - 5.0 * p.x), 12.0);
    vec3 teal = vec3(43.0, 170.0, 160.0) / 255.0;
    vec3 drum = mix(mix(ink, teal, 0.32) * 0.64, teal * 0.84,
                      face * (0.65 + 0.34 * y));
    drum += teal * 0.075 * engraving * face;
    col = mix(col, drum, body);
    col = mix(col, teal * 0.74, body * smoothstep(0.432, 0.435, abs(p.x)));

    for (int i = 0; i < 11; ++i) {
        float n = float(i) - 5.0;
        float x = n * 0.077;
        float slot = slotForTine(i);
        float tip = -0.197 + 0.025 * abs(n)
                  + 0.019 * abs(sin(n * (2.15 + 0.12 * seed)));
        // Fixed shaft coordinate and angular offset for each radial pin.
        float angle = TAU * (u_time - slot / 11.0 + 0.25);
        float cy = -0.302;
        float drumR = 0.092;
        float headR = tip - cy + 0.026;
        vec2 root = vec2(x, cy + drumR * sin(angle));
        vec2 head = vec2(x, cy + headR * sin(angle));
        float rim = cy + drumR;
        if (cos(angle) < 0.0) root.y = max(root.y, rim);
        if (cos(angle) >= 0.0 || head.y > rim) {
            vec3 pinIvory = ivory * mix(0.52, 1.0, smoothstep(cy - drumR, rim, head.y));
            col = mix(col, pinIvory * 0.79,
                      stroke(p, root, head + vec2(0.0,0.00001), 0.0045, aa));
            col = mix(col, pinIvory, disc(p, head, 0.0058, aa));
        }
        float rise = max(head.y - tip, 0.0);
        float releaseAngle = 3.14159265 - asin((tip-cy)/headR);
        float elapsed = mod(angle-releaseAngle,TAU)/TAU;
        float ring = -0.019*sin(TAU*8.0*elapsed)*exp(-24.0*elapsed)
                     *(1.0-smoothstep(0.22,0.28,elapsed));
        float deflection = rise + ring;
        float top = 0.328;
        float count = floor((top-tip)/0.031+0.5);
        float pitch = (top-tip-deflection)/count;
        float k = clamp(floor((top-p.y)/pitch),0.0,count-1.0);
        float depth = (k+0.5)/count;
        float bow = 0.80*deflection*sin(3.14159265*depth);
        vec2 mid = vec2(x+bow,top-(k+0.5)*pitch);
        vec2 stem = vec2(-0.80*deflection*cos(3.14159265*depth)*1.27/count,0.405*pitch);
        col = mix(col,ivory*(0.82+0.18*depth),stroke(p,mid-stem,mid+stem,0.0026,aa));
        vec2 bead = vec2(x,tip+deflection);
        col = mix(col, coral, disc(p, bead, 0.0108, aa));
        col = mix(col, mix(coral,vec3(1.0),0.34),
                  disc(p, bead + vec2(-0.0024, 0.0031), 0.0036, aa));
    }

    col = mix(col, ivory * 0.78,
              stroke(p, vec2(-0.409, 0.331), vec2(0.409, 0.331), 0.006, aa));
    gl_FragColor = vec4(col, 1.0);
}