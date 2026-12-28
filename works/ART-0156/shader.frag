precision highp float; uniform vec2 u_resolution; uniform float u_time; uniform float u_seed;
float starMask(vec2 p, float radius, float aa) {
    const vec2 n = vec2(0.8090169944, -0.5877852523);
    const vec2 m = vec2(-0.8090169944, -0.5877852523);
    p.x = abs(p.x);
    p -= 2.0 * max(dot(p, n), 0.0) * n;
    p -= 2.0 * max(dot(p, m), 0.0) * m;
    p.x = abs(p.x);
    p.y -= radius;

    const vec2 tangent = vec2(0.3090169944, -0.9510565163);
    float side = dot(p, vec2(-tangent.y, tangent.x));
    if (aa <= 0.0) return step(side, 0.0);

    float along = clamp(dot(p, tangent), 0.0, 0.7265425280 * radius);
    float d = sign(side) * length(p - along * tangent);
    return 1.0 - smoothstep(-aa, aa, d);
}
const float TAU = 6.28318530718;
float hash(vec2 p){
    return fract(sin(dot(p,vec2(71.19,38.93)))*4375.13);
}
float disc(vec2 p,float radius,float aa){
    return 1.0-smoothstep(radius-aa,radius+aa,length(p));
}
float sparkle(vec2 p,float r){
    vec2 q=abs(p)/r;
    return max(0.0,1.0-length(q)-10.0*q.x*q.y);
}
void main(){
    float aa=1.0/u_resolution.y;
    vec2 p=(gl_FragCoord.xy-0.5*u_resolution)/u_resolution.y;
    float t=fract(u_time+0.685);
    float head=min(1.0,t/0.40);
    float tail=max(0.0,(t-0.75)/0.25);
    vec3 sky=vec3(0.0196,0.0706,0.1882);
    vec3 gold=vec3(0.953,0.635,0.341);
    vec3 light=vec3(1.0,0.934,0.694);
    vec3 col=sky+vec3(0.016,0.086,0.090)*exp(-6.5*dot(p,p));
    for(int layer=0;layer<4;layer++){
        float l=mod(float(layer),2.0);
        float drift=fract(t+0.5*floor(float(layer)/2.0));
        vec2 q=p*(10.0+5.0*l)+vec2(0.27*sin(TAU*t+8.0*p.y),drift*(2.0+l));
        vec2 cell=floor(q);
        cell.y+=floor(float(layer)/2.0)*23.0;
        float h=hash(cell+u_seed+11.0*l);
        vec2 snow=fract(q)-0.12-0.76*vec2(h,hash(cell+3.9));
        float flake=disc(snow,0.014+0.022*h,0.010);
        col+=light*flake*(0.24+0.48*h)*step(0.49,h)*pow(abs(sin(3.14159265*drift)),2.0);
    }
    float radius=max(0.016,(0.342-p.y)*0.482);
    float x=clamp(p.x/radius,-1.0,1.0);
    float edge=1.0-smoothstep(radius-aa,radius+aa,abs(p.x));
    float theta=asin(x);
    float offset=0.125+0.12*u_seed;
    float turns=5.75;
    for(int side=0;side<2;side++){
        float front=float(side);
        float a=mix(3.14159265-theta,theta,front);
        float z=cos(a);
        float at=a/TAU+offset;
        float drop=0.040*z*(0.40+radius*2.0);
        float y=(p.y+0.345+drop)/0.113;
        float u=(floor(y-at+0.5)+at)/turns;
        float v=(y-u*turns)*0.113;
        float w=0.014+0.028*(1.0-clamp(u,0.0,1.0));
        float showing=smoothstep(tail-0.0015,tail+0.0015,u)*(1.0-smoothstep(head-0.0015,head+0.0015,u));
        float mask=edge*showing*(1.0-smoothstep(w-aa,w+aa,abs(v)));
        float shine=0.5+0.5*cos(3.8*a+0.6+u*4.0);
        vec3 silk=mix(vec3(0.0,0.21,0.205),vec3(0.018,0.53,0.416),0.34+0.44*shine+0.19*v/w);
        silk+=vec3(0.04,0.08,0.065)*pow(shine,10.0);
        float seam=1.0-smoothstep(0.0013,0.0013+aa,abs(abs(v)-w+0.0032));
        float thread=1.0-smoothstep(0.0003,0.0003+aa,abs(v+w-0.009));
        vec3 band=mix(silk,mix(gold,light,shine),max(seam,0.7*thread));
        col=mix(col,band*(0.54+0.46*front),mask);
    }
    // The six visible arcs have room for 7, 6, 5, 4, 3 and 2 details.
    // Stagger red accents across adjacent turns, then jitter in projected space.
    for(int i=0;i<27;i++){
        float k=float(i);
        float row=floor(7.5-sqrt(56.25-2.0*k));
        float n=7.0-row;
        float j=k-0.5*row*(15.0-row);
        float h=hash(vec2(k,0.37+u_seed));
        float flip=step(0.5,hash(vec2(5.0,u_seed)));
        float slot=mix(j,n-1.0-j,flip);
        bool berry;
        float shift=0.0;
        if(row==0.0){
            berry=(slot==0.0 || slot==2.0 || slot==5.0);
            shift=0.23-0.035*slot;
        }else if(row==1.0){
            berry=(slot==1.0 || slot==3.0);
            shift=0.10;
        }else if(row==2.0){
            berry=(slot==0.0 || slot==2.0 || slot==4.0);
            shift=0.01+0.012*slot;
        }else if(row==3.0){
            berry=(slot==1.0 || slot==3.0);
            shift=-0.22;
        }else if(row==4.0){
            berry=(slot==1.0);
            shift=0.14;
        }else{
            berry=(slot==0.0);
        }
        float jitter=(0.47-0.042*row)*(hash(vec2(k+u_seed,4.0))-0.5);
        float f=(j+0.5+jitter+shift*(1.0-2.0*flip))/n;
        float left=row==0.0 ? -sin(TAU*offset-0.055) : -0.96;
        float bound=0.85-0.215*smoothstep(2.0,5.0,row);
        float a=asin(clamp(mix(left,0.98,f),max(left+0.075,-bound),bound));
        float u=(row+offset+a/TAU)/turns;
        float y=0.113*turns*u-0.345;
        float drop=0.040*cos(a);
        y=(y-drop*(0.40+0.964*0.342))/(1.0-0.964*drop);
        vec2 q=p-vec2(sin(a)*0.482*(0.342-y),y);
        if(dot(q,q)>0.008 || u<0.0 || u>1.0) continue;
        float show=smoothstep(u,u+0.010,head)*(1.0-smoothstep(max(0.0,u-0.010),u,tail));
        float size=(0.93+0.14*h)*(1.0-0.52*u);
        float w=0.042-0.028*u;
        float raise=hash(vec2(k,18.0+u_seed));
        if(berry){
            float r=min(0.021*size*(0.96+0.08*hash(vec2(k,7.0+u_seed))),0.59*w);
            q.y+=min(w*(0.06+0.20*raise),max(0.0,w-0.007-r*1.04));
            vec2 b=q/r;
            vec3 red=mix(vec3(0.40,0.045,0.11),vec3(0.98,0.24,0.18),clamp(0.55+0.53*b.y-0.24*b.x,0.0,1.0));
            red+=vec3(0.68,0.48,0.32)*disc(b-vec2(-0.32,0.44),0.18,0.10);
            col=mix(col,gold,show*disc(q-vec2(0.0,r),0.006*size,aa));
            col=mix(col,red,show*disc(q,r,aa));
        }else{
            q.y-=w*(0.02+0.21*raise);
            size*=0.76+0.35*hash(vec2(k+u_seed,15.0));
            float ignite=0.365+0.077*h;
            float lit=show*smoothstep(ignite,ignite+0.027,t);
            col+=gold*lit*0.56*exp(-length(q)*68.0/size);
            col=mix(col,mix(gold*0.87,light,lit),show*disc(q,0.008*size,aa));
            col+=lit*light*sparkle(q,0.028*size);
        }
    }
    vec2 crown=p-vec2(0.0,0.346);
    // The star blooms as the last light comes on, just after the ribbon closes.
    float on=smoothstep(0.46,0.49,t)*(1.0-smoothstep(0.94,1.0,t));
    col+=on*gold*0.66*exp(-length(crown)*18.0);
    col=mix(col,mix(gold,light,smoothstep(-0.03,0.04,crown.y)),starMask(crown,0.059,aa)*on);
    col+=light*on*sparkle(crown,0.098)*0.55;
    col+=(hash(gl_FragCoord.xy)-0.5)*0.022;
    gl_FragColor=vec4(col,1.0);
}
