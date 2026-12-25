# Pepsi × Coca-Cola — Cinematic 3D Beverage Experience

A high-budget digital beverage campaign website combining realistic 3D product rendering, cinematic studio lighting, scroll-scrubbed storytelling, dynamic brand theming, floating props, and an interactive shopping cart.

---

## Features

- **Realistic 3D Beverage Cans**:
  - Detailed procedural geometry: aerodynamic aluminum body, tapered neck curve, chime rim, countersunk lid, scored pour opening, rivet, and pull tab with finger ring.
  - High-resolution procedural canvas textures (2048×1024) with vector-grade Pepsi and Coca-Cola branding, nutrition panels, and barcodes.
  - Physically based materials (`MeshPhysicalMaterial`) with brushed aluminum metalness, clearcoat reflections, and sub-zero condensation bump maps.
  - Instanced 3D surface water droplets that catch studio lighting.

- **Persistent Full-Viewport 3D Canvas**:
  - Transparent Three.js WebGL canvas pinned across all sections.
  - Seamless interpolation between section poses (position, scale, tilt, and lighting).
  - Continuous automatic turntable rotation, manual touch/mouse drag-to-spin, and 90° quick-turn controls.
  - `RoomEnvironment` PMREM reflections and 3-point studio lighting rig with dynamic rim lighting (cool blue for Pepsi, warm red for Coca-Cola).

- **Dynamic Dual-Brand Color System**:
  - **Pepsi Theme**: Royal blue canvas (`#1554D1`), light blue glow (`#72B7FF`), deep blue edges (`#082B83`), accent red (`#F52536`), ribbon (`#DDEEFF`).
  - **Coca-Cola Theme**: Crimson canvas (`#D71920`), warm glow (`#FF7771`), deep red edges (`#850A14`), accent (`#FFD8C4`), ribbon (`#FFF1E8`).
  - Smooth 0.8–1.2s color and lighting interpolation on product switch or scroll.

- **Floating 3D Props**:
  - Transparent faceted ice cube (upper-left).
  - Realistic multi-cube ice cluster (upper-right).
  - Refreshing lime/lemon citrus slice with pulp vesicles and textured peel.
  - Dynamic suspended amber cola splash droplets.

- **Cinematic Storytelling Sections**:
  1. **Full-Screen Cinematic Hero**: Oversized display typography, vertical ribbon headline (`BOLD REFRESHMENT`), elliptical orbit ring with draggable handle, product thumbnails, price/size/quantity controls, and review badge.
  2. **The Pepsi Experience**: 01 / PEPSI story, tasting metrics, curved SVG ribbon with animated text marquee (`BOLD TASTE — PEPSI — ICE COLD — REFRESHMENT —`).
  3. **Coca-Cola Classic**: 02 / COCA-COLA story, heritage stats (Est. 1886), flowing contour wave.
  4. **Product Craftsmanship**: Detail callouts (Can Geometry, Botanical Formula, Sub-Zero Condensation) with connecting pointer lines and interactive 3D rotation.
  5. **Choose Your Cola (Collection)**: Side-by-side interactive cards with 3D hover effects, size options (250ml, 330ml, 500ml), and instant cart addition.
  6. **Refreshment Ritual**: 3-step sequence (Chill, Open, Enjoy) centered around the frosted can.
  7. **Dual-Can Finale**: Side-by-side Pepsi and Coca-Cola cans on a split blue/red background with direct shopping CTAs.
  8. **Footer**: Quick navigation, social icons, Back to Top, and oversized typographic `REFRESH.` backdrop.

- **Functional Client-Side Shopping Cart**:
  - Persistent cart synced with `localStorage`.
  - Slide-in cart drawer from the right with thumbnail badges, size indicators, and quantity steppers.
  - Demo checkout modal with express chilled delivery options and celebration confetti (`canvas-confetti`).

---

## Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser at `http://localhost:3000`.

---

## Asset Architecture

The project features a 100% procedural 3D pipeline with zero external 404 dependencies:
- **`src/3d/textureGenerator.ts`**: High-resolution 2048×1024 canvas textures for Pepsi, Coca-Cola, condensation bump maps, and citrus slices.
- **`src/3d/CanMesh.ts`**: Composite multi-part PBR can geometry.
- **`src/3d/FloatingProps.ts`**: Transmissive ice cubes, citrus slices, and suspended cola droplets.
- **`src/3d/SceneManager.ts`**: Camera choreography, studio lighting, and scroll interpolation.
