'use client'
import { useRef, useEffect } from 'react'
import * as THREE from 'three'

/* ─── Shaders ─── */
const vertexShader = `
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying float vFresnel;
  varying vec3 vWorldPos;

  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormal   = normalize(normalMatrix * normal);
    vViewDir  = normalize(-mvPos.xyz);
    float f   = 1.0 - max(dot(vNormal, vViewDir), 0.0);
    vFresnel  = pow(f, 2.8);
    vWorldPos = (modelMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`

const fragmentShader = `
  uniform float uTime;
  varying vec3  vNormal;
  varying vec3  vViewDir;
  varying float vFresnel;
  varying vec3  vWorldPos;

  vec3 c_rose   = vec3(0.784, 0.565, 0.478);
  vec3 c_gold   = vec3(0.608, 0.482, 0.165);
  vec3 c_sage   = vec3(0.478, 0.620, 0.494);
  vec3 c_cream  = vec3(0.961, 0.937, 0.902);
  vec3 c_white  = vec3(1.0, 0.97, 0.95);

  void main() {
    /* ─ Light directions ─ */
    vec3 l1 = normalize(vec3( 1.2, 2.0,  1.5));
    vec3 l2 = normalize(vec3(-1.5, 0.5,  2.0));
    vec3 l3 = normalize(vec3( 0.0,-1.5,  1.0));

    float d1 = max(dot(vNormal, l1), 0.0);
    float d2 = max(dot(vNormal, l2), 0.0);
    float d3 = max(dot(vNormal, l3), 0.0);

    /* ─ Time-animated color mixing ─ */
    float t  = sin(uTime * 0.35 + vNormal.y * 3.14) * 0.5 + 0.5;
    float t2 = cos(uTime * 0.28 + vNormal.x * 2.20) * 0.5 + 0.5;

    vec3 base = mix(c_cream, c_rose, d1 * 0.75);
    base = mix(base, c_gold, d2 * 0.60 + t * 0.25);
    base = mix(base, c_sage, d3 * 0.35);

    /* ─ Prismatic Fresnel edge ─ */
    float rainbow = sin(vFresnel * 15.0 + uTime * 0.6) * 0.5 + 0.5;
    vec3 prism = mix(c_rose, mix(c_gold, c_sage, rainbow), t2);
    base = mix(base, prism, vFresnel * 0.72);
    base = mix(base, c_white, vFresnel * 0.18);

    /* ─ Specular highlight ─ */
    vec3 r1 = reflect(-l1, vNormal);
    float spec = pow(max(dot(r1, vViewDir), 0.0), 56.0);
    base += vec3(spec * 0.9);

    vec3 r2 = reflect(-l2, vNormal);
    float spec2 = pow(max(dot(r2, vViewDir), 0.0), 32.0);
    base += c_gold * spec2 * 0.4;

    float alpha = 0.52 + vFresnel * 0.42;
    gl_FragColor = vec4(base, alpha);
  }
`

