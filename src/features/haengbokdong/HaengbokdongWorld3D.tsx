"use client";

import { Environment, OrbitControls } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { memo, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { AgentModel } from "@/features/retro-office/objects/agents";
import { SpotlightEffect } from "@/features/retro-office/systems/sceneRuntime";
import { toWorld } from "@/features/retro-office/core/geometry";
import type { RenderAgent } from "@/features/retro-office/core/types";
import {
  createInitialVillageAgents,
  HAENGBOKDONG_MODES,
  HAENGBOKDONG_RESIDENTS,
  type HaengbokdongMode,
  type HaengbokdongResident,
  type VillageWaypoint,
} from "@/features/haengbokdong/data";

type HaengbokdongWorld3DProps = {
  mode: HaengbokdongMode;
  selectedResidentId: string | null;
  onSelectResident: (residentId: string) => void;
};

type ResidentRuntime = {
  loopIndex: number;
  waitUntil: number;
};

const resolveWorldPoint = (x: number, y: number, height = 0) => {
  const [wx, wy, wz] = toWorld(x, y);
  return [wx, height + wy, wz] as const;
};

const HouseBlock = memo(function HouseBlock({
  x,
  y,
  width,
  depth,
  wallColor,
  roofColor,
  glowColor,
}: {
  x: number;
  y: number;
  width: number;
  depth: number;
  wallColor: string;
  roofColor: string;
  glowColor: string;
}) {
  const [wx, baseY, wz] = resolveWorldPoint(x, y);
  const worldWidth = width * 0.018;
  const worldDepth = depth * 0.018;
  return (
    <group position={[wx, baseY, wz]}>
      <mesh castShadow receiveShadow position={[0, 0.58, 0]}>
        <boxGeometry args={[worldWidth, 1.16, worldDepth]} />
        <meshStandardMaterial color={wallColor} roughness={0.88} metalness={0.06} />
      </mesh>
      <mesh castShadow position={[0, 1.26, 0]}>
        <boxGeometry args={[worldWidth * 1.08, 0.34, worldDepth * 1.05]} />
        <meshStandardMaterial color={roofColor} roughness={0.72} metalness={0.08} />
      </mesh>
      <mesh position={[0, 0.66, worldDepth * 0.48 + 0.02]}>
        <planeGeometry args={[worldWidth * 0.34, 0.34]} />
        <meshBasicMaterial color={glowColor} transparent opacity={0.72} />
      </mesh>
    </group>
  );
});

const TreeCluster = memo(function TreeCluster({
  x,
  y,
  size = 1,
  leaf = "#69c27d",
}: {
  x: number;
  y: number;
  size?: number;
  leaf?: string;
}) {
  const [wx, baseY, wz] = resolveWorldPoint(x, y);
  return (
    <group position={[wx, baseY, wz]} scale={size}>
      <mesh castShadow position={[0, 0.32, 0]}>
        <cylinderGeometry args={[0.08, 0.12, 0.64, 10]} />
        <meshStandardMaterial color="#5b3a29" roughness={0.9} />
      </mesh>
      <mesh castShadow position={[0, 0.9, 0]}>
        <sphereGeometry args={[0.34, 18, 16]} />
        <meshStandardMaterial color={leaf} roughness={0.95} />
      </mesh>
      <mesh castShadow position={[0.24, 0.82, 0.06]}>
        <sphereGeometry args={[0.22, 18, 16]} />
        <meshStandardMaterial color={leaf} roughness={0.95} />
      </mesh>
      <mesh castShadow position={[-0.24, 0.82, -0.04]}>
        <sphereGeometry args={[0.2, 18, 16]} />
        <meshStandardMaterial color={leaf} roughness={0.95} />
      </mesh>
    </group>
  );
});

const LanternRow = memo(function LanternRow({
  positions,
  color,
}: {
  positions: Array<{ x: number; y: number }>;
  color: string;
}) {
  return (
    <group>
      {positions.map((entry, index) => {
        const [wx, baseY, wz] = resolveWorldPoint(entry.x, entry.y);
        return (
          <group key={`${entry.x}-${entry.y}-${index}`} position={[wx, baseY, wz]}>
            <mesh castShadow position={[0, 0.25, 0]}>
              <cylinderGeometry args={[0.04, 0.05, 0.5, 10]} />
              <meshStandardMaterial color="#d1d5db" roughness={0.7} />
            </mesh>
            <mesh position={[0, 0.58, 0]}>
              <sphereGeometry args={[0.09, 18, 16]} />
              <meshStandardMaterial
                color={color}
                emissive={color}
                emissiveIntensity={0.9}
                roughness={0.3}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
});

function Fountain({ accent }: { accent: string }) {
  const [wx, baseY, wz] = resolveWorldPoint(980, 920);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (!ringRef.current) return;
    ringRef.current.rotation.y += delta * 0.35;
  });

  return (
    <group position={[wx, baseY, wz]}>
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.55, 42]} />
        <meshStandardMaterial color="#d8d1c8" roughness={0.96} />
      </mesh>
      <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.86, 1.04, 0.28, 32]} />
        <meshStandardMaterial color="#93a5b8" roughness={0.84} />
      </mesh>
      <mesh ref={ringRef} position={[0, 0.38, 0]}>
        <torusGeometry args={[0.58, 0.06, 12, 36]} />
        <meshStandardMaterial
          color={accent}
          emissive={accent}
          emissiveIntensity={0.45}
          metalness={0.32}
          roughness={0.34}
        />
      </mesh>
      <mesh position={[0, 0.82, 0]}>
        <sphereGeometry args={[0.2, 18, 18]} />
        <meshStandardMaterial
          color="#eaf5ff"
          emissive="#9ed0ff"
          emissiveIntensity={0.7}
          roughness={0.18}
        />
      </mesh>
    </group>
  );
}

