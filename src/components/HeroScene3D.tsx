import { Component, Suspense, useMemo, useRef, type ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html, RoundedBox, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

class WebGLErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function GrowthCoreSculpture() {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      // Smooth mouse-based parallax
      const targetX = state.pointer.y * 0.18;
      const targetY = state.pointer.x * 0.28;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.05);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, 0.05);
    }
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.35;
      coreRef.current.rotation.z = Math.sin(t * 0.6) * 0.12;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.25;
      ring1Ref.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.4) * 0.1;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y -= delta * 0.3;
      ring2Ref.current.rotation.z = -Math.PI / 4 + Math.cos(t * 0.5) * 0.08;
    }
  });

  const bars = useMemo(
    () => [
      { x: -0.45, h: 0.42, color: '#06B6D4' },
      { x: -0.15, h: 0.68, color: '#8B5CF6' },
      { x: 0.15, h: 0.92, color: '#EC4899' },
      { x: 0.45, h: 1.24, color: '#F97316' },
    ],
    []
  );

  return (
    <group ref={groupRef}>
      {/* Central Sculptural Glass Gem */}
      <Float speed={1.8} rotationIntensity={0.4} floatIntensity={0.6}>
        <mesh ref={coreRef} position={[0, 0.05, 0]}>
          <icosahedronGeometry args={[0.92, 0]} />
          <meshPhysicalMaterial
            color="#a78bfa"
            roughness={0.1}
            metalness={0.12}
            transmission={0.72}
            thickness={1.4}
            ior={1.5}
            clearcoat={1}
            clearcoatRoughness={0.08}
          />
        </mesh>

        {/* Inner glowing energy core */}
        <mesh position={[0, 0.05, 0]}>
          <octahedronGeometry args={[0.45, 0]} />
          <meshStandardMaterial
            color="#ec4899"
            emissive="#7c3aed"
            emissiveIntensity={1.2}
            roughness={0.2}
            metalness={0.6}
          />
        </mesh>
      </Float>

      {/* Orbital Rings */}
      <mesh ref={ring1Ref} position={[0, 0.05, 0]}>
        <torusGeometry args={[1.42, 0.025, 16, 80]} />
        <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={0.55} roughness={0.2} />
      </mesh>
      <mesh ref={ring2Ref} position={[0, 0.05, 0]}>
        <torusGeometry args={[1.68, 0.02, 16, 80]} />
        <meshStandardMaterial color="#f97316" emissive="#f97316" emissiveIntensity={0.45} roughness={0.25} />
      </mesh>

      {/* Floating 3D Analytics Dashboard Card (Top Right) */}
      <Float speed={2.1} rotationIntensity={0.25} floatIntensity={0.7}>
        <group position={[1.45, 1.05, 0.45]} rotation={[0.08, -0.35, 0.04]}>
          <RoundedBox args={[1.45, 0.95, 0.08]} radius={0.08} smoothness={4}>
            <meshPhysicalMaterial
              color="#ffffff"
              roughness={0.14}
              transmission={0.62}
              thickness={0.6}
              transparent
              opacity={0.86}
            />
          </RoundedBox>
          {bars.map((b, idx) => (
            <mesh key={idx} position={[b.x, -0.32 + b.h * 0.25, 0.06]}>
              <boxGeometry args={[0.16, b.h * 0.5, 0.05]} />
              <meshStandardMaterial color={b.color} emissive={b.color} emissiveIntensity={0.35} roughness={0.25} />
            </mesh>
          ))}
          <Html position={[-0.55, 0.34, 0.07]} transform distanceFactor={5} style={{ pointerEvents: 'none' }}>
            <div className="px-2 py-0.5 rounded-full bg-[#17153B]/90 text-white text-[9px] font-semibold tracking-wide whitespace-nowrap shadow">
              GA4 • ROAS + CRO
            </div>
          </Html>
        </group>
      </Float>

      {/* Floating 3D Creative Media Tile (Top Left) */}
      <Float speed={2.4} rotationIntensity={0.3} floatIntensity={0.8}>
        <group position={[-1.48, 1.15, 0.35]} rotation={[0.1, 0.38, -0.06]}>
          <RoundedBox args={[1.08, 1.08, 0.08]} radius={0.12} smoothness={4}>
            <meshPhysicalMaterial
              color="#f5f3ff"
              roughness={0.15}
              transmission={0.65}
              thickness={0.5}
              transparent
              opacity={0.88}
            />
          </RoundedBox>
          {/* Play button triangle/prism */}
          <mesh position={[0, 0.1, 0.07]} rotation={[0, 0, -Math.PI / 2]}>
            <coneGeometry args={[0.2, 0.32, 3]} />
            <meshStandardMaterial color="#ec4899" emissive="#ec4899" emissiveIntensity={0.45} />
          </mesh>
          <Html position={[-0.4, -0.36, 0.07]} transform distanceFactor={5} style={{ pointerEvents: 'none' }}>
            <div className="px-2 py-0.5 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#EC4899] text-white text-[9px] font-semibold whitespace-nowrap shadow">
              AD CREATIVES
            </div>
          </Html>
        </group>
      </Float>

      {/* Floating 3D Funnel / CRM Card (Bottom Left) */}
      <Float speed={1.9} rotationIntensity={0.2} floatIntensity={0.65}>
        <group position={[-1.35, -1.05, 0.55]} rotation={[-0.1, 0.3, 0.05]}>
          <RoundedBox args={[1.38, 0.68, 0.08]} radius={0.08} smoothness={4}>
            <meshPhysicalMaterial
              color="#ffffff"
              roughness={0.14}
              transmission={0.68}
              thickness={0.5}
              transparent
              opacity={0.85}
            />
          </RoundedBox>
          <Html position={[-0.56, 0.12, 0.07]} transform distanceFactor={5} style={{ pointerEvents: 'none' }}>
            <div className="flex items-center gap-1.5 whitespace-nowrap">
              <span className="w-2 h-2 rounded-full bg-[#06B6D4]" />
              <span className="text-[10px] font-bold text-[#17153B]">Meta & Google Ads</span>
            </div>
          </Html>
          <Html position={[-0.56, -0.14, 0.07]} transform distanceFactor={5} style={{ pointerEvents: 'none' }}>
            <div className="text-[9px] font-medium text-[#575384] whitespace-nowrap">
              HubSpot CRM • WhatsApp Flow
            </div>
          </Html>
        </group>
      </Float>

      {/* Floating 3D SEO / Search Tile (Bottom Right) */}
      <Float speed={2.2} rotationIntensity={0.25} floatIntensity={0.75}>
        <group position={[1.35, -1.0, 0.6]} rotation={[-0.08, -0.32, -0.05]}>
          <RoundedBox args={[1.25, 0.64, 0.08]} radius={0.08} smoothness={4}>
            <meshPhysicalMaterial
              color="#ffffff"
              roughness={0.14}
              transmission={0.68}
              thickness={0.5}
              transparent
              opacity={0.85}
            />
          </RoundedBox>
          <Html position={[-0.5, 0.1, 0.07]} transform distanceFactor={5} style={{ pointerEvents: 'none' }}>
            <div className="flex items-center gap-1.5 whitespace-nowrap">
              <span className="w-2 h-2 rounded-full bg-[#F97316]" />
              <span className="text-[10px] font-bold text-[#17153B]">Technical SEO</span>
            </div>
          </Html>
          <Html position={[-0.5, -0.14, 0.07]} transform distanceFactor={5} style={{ pointerEvents: 'none' }}>
            <div className="text-[9px] font-medium text-[#575384] whitespace-nowrap">
              Semrush • AI Search
            </div>
          </Html>
        </group>
      </Float>

      {/* Abstract Glass & Accent Spheres */}
      <Float speed={1.5} floatIntensity={0.9}>
        <mesh position={[0.95, 0.15, -0.6]}>
          <sphereGeometry args={[0.32, 32, 32]} />
          <meshStandardMaterial color="#06b6d4" roughness={0.15} metalness={0.3} />
        </mesh>
      </Float>
      <Float speed={1.7} floatIntensity={0.8}>
        <mesh position={[-0.95, -0.1, -0.5]}>
          <sphereGeometry args={[0.26, 32, 32]} />
          <meshStandardMaterial color="#ec4899" roughness={0.15} metalness={0.25} />
        </mesh>
      </Float>
      <Float speed={2.0} floatIntensity={1.0}>
        <mesh position={[0.1, 1.58, -0.3]}>
          <sphereGeometry args={[0.2, 32, 32]} />
          <meshPhysicalMaterial color="#ffffff" roughness={0.08} transmission={0.85} thickness={0.8} />
        </mesh>
      </Float>
      <Float speed={1.6} floatIntensity={0.7}>
        <mesh position={[0.25, -1.48, -0.25]}>
          <sphereGeometry args={[0.24, 32, 32]} />
          <meshStandardMaterial color="#f97316" roughness={0.2} metalness={0.2} />
        </mesh>
      </Float>

      <Sparkles count={36} scale={4.2} size={2.4} speed={0.35} color="#7c3aed" opacity={0.55} />
    </group>
  );
}

function StaticHeroFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="relative w-64 h-64 rounded-full bg-gradient-to-tr from-[#7C3AED] via-[#EC4899] to-[#06B6D4] opacity-80 blur-2xl animate-pulse" />
      <div className="absolute glass-panel rounded-3xl p-6 text-center max-w-xs">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#7C3AED]">Growth Architecture</p>
        <p className="mt-1 text-lg font-bold text-[#17153B]">Performance + Tech + Creative</p>
      </div>
    </div>
  );
}

export function HeroScene3D() {
  return (
    <div className="relative w-full h-[380px] sm:h-[440px] lg:h-[520px] select-none" aria-label="Interactive 3D Growth Workspace">
      <WebGLErrorBoundary fallback={<StaticHeroFallback />}>
        <Suspense fallback={<StaticHeroFallback />}>
          <Canvas
            dpr={[1, 1.75]}
            camera={{ position: [0, 0.1, 5.2], fov: 44 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          >
            <ambientLight intensity={1.15} />
            <directionalLight position={[5, 6, 5]} intensity={1.8} color="#ffffff" />
            <pointLight position={[-4, -3, 3]} intensity={1.5} color="#ec4899" />
            <pointLight position={[4, 2, -2]} intensity={1.4} color="#06b6d4" />
            <pointLight position={[0, -4, 2]} intensity={1.1} color="#f97316" />
            <GrowthCoreSculpture />
          </Canvas>
        </Suspense>
      </WebGLErrorBoundary>
    </div>
  );
}
