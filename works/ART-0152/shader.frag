precision highp float;

uniform vec2 u_resolution;
uniform float u_time;
uniform float u_seed;

const float TAU = 6.28318530718;
const int COUNT = 85;

float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

vec3 station(float i) {
    float k = mod(i,85.0);
    if (k < 0.5) return vec3(0.0000000,0.4090000,0.0680000);
    if (k < 1.5) return vec3(0.0814436,0.4056877,0.0800435);
    if (k < 2.5) return vec3(0.1623886,0.3957247,0.0917740);
    if (k < 3.5) return vec3(0.2423066,0.3790304,0.1028700);
    if (k < 4.5) return vec3(0.3206066,0.3554733,0.1129935);
    if (k < 5.5) return vec3(0.3965945,0.3248740,0.1217804);
    if (k < 6.5) return vec3(0.4694221,0.2870165,0.1288326);
    if (k < 7.5) return vec3(0.5380183,0.2416704,0.1337090);
    if (k < 8.5) return vec3(0.6009952,0.1886368,0.1359222);
    if (k < 9.5) return vec3(0.6565294,0.1278444,0.1349457);
    if (k < 10.5) return vec3(0.7022227,0.0595322,0.1302482);
    if (k < 11.5) return vec3(0.7350049,-0.0154159,0.1213881);
    if (k < 12.5) return vec3(0.7512468,-0.0949443,0.1082132);
    if (k < 13.5) return vec3(0.7474202,-0.1752457,0.0911844);
    if (k < 14.5) return vec3(0.7215503,-0.2507201,0.0716723);
    if (k < 15.5) return vec3(0.6747852,-0.3152627,0.0518308);
    if (k < 16.5) return vec3(0.6114378,-0.3644339,0.0338797);
    if (k < 17.5) return vec3(0.5371730,-0.3966165,0.0193562);
    if (k < 18.5) return vec3(0.4571089,-0.4124529,0.0089227);
    if (k < 19.5) return vec3(0.3750450,-0.4136698,0.0026042);
    if (k < 20.5) return vec3(0.2935402,-0.4022370,0.0000874);
    if (k < 21.5) return vec3(0.2142514,-0.3799764,0.0009223);
    if (k < 22.5) return vec3(0.1382454,-0.3484444,0.0046266);
    if (k < 23.5) return vec3(0.0662219,-0.3089276,0.0107327);
    if (k < 24.5) return vec3(-0.0013415,-0.2624812,0.0188024);
    if (k < 25.5) return vec3(-0.0640952,-0.2099729,0.0284307);
    if (k < 26.5) return vec3(-0.1217582,-0.1521247,0.0392406);
    if (k < 27.5) return vec3(-0.1740773,-0.0895478,0.0508775);
    if (k < 28.5) return vec3(-0.2208001,-0.0227743,0.0630013);
    if (k < 29.5) return vec3(-0.2616541,0.0477162,0.0752796);
    if (k < 30.5) return vec3(-0.2963286,0.1214718,0.0873792);
    if (k < 31.5) return vec3(-0.3244600,0.1980413,0.0989593);
    if (k < 32.5) return vec3(-0.3456187,0.2769444,0.1096629);
    if (k < 33.5) return vec3(-0.3592926,0.3576361,0.1191094);
    if (k < 34.5) return vec3(-0.3648769,0.4394579,0.1268871);
    if (k < 35.5) return vec3(-0.3616652,0.5215730,0.1325479);
    if (k < 36.5) return vec3(-0.3488531,0.6028749,0.1356061);
    if (k < 37.5) return vec3(-0.3255717,0.6818621,0.1355502);
    if (k < 38.5) return vec3(-0.2909765,0.7564754,0.1318772);
    if (k < 39.5) return vec3(-0.2444506,0.8239185,0.1241734);
    if (k < 40.5) return vec3(-0.1859897,0.8805471,0.1122696);
    if (k < 41.5) return vec3(-0.1167954,0.9220400,0.0964801);
    if (k < 42.5) return vec3(-0.0398811,0.9441620,0.0778461);
    if (k < 43.5) return vec3(0.0398811,0.9441620,0.0581539);
    if (k < 44.5) return vec3(0.1167954,0.9220400,0.0395199);
    if (k < 45.5) return vec3(0.1859897,0.8805471,0.0237304);
    if (k < 46.5) return vec3(0.2444506,0.8239185,0.0118266);
    if (k < 47.5) return vec3(0.2909765,0.7564754,0.0041228);
    if (k < 48.5) return vec3(0.3255717,0.6818621,0.0004498);
    if (k < 49.5) return vec3(0.3488531,0.6028749,0.0003939);
    if (k < 50.5) return vec3(0.3616652,0.5215730,0.0034521);
    if (k < 51.5) return vec3(0.3648769,0.4394579,0.0091129);
    if (k < 52.5) return vec3(0.3592926,0.3576361,0.0168906);
    if (k < 53.5) return vec3(0.3456187,0.2769444,0.0263371);
    if (k < 54.5) return vec3(0.3244600,0.1980413,0.0370407);
    if (k < 55.5) return vec3(0.2963286,0.1214718,0.0486208);
    if (k < 56.5) return vec3(0.2616541,0.0477162,0.0607204);
    if (k < 57.5) return vec3(0.2208001,-0.0227743,0.0729987);
    if (k < 58.5) return vec3(0.1740773,-0.0895478,0.0851225);
    if (k < 59.5) return vec3(0.1217582,-0.1521247,0.0967594);
    if (k < 60.5) return vec3(0.0640952,-0.2099729,0.1075693);
    if (k < 61.5) return vec3(0.0013415,-0.2624812,0.1171976);
    if (k < 62.5) return vec3(-0.0662219,-0.3089276,0.1252673);
    if (k < 63.5) return vec3(-0.1382454,-0.3484444,0.1313734);
    if (k < 64.5) return vec3(-0.2142514,-0.3799764,0.1350777);
    if (k < 65.5) return vec3(-0.2935402,-0.4022370,0.1359126);
    if (k < 66.5) return vec3(-0.3750450,-0.4136698,0.1333958);
    if (k < 67.5) return vec3(-0.4571089,-0.4124529,0.1270773);
    if (k < 68.5) return vec3(-0.5371730,-0.3966165,0.1166438);
    if (k < 69.5) return vec3(-0.6114378,-0.3644339,0.1021203);
    if (k < 70.5) return vec3(-0.6747852,-0.3152627,0.0841692);
    if (k < 71.5) return vec3(-0.7215503,-0.2507201,0.0643277);
    if (k < 72.5) return vec3(-0.7474202,-0.1752457,0.0448156);
    if (k < 73.5) return vec3(-0.7512468,-0.0949443,0.0277868);
    if (k < 74.5) return vec3(-0.7350049,-0.0154159,0.0146119);
    if (k < 75.5) return vec3(-0.7022227,0.0595322,0.0057518);
    if (k < 76.5) return vec3(-0.6565294,0.1278444,0.0010543);
    if (k < 77.5) return vec3(-0.6009952,0.1886368,0.0000778);
    if (k < 78.5) return vec3(-0.5380183,0.2416704,0.0022910);
    if (k < 79.5) return vec3(-0.4694221,0.2870165,0.0071674);
    if (k < 80.5) return vec3(-0.3965945,0.3248740,0.0142196);
    if (k < 81.5) return vec3(-0.3206066,0.3554733,0.0230065);
    if (k < 82.5) return vec3(-0.2423066,0.3790304,0.0331300);
    if (k < 83.5) return vec3(-0.1623886,0.3957247,0.0442260);
    return vec3(-0.0814436,0.4056877,0.0559565);
}

