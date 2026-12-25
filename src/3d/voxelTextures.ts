import * as THREE from 'three';

// Generates procedural authentic 16x16 Minecraft pixel textures with NearestFilter

function createPixelTexture(
  pixels: string[][],
  palette: Record<string, string>
): THREE.CanvasTexture {
  const size = 16;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const char = pixels[y]?.[x] || ' ';
      ctx.fillStyle = palette[char] || '#000000';
      ctx.fillRect(x, y, 1, 1);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// 1. Grass Top Texture
export function createGrassTopTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext('2d')!;

  const greens = ['#5b8c36', '#669a3d', '#538231', '#4d7a2d', '#72a945'];
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      // Deterministic pseudo-random pattern based on coordinates
      const n = (Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1;
      const idx = Math.floor(Math.abs(n) * greens.length);
      ctx.fillStyle = greens[idx];
      ctx.fillRect(x, y, 1, 1);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// 2. Dirt Texture
export function createDirtTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext('2d')!;

  const browns = ['#866043', '#795438', '#684830', '#906748', '#5b3d26'];
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const n = (Math.sin(x * 34.123 + y * 65.432) * 23421.12) % 1;
      const idx = Math.floor(Math.abs(n) * browns.length);
      ctx.fillStyle = browns[idx];
      ctx.fillRect(x, y, 1, 1);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// 3. Grass Side (top 4-5px grass drips, bottom dirt)
export function createGrassSideTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext('2d')!;

  const greens = ['#5b8c36', '#669a3d', '#538231', '#72a945'];
  const browns = ['#866043', '#795438', '#684830', '#906748'];

  // Drip depths per column
  const dripDepths = [3, 4, 3, 5, 4, 3, 4, 5, 4, 3, 4, 3, 5, 4, 3, 4];

  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const n = (Math.sin(x * 54.3 + y * 21.7) * 43124.5) % 1;
      if (y < dripDepths[x]) {
        const idx = Math.floor(Math.abs(n) * greens.length);
        ctx.fillStyle = greens[idx];
      } else {
        const idx = Math.floor(Math.abs(n) * browns.length);
        ctx.fillStyle = browns[idx];
      }
      ctx.fillRect(x, y, 1, 1);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// 4. Oak Wood Planks
export function createOakPlanksTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext('2d')!;

  const plankColors = ['#bc9862', '#b38e56', '#a9844e', '#c5a26c'];
  const seamColor = '#735732';

  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      if (y % 4 === 0) {
        ctx.fillStyle = seamColor;
      } else if (
        (y < 4 && x === 8) ||
        (y >= 4 && y < 8 && (x === 4 || x === 12)) ||
        (y >= 8 && y < 12 && x === 8) ||
        (y >= 12 && (x === 4 || x === 12))
      ) {
        ctx.fillStyle = seamColor;
      } else {
        const n = (Math.sin(x * 9.1 + y * 81.3) * 1234.5) % 1;
        ctx.fillStyle = plankColors[Math.floor(Math.abs(n) * plankColors.length)];
      }
      ctx.fillRect(x, y, 1, 1);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// 5. Oak Log Bark
export function createOakLogTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext('2d')!;

  const bark = ['#6b5335', '#5a4329', '#7a603f', '#4d3821'];
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const n = (Math.sin(x * 2.1 + y * 94.2) * 4124.8) % 1;
      ctx.fillStyle = bark[Math.floor(Math.abs(n) * bark.length)];
      ctx.fillRect(x, y, 1, 1);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// 6. Tree Leaves Texture
export function createLeavesTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext('2d')!;

  const leaves = ['#457a26', '#3b6a1f', '#548f30', '#2d5317'];
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const n = (Math.sin(x * 17.5 + y * 63.8) * 8923.4) % 1;
      ctx.fillStyle = leaves[Math.floor(Math.abs(n) * leaves.length)];
      ctx.fillRect(x, y, 1, 1);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// 7. Cobblestone / Roof Texture
export function createCobbleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext('2d')!;

  const grays = ['#757575', '#8a8a8a', '#616161', '#545454', '#9e9e9e'];
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const n = (Math.sin(x * 88.2 + y * 13.9) * 3125.7) % 1;
      ctx.fillStyle = grays[Math.floor(Math.abs(n) * grays.length)];
      ctx.fillRect(x, y, 1, 1);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// 8. Water Texture
export function createWaterTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 32;
  const ctx = canvas.getContext('2d')!;

  const blues = ['#3b82f6', '#2563eb', '#60a5fa', '#93c5fd', '#1d4ed8'];
  for (let y = 0; y < 32; y++) {
    for (let x = 0; x < 32; x++) {
      const n = (Math.sin(x * 0.4 + y * 0.3) + Math.cos(x * 0.2 - y * 0.5)) * 0.5 + 0.5;
      const idx = Math.floor(n * blues.length) % blues.length;
      ctx.fillStyle = blues[idx];
      ctx.fillRect(x, y, 1, 1);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}
