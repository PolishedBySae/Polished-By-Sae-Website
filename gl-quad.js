/* GLQuad — shared fullscreen-shader helper (Three.js) for the component library.
   Reimplements the ogl "Triangle + Program + Mesh" pattern on Three.js so the
   ogl-based React Bits shaders run from a plain file (Three.js UMD, no build).
   Usage:
     var q = GLQuad(container, fragSrc, uniforms, { glsl3, onResize(w,h,dpr) });
     // each frame: set uniforms then q.render();
   uniforms: a Three.js-style uniforms object ({ iTime:{value:0}, ... }). vec3/
   vec2 values may be plain arrays. iResolution etc. are yours to set in onResize. */
(function () {
  if (window.GLQuad || !window.THREE) return;
  var THREE = window.THREE;
  window.GLQuad = function (container, frag, uniforms, o) {
    o = o || {};
    var renderer = new THREE.WebGLRenderer({ alpha: true, antialias: o.antialias !== false, premultipliedAlpha: o.premultiplied !== false });
    renderer.setClearColor(0x000000, 0);
    var dpr = Math.min(window.devicePixelRatio || 1, o.maxDpr || 2);
    renderer.setPixelRatio(dpr);
    var canvas = renderer.domElement;
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block';
    container.appendChild(canvas);
    var scene = new THREE.Scene(), camera = new THREE.Camera();
    var vert = o.glsl3
      ? 'in vec3 position;\nin vec2 uv;\nout vec2 vUv;\nvoid main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }'
      : 'attribute vec3 position;\nattribute vec2 uv;\nvarying vec2 vUv;\nvoid main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
    var mat = new THREE.RawShaderMaterial({
      vertexShader: vert, fragmentShader: frag, uniforms: uniforms,
      transparent: true, depthTest: false, depthWrite: false,
      glslVersion: o.glsl3 ? THREE.GLSL3 : undefined
    });
    scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat));
    var api = { renderer: renderer, dpr: dpr, canvas: canvas, w: 1, h: 1, render: function () { renderer.render(scene, camera); } };
    function size() { var r = container.getBoundingClientRect(); api.w = Math.max(1, r.width); api.h = Math.max(1, r.height); renderer.setSize(api.w, api.h); if (o.onResize) o.onResize(api.w, api.h, dpr); }
    size(); new ResizeObserver(size).observe(container); api.size = size;
    return api;
  };
})();
