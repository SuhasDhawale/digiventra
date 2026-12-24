'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, RoundedBox } from '@react-three/drei'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

const BAR_HEIGHTS = [0.6, 1.1, 1.7, 2.4, 3.2]

function Bars() {
  const group = useRef<THREE.Group>(null)
  useFrame((state) => {
    if (!group.current) return
    const t = state.clock.getElapsedTime()
    group.current.children.forEach((child, i) => {
      const target = BAR_HEIGHTS[i] * (0.92 + Math.sin(t * 1.2 + i * 0.6) * 0.08)
      child.scale.y = THREE.MathUtils.lerp(child.scale.y, target, 0.06)
      child.position.y = child.scale.y / 2 - 1.6
    })
  })
  return (
    <group ref={group} position={[-1.7, 0, 0]}>
      {BAR_HEIGHTS.map((_, i) => (
        <RoundedBox
          key={i}
          args={[0.5, 1, 0.5]}
          radius={0.06}
          position={[i * 0.72, 0, 0]}
          scale={[1, 0.01, 1]}
        >
          <meshStandardMaterial
            color={i % 2 ? '#d9e2ff' : '#075bff'}
            metalness={0.95}
            roughness={0.18}
          />
        </RoundedBox>
      ))}
    </group>
  )
}

function Arrow() {
  const geometry = useMemo(() => {
    const points = [
      new THREE.Vector3(-2.2, -1.2, 0.6),
      new THREE.Vector3(-1.0, -0.3, 0.6),
      new THREE.Vector3(-0.4, -0.8, 0.6),
      new THREE.Vector3(0.6, 0.4, 0.6),
      new THREE.Vector3(1.1, 0.0, 0.6),
      new THREE.Vector3(2.3, 1.7, 0.6),
    ]
    const curve = new THREE.CatmullRomCurve3(points, false, 'catmullrom', 0.05)
    return new THREE.TubeGeometry(curve, 160, 0.09, 16, false)
  }, [])
  const mat = useRef<THREE.MeshStandardMaterial>(null)
  useFrame((state) => {
    if (mat.current) {
      mat.current.emissiveIntensity = 0.9 + Math.sin(state.clock.getElapsedTime() * 2) * 0.3
    }
  })
  return (
    <group>
      <mesh geometry={geometry}>
        <meshStandardMaterial
          ref={mat}
          color="#00d9ff"
          emissive="#00b4ff"
          emissiveIntensity={1}
          metalness={0.6}
          roughness={0.2}
        />
      </mesh>
      <mesh position={[2.35, 1.78, 0.6]} rotation={[0, 0, -0.62]}>
        <coneGeometry args={[0.28, 0.6, 32]} />
        <meshStandardMaterial
          color="#00d9ff"
          emissive="#00b4ff"
          emissiveIntensity={1.1}
          metalness={0.6}
          roughness={0.2}
        />
      </mesh>
    </group>
  )
}

function Ring() {
  const ref = useRef<THREE.Mesh>(null)
  useFrame((state, delta) => {
    if (!ref.current) return
    ref.current.rotation.z += delta * 0.15
    ref.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.4) * 0.15
  })
  return (
    <mesh ref={ref} rotation={[0.1, 0, 0]}>
      <torusGeometry args={[3.4, 0.045, 24, 200]} />
      <meshStandardMaterial
        color="#7b3cff"
        emissive="#5a2dff"
        emissiveIntensity={1.4}
        metalness={0.8}
        roughness={0.25}
      />
    </mesh>
  )
}

function Rig({ children }: { children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null)
  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.y = THREE.MathUtils.lerp(ref.current.rotation.y, state.pointer.x * 0.35, 0.05)
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, -state.pointer.y * 0.2, 0.05)
  })
  return <group ref={ref}>{children}</group>
}

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.2, 8.5], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      aria-hidden
    >
      <ambientLight intensity={0.25} />
      <pointLight position={[4, 4, 5]} intensity={60} color="#00d9ff" />
      <pointLight position={[-5, -2, 4]} intensity={40} color="#7b3cff" />
      <Environment preset="city" />
      <Rig>
        <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.6}>
          <Ring />
          <Bars />
          <Arrow />
        </Float>
      </Rig>
    </Canvas>
  )
}
