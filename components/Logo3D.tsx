'use client'

import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber'
import { Environment } from '@react-three/drei'
import { Bloom, EffectComposer } from '@react-three/postprocessing'
import { Suspense, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js'

function ExtrudedLogo() {
  const groupRef = useRef<THREE.Group>(null)
  const data = useLoader(SVGLoader, '/cp-mark.svg')
  const { size } = useThree()

  const geometry = useMemo(() => {
    const shapes: THREE.Shape[] = []
    for (const path of data.paths) {
      const pathShapes = SVGLoader.createShapes(path)
      shapes.push(...pathShapes)
    }

    const geometries = shapes.map(
      (shape) =>
        new THREE.ExtrudeGeometry(shape, {
          depth: 22,
          bevelEnabled: true,
          bevelThickness: 1.2,
          bevelSize: 0.8,
          bevelSegments: 6,
          curveSegments: 8,
        }),
    )

    // SVG y-axis is flipped relative to 3D space
    geometries.forEach((g) => g.scale(1, -1, 1))

    // Merge by adding to group via single buffer not necessary; instead center bbox
    const merged = mergeGeometries(geometries)
    merged.center()

    // Scale so the larger axis fits a target world unit
    const bbox = new THREE.Box3().setFromBufferAttribute(
      merged.getAttribute('position') as THREE.BufferAttribute,
    )
    const span = Math.max(bbox.max.x - bbox.min.x, bbox.max.y - bbox.min.y)
    const target = 4.2
    const s = target / span
    merged.scale(s, s, s)

    return merged
  }, [data])

  // Cursor parallax — read from r3f mouse (-1..1 normalized)
  useFrame((state) => {
    if (!groupRef.current) return
    const targetY = state.mouse.x * 0.5
    const targetX = -state.mouse.y * 0.35
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetY,
      0.08,
    )
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetX,
      0.08,
    )
  })

  // Compensate camera FOV vs canvas size if needed (kept simple)
  void size

  return (
    <group ref={groupRef}>
      <mesh geometry={geometry} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#4a1a96"
          metalness={0.65}
          roughness={0.25}
          clearcoat={1}
          clearcoatRoughness={0.15}
          emissive="#3a0a78"
          emissiveIntensity={0.18}
          envMapIntensity={1.2}
        />
      </mesh>
    </group>
  )
}

// Tiny merge helper that avoids importing BufferGeometryUtils paths
function mergeGeometries(geometries: THREE.BufferGeometry[]): THREE.BufferGeometry {
  if (geometries.length === 1) return geometries[0]

  const merged = new THREE.BufferGeometry()
  let positionCount = 0
  let normalCount = 0

  for (const g of geometries) {
    g.computeVertexNormals()
    positionCount += g.getAttribute('position').count
    if (g.getAttribute('normal')) normalCount += g.getAttribute('normal').count
  }

  const positions = new Float32Array(positionCount * 3)
  const normals = new Float32Array(positionCount * 3)
  let offset = 0

  for (const g of geometries) {
    const pos = g.getAttribute('position') as THREE.BufferAttribute
    const nrm = g.getAttribute('normal') as THREE.BufferAttribute
    positions.set(pos.array as Float32Array, offset * 3)
    if (nrm) normals.set(nrm.array as Float32Array, offset * 3)
    offset += pos.count
  }

  merged.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  merged.setAttribute('normal', new THREE.BufferAttribute(normals, 3))
  merged.computeBoundingBox()
  merged.computeBoundingSphere()
  void normalCount
  return merged
}

function Lights() {
  return (
    <>
      <ambientLight color="#2a0a47" intensity={0.3} />
      <directionalLight color="#9b54ff" intensity={1.4} position={[-4, 5, 5]} />
      <directionalLight color="#b91d6a" intensity={0.6} position={[4, -3, 3]} />
      <pointLight color="#9b54ff" intensity={0.8} position={[0, 0, 6]} distance={12} />
    </>
  )
}

export default function Logo3D() {
  return (
    <div className="relative aspect-square w-full" style={{ width: 'min(560px, 75vw)' }}>
      <div className="halo" />
      <Canvas
        camera={{ position: [0, 0, 8], fov: 35 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <Lights />
          <Environment preset="night" />
          <ExtrudedLogo />
          <EffectComposer>
            <Bloom intensity={0.6} luminanceThreshold={0.4} luminanceSmoothing={0.2} radius={0.7} />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  )
}
