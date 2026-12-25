import * as THREE from 'three';
import {
  createGrassTopTexture,
  createGrassSideTexture,
  createDirtTexture,
  createOakPlanksTexture,
  createOakLogTexture,
  createLeavesTexture,
  createCobbleTexture,
  createWaterTexture
} from './voxelTextures';
import { sounds } from '../utils/audio';

// Reusable math objects
const _vec3 = new THREE.Vector3();

export interface MinecraftSceneHandle {
  domElement: HTMLCanvasElement;
  resize: () => void;
  setScrollProgress: (progress: number) => void;
  setPointer: (x: number, y: number) => void;
  triggerBounce: () => void;
  dispose: () => void;
}

export function createMinecraftWorld(container: HTMLElement): MinecraftSceneHandle {
  // 1. Detect software WebGL
  const isSoftwareGl = (() => {
    try {
      const gl = document.createElement('canvas').getContext('webgl2');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    } catch {
      return false;
    }
  })();

  // 2. Scene setup
  const scene = new THREE.Scene();
  // Soft atmospheric fog matching the light cream & sage horizon
  scene.background = null; // Transparent canvas so cream background shines through
  scene.fog = new THREE.FogExp2('#F4EFE6', 0.018);

  const camera = new THREE.PerspectiveCamera(
    42,
    container.clientWidth / Math.max(1, container.clientHeight),
    0.1,
    250
  );
  // Initial camera position for majestic angle viewing the floating island
  const targetCamPos = new THREE.Vector3(14, 11, 24);
  const currentCamPos = new THREE.Vector3(14, 11, 24);
  const camLookAt = new THREE.Vector3(1.5, 0, 0);
  camera.position.copy(currentCamPos);
  camera.lookAt(camLookAt);

  // 3. Renderer
  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: !isSoftwareGl,
    powerPreference: 'high-performance'
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = !isSoftwareGl;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setSize(container.clientWidth, container.clientHeight);
  container.appendChild(renderer.domElement);

  // 4. Procedural Materials
  const grassTopTex = createGrassTopTexture();
  const grassSideTex = createGrassSideTexture();
  const dirtTex = createDirtTexture();
  const oakPlankTex = createOakPlanksTexture();
  const oakLogTex = createOakLogTexture();
  const leavesTex = createLeavesTexture();
  const cobbleTex = createCobbleTexture();
  const waterTex = createWaterTexture();

  // Multi-material for Grass Block [right, left, top, bottom, front, back]
  const grassBlockMaterials = [
    new THREE.MeshStandardMaterial({ map: grassSideTex, roughness: 0.85 }),
    new THREE.MeshStandardMaterial({ map: grassSideTex, roughness: 0.85 }),
    new THREE.MeshStandardMaterial({ map: grassTopTex, roughness: 0.8 }),
    new THREE.MeshStandardMaterial({ map: dirtTex, roughness: 0.9 }),
    new THREE.MeshStandardMaterial({ map: grassSideTex, roughness: 0.85 }),
    new THREE.MeshStandardMaterial({ map: grassSideTex, roughness: 0.85 })
  ];

  const dirtMaterial = new THREE.MeshStandardMaterial({ map: dirtTex, roughness: 0.95 });
  const cobbleMaterial = new THREE.MeshStandardMaterial({ map: cobbleTex, roughness: 0.9 });
  const oakLogMaterial = new THREE.MeshStandardMaterial({ map: oakLogTex, roughness: 0.85 });
  const oakPlankMaterial = new THREE.MeshStandardMaterial({ map: oakPlankTex, roughness: 0.8 });
  const leavesMaterial = new THREE.MeshStandardMaterial({
    map: leavesTex,
    roughness: 0.6,
    transparent: true,
    opacity: 0.92
  });
  const glassMaterial = new THREE.MeshPhysicalMaterial({
    color: '#D8F3DC',
    roughness: 0.1,
    transmission: 0.75,
    thickness: 0.5,
    transparent: true,
    opacity: 0.85
  });
  const waterMaterial = new THREE.MeshStandardMaterial({
    map: waterTex,
    color: '#3B82F6',
    roughness: 0.2,
    metalness: 0.1,
    transparent: true,
    opacity: 0.82
  });
  const lanternGlowMaterial = new THREE.MeshBasicMaterial({
    color: '#FFAA00'
  });
  const ironMaterial = new THREE.MeshStandardMaterial({
    color: '#27272A',
    roughness: 0.7
  });

  // Base unit block geometry
  const boxGeom = new THREE.BoxGeometry(1, 1, 1);

  // 5. Lighting Rig
  // Hemisphere fill (sky light cream, ground soft green)
  const hemiLight = new THREE.HemisphereLight('#FAF5E8', '#405B3A', 1.1);
  scene.add(hemiLight);

  // Directional warm sunlight (Golden Hour)
  const sunLight = new THREE.DirectionalLight('#FFF3D6', 1.8);
  sunLight.position.set(22, 35, 18);
  sunLight.castShadow = !isSoftwareGl;
  if (!isSoftwareGl) {
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.near = 5;
    sunLight.shadow.camera.far = 80;
    const d = 22;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    sunLight.shadow.bias = -0.0004;
  }
  scene.add(sunLight);

  // Soft cool rim light from opposite side
  const rimLight = new THREE.DirectionalLight('#A3C9A8', 0.6);
  rimLight.position.set(-20, 15, -15);
  scene.add(rimLight);

  // 6. Master Island Group (for floating & bobbing animation)
  const islandGroup = new THREE.Group();
  scene.add(islandGroup);

  // A. Procedural Island Terrain
  const islandMeshGroup = new THREE.Group();
  islandGroup.add(islandMeshGroup);

  // Generate sculpted stepped island voxel grid
  const islandRadius = 8;
  const islandBlocks: { x: number; y: number; z: number; type: 'grass' | 'dirt' | 'stone' }[] = [];

  for (let x = -islandRadius; x <= islandRadius; x++) {
    for (let z = -islandRadius; z <= islandRadius; z++) {
      const dist = Math.sqrt(x * x + z * z);
      if (dist <= islandRadius) {
        // Natural irregular edge
        const noise = Math.sin(x * 0.8) * Math.cos(z * 0.8) * 1.5;
        const maxDist = islandRadius + noise;
        if (dist <= maxDist) {
          // Top grass layer (with natural plateau levels)
          const plateauHeight = (x > -1 && x < 5 && z > -3 && z < 4) ? 1 : 0;
          const hillBonus = (x < -2 && z < 0) ? 1 : 0;
          const topY = plateauHeight + hillBonus;

          islandBlocks.push({ x, y: topY, z, type: 'grass' });

          // 1-2 layers of dirt underneath
          const dirtDepth = 2;
          for (let d = 1; d <= dirtDepth; d++) {
            islandBlocks.push({ x, y: topY - d, z, type: 'dirt' });
          }

          // Stone tapering downwards to form floating stalactite core
          const stoneTaper = Math.max(0, Math.floor((islandRadius - dist) * 1.6));
          for (let s = 1; s <= stoneTaper; s++) {
            const stoneY = topY - dirtDepth - s;
            islandBlocks.push({ x, y: stoneY, z, type: 'stone' });
          }
        }
      }
    }
  }

  // Create instanced meshes for high performance
  const grassBlocks = islandBlocks.filter(b => b.type === 'grass');
  const dirtBlocks = islandBlocks.filter(b => b.type === 'dirt');
  const stoneBlocks = islandBlocks.filter(b => b.type === 'stone');

  const grassInstanced = new THREE.InstancedMesh(boxGeom, grassBlockMaterials, grassBlocks.length);
  grassInstanced.castShadow = !isSoftwareGl;
  grassInstanced.receiveShadow = !isSoftwareGl;
  const dummy = new THREE.Object3D();

  grassBlocks.forEach((b, i) => {
    dummy.position.set(b.x, b.y, b.z);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    grassInstanced.setMatrixAt(i, dummy.matrix);
  });
  grassInstanced.instanceMatrix.needsUpdate = true;
  islandMeshGroup.add(grassInstanced);

  const dirtInstanced = new THREE.InstancedMesh(boxGeom, dirtMaterial, dirtBlocks.length);
  dirtInstanced.castShadow = !isSoftwareGl;
  dirtInstanced.receiveShadow = !isSoftwareGl;
  dirtBlocks.forEach((b, i) => {
    dummy.position.set(b.x, b.y, b.z);
    dummy.updateMatrix();
    dirtInstanced.setMatrixAt(i, dummy.matrix);
  });
  dirtInstanced.instanceMatrix.needsUpdate = true;
  islandMeshGroup.add(dirtInstanced);

  const stoneInstanced = new THREE.InstancedMesh(boxGeom, cobbleMaterial, stoneBlocks.length);
  stoneInstanced.castShadow = !isSoftwareGl;
  stoneInstanced.receiveShadow = !isSoftwareGl;
  stoneBlocks.forEach((b, i) => {
    dummy.position.set(b.x, b.y, b.z);
    dummy.updateMatrix();
    stoneInstanced.setMatrixAt(i, dummy.matrix);
  });
  stoneInstanced.instanceMatrix.needsUpdate = true;
  islandMeshGroup.add(stoneInstanced);

  // B. Detailed Minecraft Wooden House
  const houseGroup = new THREE.Group();
  houseGroup.position.set(1, 1, 0); // Position on top of island plateau
  islandGroup.add(houseGroup);

  // House Dimensions: 5 wide (X: -2 to 2), 4 deep (Z: -2 to 1), 4 high
  const houseLogs: THREE.Vector3[] = [];
  const housePlanks: THREE.Vector3[] = [];
  const houseGlass: THREE.Vector3[] = [];
  const houseRoof: THREE.Vector3[] = [];

  // Corner Oak Logs
  for (let y = 0; y < 4; y++) {
    houseLogs.push(new THREE.Vector3(-2, y, -2));
    houseLogs.push(new THREE.Vector3(2, y, -2));
    houseLogs.push(new THREE.Vector3(-2, y, 1));
    houseLogs.push(new THREE.Vector3(2, y, 1));
  }

  // Wooden Plank Walls & Windows
  for (let y = 0; y < 3; y++) {
    // Back Wall (Z = -2)
    for (let x = -1; x <= 1; x++) {
      if (y === 1 && x === 0) houseGlass.push(new THREE.Vector3(x, y, -2));
      else housePlanks.push(new THREE.Vector3(x, y, -2));
    }
    // Left Wall (X = -2)
    for (let z = -1; z <= 0; z++) {
      if (y === 1 && z === -1) houseGlass.push(new THREE.Vector3(-2, y, z));
      else housePlanks.push(new THREE.Vector3(-2, y, z));
    }
    // Right Wall (X = 2)
    for (let z = -1; z <= 0; z++) {
      if (y === 1 && z === -1) houseGlass.push(new THREE.Vector3(2, y, z));
      else housePlanks.push(new THREE.Vector3(2, y, z));
    }
    // Front Wall (Z = 1)
    for (let x = -1; x <= 1; x++) {
      if (x === 0 && (y === 0 || y === 1)) {
        // Doorway: leave open for door
      } else if (x === -1 && y === 1) {
        houseGlass.push(new THREE.Vector3(x, y, 1));
      } else {
        housePlanks.push(new THREE.Vector3(x, y, 1));
      }
    }
  }

  // Peaked Roof Stairs & Overhangs (Z from -3 to 2, X stepped)
  for (let z = -3; z <= 2; z++) {
    // Eaves level
    houseRoof.push(new THREE.Vector3(-3, 3, z));
    houseRoof.push(new THREE.Vector3(3, 3, z));

    // Mid roof level
    houseRoof.push(new THREE.Vector3(-2, 4, z));
    houseRoof.push(new THREE.Vector3(2, 4, z));

    // Peak level
    houseRoof.push(new THREE.Vector3(-1, 5, z));
    houseRoof.push(new THREE.Vector3(0, 5, z));
    houseRoof.push(new THREE.Vector3(1, 5, z));
  }

  // Build house instanced parts
  const makeInstanced = (positions: THREE.Vector3[], mat: THREE.Material) => {
    const mesh = new THREE.InstancedMesh(boxGeom, mat, positions.length);
    mesh.castShadow = !isSoftwareGl;
    mesh.receiveShadow = !isSoftwareGl;
    positions.forEach((pos, idx) => {
      dummy.position.copy(pos);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      mesh.setMatrixAt(idx, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
    return mesh;
  };

  houseGroup.add(makeInstanced(houseLogs, oakLogMaterial));
  houseGroup.add(makeInstanced(housePlanks, oakPlankMaterial));
  houseGroup.add(makeInstanced(houseGlass, glassMaterial));
  houseGroup.add(makeInstanced(houseRoof, cobbleMaterial));

  // Wooden Door
  const doorGeom = new THREE.BoxGeometry(0.85, 1.85, 0.1);
  const doorMesh = new THREE.Mesh(doorGeom, oakPlankMaterial);
  doorMesh.position.set(0, 0.95, 0.95);
  doorMesh.castShadow = true;
  houseGroup.add(doorMesh);

  // Chimney on back left
  const chimneyGeom = new THREE.BoxGeometry(1, 3.5, 1);
  const chimneyMesh = new THREE.Mesh(chimneyGeom, cobbleMaterial);
  chimneyMesh.position.set(-2.5, 4.5, -1);
  chimneyMesh.castShadow = true;
  houseGroup.add(chimneyMesh);

  // Hanging Minecraft Lantern
  const lanternGroup = new THREE.Group();
  lanternGroup.position.set(0.8, 2.1, 1.6);
  houseGroup.add(lanternGroup);

  const lanternIronGeom = new THREE.BoxGeometry(0.3, 0.45, 0.3);
  const lanternIron = new THREE.Mesh(lanternIronGeom, ironMaterial);
  lanternGroup.add(lanternIron);

  const lanternCoreGeom = new THREE.BoxGeometry(0.2, 0.3, 0.2);
  const lanternCore = new THREE.Mesh(lanternCoreGeom, lanternGlowMaterial);
  lanternGroup.add(lanternCore);

  const lanternLight = new THREE.PointLight('#FFAA00', 1.8, 9, 1.5);
  lanternLight.position.set(0, 0, 0);
  lanternGroup.add(lanternLight);

  // Chimney Smoke Particles
  const smokeCount = 14;
  const smokeGeom = new THREE.BufferGeometry();
  const smokePositions = new Float32Array(smokeCount * 3);
  const smokeScales = new Float32Array(smokeCount);
  const smokeAges = new Float32Array(smokeCount);

  for (let i = 0; i < smokeCount; i++) {
    smokePositions[i * 3 + 0] = -1.5 + (Math.random() - 0.5) * 0.4;
    smokePositions[i * 3 + 1] = 6.5 + (i / smokeCount) * 4;
    smokePositions[i * 3 + 2] = -1 + (Math.random() - 0.5) * 0.4;
    smokeScales[i] = 0.3 + Math.random() * 0.3;
    smokeAges[i] = i / smokeCount;
  }
  smokeGeom.setAttribute('position', new THREE.BufferAttribute(smokePositions, 3));

  const smokeMaterial = new THREE.PointsMaterial({
    color: '#D4CEBF',
    size: 0.65,
    transparent: true,
    opacity: 0.7,
    blending: THREE.NormalBlending
  });
  const smokePoints = new THREE.Points(smokeGeom, smokeMaterial);
  houseGroup.add(smokePoints);

  // C. Minecraft Trees (1 Large Oak, 1 Birch, 1 Mini Tree)
  const treesGroup = new THREE.Group();
  islandGroup.add(treesGroup);

  function createVoxelTree(x: number, y: number, z: number, trunkHeight: number) {
    const treeGroup = new THREE.Group();
    treeGroup.position.set(x, y, z);

    // Trunk
    const trunkGeom = new THREE.BoxGeometry(1, trunkHeight, 1);
    const trunkMesh = new THREE.Mesh(trunkGeom, oakLogMaterial);
    trunkMesh.position.set(0, trunkHeight / 2, 0);
    trunkMesh.castShadow = true;
    treeGroup.add(trunkMesh);

    // Leaf cluster (cube layers)
    const leafBlocks: THREE.Vector3[] = [];
    const baseY = trunkHeight;

    // Layer 1 (5x5 around trunk top)
    for (let lx = -2; lx <= 2; lx++) {
      for (let lz = -2; lz <= 2; lz++) {
        if (Math.abs(lx) === 2 && Math.abs(lz) === 2 && Math.random() > 0.4) continue;
        leafBlocks.push(new THREE.Vector3(lx, baseY, lz));
        leafBlocks.push(new THREE.Vector3(lx, baseY + 1, lz));
      }
    }
    // Layer 2 (3x3 top)
    for (let lx = -1; lx <= 1; lx++) {
      for (let lz = -1; lz <= 1; lz++) {
        leafBlocks.push(new THREE.Vector3(lx, baseY + 2, lz));
      }
    }
    // Layer 3 (cross crown)
    leafBlocks.push(new THREE.Vector3(0, baseY + 3, 0));
    leafBlocks.push(new THREE.Vector3(1, baseY + 3, 0));
    leafBlocks.push(new THREE.Vector3(-1, baseY + 3, 0));
    leafBlocks.push(new THREE.Vector3(0, baseY + 3, 1));
    leafBlocks.push(new THREE.Vector3(0, baseY + 3, -1));

    const leavesInstanced = makeInstanced(leafBlocks, leavesMaterial);
    treeGroup.add(leavesInstanced);
    treesGroup.add(treeGroup);
    return treeGroup;
  }

  const tree1 = createVoxelTree(-4.5, 0.5, -2, 5);
  const tree2 = createVoxelTree(4.5, 0.5, -4, 4);
  const tree3 = createVoxelTree(-3, 0.5, 3.5, 3);

  // D. Flowing Waterfall
  // Spring origin near house, cascades over the cliff edge at X = 5, Z = 2
  const waterfallGroup = new THREE.Group();
  islandGroup.add(waterfallGroup);

  // Surface stream
  const streamBlocks: THREE.Vector3[] = [
    new THREE.Vector3(3, 1.1, 1),
    new THREE.Vector3(4, 1.1, 1.5),
    new THREE.Vector3(5, 1.05, 2),
    new THREE.Vector3(6, 0.95, 2.5)
  ];
  streamBlocks.forEach(pos => {
    const streamSegment = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.25, 1.2), waterMaterial);
    streamSegment.position.copy(pos);
    waterfallGroup.add(streamSegment);
  });

  // Vertical falling water columns pouring down into the abyss
  const fallHeight = 16;
  const fallGeom = new THREE.BoxGeometry(1.4, fallHeight, 0.5);
  const waterfallMesh = new THREE.Mesh(fallGeom, waterMaterial);
  waterfallMesh.position.set(6.8, -6.5, 2.5);
  waterfallGroup.add(waterfallMesh);

  // Splash Foam Particles at the bottom
  const splashCount = 28;
  const splashGeom = new THREE.BufferGeometry();
  const splashPositions = new Float32Array(splashCount * 3);
  const splashVelocities = new Float32Array(splashCount * 3);

  for (let i = 0; i < splashCount; i++) {
    splashPositions[i * 3 + 0] = 6.8 + (Math.random() - 0.5) * 1.5;
    splashPositions[i * 3 + 1] = -14.5 + Math.random() * 2;
    splashPositions[i * 3 + 2] = 2.5 + (Math.random() - 0.5) * 1.5;

    splashVelocities[i * 3 + 0] = (Math.random() - 0.5) * 0.04;
    splashVelocities[i * 3 + 1] = 0.05 + Math.random() * 0.06;
    splashVelocities[i * 3 + 2] = (Math.random() - 0.5) * 0.04;
  }
  splashGeom.setAttribute('position', new THREE.BufferAttribute(splashPositions, 3));
  const splashMaterial = new THREE.PointsMaterial({
    color: '#E0F2FE',
    size: 0.45,
    transparent: true,
    opacity: 0.85
  });
  const splashPoints = new THREE.Points(splashGeom, splashMaterial);
  waterfallGroup.add(splashPoints);

  // E. Floating Satellite Grass Blocks & Mini-Islands
  const floatingBlockGroup = new THREE.Group();
  scene.add(floatingBlockGroup);

  const satelliteBlocks: { obj: THREE.Group; baseY: number; speed: number; phase: number }[] = [];

  const satData = [
    { x: -11, y: 3, z: 5, size: 1.5 },
    { x: 12, y: -2, z: 8, size: 2 },
    { x: -9, y: -5, z: -8, size: 1.2 },
    { x: 11, y: 6, z: -7, size: 1.4 },
    { x: -6, y: 8, z: 9, size: 1 },
    { x: 8, y: -7, z: -10, size: 1.8 }
  ];

  satData.forEach((sd, idx) => {
    const grp = new THREE.Group();
    grp.position.set(sd.x, sd.y, sd.z);

    // Mini island: 1 top grass, 1-2 dirt underneath
    const top = new THREE.Mesh(new THREE.BoxGeometry(sd.size, sd.size * 0.6, sd.size), grassBlockMaterials);
    top.castShadow = true;
    grp.add(top);

    const bottom = new THREE.Mesh(new THREE.BoxGeometry(sd.size * 0.7, sd.size * 0.8, sd.size * 0.7), dirtMaterial);
    bottom.position.set(0, -sd.size * 0.6, 0);
    bottom.castShadow = true;
    grp.add(bottom);

    // Small flower or bush on top of some
    if (idx % 2 === 0) {
      const flower = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.5, 0.3), new THREE.MeshStandardMaterial({ color: '#E11D48' }));
      flower.position.set(0, sd.size * 0.4, 0);
      grp.add(flower);
    }

    floatingBlockGroup.add(grp);
    satelliteBlocks.push({
      obj: grp,
      baseY: sd.y,
      speed: 0.8 + idx * 0.2,
      phase: idx * 1.2
    });
  });

  // F. Flying Minecraft Voxel Birds
  const birdsGroup = new THREE.Group();
  scene.add(birdsGroup);

  interface Bird {
    group: THREE.Group;
    leftWing: THREE.Mesh;
    rightWing: THREE.Mesh;
    orbitRadius: number;
    orbitSpeed: number;
    orbitAngle: number;
    baseHeight: number;
  }

  const birds: Bird[] = [];
  const birdMaterial = new THREE.MeshStandardMaterial({ color: '#1E293B', roughness: 0.8 });

  for (let b = 0; b < 3; b++) {
    const birdGrp = new THREE.Group();
    // Body
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.25, 0.6), birdMaterial);
    birdGrp.add(body);
    // Beak
    const beak = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.1, 0.2), new THREE.MeshStandardMaterial({ color: '#F59E0B' }));
    beak.position.set(0, -0.02, 0.38);
    birdGrp.add(beak);
    // Wings
    const wingGeom = new THREE.BoxGeometry(0.6, 0.06, 0.35);
    const leftWing = new THREE.Mesh(wingGeom, birdMaterial);
    leftWing.position.set(-0.45, 0.05, 0);
    birdGrp.add(leftWing);

    const rightWing = new THREE.Mesh(wingGeom, birdMaterial);
    rightWing.position.set(0.45, 0.05, 0);
    birdGrp.add(rightWing);

    birdsGroup.add(birdGrp);
    birds.push({
      group: birdGrp,
      leftWing,
      rightWing,
      orbitRadius: 13 + b * 4,
      orbitSpeed: 0.35 + b * 0.1,
      orbitAngle: (b * Math.PI * 2) / 3,
      baseHeight: 7 + b * 2.5
    });
  }

  // G. Drifting Fluffy Voxel Clouds
  const cloudsGroup = new THREE.Group();
  scene.add(cloudsGroup);

  const cloudMaterial = new THREE.MeshStandardMaterial({
    color: '#FFFFFF',
    roughness: 0.3,
    transparent: true,
    opacity: 0.88
  });

  interface VoxelCloud {
    group: THREE.Group;
    speed: number;
    xLimit: number;
  }
  const clouds: VoxelCloud[] = [];

  for (let c = 0; c < 5; c++) {
    const cGrp = new THREE.Group();
    const clusterCount = 5 + Math.floor(Math.random() * 4);
    for (let k = 0; k < clusterCount; k++) {
      const cBox = new THREE.Mesh(
        new THREE.BoxGeometry(3 + Math.random() * 2, 1.2 + Math.random() * 0.6, 2 + Math.random() * 1.5),
        cloudMaterial
      );
      cBox.position.set(
        (Math.random() - 0.5) * 4,
        (Math.random() - 0.5) * 0.5,
        (Math.random() - 0.5) * 3
      );
      cGrp.add(cBox);
    }
    cGrp.position.set(
      (Math.random() - 0.5) * 50,
      12 + Math.random() * 6,
      -18 + (Math.random() - 0.5) * 15
    );
    cloudsGroup.add(cGrp);
    clouds.push({
      group: cGrp,
      speed: 0.25 + Math.random() * 0.35,
      xLimit: 38
    });
  }

  // H. Environmental Spore & Pollen Particles
  const sporeCount = 45;
  const sporeGeom = new THREE.BufferGeometry();
  const sporePos = new Float32Array(sporeCount * 3);
  for (let i = 0; i < sporeCount; i++) {
    sporePos[i * 3 + 0] = (Math.random() - 0.5) * 26;
    sporePos[i * 3 + 1] = -2 + Math.random() * 16;
    sporePos[i * 3 + 2] = (Math.random() - 0.5) * 26;
  }
  sporeGeom.setAttribute('position', new THREE.BufferAttribute(sporePos, 3));
  const sporeMaterial = new THREE.PointsMaterial({
    color: '#A3C9A8',
    size: 0.22,
    transparent: true,
    opacity: 0.65
  });
  const sporePoints = new THREE.Points(sporeGeom, sporeMaterial);
  scene.add(sporePoints);

  // 7. Interactive State
  let scrollProgress = 0;
  let pointerX = 0;
  let pointerY = 0;
  let bounceProgress = 0;
  let lastTime = performance.now();

  // Raycasting for clicking on the island
  const raycaster = new THREE.Raycaster();
  const pointerNorm = new THREE.Vector2();

  function onPointerDown(e: MouseEvent) {
    const rect = renderer.domElement.getBoundingClientRect();
    pointerNorm.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerNorm.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(pointerNorm, camera);
    const intersects = raycaster.intersectObjects(islandGroup.children, true);
    if (intersects.length > 0) {
      triggerBounce();
      sounds.playBlockClick();
    }
  }
  renderer.domElement.addEventListener('pointerdown', onPointerDown);

  function triggerBounce() {
    bounceProgress = 1.0;
  }

  // 8. Render & Animation Loop
  let animationFrameId: number;

  function render(time: number) {
    const delta = Math.min((time - lastTime) / 1000, 0.1);
    lastTime = time;

    // A. Island gentle floating bob
    const floatY = Math.sin(time * 0.0012) * 0.45;
    islandGroup.position.y = floatY;

    // Bounce decay if clicked
    if (bounceProgress > 0) {
      bounceProgress = Math.max(0, bounceProgress - delta * 3.5);
      islandGroup.position.y += Math.sin(bounceProgress * Math.PI * 4) * 0.6 * bounceProgress;
    }

    // B. Tree foliage subtle sway
    const leafSway = Math.sin(time * 0.002) * 0.04;
    tree1.rotation.z = leafSway;
    tree2.rotation.x = leafSway * 0.8;
    tree3.rotation.z = -leafSway * 0.7;

    // C. Waterfall texture offset & foam splash
    waterTex.offset.y -= delta * 0.85;
    const splashPosAttr = splashGeom.attributes.position as THREE.BufferAttribute;
    const splashArray = splashPosAttr.array as Float32Array;
    for (let i = 0; i < splashCount; i++) {
      splashArray[i * 3 + 0] += splashVelocities[i * 3 + 0];
      splashArray[i * 3 + 1] += splashVelocities[i * 3 + 1];
      splashArray[i * 3 + 2] += splashVelocities[i * 3 + 2];

      // Reset when particle reaches top of splash
      if (splashArray[i * 3 + 1] > -12.5) {
        splashArray[i * 3 + 0] = 6.8 + (Math.random() - 0.5) * 1.5;
        splashArray[i * 3 + 1] = -14.5;
        splashArray[i * 3 + 2] = 2.5 + (Math.random() - 0.5) * 1.5;
      }
    }
    splashPosAttr.needsUpdate = true;

    // D. Chimney Smoke rising
    const smokePosAttr = smokeGeom.attributes.position as THREE.BufferAttribute;
    const smokeArray = smokePosAttr.array as Float32Array;
    for (let i = 0; i < smokeCount; i++) {
      smokeArray[i * 3 + 1] += delta * 1.6;
      smokeArray[i * 3 + 0] += Math.sin(time * 0.003 + i) * 0.015;
      if (smokeArray[i * 3 + 1] > 11) {
        smokeArray[i * 3 + 1] = 6.5;
        smokeArray[i * 3 + 0] = -1.5 + (Math.random() - 0.5) * 0.3;
      }
    }
    smokePosAttr.needsUpdate = true;

    // E. Lantern subtle flicker
    lanternLight.intensity = 1.7 + Math.sin(time * 0.008) * 0.3 + (Math.random() - 0.5) * 0.15;

    // F. Satellite floating blocks
    satelliteBlocks.forEach(sb => {
      sb.obj.position.y = sb.baseY + Math.sin(time * 0.001 * sb.speed + sb.phase) * 0.5;
      sb.obj.rotation.y += delta * 0.06;
    });

    // G. Flying Birds
    birds.forEach((bird, idx) => {
      bird.orbitAngle += delta * bird.orbitSpeed;
      const bx = Math.cos(bird.orbitAngle) * bird.orbitRadius;
      const bz = Math.sin(bird.orbitAngle) * bird.orbitRadius;
      bird.group.position.set(bx, bird.baseHeight + Math.sin(time * 0.002 + idx) * 0.8, bz);

      // Point in direction of flight
      const nextAngle = bird.orbitAngle + 0.05;
      const nx = Math.cos(nextAngle) * bird.orbitRadius;
      const nz = Math.sin(nextAngle) * bird.orbitRadius;
      bird.group.lookAt(nx, bird.group.position.y, nz);

      // Flap wings
      const wingFlap = Math.sin(time * 0.018 * (1 + idx * 0.2)) * 0.65;
      bird.leftWing.rotation.z = wingFlap;
      bird.rightWing.rotation.z = -wingFlap;
    });

    // H. Drifting Clouds
    clouds.forEach(cl => {
      cl.group.position.x += delta * cl.speed;
      if (cl.group.position.x > cl.xLimit) {
        cl.group.position.x = -cl.xLimit;
      }
    });

    // I. Spores drifting
    const sporePosAttr = sporeGeom.attributes.position as THREE.BufferAttribute;
    const sArray = sporePosAttr.array as Float32Array;
    for (let i = 0; i < sporeCount; i++) {
      sArray[i * 3 + 1] += delta * 0.4;
      sArray[i * 3 + 0] += Math.sin(time * 0.001 + i) * 0.02;
      if (sArray[i * 3 + 1] > 18) {
        sArray[i * 3 + 1] = -3;
      }
    }
    sporePosAttr.needsUpdate = true;

    // J. Cinematic Camera Parallax & Scroll Transition
    // Base camera positions based on scroll
    // At scrollProgress = 0: viewing hero island
    // As user scrolls: camera orbits gracefully, shifting perspective
    const scrollAngle = scrollProgress * Math.PI * 0.8;
    const camRadius = 24 + scrollProgress * 6;
    const targetX = Math.cos(0.7 + scrollAngle) * camRadius + pointerX * 3.5;
    const targetY = 11 - scrollProgress * 7 + pointerY * 2.5;
    const targetZ = Math.sin(0.7 + scrollAngle) * camRadius - pointerY * 2;

    targetCamPos.set(targetX, targetY, targetZ);
    currentCamPos.lerp(targetCamPos, 0.05);
    camera.position.copy(currentCamPos);

    // LookAt position also tracks gently
    _vec3.set(1.5 - scrollProgress * 4, -scrollProgress * 2, 0);
    camLookAt.lerp(_vec3, 0.05);
    camera.lookAt(camLookAt);

    // Island slight rotation with scroll
    islandGroup.rotation.y = THREE.MathUtils.lerp(islandGroup.rotation.y, scrollProgress * 0.6, 0.05);

    renderer.render(scene, camera);
    animationFrameId = requestAnimationFrame(render);
  }

  animationFrameId = requestAnimationFrame(render);

  function resize() {
    if (!container) return;
    const w = container.clientWidth;
    const h = container.clientHeight;
    camera.aspect = w / Math.max(1, h);
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }

  window.addEventListener('resize', resize);

  return {
    domElement: renderer.domElement,
    resize,
    setScrollProgress: (progress: number) => {
      scrollProgress = progress;
    },
    setPointer: (x: number, y: number) => {
      pointerX = x;
      pointerY = y;
    },
    triggerBounce,
    dispose: () => {
      window.removeEventListener('resize', resize);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      cancelAnimationFrame(animationFrameId);

      // Dispose geometries & textures
      boxGeom.dispose();
      grassTopTex.dispose();
      grassSideTex.dispose();
      dirtTex.dispose();
      oakPlankTex.dispose();
      oakLogTex.dispose();
      leavesTex.dispose();
      cobbleTex.dispose();
      waterTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement) {
        renderer.domElement.parentElement.removeChild(renderer.domElement);
      }
    }
  };
}
