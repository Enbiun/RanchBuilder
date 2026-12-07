// Procedural 128x128 2:1 Dimetric Isometric Equestrian Tiles, Ranch Presets & Live Horse Herd Simulator

export const RANCH_CUSTOM_TILES = [
  {
    id: 'h01_paddock_fence',
    label: 'Split-Rail Horse Paddock',
    category: 'ranch',
    doc: 'Lush clover and timothy grazing paddock enclosed by cedar split-rail fencing, fresh water trough, and mineral salt block.'
  },
  {
    id: 'h02_round_pen',
    label: 'Sand Round-Pen Ring',
    category: 'ranch',
    doc: 'Circular golden-sand lunging and breaking ring with timber rail posts and center training pivot. Boosts Dressage & Obedience.'
  },
  {
    id: 'h03_jumping_arena',
    label: 'Show-Jumping Oxer Arena',
    category: 'ranch',
    doc: 'Raked white-sand equestrian arena with red-and-white striped oxer jump standards and cavaletti poles. Boosts Jumping skill.'
  },
  {
    id: 'h04_stable_row',
    label: 'Timber Box-Stall Stables',
    category: 'ranch',
    doc: 'Cedar box-stall stable row with Dutch half-doors, hay racks, tack room lantern, and golden stallion weathervane.'
  },
  {
    id: 'h05_feed_hay_barn',
    label: 'Alfalfa Hay Barn & Bunks',
    category: 'ranch',
    doc: 'Open-gable timber hay pavilion stacked with golden square alfalfa bales and oat feed bunks (+3 Hay Bales/day).'
  },
  {
    id: 'h06_wash_groom_stall',
    label: 'Outdoor Wash & Groom Bay',
    category: 'ranch',
    doc: 'Cobblestone grooming apron with timber cross-tie posts, oak water barrel, leather saddle rack, and farrier caddy.'
  },
  {
    id: 'h07_foaling_pasture',
    label: 'Mare & Foal Clover Nursery',
    category: 'ranch',
    doc: 'White-rail nursery pasture with cedar run-in shelter, sweet white clover blossoms, and warm straw bedding.'
  },
  {
    id: 'h08_derby_track',
    label: 'Cloverleaf Barrel Derby Track',
    category: 'ranch',
    doc: 'Cambered western dirt track with white inner rail and red-white-blue cloverleaf racing barrels. Boosts Speed skill.'
  }
];

export const RANCH_FEATURED_EXISTING_IDS = new Set([
  'b13_barn_silo',
  'b04_windmill',
  'b03_blacksmith_forge',
  'b01_cottage_red',
  'b20_noble_manor',
  'd12_meadow_wildflowers',
  's35_farm_var1_wheat_scarecrow',
  's38_farm_var4_apple_cider_press',
  'r33_road_var3_coaching_crossroads',
  'l23_royal_coach_procession',
  'l25_highland_cattle_pasture',
  'l41_wine_barrel_dray_falconer',
  'b43_nomad_yurt_sw',
  'b11_carpenter_sawmill',
  'd02_village_well',
  'd09_merchant_cart_camp',
  's32_slope_var4_shepherd_pasture',
  's40_farm_var6_kitchen_garden'
]);

export const RANCH_TILE_OVERRIDES = {
  b13_barn_silo: {
    label: 'Grand Crimson Horse Barn & Silo',
    doc: 'Main homestead horse barn with crimson timber walls, hayloft hoist, and stone oat silo (+$35 & +2 Hay/day).'
  },
  b03_blacksmith_forge: {
    label: 'Farrier & Horseshoe Forge',
    doc: 'Ranch farrier forge with glowing coal hearth, iron anvil, and custom horseshoes for peak hoof care.'
  },
  b01_cottage_red: {
    label: 'Wrangler Homestead Cottage',
    doc: 'Cozy half-timbered ranch hand cottage with terracotta roof, rain barrel, and split firewood.'
  },
  b04_windmill: {
    label: 'Pasture Windpump & Grain Mill',
    doc: 'Timber grain windmill grinding rolled oats and pumping fresh well water to ranch troughs.'
  },
  b20_noble_manor: {
    label: 'Equestrian Estate Main Lodge',
    doc: 'Grand L-wing ranch owner lodge and trophy hall overlooking the paddocks (+$45 boarding prestige/day).'
  },
  d12_meadow_wildflowers: {
    label: 'Clover & Timothy Grazing Pasture',
    doc: 'Lush open ranch pasture carpeted with sweet clover, timothy grass, and wildflowers for grazing horses.'
  },
  s35_farm_var1_wheat_scarecrow: {
    label: 'Golden Oat & Hay Harvest Field',
    doc: 'Sun-ripened oat and hay field with bundled sheaves and straw scarecrow (+2 Hay Bales/day).'
  },
  r33_road_var3_coaching_crossroads: {
    label: 'Bridle Crossroads & Water Trough',
    doc: 'Equestrian trail junction with timber guidepost and carved stone horse watering trough.'
  },
  d09_merchant_cart_camp: {
    label: 'Hay & Tack Supply Wagon',
    doc: 'Wooden ranch supply wagon loaded with leather tack, oat barrels, and feed sacks.'
  }
};

// Helper to draw an isometric diamond base (128x128 canvas, diamond at y=64..128)
function drawIsoBase(ctx, topFill, leftBevel, rightBevel, speckleColors = []) {
  ctx.clearRect(0, 0, 128, 128);

  // Left thickness skirt
  ctx.fillStyle = leftBevel;
  ctx.beginPath();
  ctx.moveTo(0, 96);
  ctx.lineTo(64, 128);
  ctx.lineTo(64, 124);
  ctx.lineTo(0, 92);
  ctx.closePath();
  ctx.fill();

  // Right thickness skirt
  ctx.fillStyle = rightBevel;
  ctx.beginPath();
  ctx.moveTo(128, 96);
  ctx.lineTo(64, 128);
  ctx.lineTo(64, 124);
  ctx.lineTo(128, 92);
  ctx.closePath();
  ctx.fill();

  // Top diamond (0,94) - (64,62) - (128,94) - (64,126)
  ctx.fillStyle = topFill;
  ctx.beginPath();
  ctx.moveTo(64, 62);
  ctx.lineTo(128, 94);
  ctx.lineTo(64, 126);
  ctx.lineTo(0, 94);
  ctx.closePath();
  ctx.fill();

  // Crisp pixel speckles inside diamond
  if (speckleColors.length > 0) {
    for (let i = 0; i < 95; i++) {
      const u = ((i * 37 + 13) % 100) / 100;
      const v = ((i * 53 + 29) % 100) / 100;
      // Map (u,v) in [0.08..0.92] to isometric diamond
      const su = 0.08 + u * 0.84;
      const sv = 0.08 + v * 0.84;
      const px = Math.round(64 + (su - sv) * 60);
      const py = Math.round(62 + (su + sv) * 30);
      ctx.fillStyle = speckleColors[i % speckleColors.length];
      ctx.fillRect(px, py, 2, 2);
    }
  }
}

// Convert normalized diamond coordinates (u, v in 0..1) to pixel (x, y)
function isoPt(u, v, z = 0) {
  return {
    x: Math.round(64 + (u - v) * 60),
    y: Math.round(62 + (u + v) * 30 - z)
  };
}

function drawSplitRailSegment(ctx, u1, v1, u2, v2, posts = 3, railColor = '#8c5a32', highlightColor = '#a97142', postColor = '#6b4223') {
  const p1 = isoPt(u1, v1, 0);
  const p2 = isoPt(u2, v2, 0);

  // Lower rail & upper rail
  [5, 10].forEach(z => {
    const a = isoPt(u1, v1, z);
    const b = isoPt(u2, v2, z);
    ctx.strokeStyle = railColor;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();

    ctx.strokeStyle = highlightColor;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y - 1);
    ctx.lineTo(b.x, b.y - 1);
    ctx.stroke();
  });

  // Vertical posts
  for (let i = 0; i < posts; i++) {
    const t = posts === 1 ? 0 : i / (posts - 1);
    const u = u1 + (u2 - u1) * t;
    const v = v1 + (v2 - v1) * t;
    const base = isoPt(u, v, 0);
    ctx.fillStyle = postColor;
    ctx.fillRect(base.x - 1, base.y - 13, 3, 14);
    ctx.fillStyle = highlightColor;
    ctx.fillRect(base.x - 1, base.y - 13, 2, 2);
  }
}