float pip(vec2 p, vec2 center, float aa) {
    return 1.0 - smoothstep(0.0058 - aa, 0.0072 + aa, length(p - center));
}

void main() {
    float unit = 1.74 / min(u_resolution.x, u_resolution.y);
    vec2 p = (gl_FragCoord.xy - 0.5 * u_resolution) * unit;
    p.y += 0.245;
    vec2 lean = vec2(-0.055, 0.065);
    vec3 ray = vec3(lean, -1.0);
    vec3 origin = vec3(p - lean * 0.4, 0.4);
    vec3 light = normalize(vec3(-0.55, 0.38, 0.85));
    float grain = hash(gl_FragCoord.xy + mod(u_seed, 251.0));
    vec3 floorColor = vec3(.353,.510,.702);
    float shadow = 0.0;
    float nearest = 1.0;
    vec3 tileColor = floorColor;
    float seed = fract(u_seed * 0.618034);

    for (int i = 0; i < COUNT; ++i) {
        float index = float(i);
        vec3 base = station(index);
        vec2 foot = base.xy;
        vec2 delta = p - foot;
        if (dot(delta, delta) > 0.022) continue;

        vec2 stride = station(index + 1.0).xy - foot;
        vec2 along = normalize(stride);
        vec2 across = vec2(along.y, -along.x);
        float clock = fract(u_time);
        // Linger on the first bend, then reach the same end before the loop reset.
        float phase = clock < 0.965 ? clock : 0.0;
        float front = 0.0 + 87.0 * min(phase / 0.93, 1.0);
        float age = front - index;
        float height = 0.106 + 0.006 * sin(TAU*u_seed);
        // The incoming top edge reaches the next face after one station interval.
        float impact = asin(clamp((length(stride) - 0.003) / height, 0.0, 0.99));
        float swing = clamp(age, 0.0, 1.0);
        float angle = mix(0.025, impact, swing * swing);
        angle = mix(angle, 1.445, smoothstep(1.0, 1.85, age));
        float s = sin(angle);
        float c = cos(angle);
        vec3 widthAxis = vec3(across, 0.0);
        vec3 longAxis = vec3(along * s, c);
        vec3 faceAxis = vec3(-along * c, s);
        float halfWidth = height * 0.31;
        vec3 halfSize = vec3(halfWidth, 0.5 * height, 0.003);
        vec3 center = vec3(foot, base.z + 0.003) + longAxis * halfSize.y;

        // Project every tile along one light direction. Lift softens its lightOffset shadow.
        vec2 lightOffset = vec2(0.19, -0.14);
        vec2 shadowEnd = height * (along * s + lightOffset * c);
        vec2 offset = delta - base.z * lightOffset;
        float f = clamp(dot(offset, shadowEnd) / max(dot(shadowEnd, shadowEnd), 0.00001), 0.0, 1.0);
        float lift = clamp((base.z + height*c*f)/0.22,0.0,1.0);
        float dist = length(offset - f * shadowEnd);
        float softness = mix(0.006,0.031,lift);
        float footprint = 1.0-smoothstep(halfWidth*0.65-softness,halfWidth*0.65+softness,dist);
        shadow = max(shadow,footprint*mix(0.50,0.16,lift));

        vec3 rel = origin - center;
        vec3 ro = vec3(dot(rel, widthAxis), dot(rel, longAxis), dot(rel, faceAxis));
        vec3 rd = vec3(dot(ray, widthAxis), dot(ray, longAxis), dot(ray, faceAxis));
        vec3 inv = mix(vec3(-1.0), vec3(1.0), step(vec3(0.0), rd)) / max(abs(rd), vec3(0.00001));
        vec3 a = (-halfSize - ro) * inv;
        vec3 b = ( halfSize - ro) * inv;
        vec3 entry = min(a, b);
        vec3 leave = max(a, b);
        float hit = max(entry.x, max(entry.y, entry.z));
        if (hit > min(leave.x, min(leave.y, leave.z)) || hit >= nearest) continue;
        nearest = hit;
        vec3 q = ro + rd * hit;
        vec3 n = vec3(0.0);
        if (entry.x >= max(entry.y, entry.z)) n.x = sign(q.x);
        else if (entry.y >= entry.z) n.y = sign(q.y);
        else n.z = sign(q.z);

        vec3 bevel = sign(q) * max(abs(q) - halfSize + vec3(0.0014), vec3(0.0));
        vec3 localNormal = normalize(n + 0.65 * bevel / 0.0014);
        vec3 normal = widthAxis * localNormal.x + longAxis * localNormal.y + faceAxis * localNormal.z;
        float diffuse = max(dot(normal, light), 0.0);
        float variation = hash(vec2(float(i), seed)) * 0.045;
        vec3 ivory = vec3(.992,.831,.741) - variation;
        vec3 enamel = n.y > 0.5 ? vec3(.922,.325,.141) : ivory;
        // Paint the footward half of the broad face. Its extent is fixed on the tile.
        if (n.z > 0.5) {
            float creamHalf = smoothstep(-unit, unit, q.y);
            enamel = mix(vec3(.922,.325,.141), ivory, creamHalf);
        }
        tileColor = enamel * (0.68 + 0.32 * diffuse) * (0.81 + 0.19 * smoothstep(0.014,0.11,base.z));
        if (n.z > 0.5) {
            float aa = min(0.0026, unit * 0.58 / max(0.22, abs(rd.z)));
            vec2 mark = vec2(halfWidth * 0.36, height * 0.235);
            float ink = max(pip(q.xy, mark, aa), pip(q.xy, -mark, aa));
            float score = 1.0 - smoothstep(0.00025, 0.00055 + aa, abs(q.y));
            tileColor *= 1.0 - 0.27 * score * s;
            tileColor = mix(tileColor, vec3(0.085, 0.061, 0.078), ink * smoothstep(0.12, 0.62, s));
        }
    }

    vec3 color = nearest < 1.0 ? tileColor : mix(floorColor, vec3(0.190,0.328,0.510), shadow);
    float reveal = 1.0 - smoothstep(0.93, 0.965, fract(u_time)) + smoothstep(0.965, 1.0, fract(u_time));
    color = mix(floorColor, color, reveal);
    gl_FragColor = vec4(color + (grain - 0.5) * 0.009, 1.0);
}