function SkySignals({ accent }: { accent: string }) {
  const pulseRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!pulseRef.current) return;
    pulseRef.current.rotation.y = state.clock.elapsedTime * 0.12;
    pulseRef.current.position.y = 3.4 + Math.sin(state.clock.elapsedTime * 0.8) * 0.16;
  });

  return (
    <group ref={pulseRef}>
      {[[-5.5, 0, -6], [0, 0.2, -8.5], [5.6, -0.1, -5.8]].map((entry, index) => (
        <mesh key={`signal-orb-${index}`} position={entry as [number, number, number]}>
          <sphereGeometry args={[0.18 + index * 0.03, 16, 16]} />
          <meshStandardMaterial
            color={accent}
            emissive={accent}
            emissiveIntensity={0.65}
            transparent
            opacity={0.8}
            roughness={0.28}
            metalness={0.12}
          />
        </mesh>
      ))}
    </group>
  );
}

function VillageGround({ accent, mode }: { accent: string; mode: HaengbokdongMode }) {
  const [, , plazaZ] = resolveWorldPoint(980, 930);
  const [plazaX] = resolveWorldPoint(980, 930);
  const pathColor = mode === "archive" ? "#c8a983" : mode === "living" ? "#b9c79b" : "#92a8d6";
  const grassColor = mode === "archive" ? "#33412b" : mode === "living" ? "#2f5a47" : "#1c3459";

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[34, 34]} />
        <meshStandardMaterial color={grassColor} roughness={0.98} metalness={0.02} />
      </mesh>
      <mesh position={[plazaX, 0.01, plazaZ]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[4.3, 48]} />
        <meshStandardMaterial color="#d7c3a6" roughness={0.94} />
      </mesh>
      <mesh position={[0, 0.015, -0.2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[18, 2.2]} />
        <meshStandardMaterial color={pathColor} roughness={0.96} />
      </mesh>
      <mesh position={[-4.4, 0.015, 3.2]} rotation={[-Math.PI / 2, 0.48, 0]} receiveShadow>
        <planeGeometry args={[10, 1.7]} />
        <meshStandardMaterial color={pathColor} roughness={0.96} />
      </mesh>
      <mesh position={[5.6, 0.015, 4.6]} rotation={[-Math.PI / 2, -0.62, 0]} receiveShadow>
        <planeGeometry args={[11, 1.9]} />
        <meshStandardMaterial color={pathColor} roughness={0.96} />
      </mesh>
      <mesh position={[-4.9, 0.02, 6.6]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.25, 40]} />
        <meshStandardMaterial color="#406f86" emissive="#1c3f58" emissiveIntensity={0.32} />
      </mesh>
      <mesh position={[-4.9, 0.03, 6.6]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.4, 2.12, 40]} />
        <meshBasicMaterial color={accent} transparent opacity={0.5} />
      </mesh>
    </group>
  );
}