export function generateRanchTileDataUris() {
  const uris = {};
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  ctx.scale(2, 2);

  // 1. h01_paddock_fence: Split-Rail Horse Paddock
  drawIsoBase(ctx, '#689f48', '#446b2e', '#355622', ['#78b356', '#5a8e3d', '#87c264', '#f2f5d8']);
  // Clover patches
  for (let c = 0; c < 12; c++) {
    const pt = isoPt(0.2 + ((c * 19) % 60) / 100, 0.2 + ((c * 31) % 60) / 100);
    ctx.fillStyle = c % 3 === 0 ? '#fff9e6' : '#538736';
    ctx.fillRect(pt.x, pt.y, 3, 2);
  }
  // Back two fence edges
  drawSplitRailSegment(ctx, 0.08, 0.08, 0.92, 0.08, 4);
  drawSplitRailSegment(ctx, 0.08, 0.08, 0.08, 0.92, 4);
  // Water trough at (0.3, 0.25)
  const tr = isoPt(0.32, 0.25, 0);
  ctx.fillStyle = '#5c4028';
  ctx.fillRect(tr.x - 10, tr.y - 8, 20, 9);
  ctx.fillStyle = '#4fa4d8';
  ctx.fillRect(tr.x - 8, tr.y - 7, 16, 5);
  ctx.fillStyle = '#9ad6f5';
  ctx.fillRect(tr.x - 6, tr.y - 6, 8, 2);
  // Salt lick block
  const sl = isoPt(0.7, 0.35, 0);
  ctx.fillStyle = '#e8c8b0';
  ctx.fillRect(sl.x - 3, sl.y - 5, 6, 5);
  // Front two fence edges with open gate gap
  drawSplitRailSegment(ctx, 0.92, 0.08, 0.92, 0.92, 4);
  drawSplitRailSegment(ctx, 0.08, 0.92, 0.42, 0.92, 2);
  drawSplitRailSegment(ctx, 0.62, 0.92, 0.92, 0.92, 2);
  uris.h01_paddock_fence = canvas.toDataURL('image/png');

  // 2. h02_round_pen: Sand Round-Pen Ring
  drawIsoBase(ctx, '#659946', '#43682c', '#335220', ['#77ad55', '#558439']);
  // Sand ellipse in center
  ctx.fillStyle = '#d8b074';
  ctx.beginPath();
  ctx.ellipse(64, 94, 46, 23, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#bc9256';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(64, 94, 37, 18, 0, 0, Math.PI * 2);
  ctx.stroke();
  // Round pen posts around perimeter
  const postCount = 14;
  for (let i = 0; i < postCount; i++) {
    const a1 = (i / postCount) * Math.PI * 2;
    const a2 = ((i + 1) / postCount) * Math.PI * 2;
    const x1 = 64 + Math.cos(a1) * 45;
    const y1 = 94 + Math.sin(a1) * 22;
    const x2 = 64 + Math.cos(a2) * 45;
    const y2 = 94 + Math.sin(a2) * 22;
    ctx.strokeStyle = '#8c5830';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x1, y1 - 5);
    ctx.lineTo(x2, y2 - 5);
    ctx.moveTo(x1, y1 - 10);
    ctx.lineTo(x2, y2 - 10);
    ctx.stroke();
    ctx.fillStyle = '#633c1e';
    ctx.fillRect(Math.round(x1) - 1, Math.round(y1) - 13, 3, 13);
  }
  // Center lunging post
  ctx.fillStyle = '#5c361a';
  ctx.fillRect(62, 78, 4, 16);
  ctx.fillStyle = '#e2b474';
  ctx.fillRect(62, 76, 4, 3);
  uris.h02_round_pen = canvas.toDataURL('image/png');

  // 3. h03_jumping_arena: Show-Jumping Oxer Arena
  drawIsoBase(ctx, '#e7dec8', '#9e9582', '#7d7564', ['#f2ead8', '#d6ccb4', '#dfd6bf']);
  // White dressage low border rail
  drawSplitRailSegment(ctx, 0.08, 0.08, 0.92, 0.08, 4, '#f5f5f0', '#ffffff', '#d0cec7');
  drawSplitRailSegment(ctx, 0.08, 0.08, 0.08, 0.92, 4, '#f5f5f0', '#ffffff', '#d0cec7');
  // Jump #1: Red & White striped oxer jump
  const j1A = isoPt(0.28, 0.35, 0);
  const j1B = isoPt(0.28, 0.68, 0);
  [6, 12].forEach(z => {
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(j1A.x, j1A.y - z);
    ctx.lineTo(j1B.x, j1B.y - z);
    ctx.stroke();
    ctx.strokeStyle = '#d43f3a';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(j1A.x, j1A.y - z);
    ctx.lineTo(j1B.x, j1B.y - z);
    ctx.stroke();
    ctx.setLineDash([]);
  });
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(j1A.x - 2, j1A.y - 18, 4, 18);
  ctx.fillRect(j1B.x - 2, j1B.y - 18, 4, 18);
  ctx.fillStyle = '#d43f3a';
  ctx.fillRect(j1A.x - 2, j1A.y - 18, 4, 4);
  ctx.fillRect(j1B.x - 2, j1B.y - 18, 4, 4);

  // Jump #2: Blue & Gold vertical jump
  const j2A = isoPt(0.66, 0.28, 0);
  const j2B = isoPt(0.66, 0.62, 0);
  [7, 13].forEach(z => {
    ctx.strokeStyle = '#f7d154';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(j2A.x, j2A.y - z);
    ctx.lineTo(j2B.x, j2B.y - z);
    ctx.stroke();
    ctx.strokeStyle = '#2b6cb0';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(j2A.x, j2A.y - z);
    ctx.lineTo(j2B.x, j2B.y - z);
    ctx.stroke();
    ctx.setLineDash([]);
  });
  ctx.fillStyle = '#2b6cb0';
  ctx.fillRect(j2A.x - 2, j2A.y - 19, 4, 19);
  ctx.fillRect(j2B.x - 2, j2B.y - 19, 4, 19);
  drawSplitRailSegment(ctx, 0.92, 0.08, 0.92, 0.92, 4, '#f5f5f0', '#ffffff', '#d0cec7');
  drawSplitRailSegment(ctx, 0.08, 0.92, 0.92, 0.92, 4, '#f5f5f0', '#ffffff', '#d0cec7');
  uris.h03_jumping_arena = canvas.toDataURL('image/png');

  // 4. h04_stable_row: Timber Box-Stall Stables
  drawIsoBase(ctx, '#7da157', '#4e6b32', '#3a5223', ['#8eb366', '#698c45', '#d6be94']);
  // Cobblestone forecourt apron in front of stalls
  ctx.fillStyle = '#c9b898';
  ctx.beginPath();
  ctx.moveTo(isoPt(0.15, 0.52).x, isoPt(0.15, 0.52).y);
  ctx.lineTo(isoPt(0.88, 0.52).x, isoPt(0.88, 0.52).y);
  ctx.lineTo(isoPt(0.88, 0.88).x, isoPt(0.88, 0.88).y);
  ctx.lineTo(isoPt(0.15, 0.88).x, isoPt(0.15, 0.88).y);
  ctx.closePath();
  ctx.fill();

  // Isometric 3D Stable Block from u=0.14..0.86, v=0.14..0.52, height=26
  const fl = isoPt(0.14, 0.52, 0);
  const fr = isoPt(0.86, 0.52, 0);
  const bl = isoPt(0.14, 0.14, 0);
  const br = isoPt(0.86, 0.14, 0);
  const H = 26;

  // Left gable wall
  ctx.fillStyle = '#8b5732';
  ctx.beginPath();
  ctx.moveTo(bl.x, bl.y);
  ctx.lineTo(fl.x, fl.y);
  ctx.lineTo(fl.x, fl.y - H);
  ctx.lineTo((bl.x + fl.x) / 2, (bl.y + fl.y) / 2 - H - 14);
  ctx.lineTo(bl.x, bl.y - H);
  ctx.closePath();
  ctx.fill();

  // Front long wall with 3 Dutch stall doors
  ctx.fillStyle = '#b57846';
  ctx.beginPath();
  ctx.moveTo(fl.x, fl.y);
  ctx.lineTo(fr.x, fr.y);
  ctx.lineTo(fr.x, fr.y - H);
  ctx.lineTo(fl.x, fl.y - H);
  ctx.closePath();
  ctx.fill();

  // 3 Dutch doors along front wall
  [0.24, 0.50, 0.76].forEach((t, idx) => {
    const dx = Math.round(fl.x + (fr.x - fl.x) * t);
    const dy = Math.round(fl.y + (fr.y - fl.y) * t);
    // Dark stall interior upper half
    ctx.fillStyle = '#281c14';
    ctx.fillRect(dx - 5, dy - 19, 10, 9);
    // Cute pixel horse head peeking out of stall 0 & 2!
    if (idx !== 1) {
      ctx.fillStyle = idx === 0 ? '#f0ece1' : '#8f4722';
      ctx.fillRect(dx - 2, dy - 16, 5, 6);
      ctx.fillStyle = '#141312';
      ctx.fillRect(dx + 1, dy - 15, 1, 1);
    }
    // Lower closed wooden Dutch door with white cross-brace
    ctx.fillStyle = '#734222';
    ctx.fillRect(dx - 5, dy - 10, 10, 10);
    ctx.strokeStyle = '#f4ead5';
    ctx.lineWidth = 1;
    ctx.strokeRect(dx - 5, dy - 10, 10, 10);
  });

  // Crimson shingled pitched roof
  const ridgeL = { x: (bl.x + fl.x) / 2, y: (bl.y + fl.y) / 2 - H - 14 };
  const ridgeR = { x: (br.x + fr.x) / 2, y: (br.y + fr.y) / 2 - H - 14 };
  ctx.fillStyle = '#9e2b25';
  ctx.beginPath();
  ctx.moveTo(fl.x - 3, fl.y - H + 2);
  ctx.lineTo(fr.x + 3, fr.y - H + 2);
  ctx.lineTo(ridgeR.x, ridgeR.y);
  ctx.lineTo(ridgeL.x, ridgeL.y);
  ctx.closePath();
  ctx.fill();

  // Golden cupola & weathervane at roof center
  const midX = Math.round((ridgeL.x + ridgeR.x) / 2);
  const midY = Math.round((ridgeL.y + ridgeR.y) / 2);
  ctx.fillStyle = '#f3e5ab';
  ctx.fillRect(midX - 4, midY - 7, 8, 7);
  ctx.fillStyle = '#7a1c18';
  ctx.fillRect(midX - 5, midY - 10, 10, 3);
  ctx.fillStyle = '#e5b84b';
  ctx.fillRect(midX - 1, midY - 16, 2, 6);
  ctx.fillRect(midX - 4, midY - 15, 7, 2);
  uris.h04_stable_row = canvas.toDataURL('image/png');

  // 5. h05_feed_hay_barn: Alfalfa Hay Barn & Bunks
  drawIsoBase(ctx, '#739c4c', '#4c6b2f', '#395222', ['#86b05c', '#c9a654']);
  // Stacked golden hay bale pyramid & timber canopy
  const bales = [
    [0.25, 0.25, 0], [0.42, 0.25, 0], [0.59, 0.25, 0],
    [0.25, 0.42, 0], [0.42, 0.42, 0], [0.59, 0.42, 0],
    [0.33, 0.33, 9], [0.50, 0.33, 9], [0.42, 0.33, 17]
  ];
  bales.forEach(([u, v, z]) => {
    const bp = isoPt(u, v, z);
    ctx.fillStyle = '#e3b94f';
    ctx.fillRect(bp.x - 7, bp.y - 8, 14, 8);
    ctx.fillStyle = '#c49831';
    ctx.fillRect(bp.x, bp.y - 8, 7, 8);
    ctx.fillStyle = '#8c5a2b';
    ctx.fillRect(bp.x - 5, bp.y - 5, 10, 1);
  });
  // Long feed bunk in foreground
  const fb1 = isoPt(0.24, 0.72, 0);
  const fb2 = isoPt(0.78, 0.72, 0);
  ctx.strokeStyle = '#6e4522';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(fb1.x, fb1.y - 4);
  ctx.lineTo(fb2.x, fb2.y - 4);
  ctx.stroke();
  ctx.strokeStyle = '#d4b44a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(fb1.x + 2, fb1.y - 5);
  ctx.lineTo(fb2.x - 2, fb2.y - 5);
  ctx.stroke();
  uris.h05_feed_hay_barn = canvas.toDataURL('image/png');

  // 6. h06_wash_groom_stall: Outdoor Wash & Groom Bay
  drawIsoBase(ctx, '#719b4b', '#49662e', '#364d21', ['#82ad5a', '#5f873b']);
  // Cobblestone grooming pad
  ctx.fillStyle = '#b9b4a8';
  ctx.beginPath();
  ctx.moveTo(64, 72);
  ctx.lineTo(106, 93);
  ctx.lineTo(64, 114);
  ctx.lineTo(22, 93);
  ctx.closePath();
  ctx.fill();
  // Cross-tie timber posts & overhead beam
  const ctL = isoPt(0.28, 0.45, 0);
  const ctR = isoPt(0.72, 0.45, 0);
  ctx.fillStyle = '#5c381b';
  ctx.fillRect(ctL.x - 2, ctL.y - 28, 4, 28);
  ctx.fillRect(ctR.x - 2, ctR.y - 28, 4, 28);
  ctx.strokeStyle = '#754723';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(ctL.x - 4, ctL.y - 26);
  ctx.lineTo(ctR.x + 4, ctR.y - 26);
  ctx.stroke();
  // Water barrel & saddle rack
  const wb = isoPt(0.22, 0.65, 0);
  ctx.fillStyle = '#7c4d25';
  ctx.fillRect(wb.x - 5, wb.y - 11, 10, 11);
  ctx.fillStyle = '#4fa4d8';
  ctx.fillRect(wb.x - 4, wb.y - 11, 8, 3);
  const sr = isoPt(0.78, 0.66, 0);
  ctx.fillStyle = '#5c381b';
  ctx.fillRect(sr.x - 6, sr.y - 9, 12, 9);
  ctx.fillStyle = '#a85624';
  ctx.fillRect(sr.x - 5, sr.y - 12, 10, 5);
  uris.h06_wash_groom_stall = canvas.toDataURL('image/png');

  // 7. h07_foaling_pasture: Mare & Foal Clover Nursery
  drawIsoBase(ctx, '#73ad52', '#4c7534', '#395b26', ['#86bf65', '#ffffff', '#fff2b2', '#619642']);
  // White split-rail nursery fence
  drawSplitRailSegment(ctx, 0.08, 0.08, 0.92, 0.08, 4, '#f0efe9', '#ffffff', '#cbc9c0');
  drawSplitRailSegment(ctx, 0.08, 0.08, 0.08, 0.92, 4, '#f0efe9', '#ffffff', '#cbc9c0');
  // Cozy cedar run-in shelter in back corner
  const sh = isoPt(0.32, 0.28, 0);
  ctx.fillStyle = '#9c6334';
  ctx.fillRect(sh.x - 16, sh.y - 18, 32, 18);
  ctx.fillStyle = '#332214';
  ctx.fillRect(sh.x - 11, sh.y - 13, 22, 13);
  ctx.fillStyle = '#e5c158';
  ctx.fillRect(sh.x - 10, sh.y - 3, 20, 3);
  ctx.fillStyle = '#467330';
  ctx.beginPath();
  ctx.moveTo(sh.x - 19, sh.y - 17);
  ctx.lineTo(sh.x, sh.y - 26);
  ctx.lineTo(sh.x + 19, sh.y - 17);
  ctx.closePath();
  ctx.fill();
  drawSplitRailSegment(ctx, 0.92, 0.08, 0.92, 0.92, 4, '#f0efe9', '#ffffff', '#cbc9c0');
  drawSplitRailSegment(ctx, 0.08, 0.92, 0.92, 0.92, 4, '#f0efe9', '#ffffff', '#cbc9c0');
  uris.h07_foaling_pasture = canvas.toDataURL('image/png');

  // 8. h08_derby_track: Cloverleaf Barrel Derby Track
  drawIsoBase(ctx, '#b87b4b', '#7d502d', '#613c20', ['#c98b5b', '#a3683a', '#d49a6a']);
  // Oval racing track path
  ctx.strokeStyle = '#965d30';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.ellipse(64, 94, 42, 20, 0, 0, Math.PI * 2);
  ctx.stroke();
  // 3 Cloverleaf red/white/blue racing barrels
  [
    { u: 0.30, v: 0.62, c1: '#d43f3a', c2: '#ffffff' },
    { u: 0.68, v: 0.32, c1: '#2b6cb0', c2: '#ffffff' },
    { u: 0.28, v: 0.28, c1: '#e0a030', c2: '#ffffff' }
  ].forEach(b => {
    const bp = isoPt(b.u, b.v, 0);
    ctx.fillStyle = b.c1;
    ctx.fillRect(bp.x - 4, bp.y - 10, 8, 10);
    ctx.fillStyle = b.c2;
    ctx.fillRect(bp.x - 4, bp.y - 7, 8, 3);
  });
  uris.h08_derby_track = canvas.toDataURL('image/png');

  return uris;
}

