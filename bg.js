/* Background: slow satin-like folds in black and violet (WebGL), lit from one side */
(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var c = document.createElement('canvas');
  c.className = 'bg-canvas';
  c.setAttribute('aria-hidden', 'true');
  document.body.insertBefore(c, document.body.firstChild);
  var gl = c.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
  if (!gl) { document.documentElement.classList.add('no-gl'); return; }

  var VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  var FS = [
    '#ifdef GL_FRAGMENT_PRECISION_HIGH', 'precision highp float;', '#else', 'precision mediump float;', '#endif',
    'uniform vec2 uRes;uniform float uTime;uniform vec2 uMouse;',
    'float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}',
    'float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);',
    ' return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}',
    'float fbm(vec2 p){float v=0.,a=.5;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<3;i++){v+=a*noise(p);p=m*p;a*=.5;}return v;}',
    'float height(vec2 p,float t){',
    ' vec2 q=vec2(fbm(p+vec2(0.,t*.05)),fbm(p+vec2(5.2,1.3)-t*.04));',
    ' return fbm(p+1.7*q+vec2(t*.03,0.));}',
    'void main(){',
    ' vec2 uv=gl_FragCoord.xy/uRes;',
    ' vec2 p=(gl_FragCoord.xy-.5*uRes)/uRes.y*1.15+(uMouse-.5)*.12;',
    ' float t=uTime,e=.01;',
    ' float h=height(p,t);',
    ' float hx=(height(p+vec2(e,0.),t)-h)/e;',
    ' float hy=(height(p+vec2(0.,e),t)-h)/e;',
    ' vec3 n=normalize(vec3(-hx*1.1,-hy*1.1,1.));',
    ' vec3 L=normalize(vec3(-.55,.65,.6));',
    ' vec3 H=normalize(L+vec3(0.,0.,1.));',
    ' float diff=max(dot(n,L),0.);',
    ' float spec=pow(max(dot(n,H),0.),45.);',
    ' vec3 col=vec3(.022,.016,.04);',
    ' col+=vec3(.26,.10,.52)*pow(diff,2.5)*.26;',
    ' col+=vec3(.62,.42,1.)*spec*.13;',
    ' float v=smoothstep(1.2,.2,length(uv-vec2(.55,.5))*1.2);',
    ' col*=mix(.45,1.,v);',
    ' gl_FragColor=vec4(col,1.);}'
  ].join('\n');

  function sh(type, src) {
    var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; }
    return s;
  }
  var vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS);
  if (!vs || !fs) { document.documentElement.classList.add('no-gl'); return; }
  var prog = gl.createProgram();
  gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog); gl.useProgram(prog);
  var buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  var loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  var uRes = gl.getUniformLocation(prog, 'uRes'), uTime = gl.getUniformLocation(prog, 'uTime'), uMouse = gl.getUniformLocation(prog, 'uMouse');

  var mx = 0.5, my = 0.5, sx = 0.5, sy = 0.5, t0 = performance.now(), lastDraw = 0, small = false;
  function size() {
    small = window.innerWidth < 700;
    var k = small ? 0.4 : 0.5;
    c.width = Math.max(2, Math.round(window.innerWidth * k));
    c.height = Math.max(2, Math.round(window.innerHeight * k));
    gl.viewport(0, 0, c.width, c.height);
    if (reduce) draw(24);
  }
  function draw(t) {
    sx += (mx - sx) * 0.05; sy += (my - sy) * 0.05;
    gl.uniform2f(uRes, c.width, c.height);
    gl.uniform1f(uTime, t);
    gl.uniform2f(uMouse, sx, 1 - sy);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function frame(now) {
    requestAnimationFrame(frame);
    if (now - lastDraw < 33) return;   /* about 30 frames a second is plenty for slow motion */
    lastDraw = now;
    draw(24 + (now - t0) / 1000 * 0.6);
  }
  var tm;
  window.addEventListener('resize', function () { clearTimeout(tm); tm = setTimeout(size, 150); });
  window.addEventListener('pointermove', function (e) { mx = e.clientX / window.innerWidth; my = e.clientY / window.innerHeight; }, { passive: true });
  size();
  if (!reduce) requestAnimationFrame(frame);
})();