function VillageStructures({
  accent,
  mode,
}: {
  accent: string;
  mode: HaengbokdongMode;
}) {
  const glow = mode === "archive" ? "#ffe8c4" : mode === "living" ? "#dfffe8" : "#d9e6ff";

  return (
    <group>
      <VillageGround accent={accent} mode={mode} />
      <Fountain accent={accent} />
      <HouseBlock
        x={360}
        y={770}
        width={180}
        depth={130}
        wallColor="#e7d0bf"
        roofColor="#a66145"
        glowColor={glow}
      />
      <HouseBlock
        x={520}
        y={1110}
        width={200}
        depth={138}
        wallColor="#cfe1ee"
        roofColor="#5f7196"
        glowColor={glow}
      />
      <HouseBlock
        x={980}
        y={760}
        width={240}
        depth={150}
        wallColor="#f0d6ad"
        roofColor="#8b5e3c"
        glowColor={glow}
      />
      <HouseBlock
        x={1360}
        y={960}
        width={260}
        depth={176}
        wallColor="#d6d3ff"
        roofColor="#4d447d"
        glowColor={accent}
      />
      <HouseBlock
        x={1260}
        y={1220}
        width={240}
        depth={150}
        wallColor="#d2f1d8"
        roofColor="#4f7a57"
        glowColor={glow}
      />
      <LanternRow
        color={accent}
        positions={[
          { x: 660, y: 850 },
          { x: 790, y: 890 },
          { x: 930, y: 935 },
          { x: 1110, y: 928 },
          { x: 1230, y: 875 },
          { x: 1330, y: 838 },
        ]}
      />
      <TreeCluster x={260} y={690} leaf="#5ca867" />
      <TreeCluster x={320} y={1200} size={1.1} leaf="#70b58b" />
      <TreeCluster x={1180} y={1330} leaf="#79c37d" />
      <TreeCluster x={1480} y={1280} leaf="#5fbd7a" />
      <TreeCluster x={1520} y={780} size={0.92} leaf="#72c2bf" />
      <TreeCluster x={840} y={1360} size={0.84} leaf="#76a9d8" />
      <SkySignals accent={accent} />
    </group>
  );
}

function VillageSimulation({
  mode,
  agentsRef,
  agentLookupRef,
  residentById,
}: {
  mode: HaengbokdongMode;
  agentsRef: React.RefObject<RenderAgent[]>;
  agentLookupRef: React.RefObject<Map<string, RenderAgent>>;
  residentById: Map<string, HaengbokdongResident>;
}) {
  const runtimeRef = useRef<Map<string, ResidentRuntime>>(new Map());

  useEffect(() => {
    runtimeRef.current = new Map();
    const now = performance.now();
    for (const agent of agentsRef.current) {
      runtimeRef.current.set(agent.id, {
        loopIndex: 0,
        waitUntil: now + 800,
      });
      const resident = residentById.get(agent.id);
      const first = resident?.routeByMode[mode][0];
      if (!first) continue;
      agent.x = first.x;
      agent.y = first.y;
      agent.targetX = first.x;
      agent.targetY = first.y;
      agent.state = first.state ?? "standing";
      agent.status = mode === "omega" ? "working" : first.state === "dancing" ? "working" : "idle";
    }
  }, [agentsRef, mode, residentById]);

  useFrame((_, delta) => {
    const now = performance.now();
    const speed = 95 * delta;
    const entries = agentsRef.current;
    const lookup = agentLookupRef.current;
    lookup.clear();

    for (const agent of entries) {
      const resident = residentById.get(agent.id);
      if (!resident) {
        lookup.set(agent.id, agent);
        continue;
      }

      const loop = resident.routeByMode[mode];
      if (loop.length === 0) {
        lookup.set(agent.id, agent);
        continue;
      }

      const runtime = runtimeRef.current.get(agent.id) ?? {
        loopIndex: 0,
        waitUntil: now,
      };
      const target = loop[runtime.loopIndex % loop.length] as VillageWaypoint;
      agent.targetX = target.x;
      agent.targetY = target.y;

      const dx = target.x - agent.x;
      const dy = target.y - agent.y;
      const distance = Math.hypot(dx, dy);

      if (distance <= speed) {
        agent.x = target.x;
        agent.y = target.y;
        agent.state = target.state ?? "standing";
        if (now >= runtime.waitUntil) {
          runtime.loopIndex = (runtime.loopIndex + 1) % loop.length;
          runtime.waitUntil = now + (target.lingerMs ?? 1300);
        }
      } else {
        agent.x += (dx / distance) * speed;
        agent.y += (dy / distance) * speed;
        agent.state = "walking";
      }

      agent.status =
        mode === "omega"
          ? resident.id === "noa" || resident.id === "moro"
            ? "working"
            : "idle"
          : agent.state === "dancing"
            ? "working"
            : "idle";
      agent.facing = Math.atan2(dx, dy);
      agent.frame += delta * 60;
      runtimeRef.current.set(agent.id, runtime);
      lookup.set(agent.id, agent);
    }
  });

  return null;
}