// 5 Complete 16x16 Horse Ranch Presets
export const RANCH_PRESETS = {
  village: [
    ['d05_pine_grove', 'd04_oak_tree_park', 'b04_windmill', 's35_farm_var1_wheat_scarecrow', 's35_farm_var1_wheat_scarecrow', 'h05_feed_hay_barn', 'd04_oak_tree_park', 'b04_windmill', 's38_farm_var4_apple_cider_press', 's38_farm_var4_apple_cider_press', 'd04_oak_tree_park', 'b04_windmill', 's35_farm_var1_wheat_scarecrow', 's35_farm_var1_wheat_scarecrow', 'd04_oak_tree_park', 'd05_pine_grove'],
    ['d04_oak_tree_park', 'h01_paddock_fence', 'h01_paddock_fence', 'h07_foaling_pasture', 'd12_meadow_wildflowers', 'h01_paddock_fence', 'h01_paddock_fence', 'd12_meadow_wildflowers', 'h07_foaling_pasture', 'h01_paddock_fence', 'h01_paddock_fence', 'd12_meadow_wildflowers', 'h01_paddock_fence', 'h01_paddock_fence', 'd10_flower_orchard_hedge', 'd05_pine_grove'],
    ['d05_pine_grove', 'h01_paddock_fence', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'h02_round_pen', 'd12_meadow_wildflowers', 'h03_jumping_arena', 'h03_jumping_arena', 'd12_meadow_wildflowers', 'h02_round_pen', 'd12_meadow_wildflowers', 'h08_derby_track', 'h08_derby_track', 'd12_meadow_wildflowers', 'h01_paddock_fence', 'd04_oak_tree_park'],
    ['d04_oak_tree_park', 'd12_meadow_wildflowers', 'd06_cherry_garden', 'r09_road_corner_es', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r33_road_var3_coaching_crossroads', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r10_road_corner_sw', 'd12_meadow_wildflowers', 'h01_paddock_fence', 'd05_pine_grove'],
    ['d05_pine_grove', 'h01_paddock_fence', 'd12_meadow_wildflowers', 'r01_road_straight_ns', 'b13_barn_silo', 'h04_stable_row', 'h06_wash_groom_stall', 'r01_road_straight_ns', 'b20_noble_manor', 'h04_stable_row', 'b13_barn_silo', 'h05_feed_hay_barn', 'r01_road_straight_ns', 'd12_meadow_wildflowers', 'h07_foaling_pasture', 'd04_oak_tree_park'],
    ['d04_oak_tree_park', 'h01_paddock_fence', 'd12_meadow_wildflowers', 'r01_road_straight_ns', 'h05_feed_hay_barn', 'r09_road_corner_es', 'r02_road_straight_ew', 'r03_road_cross', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r10_road_corner_sw', 'h06_wash_groom_stall', 'r01_road_straight_ns', 'h02_round_pen', 'd12_meadow_wildflowers', 'd05_pine_grove'],
    ['d05_pine_grove', 'd12_meadow_wildflowers', 'h02_round_pen', 'r01_road_straight_ns', 'b03_blacksmith_forge', 'r04_road_tee_nes', 'r02_road_straight_ew', 'r30_plaza_var6_stone_wellhouse', 'd09_merchant_cart_camp', 'b01_cottage_red', 'r01_road_straight_ns', 'b07_apothecary', 'r01_road_straight_ns', 'h03_jumping_arena', 'd12_meadow_wildflowers', 'd04_oak_tree_park'],
    ['d11_canal_straight', 'd11_canal_straight', 'd11_canal_straight', 'r12_road_bridge_stone', 'b01_cottage_red', 'r01_road_straight_ns', 'h04_stable_row', 'r01_road_straight_ns', 'b12_general_store', 'b03_blacksmith_forge', 'r01_road_straight_ns', 'b13_barn_silo', 'r12_road_bridge_stone', 'd11_canal_straight', 'd11_canal_straight', 'd11_canal_straight'],
    ['d11_canal_straight', 'd11_canal_straight', 'd11_canal_straight', 'r12_road_bridge_stone', 'd11_canal_straight', 'r12_road_bridge_stone', 'd11_canal_straight', 'r12_road_bridge_stone', 'd11_canal_straight', 'b05_watermill', 'r12_road_bridge_stone', 'd11_canal_straight', 'r12_road_bridge_stone', 'd11_canal_straight', 'd11_canal_straight', 'b05_watermill'],
    ['d04_oak_tree_park', 'h01_paddock_fence', 'd12_meadow_wildflowers', 'r01_road_straight_ns', 'b11_carpenter_sawmill', 'r08_road_corner_ne', 'r02_road_straight_ew', 'r03_road_cross', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r11_road_corner_wn', 'h01_paddock_fence', 'r01_road_straight_ns', 'h08_derby_track', 'd12_meadow_wildflowers', 'd05_pine_grove'],
    ['d05_pine_grove', 'h01_paddock_fence', 'h07_foaling_pasture', 'r01_road_straight_ns', 'd09_merchant_cart_camp', 'd02_village_well', 'h02_round_pen', 'h03_jumping_arena', 'h03_jumping_arena', 'h04_stable_row', 'h06_wash_groom_stall', 'h01_paddock_fence', 'r01_road_straight_ns', 'h08_derby_track', 'h01_paddock_fence', 'd04_oak_tree_park'],
    ['d04_oak_tree_park', 's35_farm_var1_wheat_scarecrow', 'd12_meadow_wildflowers', 'r01_road_straight_ns', 'h05_feed_hay_barn', 'b04_windmill', 'r33_road_var3_coaching_crossroads', 'r01_road_straight_ns', 'd04_oak_tree_park', 'b13_barn_silo', 'b01_cottage_red', 'h05_feed_hay_barn', 'r01_road_straight_ns', 'd12_meadow_wildflowers', 'h01_paddock_fence', 'd05_pine_grove'],
    ['d05_pine_grove', 's35_farm_var1_wheat_scarecrow', 'd12_meadow_wildflowers', 'r08_road_corner_ne', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r33_road_var3_coaching_crossroads', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r11_road_corner_wn', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd04_oak_tree_park'],
    ['d04_oak_tree_park', 'd12_meadow_wildflowers', 'h01_paddock_fence', 'h01_paddock_fence', 'd12_meadow_wildflowers', 'h07_foaling_pasture', 'h01_paddock_fence', 'd12_meadow_wildflowers', 'h02_round_pen', 'd12_meadow_wildflowers', 'h01_paddock_fence', 'h01_paddock_fence', 'h07_foaling_pasture', 'd12_meadow_wildflowers', 's38_farm_var4_apple_cider_press', 'd05_pine_grove'],
    ['d05_pine_grove', 's35_farm_var1_wheat_scarecrow', 'h01_paddock_fence', 'd12_meadow_wildflowers', 'l25_highland_cattle_pasture', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'h01_paddock_fence', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'h01_paddock_fence', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 's38_farm_var4_apple_cider_press', 'd12_meadow_wildflowers', 'd04_oak_tree_park'],
    ['b04_windmill', 'd05_pine_grove', 'd04_oak_tree_park', 'd05_pine_grove', 'b04_windmill', 'd05_pine_grove', 'd04_oak_tree_park', 'd05_pine_grove', 'b04_windmill', 'd05_pine_grove', 'd04_oak_tree_park', 'd05_pine_grove', 'b04_windmill', 'd05_pine_grove', 'd04_oak_tree_park', 'b04_windmill']
  ],
  riverside: [
    ['d11_canal_straight', 'd11_canal_straight', 'd12_meadow_wildflowers', 'h01_paddock_fence', 'h01_paddock_fence', 'h07_foaling_pasture', 'd12_meadow_wildflowers', 'r01_road_straight_ns', 'h05_feed_hay_barn', 's35_farm_var1_wheat_scarecrow', 's35_farm_var1_wheat_scarecrow', 'd12_meadow_wildflowers', 'h01_paddock_fence', 'h01_paddock_fence', 'b04_windmill', 'd12_meadow_wildflowers'],
    ['d12_meadow_wildflowers', 'b13_barn_silo', 'd11_canal_straight', 'd12_meadow_wildflowers', 'h02_round_pen', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'r01_road_straight_ns', 'h04_stable_row', 'h06_wash_groom_stall', 'd12_meadow_wildflowers', 'h03_jumping_arena', 'h03_jumping_arena', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers'],
    ['d12_meadow_wildflowers', 'h04_stable_row', 'd11_canal_straight', 'd11_canal_straight', 'd12_meadow_wildflowers', 'd06_cherry_garden', 'd12_meadow_wildflowers', 'r01_road_straight_ns', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers'],
    ['r02_road_straight_ew', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r12_road_bridge_stone', 'r12_road_bridge_stone', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r33_road_var3_coaching_crossroads', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r02_road_straight_ew'],
    ['d12_meadow_wildflowers', 'h01_paddock_fence', 'h01_paddock_fence', 'b01_cottage_red', 'd11_canal_straight', 'd11_canal_straight', 'b05_watermill', 'r01_road_straight_ns', 'b13_barn_silo', 'h04_stable_row', 'h05_feed_hay_barn', 'd12_meadow_wildflowers', 'h08_derby_track', 'h08_derby_track', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers'],
    ['d12_meadow_wildflowers', 'h01_paddock_fence', 'h02_round_pen', 'd12_meadow_wildflowers', 'b01_cottage_red', 'd11_canal_straight', 'd11_canal_straight', 'r01_road_straight_ns', 'h06_wash_groom_stall', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'h08_derby_track', 'h08_derby_track', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers'],
    ['d12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd06_cherry_garden', 'h07_foaling_pasture', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd11_canal_straight', 'd11_canal_straight', 'd12_meadow_wildflowers', 'b20_noble_manor', 'h01_paddock_fence', 'h01_paddock_fence', 'd04_oak_tree_park', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers'],
    ['d12_meadow_wildflowers', 'h03_jumping_arena', 'h03_jumping_arena', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'r12_road_bridge_stone', 'r12_road_bridge_stone', 'd12_meadow_wildflowers', 'h01_paddock_fence', 'h07_foaling_pasture', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers'],
    ['d12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'h04_stable_row', 'b13_barn_silo', 'h05_feed_hay_barn', 'b01_cottage_red', 'b03_blacksmith_forge', 'd11_canal_straight', 'd11_canal_straight', 'b05_watermill', 'd12_meadow_wildflowers', 'h02_round_pen', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers'],
    ['d12_meadow_wildflowers', 'h01_paddock_fence', 'h01_paddock_fence', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'r01_road_straight_ns', 'd12_meadow_wildflowers', 'd11_canal_straight', 'd11_canal_straight', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers'],
    ['d12_meadow_wildflowers', 'h01_paddock_fence', 'h07_foaling_pasture', 'd12_meadow_wildflowers', 'h02_round_pen', 'd12_meadow_wildflowers', 'd04_oak_tree_park', 'r01_road_straight_ns', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd11_canal_straight', 'd11_canal_straight', 'd12_meadow_wildflowers', 'b13_barn_silo', 'h04_stable_row', 'd12_meadow_wildflowers'],
    ['r02_road_straight_ew', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r33_road_var3_coaching_crossroads', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r12_road_bridge_stone', 'r12_road_bridge_stone', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r02_road_straight_ew'],
    ['d12_meadow_wildflowers', 's35_farm_var1_wheat_scarecrow', 's35_farm_var1_wheat_scarecrow', 'h05_feed_hay_barn', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'r01_road_straight_ns', 'h01_paddock_fence', 'h01_paddock_fence', 'b03_blacksmith_forge', 'd12_meadow_wildflowers', 'd11_canal_straight', 'd11_canal_straight', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers'],
    ['d12_meadow_wildflowers', 's35_farm_var1_wheat_scarecrow', 's35_farm_var1_wheat_scarecrow', 'd12_meadow_wildflowers', 'h01_paddock_fence', 'h01_paddock_fence', 'd12_meadow_wildflowers', 'r01_road_straight_ns', 'h01_paddock_fence', 'h02_round_pen', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd11_canal_straight', 'd11_canal_straight', 'd12_meadow_wildflowers'],
    ['b04_windmill', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'r01_road_straight_ns', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd11_canal_straight', 'b05_watermill'],
    ['d12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'r01_road_straight_ns', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'b05_watermill', 'd11_canal_straight']
  ]
};

RANCH_PRESETS.market = [
  ['b08_watchtower', 'd05_pine_grove', 'd05_pine_grove', 's35_farm_var1_wheat_scarecrow', 's35_farm_var1_wheat_scarecrow', 'h05_feed_hay_barn', 'd05_pine_grove', 'b04_windmill', 'b04_windmill', 'd05_pine_grove', 'h05_feed_hay_barn', 's35_farm_var1_wheat_scarecrow', 's35_farm_var1_wheat_scarecrow', 'd05_pine_grove', 'd05_pine_grove', 'b08_watchtower'],
  ['d04_oak_tree_park', 'h01_paddock_fence', 'h01_paddock_fence', 'h07_foaling_pasture', 'd12_meadow_wildflowers', 'h01_paddock_fence', 'h01_paddock_fence', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'h01_paddock_fence', 'h01_paddock_fence', 'd12_meadow_wildflowers', 'h07_foaling_pasture', 'h01_paddock_fence', 'h01_paddock_fence', 'd04_oak_tree_park'],
  ['d04_oak_tree_park', 'h01_paddock_fence', 'h02_round_pen', 'd12_meadow_wildflowers', 'h03_jumping_arena', 'h03_jumping_arena', 'h03_jumping_arena', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'h03_jumping_arena', 'h03_jumping_arena', 'h03_jumping_arena', 'd12_meadow_wildflowers', 'h02_round_pen', 'h01_paddock_fence', 'd04_oak_tree_park'],
  ['d04_oak_tree_park', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'h03_jumping_arena', 'h03_jumping_arena', 'h03_jumping_arena', 'l23_royal_coach_procession', 'r25_plaza_var1_marble_fountain', 'h03_jumping_arena', 'h03_jumping_arena', 'h03_jumping_arena', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd04_oak_tree_park'],
  ['d04_oak_tree_park', 'h04_stable_row', 'b13_barn_silo', 'h06_wash_groom_stall', 'r01_road_straight_ns', 'b01_cottage_red', 'h04_stable_row', 'b20_noble_manor', 'b14_town_hall', 'h04_stable_row', 'b01_cottage_red', 'r01_road_straight_ns', 'h06_wash_groom_stall', 'b13_barn_silo', 'h04_stable_row', 'd04_oak_tree_park'],
  ['d04_oak_tree_park', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'r09_road_corner_es', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r33_road_var3_coaching_crossroads', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r10_road_corner_sw', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd04_oak_tree_park'],
  ['d04_oak_tree_park', 'h08_derby_track', 'h08_derby_track', 'b01_cottage_red', 'r01_road_straight_ns', 'h02_round_pen', 'h04_stable_row', 'b15_library_scholar', 'b09_chapel', 'b17_twin_gatehouse', 'h02_round_pen', 'r01_road_straight_ns', 'b01_cottage_red', 'h08_derby_track', 'h08_derby_track', 'd04_oak_tree_park'],
  ['d04_oak_tree_park', 'h08_derby_track', 'h08_derby_track', 'd10_flower_orchard_hedge', 'r01_road_straight_ns', 'h06_wash_groom_stall', 'b03_blacksmith_forge', 'd01_plaza_fountain', 'd03_market_stalls', 'b12_general_store', 'h06_wash_groom_stall', 'r01_road_straight_ns', 'd10_flower_orchard_hedge', 'h08_derby_track', 'h08_derby_track', 'd04_oak_tree_park'],
  ['d04_oak_tree_park', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'b01_cottage_red', 'r01_road_straight_ns', 'h05_feed_hay_barn', 'b13_barn_silo', 'd09_merchant_cart_camp', 'd08_stone_statue_plaza', 'b07_apothecary', 'h05_feed_hay_barn', 'r01_road_straight_ns', 'b01_cottage_red', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd04_oak_tree_park'],
  ['d04_oak_tree_park', 'h01_paddock_fence', 'h01_paddock_fence', 'd10_flower_orchard_hedge', 'r01_road_straight_ns', 'd12_meadow_wildflowers', 'b02_tudor_inn', 'd09_merchant_cart_camp', 'r33_road_var3_coaching_crossroads', 'h04_stable_row', 'd12_meadow_wildflowers', 'r01_road_straight_ns', 'd10_flower_orchard_hedge', 'h01_paddock_fence', 'h01_paddock_fence', 'd04_oak_tree_park'],
  ['d04_oak_tree_park', 'h01_paddock_fence', 'h07_foaling_pasture', 'd12_meadow_wildflowers', 'r08_road_corner_ne', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r11_road_corner_wn', 'd12_meadow_wildflowers', 'h07_foaling_pasture', 'h01_paddock_fence', 'd04_oak_tree_park'],
  ['d04_oak_tree_park', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'r01_road_straight_ns', 'h04_stable_row', 'h06_wash_groom_stall', 'b13_barn_silo', 'h05_feed_hay_barn', 'h04_stable_row', 'd12_meadow_wildflowers', 'r01_road_straight_ns', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd04_oak_tree_park'],
  ['d04_oak_tree_park', 'd12_meadow_wildflowers', 'h02_round_pen', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'h03_jumping_arena', 'h03_jumping_arena', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'h03_jumping_arena', 'h03_jumping_arena', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'h02_round_pen', 'd12_meadow_wildflowers', 'd04_oak_tree_park'],
  ['d04_oak_tree_park', 'h01_paddock_fence', 'h01_paddock_fence', 'd12_meadow_wildflowers', 'h01_paddock_fence', 'h01_paddock_fence', 'd12_meadow_wildflowers', 'h07_foaling_pasture', 'h07_foaling_pasture', 'd12_meadow_wildflowers', 'h01_paddock_fence', 'h01_paddock_fence', 'd12_meadow_wildflowers', 'h01_paddock_fence', 'h01_paddock_fence', 'd04_oak_tree_park'],
  ['d04_oak_tree_park', 's38_farm_var4_apple_cider_press', 's38_farm_var4_apple_cider_press', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 'd12_meadow_wildflowers', 's38_farm_var4_apple_cider_press', 's38_farm_var4_apple_cider_press', 'd04_oak_tree_park'],
  ['b08_watchtower', 'd05_pine_grove', 'd05_pine_grove', 'd05_pine_grove', 'd05_pine_grove', 'd05_pine_grove', 'd05_pine_grove', 'b04_windmill', 'b04_windmill', 'd05_pine_grove', 'd05_pine_grove', 'd05_pine_grove', 'd05_pine_grove', 'd05_pine_grove', 'd05_pine_grove', 'b08_watchtower']
];

RANCH_PRESETS.spacious = [
  ['m13_glacier_ice_tongue', 'm14_frozen_tarn_lake', 's09_plateau_level1', 'm15_nordic_timber_hall', 'd05_pine_grove', 'd05_pine_grove', 'b04_windmill', 's35_farm_var1_wheat_scarecrow', 'h05_feed_hay_barn', 'd05_pine_grove', 'd04_oak_tree_park', 'b13_barn_silo', 'b20_noble_manor', 'd06_cherry_garden', 'd05_pine_grove', 'b08_watchtower'],
  ['s07_slope_stream_n', 's09_plateau_level1', 'd05_pine_grove', 's05_slope_stairs_n', 'h01_paddock_fence', 'h01_paddock_fence', 'h04_stable_row', 'r09_road_corner_es', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r10_road_corner_sw', 'h07_foaling_pasture', 'd05_pine_grove'],
  ['d11_canal_straight', 's01_slope_ramp_n', 'h01_paddock_fence', 's08_slope_road_n', 'b01_cottage_red', 'h06_wash_groom_stall', 'h02_round_pen', 'r01_road_straight_ns', 'h03_jumping_arena', 'h03_jumping_arena', 'r33_road_var3_coaching_crossroads', 'h08_derby_track', 'h08_derby_track', 'r01_road_straight_ns', 'h01_paddock_fence', 'd04_oak_tree_park'],
  ['d11_canal_straight', 'd11_canal_straight', 'd11_canal_straight', 'r12_road_bridge_stone', 'd11_canal_straight', 'd11_canal_straight', 'b05_watermill', 'r03_road_cross', 'd11_canal_straight', 'd11_canal_straight', 'd11_canal_straight', 'd11_canal_straight', 'r12_road_bridge_stone', 'r03_road_cross', 'd11_canal_straight', 'd11_canal_straight'],
  ['d11_canal_straight', 'h01_paddock_fence', 'h07_foaling_pasture', 'r01_road_straight_ns', 'b03_blacksmith_forge', 'd09_merchant_cart_camp', 'd02_village_well', 'r01_road_straight_ns', 'h04_stable_row', 'b13_barn_silo', 'h05_feed_hay_barn', 'h06_wash_groom_stall', 'r01_road_straight_ns', 'r01_road_straight_ns', 'b19_lighthouse_dock', 'm04_stone_harbor_pier'],
  ['d11_canal_straight', 'h02_round_pen', 'b11_carpenter_sawmill', 'r01_road_straight_ns', 'b17_twin_gatehouse', 'r33_road_var3_coaching_crossroads', 'h03_jumping_arena', 'r01_road_straight_ns', 'b01_cottage_red', 'h01_paddock_fence', 'h01_paddock_fence', 'l25_highland_cattle_pasture', 'r01_road_straight_ns', 's02_slope_ramp_w', 'm01_sandy_beach_s', 'm04_stone_harbor_pier'],
  ['d11_canal_straight', 's10_meadow_wildflowers_v1', 'd04_oak_tree_park', 'r08_road_corner_ne', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r03_road_cross', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r10_road_corner_sw', 'd06_cherry_garden', 'r01_road_straight_ns', 'm01_sandy_beach_s', 'm01_sandy_beach_s', 'm01_sandy_beach_s'],
  ['d11_canal_straight', 'd05_pine_grove', 'h01_paddock_fence', 'h01_paddock_fence', 'd12_meadow_wildflowers', 's35_farm_var1_wheat_scarecrow', 'r01_road_straight_ns', 'd12_meadow_wildflowers', 'h02_round_pen', 'd04_oak_tree_park', 'r01_road_straight_ns', 'm01_sandy_beach_s', 'm01_sandy_beach_s', 'm01_sandy_beach_s', 'm05_lighthouse_island', 'm07_sea_stacks_reef'],
  ['s13_canyon_wadi_trail', 'd12_meadow_wildflowers', 's10_meadow_wildflowers_v1', 'm08_desert_dunes', 'h08_derby_track', 'h08_derby_track', 'r01_road_straight_ns', 'm08_desert_dunes', 'b43_nomad_yurt_sw', 'm08_desert_dunes', 'm01_sandy_beach_s', 'm01_sandy_beach_s', 'm06_tropical_palm_island', 'm07_sea_stacks_reef', 'm07_sea_stacks_reef', 'm07_sea_stacks_reef'],
  ['m08_desert_dunes', 'm19_desert_var3_hoodoo_spires', 'm10_red_sandstone_mesa', 'm08_desert_dunes', 'b43_nomad_yurt_sw', 'm12_desert_bazaar_tent', 'r01_road_straight_ns', 'm11_desert_adobe_house', 'm09_desert_oasis', 'm08_desert_dunes', 'm01_sandy_beach_s', 'm01_sandy_beach_s', 'm07_sea_stacks_reef', 'm07_sea_stacks_reef', 'm07_sea_stacks_reef', 'm07_sea_stacks_reef'],
  ['m08_desert_dunes', 'm10_red_sandstone_mesa', 'm08_desert_dunes', 'm08_desert_dunes', 'h02_round_pen', 'm08_desert_dunes', 'r01_road_straight_ns', 'm08_desert_dunes', 'm08_desert_dunes', 'm08_desert_dunes', 'm01_sandy_beach_s', 'm01_sandy_beach_s', 'm07_sea_stacks_reef', 'm07_sea_stacks_reef', 'm07_sea_stacks_reef', 'm07_sea_stacks_reef'],
  ['m08_desert_dunes', 'm08_desert_dunes', 'm08_desert_dunes', 'm08_desert_dunes', 'm08_desert_dunes', 'm08_desert_dunes', 'r08_road_corner_ne', 'r02_road_straight_ew', 'r02_road_straight_ew', 'r11_road_corner_wn', 'm01_sandy_beach_s', 'm01_sandy_beach_s', 'm07_sea_stacks_reef', 'm07_sea_stacks_reef', 'm07_sea_stacks_reef', 'm07_sea_stacks_reef'],
  ['m08_desert_dunes', 'm08_desert_dunes', 'm08_desert_dunes', 'm08_desert_dunes', 'm08_desert_dunes', 'm08_desert_dunes', 'm08_desert_dunes', 'm08_desert_dunes', 'm08_desert_dunes', 'm01_sandy_beach_s', 'm01_sandy_beach_s', 'm01_sandy_beach_s', 'm07_sea_stacks_reef', 'm07_sea_stacks_reef', 'm07_sea_stacks_reef', 'm07_sea_stacks_reef'],
  ['m08_desert_dunes', 'm08_desert_dunes', 'm08_desert_dunes', 'm08_desert_dunes', 'm08_desert_dunes', 'm08_desert_dunes', 'm08_desert_dunes', 'm08_desert_dunes', 'm01_sandy_beach_s', 'm01_sandy_beach_s', 'm01_sandy_beach_s', 'm07_sea_stacks_reef', 'm07_sea_stacks_reef', 'm07_sea_stacks_reef', 'm07_sea_stacks_reef', 'm07_sea_stacks_reef'],
  ['m08_desert_dunes', 'm08_desert_dunes', 'm08_desert_dunes', 'm08_desert_dunes', 'm08_desert_dunes', 'm08_desert_dunes', 'm08_desert_dunes', 'm01_sandy_beach_s', 'm01_sandy_beach_s', 'm01_sandy_beach_s', 'm07_sea_stacks_reef', 'm07_sea_stacks_reef', 'm07_sea_stacks_reef', 'm07_sea_stacks_reef', 'm07_sea_stacks_reef', 'm07_sea_stacks_reef'],
  ['m08_desert_dunes', 'm08_desert_dunes', 'm08_desert_dunes', 'm08_desert_dunes', 'm08_desert_dunes', 'm08_desert_dunes', 'm01_sandy_beach_s', 'm01_sandy_beach_s', 'm01_sandy_beach_s', 'm07_sea_stacks_reef', 'm07_sea_stacks_reef', 'm07_sea_stacks_reef', 'm07_sea_stacks_reef', 'm07_sea_stacks_reef', 'm07_sea_stacks_reef', 'm07_sea_stacks_reef']
];

RANCH_PRESETS.meadow = Array.from({ length: 16 }, (_, r) =>
  Array.from({ length: 16 }, (_, c) => {
    if (r === 7 && c === 7) return 'b13_barn_silo';
    if (r === 7 && c === 8) return 'h04_stable_row';
    if (r === 8 && c === 7) return 'h02_round_pen';
    if (r === 8 && c === 8) return 'h01_paddock_fence';
    return 'd12_meadow_wildflowers';
  })
);

// Horse Breeds & Coat Palettes
export const HORSE_BREED_CATALOG = [
  {
    breed: 'Arabian',
    coatName: 'Dapple Alabaster',
    coat: '#f0ece1',
    shadow: '#cbc5b5',
    mane: '#9c9588',
    hoof: '#3b352e',
    blaze: '#ffffff',
    dapples: '#d8d2c3'
  },
  {
    breed: 'Quarter Horse',
    coatName: 'Golden Palomino',
    coat: '#dfa855',
    shadow: '#b88234',
    mane: '#f7efd8',
    hoof: '#45311c',
    blaze: '#fffdf7',
    dapples: null
  },
  {
    breed: 'Thoroughbred',
    coatName: 'Mahogany Bay',
    coat: '#8f4722',
    shadow: '#693014',
    mane: '#1f1815',
    hoof: '#1c1613',
    blaze: '#f5efe6',
    dapples: null
  },
  {
    breed: 'Mustang',
    coatName: 'Chestnut Pinto',
    coat: '#b5572b',
    shadow: '#873c19',
    mane: '#422010',
    hoof: '#2b1d16',
    blaze: '#ffffff',
    dapples: '#f5efe6' // Pinto patches
  },
  {
    breed: 'Friesian',
    coatName: 'Midnight Obsidian',
    coat: '#262428',
    shadow: '#151417',
    mane: '#111012',
    hoof: '#0d0c0e',
    blaze: null,
    dapples: null
  },
  {
    breed: 'Appaloosa',
    coatName: 'Leopard Spotted',
    coat: '#d9cbb8',
    shadow: '#b3a38f',
    mane: '#4a3d33',
    hoof: '#382e26',
    blaze: '#ffffff',
    dapples: '#4a382b'
  }
];

const ADOPTABLE_NAMES = [
  'Sundancer', 'Cimarron', 'Clover Belle', 'Silver Spur', 'Mesa Wind',
  'buckskin Jack', 'Prairie Rose', 'Thunderhoof', 'Velvet Morn', 'Sierra Gold',
  'Juniper', 'Apollo', 'Dakota Star', 'Comanche', 'Amber Blaze'
];

export function createInitialHerd() {
  return [
    {
      id: 'horse_1',
      name: 'Starlight',
      ...HORSE_BREED_CATALOG[0],
      row: 2.0,
      col: 4.0,
      targetRow: 2.0,
      targetCol: 4.0,
      facing: 1, // 1 = SE/NE right-facing, -1 = SW/NW left-facing
      hunger: 88,
      groom: 92,
      energy: 84,
      speedLv: 4,
      jumpLv: 4,
      obedienceLv: 5,
      ribbons: 2,
      activity: 'Cantering in round pen',
      state: 'walk',
      waitTimer: 0,
      orbitAngle: 0,
      jumpOffset: 0
    },
    {
      id: 'horse_2',
      name: 'Canyon Bolt',
      ...HORSE_BREED_CATALOG[1],
      row: 2.0,
      col: 11.5,
      targetRow: 2.0,
      targetCol: 12.0,
      facing: 1,
      hunger: 82,
      groom: 85,
      energy: 91,
      speedLv: 5,
      jumpLv: 3,
      obedienceLv: 3,
      ribbons: 1,
      activity: 'Sprinting barrel track',
      state: 'canter',
      waitTimer: 0,
      orbitAngle: 1.5,
      jumpOffset: 0
    },
    {
      id: 'horse_3',
      name: 'Duchess',
      ...HORSE_BREED_CATALOG[2],
      row: 2.0,
      col: 6.5,
      targetRow: 2.0,
      targetCol: 7.0,
      facing: -1,
      hunger: 90,
      groom: 95,
      energy: 79,
      speedLv: 4,
      jumpLv: 5,
      obedienceLv: 4,
      ribbons: 2,
      activity: 'Clearing oxer jumps',
      state: 'jump',
      waitTimer: 0,
      orbitAngle: 0.7,
      jumpOffset: 0
    },
    {
      id: 'horse_4',
      name: 'Copper Sundown',
      ...HORSE_BREED_CATALOG[3],
      row: 1.2,
      col: 2.0,
      targetRow: 1.5,
      targetCol: 2.5,
      facing: 1,
      hunger: 76,
      groom: 80,
      energy: 88,
      speedLv: 3,
      jumpLv: 3,
      obedienceLv: 3,
      ribbons: 0,
      activity: 'Grazing sweet clover',
      state: 'graze',
      waitTimer: 2.4,
      orbitAngle: 2.1,
      jumpOffset: 0
    },
    {
      id: 'horse_5',
      name: 'Shadowfax',
      ...HORSE_BREED_CATALOG[4],
      row: 10.0,
      col: 7.5,
      targetRow: 10.0,
      targetCol: 8.0,
      facing: -1,
      hunger: 84,
      groom: 89,
      energy: 86,
      speedLv: 4,
      jumpLv: 4,
      obedienceLv: 4,
      ribbons: 1,
      activity: 'Practicing dressage',
      state: 'walk',
      waitTimer: 0,
      orbitAngle: 3.4,
      jumpOffset: 0
    },
    {
      id: 'horse_6',
      name: 'Freckle Willow',
      ...HORSE_BREED_CATALOG[5],
      row: 13.0,
      col: 5.0,
      targetRow: 13.0,
      targetCol: 6.0,
      facing: 1,
      hunger: 93,
      groom: 82,
      energy: 90,
      speedLv: 3,
      jumpLv: 2,
      obedienceLv: 4,
      ribbons: 0,
      activity: 'Resting in nursery meadow',
      state: 'graze',
      waitTimer: 1.8,
      orbitAngle: 4.2,
      jumpOffset: 0
    }
  ];
}

// Draw a crisp pixel-art horse at (cx, cy) in world coordinates
export function drawPixelHorse(ctx, horse, cx, cy, animTime, isSelected, isRidingThis, scale = 1) {
  ctx.save();
  ctx.translate(cx, cy);
  if (scale !== 1) {
    ctx.scale(scale, scale);
  }

  const jumpZ = horse.jumpOffset || 0;
  const isMoving = horse.state === 'walk' || horse.state === 'canter' || horse.state === 'jump' || isRidingThis;
  const strideFreq = horse.state === 'canter' || isRidingThis ? 11.0 : 6.5;
  const phase = animTime * strideFreq + (horse.id.charCodeAt(horse.id.length - 1) * 1.7);
  const bob = isMoving ? Math.abs(Math.sin(phase)) * 2.2 : 0;

  // Ground shadow
  ctx.fillStyle = 'rgba(15, 18, 24, 0.35)';
  ctx.beginPath();
  ctx.ellipse(0, 2, isSelected ? 12 : 10, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Selection ring under horse
  if (isSelected) {
    ctx.strokeStyle = isRidingThis ? '#4ade80' : '#f5c469';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 2, 15, 7, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.save();
  ctx.translate(0, -bob - jumpZ);
  if (horse.facing < 0) {
    ctx.scale(-1, 1);
  }

  // Leg swing offsets
  const leg1 = isMoving ? Math.round(Math.sin(phase) * 3) : 0;
  const leg2 = isMoving ? Math.round(Math.sin(phase + Math.PI) * 3) : 0;
  const isGrazing = horse.state === 'graze' && !isMoving;

  // Back legs (darker coat shadow)
  ctx.fillStyle = horse.shadow;
  ctx.fillRect(-7 + leg2, -8, 2, 8);
  ctx.fillRect(4 + leg1, -8, 2, 8);
  ctx.fillStyle = horse.hoof;
  ctx.fillRect(-7 + leg2, -1, 2, 2);
  ctx.fillRect(4 + leg1, -1, 2, 2);

  // Flowing tail
  const tailWag = Math.round(Math.sin(animTime * 4 + 1.2) * 1.5);
  ctx.fillStyle = horse.mane;
  ctx.fillRect(-12, -16, 3, 4);
  ctx.fillRect(-14, -13 + tailWag, 3, 6);

  // Barrel / Torso
  ctx.fillStyle = horse.coat;
  ctx.fillRect(-9, -17, 17, 9);
  ctx.fillStyle = horse.shadow;
  ctx.fillRect(-9, -10, 17, 2);

  // Pinto / Appaloosa markings
  if (horse.dapples) {
    ctx.fillStyle = horse.dapples;
    ctx.fillRect(-6, -16, 4, 4);
    ctx.fillRect(1, -14, 3, 3);
    ctx.fillRect(-2, -12, 2, 2);
  }

  // Front legs
  ctx.fillStyle = horse.coat;
  ctx.fillRect(-5 + leg1, -8, 2, 8);
  ctx.fillRect(6 + leg2, -8, 2, 8);
  ctx.fillStyle = horse.hoof;
  ctx.fillRect(-5 + leg1, -1, 2, 2);
  ctx.fillRect(6 + leg2, -1, 2, 2);

  // Saddle & Rider if in Trail Ride mode (or saddle blanket on trained horses)
  if (isRidingThis) {
    // Saddle pad & leather saddle
    ctx.fillStyle = '#c53030';
    ctx.fillRect(-4, -18, 8, 5);
    ctx.fillStyle = '#6b3e1b';
    ctx.fillRect(-3, -19, 6, 4);
    // Wrangler rider in western hat
    ctx.fillStyle = '#2b4c7e'; // Denim jeans
    ctx.fillRect(-2, -21, 4, 5);
    ctx.fillStyle = '#c85a32'; // Western vest/shirt
    ctx.fillRect(-3, -27, 6, 6);
    ctx.fillStyle = '#f2c9a0'; // Head
    ctx.fillRect(-2, -31, 4, 4);
    ctx.fillStyle = '#8c5828'; // Cowboy hat brim & crown
    ctx.fillRect(-5, -32, 10, 2);
    ctx.fillRect(-3, -34, 6, 2);
  } else if (horse.ribbons > 0) {
    // Elegant saddle blanket on ribbon-winning horses
    ctx.fillStyle = '#d69e2e';
    ctx.fillRect(-3, -18, 6, 4);
  }

  // Neck & Head (lowered when grazing clover, raised when trotting/cantering)
  if (isGrazing) {
    // Lowered grazing neck & head
    ctx.fillStyle = horse.coat;
    ctx.fillRect(6, -15, 6, 6);
    ctx.fillRect(10, -11, 6, 5);
    ctx.fillStyle = horse.mane;
    ctx.fillRect(5, -16, 6, 2);
    // Eye
    ctx.fillStyle = '#141312';
    ctx.fillRect(13, -10, 1, 1);
  } else {
    // Proud upright neck & head
    ctx.fillStyle = horse.coat;
    ctx.fillRect(5, -24, 5, 9);
    ctx.fillRect(7, -27, 7, 5);
    // Pointed ears
    ctx.fillRect(7, -30, 2, 3);
    ctx.fillRect(10, -29, 2, 2);
    // Flowing mane along neck crest
    ctx.fillStyle = horse.mane;
    ctx.fillRect(3, -25, 3, 8);
    // White facial blaze
    if (horse.blaze) {
      ctx.fillStyle = horse.blaze;
      ctx.fillRect(12, -26, 2, 3);
    }
    // Eye
    ctx.fillStyle = '#141312';
    ctx.fillRect(10, -26, 1, 1);
  }

  ctx.restore();

  // Floating Nameplate & Status Pill above selected or ridden horse
  if (isSelected || isRidingThis) {
    ctx.save();
    ctx.font = '600 10px "Plus Jakarta Sans", sans-serif';
    const tagText = (isRidingThis ? '🏇 ' : '') + horse.name;
    const tw = ctx.measureText(tagText).width + 12;
    const tx = -tw / 2;
    const ty = -44 - jumpZ;

    ctx.fillStyle = isRidingThis ? 'rgba(20, 83, 45, 0.92)' : 'rgba(20, 19, 18, 0.88)';
    ctx.fillRect(tx, ty, tw, 16);
    ctx.strokeStyle = isRidingThis ? '#4ade80' : '#e2b474';
    ctx.lineWidth = 1;
    ctx.strokeRect(tx, ty, tw, 16);

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(tagText, 0, ty + 8);
    ctx.restore();
  }

  ctx.restore();
}

// Render close-up pixel portrait of the selected horse into the 56x56 sidebar canvas
export function renderHorsePortrait(canvasEl, horse, animTime = 0) {
  if (!canvasEl || !horse) return;
  const pCtx = canvasEl.getContext('2d');
  pCtx.imageSmoothingEnabled = false;
  pCtx.clearRect(0, 0, 56, 56);

  // Sky & pasture backdrop inside portrait frame
  pCtx.fillStyle = '#dbeafe';
  pCtx.fillRect(0, 0, 56, 36);
  pCtx.fillStyle = '#73ad52';
  pCtx.fillRect(0, 36, 56, 20);
  pCtx.fillStyle = '#538736';
  pCtx.fillRect(0, 36, 56, 3);

  pCtx.save();
  pCtx.translate(28, 44);
  pCtx.scale(1.45, 1.45);
  drawPixelHorse(
    pCtx,
    { ...horse, facing: 1, state: 'walk', jumpOffset: 0 },
    0,
    0,
    animTime,
    false,
    false
  );
  pCtx.restore();
}

// Determine if a tile is walkable/pasturable for horses
export function isHorsePassableTile(tileId) {
  if (!tileId) return false;
  if (tileId.startsWith('h0')) return true;
  if (
    tileId.includes('sea_') ||
    tileId.includes('canal') ||
    tileId.includes('river_bend') ||
    tileId.includes('river_tjct') ||
    tileId.includes('volcanic') ||
    tileId.includes('pelagic') ||
    tileId.includes('whale') ||
    tileId.includes('dolphins') ||
    tileId.includes('kelp') ||
    tileId.includes('coral_reef') ||
    tileId.includes('shipwreck') ||
    tileId.includes('glacier_ice') ||
    tileId.includes('frozen_tarn')
  ) {
    return false;
  }
  return true;
}

// Compute daily ranch income and hay harvest from placed ranch buildings & fields
export function computeRanchEconomy(grid) {
  let dailyIncome = 60; // Base ranch boarding fee
  let dailyHay = 2; // Base pasture yield
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[r].length; c++) {
      const tid = grid[r][c];
      if (tid === 'b13_barn_silo') {
        dailyIncome += 25;
        dailyHay += 2;
      } else if (tid === 'h04_stable_row') {
        dailyIncome += 25;
      } else if (tid === 'h05_feed_hay_barn') {
        dailyHay += 3;
      } else if (tid === 's35_farm_var1_wheat_scarecrow') {
        dailyHay += 2;
        dailyIncome += 8;
      } else if (tid === 's38_farm_var4_apple_cider_press') {
        dailyHay += 1;
        dailyIncome += 12;
      } else if (tid === 'b20_noble_manor') {
        dailyIncome += 35;
      } else if (tid === 'h03_jumping_arena' || tid === 'h02_round_pen' || tid === 'h08_derby_track') {
        dailyIncome += 15;
      } else if (tid === 'h01_paddock_fence' || tid === 'h07_foaling_pasture') {
        dailyIncome += 8;
        dailyHay += 1;
      }
    }
  }
  return { dailyIncome, dailyHay };
}

export const TIME_OF_DAY_PHASES = [
  { name: 'Morning Dew', tint: 'rgba(255, 215, 150, 0.08)', stageBg: '#161b26' },
  { name: 'Sunlit Day', tint: null, stageBg: '#121620' },
  { name: 'Golden Sunset', tint: 'rgba(235, 135, 65, 0.14)', stageBg: '#1a141c' },
  { name: 'Starlit Night', tint: 'rgba(20, 42, 85, 0.28)', stageBg: '#0b0e16' }
];

// Create and wire the complete Horse Ranch Simulator controller
export function createRanchSimulator({
  getGrid,
  originX,
  originY,
  halfW,
  quarterW,
  tileScale = 1,
  rows,
  cols,
  centerCameraOnWorldPos,
  requestRender,
  onCanvasLayoutChange
}) {
  const state = {
    funds: 1450,
    hay: 48,
    ribbons: 3,
    day: 1,
    timePhaseIdx: 1, // Sunlit Day
    dayTimer: 0,
    horses: createInitialHerd(),
    selectedHorseId: 'horse_1',
    isTrailRiding: false,
    moveHorseOnClick: false,
    keysPressed: {},
    particles: [] // Floating heart/apple/sparkle/XP effects in world coords
  };

  const uiPanels = {
    sidebarOpen: true,
    horseDockOpen: true,
    statusBarOpen: true,
    trailBannerDismissed: false
  };

  function getSelectedHorse() {
    return state.horses.find(h => h.id === state.selectedHorseId) || state.horses[0];
  }

  function cellToWorldCenter(row, col) {
    const ox = originX + (col - row) * halfW;
    const oy = originY + (row + col) * quarterW;
    return {
      wx: ox + halfW,
      wy: oy + 3 * quarterW
    };
  }

  function spawnParticle(row, col, text, color = '#fde047') {
    const { wx, wy } = cellToWorldCenter(row, col);
    state.particles.push({
      wx: wx + (Math.random() - 0.5) * 14 * tileScale,
      wy: wy - 28 * tileScale,
      text,
      color,
      life: 1.4,
      maxLife: 1.4
    });
  }

  // Pick a smart destination tile for an autonomous horse
  function pickNextTargetForHorse(horse, grid) {
    const curR = Math.max(0, Math.min(rows - 1, Math.round(horse.row)));
    const curC = Math.max(0, Math.min(cols - 1, Math.round(horse.col)));
    const candidates = [];

    for (let dr = -3; dr <= 3; dr++) {
      for (let dc = -3; dc <= 3; dc++) {
        if (dr === 0 && dc === 0) continue;
        const nr = curR + dr;
        const nc = curC + dc;
        if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
        const tid = grid[nr][nc];
        if (!isHorsePassableTile(tid)) continue;

        let weight = 1;
        if (tid.startsWith('h0')) weight = 8;
        else if (tid === 'd12_meadow_wildflowers' || tid.includes('pasture')) weight = 5;
        else if (tid.startsWith('r0') || tid.startsWith('r3')) weight = 4;

        for (let w = 0; w < weight; w++) {
          candidates.push({ r: nr, c: nc, tid });
        }
      }
    }

    if (candidates.length === 0) return;
    const pick = candidates[Math.floor(Math.random() * candidates.length)];
    horse.targetRow = pick.r + (Math.random() - 0.5) * 0.35;
    horse.targetCol = pick.c + (Math.random() - 0.5) * 0.35;
  }

  function describeTileActivity(horse, tid) {
    if (tid === 'h02_round_pen') return 'Cantering in round pen';
    if (tid === 'h03_jumping_arena') return 'Clearing show-jumping oxers';
    if (tid === 'h08_derby_track') return 'Sprinting cloverleaf barrels';
    if (tid === 'h01_paddock_fence') return 'Grazing in split-rail paddock';
    if (tid === 'h04_stable_row' || tid === 'b13_barn_silo') return 'Resting by timber box-stalls';
    if (tid === 'h05_feed_hay_barn') return 'Nibbling sweet alfalfa hay';
    if (tid === 'h06_wash_groom_stall') return 'Enjoying brush & hoof care';
    if (tid === 'h07_foaling_pasture') return 'Relaxing in clover nursery';
    if (tid && tid.startsWith('r')) return 'Trotting along bridle path';
    return 'Grazing wildflower meadow';
  }

  // Advance simulation by dt seconds
  function updateSimulation(dt, animTime) {
    const grid = getGrid();

    // Update floating particles
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const p = state.particles[i];
      p.life -= dt;
      p.wy -= dt * 18 * tileScale;
      if (p.life <= 0) {
        state.particles.splice(i, 1);
      }
    }

    // Advance ranch day clock every 45 seconds of live sim
    state.dayTimer += dt;
    if (state.dayTimer >= 45) {
      state.dayTimer = 0;
      state.timePhaseIdx = (state.timePhaseIdx + 1) % TIME_OF_DAY_PHASES.length;
      if (state.timePhaseIdx === 0) {
        state.day += 1;
        const { dailyIncome, dailyHay } = computeRanchEconomy(grid);
        state.funds += dailyIncome;
        state.hay += dailyHay;
        const lead = getSelectedHorse();
        if (lead) {
          spawnParticle(lead.row, lead.col, `+$${dailyIncome} • +${dailyHay} Hay`, '#4ade80');
        }
      }
      refreshTelemetryUI();
    }

    const riddenHorse = state.isTrailRiding ? getSelectedHorse() : null;

    state.horses.forEach((horse, idx) => {
      // Gentle need decay over time
      horse.hunger = Math.max(15, horse.hunger - dt * 0.12);
      horse.groom = Math.max(15, horse.groom - dt * 0.09);

      const cellR = Math.max(0, Math.min(rows - 1, Math.round(horse.row)));
      const cellC = Math.max(0, Math.min(cols - 1, Math.round(horse.col)));
      const currentTid = grid[cellR] && grid[cellR][cellC] ? grid[cellR][cellC] : 'd12_meadow_wildflowers';

      // Auto-replenish if standing on feed barn, paddock, or wash bay
      if (currentTid === 'h05_feed_hay_barn' || currentTid === 'h01_paddock_fence' || currentTid === 'h07_foaling_pasture') {
        horse.hunger = Math.min(100, horse.hunger + dt * 0.65);
      }
      if (currentTid === 'h06_wash_groom_stall') {
        horse.groom = Math.min(100, horse.groom + dt * 0.85);
      }
      if (currentTid === 'h04_stable_row' || currentTid === 'b13_barn_silo') {
        horse.energy = Math.min(100, horse.energy + dt * 0.75);
      }

      // If this horse is currently being ridden in Trail Ride Mode
      if (riddenHorse && horse.id === riddenHorse.id) {
        let moveScreenX = 0;
        let moveScreenY = 0;
        if (state.keysPressed.KeyW || state.keysPressed.ArrowUp) moveScreenY -= 1;
        if (state.keysPressed.KeyS || state.keysPressed.ArrowDown) moveScreenY += 1;
        if (state.keysPressed.KeyA || state.keysPressed.ArrowLeft) moveScreenX -= 1;
        if (state.keysPressed.KeyD || state.keysPressed.ArrowRight) moveScreenX += 1;

        if (moveScreenX !== 0 || moveScreenY !== 0) {
          // Convert screen direction to isometric (row, col) delta
          // Screen X = (col - row), Screen Y = (col + row)
          const dCol = (moveScreenX * 0.7 + moveScreenY * 0.7);
          const dRow = (moveScreenY * 0.7 - moveScreenX * 0.7);
          const speed = 2.4 + horse.speedLv * 0.25;
          const nextR = Math.max(0.2, Math.min(rows - 1.2, horse.row + dRow * speed * dt));
          const nextC = Math.max(0.2, Math.min(cols - 1.2, horse.col + dCol * speed * dt));
          horse.row = nextR;
          horse.col = nextC;
          horse.targetRow = nextR;
          horse.targetCol = nextC;
          if (moveScreenX !== 0) horse.facing = moveScreenX > 0 ? 1 : -1;
          horse.state = 'canter';
          horse.activity = 'Trail riding across ranch';
        } else {
          // Move toward click target if set
          const dr = horse.targetRow - horse.row;
          const dc = horse.targetCol - horse.col;
          const dist = Math.hypot(dr, dc);
          if (dist > 0.08) {
            const step = Math.min(dist, (2.2 + horse.speedLv * 0.2) * dt);
            horse.row += (dr / dist) * step;
            horse.col += (dc / dist) * step;
            const screenDX = dc - dr;
            if (Math.abs(screenDX) > 0.02) horse.facing = screenDX > 0 ? 1 : -1;
            horse.state = 'canter';
            horse.activity = 'Cantering to waypoint';
          } else {
            horse.state = 'walk';
            horse.activity = 'Mounted & ready for trail';
          }
        }

        // Handle Spacebar jump in Trail Ride mode
        if (horse.jumpOffset > 0 || horse._jumpingVel) {
          horse.jumpOffset = Math.max(0, (horse.jumpOffset || 0) + (horse._jumpingVel || 0) * dt);
          horse._jumpingVel -= 115 * dt;
          if (horse.jumpOffset <= 0) {
            horse.jumpOffset = 0;
            horse._jumpingVel = 0;
          }
        }

        const { wx, wy } = cellToWorldCenter(horse.row, horse.col);
        centerCameraOnWorldPos(wx, wy, false);
        return;
      }

      // Special local animation when standing on Round Pen, Jumping Arena, or Derby Track
      const dr = horse.targetRow - horse.row;
      const dc = horse.targetCol - horse.col;
      const dist = Math.hypot(dr, dc);

      if (dist > 0.06) {
        const moveSpeed = currentTid === 'h08_derby_track' ? 1.55 : 0.95;
        const step = Math.min(dist, moveSpeed * dt);
        horse.row += (dr / dist) * step;
        horse.col += (dc / dist) * step;
        const screenDX = dc - dr;
        if (Math.abs(screenDX) > 0.02) {
          horse.facing = screenDX > 0 ? 1 : -1;
        }
        horse.state = currentTid === 'h08_derby_track' ? 'canter' : 'walk';
        horse.jumpOffset = currentTid === 'h03_jumping_arena' ? Math.max(0, Math.sin(animTime * 5 + idx) * 9) : 0;
      } else {
        horse.activity = describeTileActivity(horse, currentTid);
        if (currentTid === 'h02_round_pen') {
          // Circle smoothly inside round pen
          horse.orbitAngle = (horse.orbitAngle || 0) + dt * 1.9;
          horse.row = cellR + Math.sin(horse.orbitAngle) * 0.24;
          horse.col = cellC + Math.cos(horse.orbitAngle) * 0.24;
          horse.targetRow = horse.row;
          horse.targetCol = horse.col;
          horse.facing = Math.sin(horse.orbitAngle) > 0 ? -1 : 1;
          horse.state = 'canter';
          horse.jumpOffset = 0;
          if (Math.random() < dt * 0.12) {
            pickNextTargetForHorse(horse, grid);
          }
        } else if (currentTid === 'h03_jumping_arena') {
          horse.state = 'jump';
          horse.jumpOffset = Math.max(0, Math.sin(animTime * 4.8 + idx) * 10);
          horse.waitTimer -= dt;
          if (horse.waitTimer <= 0) {
            horse.waitTimer = 3.5 + Math.random() * 3;
            pickNextTargetForHorse(horse, grid);
          }
        } else {
          horse.state = 'graze';
          horse.jumpOffset = 0;
          horse.waitTimer -= dt;
          if (horse.waitTimer <= 0) {
            horse.waitTimer = 2.5 + Math.random() * 4.0;
            pickNextTargetForHorse(horse, grid);
          }
        }
      }
    });
  }

  // Render all horses and floating particles onto the isometric canvas
  function renderHorsesAndParticles(ctx, animTime) {
    // Depth-sort horses by (row + col) so horses further down overlap horses behind them
    const sorted = [...state.horses].sort((a, b) => (a.row + a.col) - (b.row + b.col));
    sorted.forEach(horse => {
      const { wx, wy } = cellToWorldCenter(horse.row, horse.col);
      const isSel = horse.id === state.selectedHorseId;
      const isRide = state.isTrailRiding && isSel;
      drawPixelHorse(ctx, horse, wx, wy, animTime, isSel, isRide, tileScale);
    });

    // Floating feedback particles
    state.particles.forEach(p => {
      ctx.save();
      const alpha = Math.max(0, Math.min(1, p.life / p.maxLife));
      ctx.globalAlpha = alpha;
      ctx.font = `700 ${Math.round(11 * tileScale)}px "Plus Jakarta Sans", sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillStyle = '#141312';
      ctx.fillText(p.text, p.wx + tileScale, p.wy + tileScale);
      ctx.fillStyle = p.color;
      ctx.fillText(p.text, p.wx, p.wy);
      ctx.restore();
    });

    // Subtle time-of-day atmospheric tint over world
    const phase = TIME_OF_DAY_PHASES[state.timePhaseIdx];
    if (phase && phase.tint) {
      ctx.save();
      ctx.fillStyle = phase.tint;
      ctx.fillRect(
        originX - rows * halfW - 128 * tileScale,
        originY - 128 * tileScale,
        (rows + cols) * halfW + 256 * tileScale,
        (rows + cols) * quarterW + 320 * tileScale
      );
      ctx.restore();
    }
  }

  // Hit-test if user clicked near a horse on the canvas
  function findHorseAtWorldPos(wx, wy) {
    for (let i = state.horses.length - 1; i >= 0; i--) {
      const h = state.horses[i];
      const pos = cellToWorldCenter(h.row, h.col);
      const dx = wx - pos.wx;
      const dy = wy - (pos.wy - 14 * tileScale);
      if (Math.hypot(dx, dy) <= 24 * tileScale) {
        return h;
      }
    }
    return null;
  }

  function selectHorse(horseId, focusCamera = false) {
    const found = state.horses.find(h => h.id === horseId);
    if (!found) return;
    state.selectedHorseId = found.id;
    if (focusCamera) {
      const { wx, wy } = cellToWorldCenter(found.row, found.col);
      centerCameraOnWorldPos(wx, wy, true);
    }
    refreshAllHorseUI();
    requestRender();
  }

  function feedSelectedHorse() {
    const horse = getSelectedHorse();
    if (!horse) return;
    if (state.hay <= 0) {
      spawnParticle(horse.row, horse.col, 'Out of Hay! Click +Buy Feed', '#f87171');
      requestRender();
      return;
    }
    state.hay -= 1;
    horse.hunger = Math.min(100, Math.round(horse.hunger + 30));
    horse.energy = Math.min(100, Math.round(horse.energy + 12));
    horse.activity = 'Munching sweet alfalfa & apple';
    spawnParticle(horse.row, horse.col, '🍎 +30% Fullness', '#4ade80');
    refreshAllHorseUI();
    requestRender();
  }

  function groomSelectedHorse() {
    const horse = getSelectedHorse();
    if (!horse) return;
    horse.groom = Math.min(100, Math.round(horse.groom + 35));
    horse.activity = 'Gleaming brushed coat & hooves';
    spawnParticle(horse.row, horse.col, '✨ +35% Coat & Hoof', '#60a5fa');
    refreshAllHorseUI();
    requestRender();
  }

  function trainSelectedHorse() {
    const horse = getSelectedHorse();
    if (!horse) return;
    if (horse.energy < 20) {
      spawnParticle(horse.row, horse.col, 'Too tired! Feed hay first', '#fbbf24');
      requestRender();
      return;
    }
    const grid = getGrid();
    // Move horse to nearest training facility (h02_round_pen, h03_jumping_arena, h08_derby_track) if one exists
    let bestFacility = null;
    let bestDist = 999;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const tid = grid[r][c];
        if (tid === 'h02_round_pen' || tid === 'h03_jumping_arena' || tid === 'h08_derby_track') {
          const d = Math.hypot(r - horse.row, c - horse.col);
          if (d < bestDist) {
            bestDist = d;
            bestFacility = { r, c, tid };
          }
        }
      }
    }

    horse.energy = Math.max(10, Math.round(horse.energy - 14));
    let trainedStat = 'Dressage';
    if (bestFacility) {
      horse.targetRow = bestFacility.r;
      horse.targetCol = bestFacility.c;
      if (bestFacility.tid === 'h03_jumping_arena') {
        horse.jumpLv = Math.min(10, horse.jumpLv + 1);
        trainedStat = `Jumping Lv ${horse.jumpLv}`;
      } else if (bestFacility.tid === 'h08_derby_track') {
        horse.speedLv = Math.min(10, horse.speedLv + 1);
        trainedStat = `Speed Lv ${horse.speedLv}`;
      } else {
        horse.obedienceLv = Math.min(10, horse.obedienceLv + 1);
        trainedStat = `Dressage Lv ${horse.obedienceLv}`;
      }
    } else {
      // Rotate through skills
      if (horse.speedLv <= horse.jumpLv && horse.speedLv <= horse.obedienceLv) {
        horse.speedLv = Math.min(10, horse.speedLv + 1);
        trainedStat = `Speed Lv ${horse.speedLv}`;
      } else if (horse.jumpLv <= horse.obedienceLv) {
        horse.jumpLv = Math.min(10, horse.jumpLv + 1);
        trainedStat = `Jumping Lv ${horse.jumpLv}`;
      } else {
        horse.obedienceLv = Math.min(10, horse.obedienceLv + 1);
        trainedStat = `Dressage Lv ${horse.obedienceLv}`;
      }
    }

    horse.activity = `Training drill (${trainedStat})`;
    spawnParticle(horse.row, horse.col, `🎯 ${trainedStat}!`, '#facc15');
    refreshAllHorseUI();
    requestRender();
  }

  function adoptNewHorse() {
    if (state.funds < 250) {
      const lead = getSelectedHorse();
      if (lead) spawnParticle(lead.row, lead.col, 'Need $250 to adopt a horse!', '#f87171');
      return;
    }
    state.funds -= 250;
    const template = HORSE_BREED_CATALOG[state.horses.length % HORSE_BREED_CATALOG.length];
    const usedNames = new Set(state.horses.map(h => h.name));
    const availableName = ADOPTABLE_NAMES.find(n => !usedNames.has(n)) || `Mustang #${state.horses.length + 1}`;

    // Spawn near center or a paddock tile
    const grid = getGrid();
    let spawnR = 6;
    let spawnC = 6;
    for (let r = 1; r < rows - 1; r++) {
      for (let c = 1; c < cols - 1; c++) {
        if (grid[r][c] === 'h01_paddock_fence' || grid[r][c] === 'h07_foaling_pasture' || grid[r][c] === 'h02_round_pen') {
          spawnR = r;
          spawnC = c;
          break;
        }
      }
    }

    const newHorse = {
      id: 'horse_' + Date.now(),
      name: availableName,
      ...template,
      row: spawnR + (Math.random() - 0.5) * 0.4,
      col: spawnC + (Math.random() - 0.5) * 0.4,
      targetRow: spawnR,
      targetCol: spawnC,
      facing: 1,
      hunger: 90,
      groom: 90,
      energy: 95,
      speedLv: 2 + Math.floor(Math.random() * 2),
      jumpLv: 2 + Math.floor(Math.random() * 2),
      obedienceLv: 2 + Math.floor(Math.random() * 2),
      ribbons: 0,
      activity: 'Newly adopted to ranch!',
      state: 'canter',
      waitTimer: 2.0,
      orbitAngle: 0,
      jumpOffset: 0
    };

    state.horses.push(newHorse);
    state.selectedHorseId = newHorse.id;
    spawnParticle(newHorse.row, newHorse.col, `🐴 Welcome ${newHorse.name}!`, '#4ade80');
    const { wx, wy } = cellToWorldCenter(newHorse.row, newHorse.col);
    centerCameraOnWorldPos(wx, wy, true);
    refreshAllHorseUI();
    requestRender();
  }

  function summonSelectedHorseToCell(row, col) {
    const horse = getSelectedHorse();
    if (!horse) return;
    horse.targetRow = row;
    horse.targetCol = col;
    horse.state = 'canter';
    horse.activity = `Cantering to Row ${row}, Col ${col}`;
    spawnParticle(row, col, `📍 Calling ${horse.name}`, '#e2b474');
    refreshAllHorseUI();
    requestRender();
  }

  // Refresh Top Bar Telemetry & Daily Income tag
  function refreshTelemetryUI() {
    const fundsEl = document.getElementById('ranch-funds');
    const hayEl = document.getElementById('ranch-hay');
    const countEl = document.getElementById('ranch-horse-count');
    const badgeEl = document.getElementById('tab-horse-badge');
    const ribbonsEl = document.getElementById('ranch-ribbons');
    const clockEl = document.getElementById('ranch-day-clock');
    const incomeEl = document.getElementById('ranch-daily-income-readout');

    if (fundsEl) fundsEl.textContent = '$' + state.funds.toLocaleString();
    if (hayEl) hayEl.textContent = String(state.hay);
    if (countEl) countEl.textContent = String(state.horses.length);
    if (badgeEl) badgeEl.textContent = `${state.horses.length} Active`;
    if (ribbonsEl) ribbonsEl.textContent = `${state.ribbons} ★`;
    const phase = TIME_OF_DAY_PHASES[state.timePhaseIdx];
    if (clockEl && phase) clockEl.textContent = `Day ${state.day} • ${phase.name}`;

    const { dailyIncome, dailyHay } = computeRanchEconomy(getGrid());
    if (incomeEl) incomeEl.textContent = `+$${dailyIncome}/day • +${dailyHay} hay`;
  }

  // Refresh Inspector, Herd Roster List & Canvas Quick Horse Dock
  function refreshAllHorseUI() {
    refreshTelemetryUI();
    const horse = getSelectedHorse();
    if (!horse) return;

    const nameEl = document.getElementById('inspector-horse-name');
    const ribEl = document.getElementById('inspector-horse-ribbons');
    const breedEl = document.getElementById('inspector-horse-breed');
    const actEl = document.getElementById('inspector-horse-activity');
    const rideNameEl = document.getElementById('ride-horse-name');

    if (nameEl) nameEl.textContent = horse.name;
    if (ribEl) ribEl.textContent = `★ ${horse.ribbons}`;
    if (breedEl) breedEl.textContent = `${horse.breed} • ${horse.coatName}`;
    if (actEl) actEl.textContent = horse.activity;
    if (rideNameEl) rideNameEl.textContent = horse.name;

    const hPct = Math.round(horse.hunger);
    const gPct = Math.round(horse.groom);
    const ePct = Math.round(horse.energy);

    const hBar = document.getElementById('stat-bar-hunger');
    const gBar = document.getElementById('stat-bar-groom');
    const eBar = document.getElementById('stat-bar-energy');
    if (hBar) hBar.style.width = hPct + '%';
    if (gBar) gBar.style.width = gPct + '%';
    if (eBar) eBar.style.width = ePct + '%';

    const hVal = document.getElementById('stat-val-hunger');
    const gVal = document.getElementById('stat-val-groom');
    const eVal = document.getElementById('stat-val-energy');
    if (hVal) hVal.textContent = hPct + '%';
    if (gVal) gVal.textContent = gPct + '%';
    if (eVal) eVal.textContent = ePct + '%';

    const spEl = document.getElementById('skill-val-speed');
    const jpEl = document.getElementById('skill-val-jumping');
    const obEl = document.getElementById('skill-val-obedience');
    if (spEl) spEl.textContent = `Lv ${horse.speedLv}`;
    if (jpEl) jpEl.textContent = `Lv ${horse.jumpLv}`;
    if (obEl) obEl.textContent = `Lv ${horse.obedienceLv}`;

    const portraitCanvas = document.getElementById('horse-portrait-canvas');
    if (portraitCanvas) {
      renderHorsePortrait(portraitCanvas, horse, performance.now() / 1000);
    }

    // Populate Sidebar Herd Roster
    const rosterList = document.getElementById('herd-roster-list');
    if (rosterList) {
      rosterList.innerHTML = '';
      state.horses.forEach(h => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'herd-roster-item' + (h.id === state.selectedHorseId ? ' active' : '');
        card.innerHTML = `
          <span class="roster-coat-dot" style="background:${h.coat}; border-color:${h.mane}"></span>
          <div class="roster-item-main">
            <div class="roster-item-top">
              <span class="roster-item-name">${h.name}</span>
              <span class="roster-item-skills">Spd ${h.speedLv} • Jmp ${h.jumpLv} • Drs ${h.obedienceLv}</span>
            </div>
            <div class="roster-item-sub">${h.breed} &bull; ${h.activity}</div>
          </div>
        `;
        card.addEventListener('click', () => {
          selectHorse(h.id, true);
        });
        rosterList.appendChild(card);
      });
    }

    // Populate Floating Canvas Horse Pills
    const dockPills = document.getElementById('dock-horse-pills');
    if (dockPills) {
      dockPills.innerHTML = '';
      state.horses.forEach(h => {
        const pill = document.createElement('button');
        pill.type = 'button';
        pill.className = 'dock-horse-pill' + (h.id === state.selectedHorseId ? ' active' : '');
        pill.innerHTML = `<span class="roster-coat-dot" style="background:${h.coat}; border-color:${h.mane}"></span><span>${h.name}</span>`;
        pill.addEventListener('click', () => {
          selectHorse(h.id, true);
        });
        dockPills.appendChild(pill);
      });
    }

    // Sync Derby Modal select dropdown
    const derbySelect = document.getElementById('derby-horse-select');
    const derbySummary = document.getElementById('derby-horse-summary');
    if (derbySelect) {
      derbySelect.innerHTML = '';
      state.horses.forEach(h => {
        const opt = document.createElement('option');
        opt.value = h.id;
        opt.textContent = `${h.name} (${h.breed})`;
        if (h.id === state.selectedHorseId) opt.selected = true;
        derbySelect.appendChild(opt);
      });
    }
    if (derbySummary) {
      derbySummary.textContent = `${horse.name} (${horse.breed} • Speed Lv ${horse.speedLv} • Jumping Lv ${horse.jumpLv} • Dressage Lv ${horse.obedienceLv})`;
    }
  }

  function setSidebarOpen(open) {
    uiPanels.sidebarOpen = open;
    document.body.classList.toggle('sidebar-collapsed', !open);
    const reopenBtn = document.getElementById('reopen-sidebar-pill');
    if (reopenBtn) reopenBtn.classList.toggle('hidden', open);
    if (typeof onCanvasLayoutChange === 'function') {
      requestAnimationFrame(() => onCanvasLayoutChange());
    }
  }

  function setHorseDockOpen(open) {
    uiPanels.horseDockOpen = open;
    const dock = document.getElementById('canvas-horse-dock');
    const reopenBtn = document.getElementById('reopen-dock-pill');
    if (dock) dock.classList.toggle('dock-hidden', !open);
    if (reopenBtn) reopenBtn.classList.toggle('hidden', open);
  }

  function setStatusBarOpen(open) {
    uiPanels.statusBarOpen = open;
    const statusBar = document.getElementById('canvas-status-bar');
    const reopenBtn = document.getElementById('reopen-status-pill');
    if (statusBar) statusBar.classList.toggle('hidden', !open);
    if (reopenBtn) reopenBtn.classList.toggle('hidden', open);
  }

  function setTrailRideMode(enabled) {
    state.isTrailRiding = enabled;
    if (enabled) {
      uiPanels.trailBannerDismissed = false;
    }
    const rideBtn = document.getElementById('ranch-ride-toggle');
    const rideBanner = document.getElementById('trail-ride-banner');
    if (rideBtn) {
      rideBtn.classList.toggle('active', enabled);
      rideBtn.classList.toggle('active-ride', enabled);
      rideBtn.textContent = enabled ? 'Riding (Exit)' : 'Trail Ride';
    }
    if (rideBanner) {
      rideBanner.classList.toggle('hidden', !enabled || uiPanels.trailBannerDismissed);
    }
    const horse = getSelectedHorse();
    if (enabled && horse) {
      const { wx, wy } = cellToWorldCenter(horse.row, horse.col);
      centerCameraOnWorldPos(wx, wy, true);
      spawnParticle(horse.row, horse.col, `Mounted ${horse.name}!`, '#4ade80');
    }
    refreshAllHorseUI();
    requestRender();
  }

  function dismissTrailBanner() {
    uiPanels.trailBannerDismissed = true;
    const rideBanner = document.getElementById('trail-ride-banner');
    if (rideBanner) rideBanner.classList.add('hidden');
  }

  function setMoveHorseOnClick(enabled) {
    state.moveHorseOnClick = enabled;
    const btn1 = document.getElementById('ranch-summon-click-btn');
    const btn2 = document.getElementById('dock-whistle-btn');
    if (btn1) {
      btn1.classList.toggle('active', enabled);
      btn1.textContent = enabled ? 'Move Horse on Click: ON' : 'Move Horse on Click: Off';
    }
    if (btn2) {
      btn2.classList.toggle('active', enabled);
      btn2.textContent = enabled ? 'Click Tile Now' : 'Call to Tile';
    }
  }

  function closeDerbyModal() {
    const derbyModal = document.getElementById('derby-modal');
    if (derbyModal) derbyModal.classList.remove('open');
  }

  function closeHorse3dModal() {
    const horse3dModal = document.getElementById('horse-3d-modal');
    if (horse3dModal) horse3dModal.classList.remove('open');
  }

  function wireDomEvents() {
    // Sidebar Mode Tabs (Ranch Builder vs Horse Herd & Care)
    const tabButtons = document.querySelectorAll('[data-sidebar-tab]');
    const paneBuild = document.getElementById('sidebar-pane-build');
    const paneHorses = document.getElementById('sidebar-pane-horses');
    tabButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-sidebar-tab');
        tabButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        if (paneBuild && paneHorses) {
          paneBuild.classList.toggle('active', target === 'build');
          paneHorses.classList.toggle('active', target === 'horses');
        }
        refreshAllHorseUI();
      });
    });

    // Panel Close & Corner Reopen Pill Handlers
    const bindClick = (id, fn) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('click', fn);
    };

    bindClick('sidebar-close-btn', () => setSidebarOpen(false));
    bindClick('reopen-sidebar-pill', () => setSidebarOpen(true));
    bindClick('dock-close-btn', () => setHorseDockOpen(false));
    bindClick('reopen-dock-pill', () => setHorseDockOpen(true));
    bindClick('status-bar-close-btn', () => setStatusBarOpen(false));
    bindClick('reopen-status-pill', () => setStatusBarOpen(true));
    bindClick('trail-banner-close-btn', dismissTrailBanner);

    // Sync initial panel visibility states
    setSidebarOpen(true);
    setHorseDockOpen(true);
    setStatusBarOpen(true);

    // Buy Hay button
    const buyHayBtn = document.getElementById('ranch-buy-hay-btn');
    if (buyHayBtn) {
      buyHayBtn.addEventListener('click', () => {
        if (state.funds >= 60) {
          state.funds -= 60;
          state.hay += 15;
          const horse = getSelectedHorse();
          if (horse) spawnParticle(horse.row, horse.col, '+15 Alfalfa Bales', '#4ade80');
          refreshTelemetryUI();
          requestRender();
        }
      });
    }

    // Time of Day cycle button
    const timeBtn = document.getElementById('ranch-time-btn');
    if (timeBtn) {
      timeBtn.addEventListener('click', () => {
        state.timePhaseIdx = (state.timePhaseIdx + 1) % TIME_OF_DAY_PHASES.length;
        refreshTelemetryUI();
        requestRender();
      });
    }

    // Trail Ride toggle & dismount
    const rideBtn = document.getElementById('ranch-ride-toggle');
    const dismountBtn = document.getElementById('ride-dismount-btn');
    if (rideBtn) {
      rideBtn.addEventListener('click', () => setTrailRideMode(!state.isTrailRiding));
    }
    if (dismountBtn) {
      dismountBtn.addEventListener('click', () => setTrailRideMode(false));
    }

    // Keyboard controls for Trail Ride mode & layered Escape dismissal
    window.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        const horse3dModal = document.getElementById('horse-3d-modal');
        const snapshotModal = document.getElementById('snapshot-modal');
        const derbyModal = document.getElementById('derby-modal');
        if (horse3dModal && horse3dModal.classList.contains('open')) {
          closeHorse3dModal();
          return;
        }
        if (snapshotModal && snapshotModal.classList.contains('open')) {
          snapshotModal.classList.remove('open');
          return;
        }
        if (derbyModal && derbyModal.classList.contains('open')) {
          closeDerbyModal();
          return;
        }
        if (state.isTrailRiding) {
          setTrailRideMode(false);
          return;
        }
        if (state.moveHorseOnClick) {
          setMoveHorseOnClick(false);
          return;
        }
      }

      if (document.activeElement && ['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
      state.keysPressed[e.code] = true;
      if (state.isTrailRiding) {
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
          e.preventDefault();
        }
        if (e.code === 'Space') {
          const horse = getSelectedHorse();
          if (horse && !horse.jumpOffset) {
            horse._jumpingVel = 46;
            horse.jumpOffset = 1;
            spawnParticle(horse.row, horse.col, 'Hop!', '#fde047');
          }
        }
      }
    });

    window.addEventListener('keyup', e => {
      state.keysPressed[e.code] = false;
    });

    // Horse Care Buttons (Inspector + Floating Canvas Dock)
    bindClick('btn-feed-horse', feedSelectedHorse);
    bindClick('dock-feed-btn', feedSelectedHorse);
    bindClick('btn-groom-horse', groomSelectedHorse);
    bindClick('dock-groom-btn', groomSelectedHorse);
    bindClick('btn-train-horse', trainSelectedHorse);
    bindClick('dock-train-btn', trainSelectedHorse);
    bindClick('btn-adopt-horse', adoptNewHorse);
    bindClick('btn-focus-horse', () => selectHorse(state.selectedHorseId, true));

    bindClick('ranch-summon-click-btn', () => setMoveHorseOnClick(!state.moveHorseOnClick));
    bindClick('dock-whistle-btn', () => setMoveHorseOnClick(!state.moveHorseOnClick));

    // 3D Procedural Horse Animation Preview Modal
    const horse3dModal = document.getElementById('horse-3d-modal');
    const horse3dOpenBtn = document.getElementById('ranch-3d-preview-btn');
    const horse3dCloseBtn = document.getElementById('horse-3d-modal-close');
    const horse3dDismissBtn = document.getElementById('horse-3d-modal-dismiss');

    if (horse3dOpenBtn && horse3dModal) {
      horse3dOpenBtn.addEventListener('click', () => {
        const snapshotModal = document.getElementById('snapshot-modal');
        if (snapshotModal) snapshotModal.classList.remove('open');
        closeDerbyModal();
        horse3dModal.classList.add('open');
      });
    }
    if (horse3dCloseBtn) horse3dCloseBtn.addEventListener('click', closeHorse3dModal);
    if (horse3dDismissBtn) horse3dDismissBtn.addEventListener('click', closeHorse3dModal);
    if (horse3dModal) {
      horse3dModal.addEventListener('click', e => {
        if (e.target === horse3dModal) closeHorse3dModal();
      });
    }

    // Equestrian Show & Derby Modal
    const derbyModal = document.getElementById('derby-modal');
    const derbyOpenBtn = document.getElementById('ranch-derby-btn');
    const derbyCloseBtn = document.getElementById('derby-modal-close');
    const derbyDismissBtn = document.getElementById('derby-modal-dismiss');
    const derbySelect = document.getElementById('derby-horse-select');
    const derbyResultBox = document.getElementById('derby-result-box');

    if (derbyOpenBtn && derbyModal) {
      derbyOpenBtn.addEventListener('click', () => {
        const snapshotModal = document.getElementById('snapshot-modal');
        if (snapshotModal) snapshotModal.classList.remove('open');
        closeHorse3dModal();
        refreshAllHorseUI();
        derbyModal.classList.add('open');
      });
    }
    if (derbyCloseBtn) derbyCloseBtn.addEventListener('click', closeDerbyModal);
    if (derbyDismissBtn) derbyDismissBtn.addEventListener('click', closeDerbyModal);
    if (derbyModal) {
      derbyModal.addEventListener('click', e => {
        if (e.target === derbyModal) closeDerbyModal();
      });
    }
    if (derbySelect) {
      derbySelect.addEventListener('change', () => {
        selectHorse(derbySelect.value, false);
      });
    }

    document.querySelectorAll('[data-derby-event]').forEach(btn => {
      btn.addEventListener('click', () => {
        const eventType = btn.getAttribute('data-derby-event');
        const horse = getSelectedHorse();
        if (!horse || !derbyResultBox) return;

        const configs = {
          trail: {
            title: 'Meadow Bridle Trail Trial',
            fee: 40,
            prize1: 160,
            prize2: 75,
            ribbons: 1,
            targetScore: 11,
            calcScore: h => h.obedienceLv * 1.8 + (h.groom / 25) + (h.hunger / 40) + Math.random() * 2.5
          },
          barrel: {
            title: 'Cloverleaf Barrel Derby',
            fee: 80,
            prize1: 320,
            prize2: 130,
            ribbons: 1,
            targetScore: 13,
            calcScore: h => h.speedLv * 2.0 + (h.energy / 25) + h.obedienceLv * 0.6 + Math.random() * 2.8
          },
          jumping: {
            title: 'Grand Prix Oxer Show Jumping',
            fee: 150,
            prize1: 600,
            prize2: 240,
            ribbons: 2,
            targetScore: 16,
            calcScore: h => h.jumpLv * 1.9 + h.obedienceLv * 1.1 + h.speedLv * 0.8 + (h.groom / 35) + Math.random() * 3.0
          }
        };

        const cfg = configs[eventType];
        if (!cfg) return;

        if (state.funds < cfg.fee) {
          derbyResultBox.innerHTML = `<strong style="color:#b91c1c">Insufficient Ranch Funds:</strong> You need $${cfg.fee} to enter ${cfg.title}.`;
          return;
        }

        state.funds -= cfg.fee;
        const score = cfg.calcScore(horse);
        horse.energy = Math.max(15, horse.energy - 18);

        if (score >= cfg.targetScore) {
          state.funds += cfg.prize1;
          state.ribbons += cfg.ribbons;
          horse.ribbons += cfg.ribbons;
          // Bonus skill level up on championship win!
          if (eventType === 'jumping') horse.jumpLv = Math.min(10, horse.jumpLv + 1);
          else if (eventType === 'barrel') horse.speedLv = Math.min(10, horse.speedLv + 1);
          else horse.obedienceLv = Math.min(10, horse.obedienceLv + 1);

          derbyResultBox.innerHTML = `
            <div class="derby-win-banner">
              <strong>🏆 1st Place Blue Ribbon Victory!</strong> — <em>${horse.name}</em> delivered a flawless run in the <strong>${cfg.title}</strong> (Judge Score: ${score.toFixed(1)})!
              You won <strong>+$${cfg.prize1}</strong> and <strong>+${cfg.ribbons} ★ Ribbon${cfg.ribbons > 1 ? 's' : ''}</strong>!
            </div>
          `;
          spawnParticle(horse.row, horse.col, `🏆 1st Place! +$${cfg.prize1}`, '#facc15');
        } else if (score >= cfg.targetScore - 2.5) {
          state.funds += cfg.prize2;
          derbyResultBox.innerHTML = `
            <div class="derby-place-banner">
              <strong>🥈 2nd Place Reserve Ribbon!</strong> — <em>${horse.name}</em> rode admirably in the <strong>${cfg.title}</strong> (Score: ${score.toFixed(1)} vs ${cfg.targetScore} for Gold).
              Earned <strong>+$${cfg.prize2}</strong> runner-up purse! Train one more level to clinch 1st Place!
            </div>
          `;
          spawnParticle(horse.row, horse.col, `🥈 2nd Place +$${cfg.prize2}`, '#93c5fd');
        } else {
          derbyResultBox.innerHTML = `
            <div class="derby-try-banner">
              <strong>4th Place Finisher</strong> — <em>${horse.name}</em> knocked a rail in the <strong>${cfg.title}</strong> (Score: ${score.toFixed(1)}).
              Brush coat, feed alfalfa hay, and run training drills in your Round Pen or Jumping Arena to boost skills!
            </div>
          `;
        }

        refreshAllHorseUI();
        requestRender();
      });
    });

    refreshAllHorseUI();
  }

  return {
    state,
    updateSimulation,
    renderHorsesAndParticles,
    findHorseAtWorldPos,
    selectHorse,
    summonSelectedHorseToCell,
    setMoveHorseOnClick,
    refreshAllHorseUI,
    refreshTelemetryUI,
    wireDomEvents,
    getStageBgColor: () => TIME_OF_DAY_PHASES[state.timePhaseIdx].stageBg
  };
}
