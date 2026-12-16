/* TEMPLATE: flowing contour-line WebGL background. Loops seamlessly every 10s. */
(() => {
  const c = document.getElementById('shader');
  const gl = c && c.getContext('webgl');
  if (!gl) return; // CSS gradient fallback stays visible
  const vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const fs = `precision mediump float;
  uniform vec2 r;uniform float t;uniform vec2 m;
  void main(){
    vec2 uv=(gl_FragCoord.xy-.5*r)/r.y; uv+=(m-.5)*.06;
    float a=t*.62831853;
    float v=0.;
    for(int i=1;i<4;i++){float f=float(i);
      v+=sin(uv.x*2.2*f+a*f+sin(uv.y*2.+a))*.5/f;}
    float w=uv.y*1.6+v*.55;
    float d=abs(fract(w*5.)-.5);
    float l=smoothstep(.07,0.,.5-d);
    vec3 col=mix(vec3(.24,.84,.78),vec3(.95,.83,.61),smoothstep(-.8,.8,uv.x+v*.3));
    vec3 base=vec3(.024,.035,.075);
    float fade=smoothstep(1.1,.1,length(uv*vec2(.8,1.1)));
    gl_FragColor=vec4(mix(base,col,l*.5*fade+.02),1.);
  }`;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(pr); gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,1,1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = n => gl.getUniformLocation(pr, n);
  const mouse = [.5, .5], target = [.5, .5];
  addEventListener('pointermove', e => { target[0] = e.clientX / innerWidth; target[1] = 1 - e.clientY / innerHeight; });
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  function draw(ms) {
    const s = Math.min(devicePixelRatio, 1.5);
    if (c.width !== (innerWidth * s | 0)) { c.width = innerWidth * s; c.height = innerHeight * s; gl.viewport(0, 0, c.width, c.height); }
    mouse[0] += (target[0] - mouse[0]) * .04; mouse[1] += (target[1] - mouse[1]) * .04;
    gl.uniform2f(U('r'), c.width, c.height); gl.uniform1f(U('t'), (ms / 1000) % 10); gl.uniform2f(U('m'), mouse[0], mouse[1]);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    if (!still) requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
})();