export default function DiamondCanvas() {
  const mountRef = useRef(null)

  useEffect(() => {
    const el = mountRef.current
    if (!el) return

    /* ─── Scene setup ─── */
    const scene = new THREE.Scene()
    const w = el.clientWidth
    const h = el.clientHeight

    const camera = new THREE.PerspectiveCamera(46, w / h, 0.1, 100)
    camera.position.set(0, 0, 5)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(w, h)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    el.appendChild(renderer.domElement)

    /* ─── Diamond geometry ─── */
    const geo = new THREE.OctahedronGeometry(1.35, 0)
    const pos = geo.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i)
      pos.setY(i, y < 0 ? y * 1.75 : y * 0.55)
    }
    pos.needsUpdate = true
    geo.computeVertexNormals()

    const mat = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: { uTime: { value: 0 } },
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
    })

    const diamond = new THREE.Mesh(geo, mat)
    scene.add(diamond)

    /* ─── Wireframe overlay ─── */
    const wireGeo = geo.clone()
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x9b7b2a,
      wireframe: true,
      transparent: true,
      opacity: 0.14,
    })
    const wire = new THREE.Mesh(wireGeo, wireMat)
    scene.add(wire)

    /* ─── Inner glow sphere ─── */
    const glowGeo = new THREE.SphereGeometry(0.72, 16, 16)
    const glowMat = new THREE.MeshBasicMaterial({
      color: 0xc8907a,
      transparent: true,
      opacity: 0.06,
    })
    const glow = new THREE.Mesh(glowGeo, glowMat)
    scene.add(glow)

    /* ─── Particles ─── */
    const pCount = 180
    const pPos = new Float32Array(pCount * 3)
    for (let i = 0; i < pCount; i++) {
      const r = 2.4 + Math.random() * 2.6
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      pPos[i * 3]     = r * Math.sin(phi) * Math.cos(theta)
      pPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      pPos[i * 3 + 2] = r * Math.cos(phi)
    }
    const pGeo = new THREE.BufferGeometry()
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3))
    const pMat = new THREE.PointsMaterial({
      color: 0x9b7b2a,
      size: 0.032,
      transparent: true,
      opacity: 0.65,
      sizeAttenuation: true,
    })
    const pts = new THREE.Points(pGeo, pMat)
    scene.add(pts)

    /* ─── Secondary smaller particles ─── */
    const p2Count = 80
    const p2Pos = new Float32Array(p2Count * 3)
    for (let i = 0; i < p2Count; i++) {
      const r = 1.8 + Math.random() * 1.2
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      p2Pos[i * 3]     = r * Math.sin(phi) * Math.cos(theta)
      p2Pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      p2Pos[i * 3 + 2] = r * Math.cos(phi)
    }
    const p2Geo = new THREE.BufferGeometry()
    p2Geo.setAttribute('position', new THREE.BufferAttribute(p2Pos, 3))
    const p2Mat = new THREE.PointsMaterial({
      color: 0xc8907a,
      size: 0.016,
      transparent: true,
      opacity: 0.5,
      sizeAttenuation: true,
    })
    const pts2 = new THREE.Points(p2Geo, p2Mat)
    scene.add(pts2)

    /* ─── Scroll tracking ─── */
    let scrollY = 0
    const onScroll = () => { scrollY = window.scrollY }
    window.addEventListener('scroll', onScroll, { passive: true })

    /* ─── Animate ─── */
    const clock = new THREE.Clock()
    let rafId

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      const t  = clock.getElapsedTime()
      const sp = Math.min(scrollY / window.innerHeight, 1)

      /* shader time */
      mat.uniforms.uTime.value = t

      /* float bob */
      const bob = Math.sin(t * 0.65) * 0.11
      diamond.position.y = bob
      wire.position.y    = bob
      glow.position.y    = bob

      /* rotation */
      diamond.rotation.y = t * 0.22 + sp * Math.PI * 1.5
      diamond.rotation.z = Math.sin(t * 0.28) * 0.06
      diamond.rotation.x = sp * 0.55
      wire.rotation.copy(diamond.rotation)
      glow.rotation.y    = -t * 0.15

      /* scroll scale */
      const scale = 1 - sp * 0.28
      diamond.scale.setScalar(scale)
      wire.scale.setScalar(scale)
      glow.scale.setScalar(scale)

      /* particle orbit */
      pts.rotation.y  =  t * 0.055
      pts.rotation.x  =  t * 0.028
      pts2.rotation.y = -t * 0.08
      pts2.rotation.x =  t * 0.045
      pMat.opacity  = 0.65 - sp * 0.45
      p2Mat.opacity = 0.50 - sp * 0.35

      /* glow pulse */
      glowMat.opacity = (0.05 + Math.sin(t * 1.2) * 0.03) * (1 - sp)

      renderer.render(scene, camera)
    }
    animate()

    /* ─── Resize ─── */
    const onResize = () => {
      const w = el.clientWidth
      const h = el.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      ;[geo, wireGeo, glowGeo, pGeo, p2Geo].forEach((g) => g.dispose())
      ;[mat, wireMat, glowMat, pMat, p2Mat].forEach((m) => m.dispose())
      if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement)
    }
  }, [])

  return (
    <div
      ref={mountRef}
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    />
  )
}