export function HaengbokdongWorld3D(props: HaengbokdongWorld3DProps) {
  const { mode, onSelectResident, selectedResidentId } = props;
  const modeMeta =
    HAENGBOKDONG_MODES.find((entry) => entry.id === mode) ?? HAENGBOKDONG_MODES[0];
  const residents = useMemo(() => HAENGBOKDONG_RESIDENTS, []);
  const residentById = useMemo(
    () => new Map(residents.map((resident) => [resident.id, resident])),
    [residents],
  );
  const agentsRef = useRef<RenderAgent[]>(createInitialVillageAgents());
  const agentLookupRef = useRef<Map<string, RenderAgent>>(new Map());

  return (
    <Canvas
      shadows
      camera={{ position: [0, 8.6, 13.8], fov: 38 }}
      dpr={[1, 1.5]}
      className="h-full w-full"
    >
      <color attach="background" args={[modeMeta.fog]} />
      <fog attach="fog" args={[modeMeta.fog, 18, 33]} />
      <ambientLight intensity={0.9} color={modeMeta.ambientLight} />
      <directionalLight
        castShadow
        color={modeMeta.directionalLight}
        intensity={1.8}
        position={[7.5, 12, 8]}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight position={[0, 5.5, 0]} intensity={1.15} color={modeMeta.accent} distance={18} />
      <Environment preset={mode === "archive" ? "sunset" : mode === "living" ? "forest" : "night"} />

      <VillageStructures accent={modeMeta.accent} mode={mode} />
      <VillageSimulation
        agentsRef={agentsRef}
        agentLookupRef={agentLookupRef}
        residentById={residentById}
        mode={mode}
      />

      {residents.map((resident) => (
        <AgentModel
          key={resident.id}
          agentId={resident.id}
          agentsRef={agentsRef}
          agentLookupRef={agentLookupRef}
          appearance={resident.avatarProfile}
          color={resident.color}
          name={resident.name}
          subtitle={resident.subtitle}
          status={
            resident.id === "noa" && mode === "omega"
              ? "working"
              : resident.id === "dambi" && mode !== "archive"
                ? "working"
                : "idle"
          }
          showSpeech={selectedResidentId === resident.id}
          speechText={resident.quoteByMode[mode]}
          onClick={onSelectResident}
          suppressSpeechBubble={false}
        />
      ))}

      <SpotlightEffect
        agentId={selectedResidentId}
        agentsRef={agentsRef}
        agentLookupRef={agentLookupRef}
      />

      <OrbitControls
        enablePan={false}
        minDistance={9}
        maxDistance={18}
        minPolarAngle={0.58}
        maxPolarAngle={1.18}
        target={[0, 0.35, 0.6]}
      />
    </Canvas>
  );
}
