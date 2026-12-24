// One decorative surface per canvas. Call draw() from the host's own timeline.
function mountLiquidGlass(canvas, { view = [1920, 1080], maxDpr = 2, fitCapsule = false, badgeMask = null } = {}) {
  const vertex = `#version 300 es
    uniform vec2 viewport;
    out vec2 pos;
    void main() {
      vec2 uv = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
      gl_Position = vec4(uv * 2. - 1., 0., 1.);
      pos = (uv - .5) * viewport * vec2(1., -1.);
    }`;
  const fragment = `#version 300 es
    precision highp float;
    in vec2 pos;
    out vec4 outColor;
    uniform vec2 size, axis;
    uniform vec3 tug, sky, blue;
    uniform sampler2D mark;
    uniform float markOpacity;
    uniform float badge, petals, tint, rotation, blur, flare, frost, drift, rim, glint, fill, shadow;

    float g(float x) { return exp(-x*x); }
    float stripe(float d, float center, float width) { return g((d-center)/width); }
    float pool(vec2 uv, vec2 center, vec2 spread) {
      vec2 v = (uv-center)/spread;
      return exp(-dot(v,v));
    }

    // Return the nearest exposed boundary and the boundary along the ray.
    vec2 flower(vec2 uv) {
      float r = length(uv);
      float theta = atan(uv.y, uv.x + 1e-6) - rotation;
      float a = abs(theta - round(theta/1.04719755)*1.04719755);
      vec2 ray = vec2(cos(a),sin(a));
      const float k = .514, radius = .486;
      vec2 v = r*ray - vec2(k,0.);
      float extent = k*ray.x + sqrt(radius*radius - k*k*ray.y*ray.y);
      const vec2 joinDir = vec2(.8660254,.5);
      const vec2 valley = joinDir * (k*.8660254 + sqrt(radius*radius - .25*k*k));
      vec2 end = valley - vec2(k,0.);
      float edge = v.y*end.x > v.x*end.y ? length(r*ray-valley) : radius-length(v);
      return vec2(edge,extent-r);
    }

    vec4 clearCoat(vec2 uv, vec2 n, float d, float px) {
      float side = abs(n.x), lower = smoothstep(-.3,.8,n.y);
      float corner = max(0.,2.*n.x*n.y);
      float bias = .5 + .5*uv.x*n.y;
      float band = 6.5*stripe(uv.y,.39,.27) + 3.*stripe(uv.y,-.8,.29);
      float wide = stripe(d,22.,20.)*(1.+9.*rim+5.*corner+2.*lower);
      float highlight = stripe(d,4.,3.4+2.*blur)*(8.+8.*bias+11.*corner+4.*lower)*(1.-.65*side);
      highlight += 12.*corner*(.45+lower)*g(d/17.);
      float seam = stripe(d,3.,1.25+.36*px)*(8.+20.*bias+66.*corner);
      vec3 wall = vec3(30,30,26)*(.16+.74*side)*g(d/2.2)
                + vec3(11,10,7)*side*(1.-corner)*g(d/15.);
      float light = 1.45*wide + 2.3*highlight + seam;
      vec3 rgb = max(vec3(0.),vec3(24,25,26)+light-band-.55*wall);
      float loss = max(0.,10.+band+wall.g-wide-highlight);
      return vec4(rgb,loss+max(rgb.r,max(rgb.g,rgb.b)))/255.;
    }

    vec3 enamel(vec2 uv, vec2 dist, float px) {
      float d = mix(dist.x,dist.y,.68*petals);
      vec2 ray = uv/max(length(uv),.001);
      float top = 1.-smoothstep(-.72,.55,uv.y);
      float flank = smoothstep(.1,.72,abs(uv.x));
      vec3 base = mix(blue,sky,.82*top);
      base += (sky-blue)*.36*pool(uv,vec2(.29,-.17),vec2(.27,.36));
      base += vec3(-4,15,3)*pool(uv,vec2(-.06),vec2(.64,.41));
      base += vec3(6.,33.-30.*top,8.)*flank;
      base += vec3(40,4,5)*pool(uv,vec2(-.63,-.18),vec2(.18,.64));
      base -= vec3(6,18,0)*pool(uv,vec2(-.37,-.16),vec2(.28));
      base += vec3(14,9,2)*pool(uv,vec2(-.47,.45),vec2(.27));
      base += vec3(15,5,2)*smoothstep(.38,.82,-uv.y);
      base += vec3(61,6,6)*drift*pool(uv,vec2(-.24,-.28),vec2(.32));
      base += vec3(46,-29,-4)*max(drift,.72*flare)*pool(uv,vec2(.22,.43),vec2(.16));
      base += vec3(0,20,6)*fill*pool(uv,vec2(0),vec2(.7));

      float facing = dot(ray,axis);
      float sweep = smoothstep(.49,.94,max(facing,-facing*smoothstep(.19,.85,axis.x)));
      float power = flare*(sweep+.64*fill+.1);
      float lip = stripe(d,26.,27.), haze = stripe(d,27.,53.);
      float spark = power*stripe(d,25.,18.)*smoothstep(8.,19.,dist.x);
      float halo = power*stripe(d,43.,58.)*smoothstep(8.,18.,dist.x);
      base = mix(base,vec3(237,244,255),clamp(.33*lip+.21*haze-.025*ray.y,0.,1.));
      base += vec3(4,3,4)*haze + vec3(69,42,19)*spark + vec3(42,27,12)*halo;

      vec2 coldAxis = normalize(vec2(-.9+.01*glint,.44-.9*glint));
      vec3 ice = mix(mix(vec3(184,179,187),vec3(217,203,215),top),mix(blue,sky,top),.3);
      ice += vec3(10,13,6)*smoothstep(.13,.72,abs(uv.x));
      ice += vec3(3,11,4)*pool(uv,vec2(.22,-.17),vec2(.36));
      ice = mix(ice,vec3(237,245,255),.39*lip+.16*haze);
      ice += vec3(17,16,13)*haze*smoothstep(.54,1.,dot(ray,coldAxis)) + vec3(42,35,29)*spark;
      vec3 c = mix(base,ice,frost);
      float edge = 4.6-1.3*abs(ray.y), soft = max(.6,.42*px)+1.6*blur;
      vec3 side = mix(vec3(108,133,187),vec3(198,208,231),pow(abs(ray.y),1.5));
      c -= vec3(6,11,10)*stripe(dist.x,9.,4.);
      c = mix(c,vec3(232,249,255),.77*stripe(dist.x,edge+1.35,1.68+.42*soft));
      return mix(mix(side,vec3(215,221,234),.45*frost),c,smoothstep(edge-soft,edge+soft,dist.x));
    }

    void main() {
      float pixelSize = fwidth(pos.x);
      float px = max(.6,1.15*pixelSize) + 4.*blur;
      vec2 q = pos/size;
      float weight = smoothstep(0.,.58,dot(q,tug.xy))*g(dot(q,vec2(-tug.y,tug.x))/.52);
      vec2 p = pos - weight*tug.z*tug.xy*size;
      float span = max(size.x-size.y,0.);
      vec2 cap = p-vec2(clamp(p.x,-span,span),0.);
      float shade = mix(.111*pool(cap,vec2(0,27),vec2(120)),
                        .073*pool(p,vec2(0),vec2(300)),smoothstep(83.,244.,size.y));
      outColor = vec4(0,0,0,shade*shadow);
      if (any(greaterThan(abs(p),size+px))) return;
      vec2 uv = p/size;
      vec2 dist = vec2(size.y-length(cap));
      if (petals > 0.) dist = mix(dist,flower(uv)*size.y,vec2(petals,1.));
      float coverage = smoothstep(-.55*px,.55*px,dist.x);
      if (coverage <= 0.) return;
      vec4 surface = vec4(0.);
      if (tint < 1.) surface = clearCoat(uv,cap/max(.001,length(cap)),dist.x,px);
      if (tint > 0.) {
        vec3 color = enamel(uv,dist,px);
        if (badge != 0.) {
          // Sample in the same warped coordinates as the glass, up to its outer edge.
          float luma = dot(color,vec3(.2126,.7152,.0722))/255.;
          float edge = 1.-smoothstep(15.,95.,dist.x);
          float sheen = mix(.22,1.,edge)*pow(clamp(luma,0.,1.),4.);
          float ink = 0.;
          if (markOpacity > 0.) {
            float lod = log2(pixelSize*float(textureSize(mark,0).x)/(2.*size.x));
            ink = markOpacity*textureLod(mark,uv*.5+.5,lod).a;
          }
          vec3 graphite = mix(vec3(16,19,25),vec3(224,234,248),sheen);
          graphite += vec3(14,15,17)*(1.-smoothstep(-.85,.5,uv.y));
          float bevel = smoothstep(1.,9.,dist.x);
          vec3 pearl = mix(vec3(188,197,209),vec3(252,253,255),clamp(luma*.9+sheen*.45,0.,1.));
          pearl = mix(vec3(148,158,173)+55.*luma,pearl,bevel);
          color = mix(graphite,pearl,badge < 0. ? 1.-ink : ink);
        }
        surface = mix(surface,vec4(color/255.,1.),tint);
        surface.rgb -= surface.a*blur*(15./255.)*smoothstep(0.,45.,dist.x)*smoothstep(0.,.28,tint);
      }
      float grain = fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5;
      surface.rgb = clamp(surface.rgb+grain/255.,0.,surface.a);
      outColor = mix(outColor,surface,coverage);
    }`;

  if (view.length !== 2 || ![...view,maxDpr].every(x => Number.isFinite(x) && x > 0))
    throw new RangeError('Check view size and maxDpr');
  const gl = canvas.getContext('webgl2', {
    alpha: true, premultipliedAlpha: true, depth: false, antialias: false, powerPreference: 'low-power'
  });
  if (!gl) return null;
  let program, uniforms, texture, state = {}, halfWidth = 556;
  const smooth = (a, b, x) => {
    const t = Math.min(1, Math.max(0, (x-a)/(b-a)));
    return t*t*(3-2*t);
  };
  function draw(next = {}) {
    state = next;
    if (!program || gl.isContextLost()) return;
    const { badge = null, morph = 0, angle = 13.2, light = 52, pull = 0, direction = -25,
      flare = 0, frost = 0, drift = 0, rim = 0, glint = 0, fill = 0, shadow = fitCapsule ? 0 : 1,
      sky = [84,223,255], blue = [50,133,248] } = state;
    const rad = Math.PI/180;
    const open = smooth(.04,.85,morph);
    const petals = badge ? 0 : smooth(.33,.71,morph), tint = smooth(.33,.625,morph);
    const blur = smooth(.08,.375,morph)*(1-smooth(.375,.67,morph));
    const width = halfWidth + (251-halfWidth)*open, height = 83.35 + 167.65*smooth(.1,.65,morph);
    gl.useProgram(program);
    gl.uniform2f(uniforms.size, width, height);
    gl.uniform2f(uniforms.axis, Math.cos(light*rad), Math.sin(light*rad));
    gl.uniform3f(uniforms.tug, Math.cos(direction*rad), Math.sin(direction*rad), pull);
    gl.uniform3fv(uniforms.sky, sky);
    gl.uniform3fv(uniforms.blue, blue);
    const values = { markOpacity: badgeMask ? smooth(.58,.85,morph) : 0,
      badge: badge === "light" ? -1 : Number(Boolean(badge)), petals, tint, blur, rotation: angle*rad, flare, drift, rim, glint, fill, shadow,
      frost: Math.max(frost, 1-smooth(.395,.585,morph)) };
    for (const [key,value] of Object.entries(values)) gl.uniform1f(uniforms[key],value);
    gl.drawArrays(gl.TRIANGLES,0,3);
  }

  function resize() {
    const { width: w, height: h } = canvas.getBoundingClientRect();
    if (!program) return;
    if (!w || !h || (fitCapsule && w < h)) {
      delete canvas.dataset.ready;
      return;
    }
    const ratio = Math.min(devicePixelRatio, maxDpr, 2880/Math.max(w,h));
    canvas.width = Math.max(1,Math.round(w*ratio));
    canvas.height = Math.max(1,Math.round(h*ratio));
    const scale = fitCapsule ? 166.7/h : Math.max(view[0]/w,view[1]/h);
    if (fitCapsule) halfWidth = w*scale/2;
    gl.viewport(0,0,canvas.width,canvas.height);
    gl.useProgram(program);
    gl.uniform2f(uniforms.viewport,w*scale,h*scale);
    draw(state);
    canvas.dataset.ready = '';
  }

  function init() {
    program = gl.createProgram();
    if (!program) return;
    try {
      for (const [type,src] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]) {
        const shader = gl.createShader(type);
        if (!shader) throw Error('WebGL shader unavailable');
        gl.shaderSource(shader,src);
        gl.compileShader(shader);
        gl.attachShader(program,shader);
        gl.deleteShader(shader);
        if (!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
      }
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
      if (badgeMask) {
        texture = gl.createTexture();
        if (!texture) throw Error('WebGL mask unavailable');
        gl.bindTexture(gl.TEXTURE_2D,texture);
        gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,badgeMask);
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
        gl.generateMipmap(gl.TEXTURE_2D);
      }
      uniforms = {};
      for (let i=0; i<gl.getProgramParameter(program,gl.ACTIVE_UNIFORMS); i++) {
        const name = gl.getActiveUniform(program,i).name;
        uniforms[name] = gl.getUniformLocation(program,name);
      }
      resize();
    } catch (error) {
      console.warn(error);
      if (texture) gl.deleteTexture(texture);
      gl.deleteProgram(program);
      program = null;
    }
  }
  function lost(event) {
    event.preventDefault();
    texture = null;
    program = null;
    delete canvas.dataset.ready;
  }
  init();
  if (!program) return null;
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  canvas.addEventListener('webglcontextlost',lost);
  canvas.addEventListener('webglcontextrestored',init);
  return { draw, dispose() {
    observer.disconnect();
    canvas.removeEventListener('webglcontextlost',lost);
    canvas.removeEventListener('webglcontextrestored',init);
    if (texture) gl.deleteTexture(texture);
    if (program) gl.deleteProgram(program);
    program = null;
    delete canvas.dataset.ready;
  }};
}
