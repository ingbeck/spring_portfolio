import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/**
 * Animated particle sculpture for the hero: a torus-knot of glowing points
 * (a nod to the "spring" coil) surrounded by ambient dust, with subtle
 * rotation and mouse parallax.
 */
export default function ParticleField() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isMobile = window.innerWidth < 768

    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x070b07, 0.07)

    const camera = new THREE.PerspectiveCamera(
      55,
      mount.clientWidth / mount.clientHeight,
      0.1,
      100,
    )
    camera.position.set(0, 0, 7)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(mount.clientWidth, mount.clientHeight)
    mount.appendChild(renderer.domElement)

    const group = new THREE.Group()
    scene.add(group)

    const accent = new THREE.Color(0x6db33f)
    const bright = new THREE.Color(0xcdf5a3)

    // Torus-knot point sculpture
    const knotCount = isMobile ? 2600 : 5200
    const knotPositions = new Float32Array(knotCount * 3)
    const knotColors = new Float32Array(knotCount * 3)
    const R = 2.1
    const r = 0.62
    const p = 2
    const q = 3
    const tmp = new THREE.Color()
    for (let i = 0; i < knotCount; i++) {
      const t = (i / knotCount) * Math.PI * 2
      const jitter = 0.16
      const cx = (R + r * Math.cos(q * t)) * Math.cos(p * t)
      const cy = (R + r * Math.cos(q * t)) * Math.sin(p * t)
      const cz = r * Math.sin(q * t)
      knotPositions[i * 3] = cx + (Math.random() - 0.5) * jitter
      knotPositions[i * 3 + 1] = cy + (Math.random() - 0.5) * jitter
      knotPositions[i * 3 + 2] = cz + (Math.random() - 0.5) * jitter
      tmp.copy(accent).lerp(bright, Math.random() * 0.8)
      knotColors[i * 3] = tmp.r
      knotColors[i * 3 + 1] = tmp.g
      knotColors[i * 3 + 2] = tmp.b
    }
    const knotGeometry = new THREE.BufferGeometry()
    knotGeometry.setAttribute('position', new THREE.BufferAttribute(knotPositions, 3))
    knotGeometry.setAttribute('color', new THREE.BufferAttribute(knotColors, 3))
    const knotMaterial = new THREE.PointsMaterial({
      size: isMobile ? 0.035 : 0.028,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    })
    const knot = new THREE.Points(knotGeometry, knotMaterial)
    group.add(knot)

    // Ambient dust shell
    const dustCount = isMobile ? 400 : 900
    const dustPositions = new Float32Array(dustCount * 3)
    for (let i = 0; i < dustCount; i++) {
      const radius = 4 + Math.random() * 6
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      dustPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      dustPositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      dustPositions[i * 3 + 2] = radius * Math.cos(phi) - 2
    }
    const dustGeometry = new THREE.BufferGeometry()
    dustGeometry.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3))
    const dustMaterial = new THREE.PointsMaterial({
      size: 0.02,
      color: 0x6db33f,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const dust = new THREE.Points(dustGeometry, dustMaterial)
    scene.add(dust)

    // Mouse parallax
    const target = { x: 0, y: 0 }
    const onPointerMove = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 2
      target.y = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('pointermove', onPointerMove)

    const onResize = () => {
      const { clientWidth, clientHeight } = mount
      camera.aspect = clientWidth / clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(clientWidth, clientHeight)
    }
    const resizeObserver = new ResizeObserver(onResize)
    resizeObserver.observe(mount)

    const clock = new THREE.Clock()
    let frameId = 0
    const renderFrame = () => {
      frameId = requestAnimationFrame(renderFrame)
      if (document.hidden) return
      const elapsed = clock.getElapsedTime()
      if (!prefersReduced) {
        group.rotation.y = elapsed * 0.12
        group.rotation.x = Math.sin(elapsed * 0.18) * 0.22 + 0.35
        dust.rotation.y = elapsed * 0.02
        camera.position.x += (target.x * 0.6 - camera.position.x) * 0.04
        camera.position.y += (-target.y * 0.4 - camera.position.y) * 0.04
        camera.lookAt(0, 0, 0)
      } else {
        group.rotation.x = 0.35
      }
      renderer.render(scene, camera)
    }
    renderFrame()

    return () => {
      cancelAnimationFrame(frameId)
      resizeObserver.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      knotGeometry.dispose()
      knotMaterial.dispose()
      dustGeometry.dispose()
      dustMaterial.dispose()
      renderer.dispose()
      mount.removeChild(renderer.domElement)
    }
  }, [])

  return <div ref={mountRef} className="particle-field" aria-hidden="true" />
}
