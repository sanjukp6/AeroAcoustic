import { SurveyTransect, SonarHazard } from '../types/sonar';

export const KOH_TAO_TRANSECT: SurveyTransect = {
  id: 'lakshadweep_kavaratti_04',
  name: 'Lakshadweep Coral Atoll Survey (Kavaratti Lagoon & Reef Slope)',
  locationName: 'Lakshadweep Archipelago, Indian Ocean',
  centerLat: 10.5650,
  centerLng: 72.6220,
  zoom: 14,
  vesselHeadingDeg: 215,
  vesselSpeedKnots: 3.8,
  swathWidthM: 100,
  frequencyKhz: 410,
  waterDepthAvgM: 22.4,
  description: 'High-resolution EdgeTech 4125 dual-frequency survey across shallow coral atoll slopes and benthic reef lagoons in the Indian Ocean.',
  sampleImage: '/samples/koh_tao_net.jpg',
  trackline: [
    [10.5760, 72.6180],
    [10.5720, 72.6195],
    [10.5680, 72.6210],
    [10.5640, 72.6225],
    [10.5600, 72.6240],
    [10.5560, 72.6255],
    [10.5520, 72.6270],
  ],
  hazards: [
    {
      id: 'SSS-IND-2026-001',
      targetType: 'Ghost Net / Monofilament Trawl Mesh',
      category: 'ghost_net',
      confidence: 0.962,
      estimatedHeightM: 1.85,
      shadowLengthM: 4.8,
      waterDepthM: 21.6,
      altitudeM: 5.4,
      latitude: 10.5700,
      longitude: 72.6202,
      riskLevel: 'HIGH',
      shadowVerified: true,
      acousticSignature: 'Dense curvilinear high-backscatter net bundle with distinct 4.8m acoustic shadow void cast onto sandy substrate.',
      detectedAt: '2026-09-24T14:22:10Z',
      boundingBox: { ymin: 220, xmin: 560, ymax: 580, xmax: 890 },
      swathChannel: 'starboard',
      slantRangeM: 24.5,
      groundRangeM: 23.9,
      recommendation: 'Immediate diver salvage operation required; high risk of Olive Ridley sea turtle (Lepidochelys olivacea) and reef shark entanglement.',
    },
    {
      id: 'SSS-IND-2026-002',
      targetType: 'Derelict Gillnet & Entangled Floats',
      category: 'ghost_net',
      confidence: 0.915,
      estimatedHeightM: 1.42,
      shadowLengthM: 3.6,
      waterDepthM: 24.1,
      altitudeM: 6.0,
      latitude: 10.5662,
      longitude: 72.6218,
      riskLevel: 'HIGH',
      shadowVerified: true,
      acousticSignature: 'Linear high-reflectance corkline trace with discrete spherical acoustic bright spots and downstream acoustic relief.',
      detectedAt: '2026-09-24T14:28:44Z',
      boundingBox: { ymin: 440, xmin: 180, ymax: 620, xmax: 390 },
      swathChannel: 'port',
      slantRangeM: 18.2,
      groundRangeM: 17.2,
      recommendation: 'Priority recovery target; nylon mesh actively billowing in tidal currents across Porites coral formations.',
    },
    {
      id: 'SSS-IND-2026-003',
      targetType: 'Abandoned Wire Fish Trap (Bubu)',
      category: 'derelict_trap',
      confidence: 0.874,
      estimatedHeightM: 0.95,
      shadowLengthM: 2.3,
      waterDepthM: 19.8,
      altitudeM: 5.1,
      latitude: 10.5625,
      longitude: 72.6232,
      riskLevel: 'MEDIUM',
      shadowVerified: true,
      acousticSignature: 'Rigid orthogonal acoustic bounding box with crisp right-angle acoustic shadow attenuation.',
      detectedAt: '2026-09-24T14:34:02Z',
      boundingBox: { ymin: 710, xmin: 720, ymax: 850, xmax: 860 },
      swathChannel: 'starboard',
      slantRangeM: 32.1,
      groundRangeM: 31.7,
      recommendation: 'ROV hook-and-line extraction recommended during scheduled Indian Ocean benthic cleanup transect.',
    },
    {
      id: 'SSS-IND-2026-004',
      targetType: 'Polypropylene Mooring Snag & Anchor Cable',
      category: 'rope_rigging',
      confidence: 0.838,
      estimatedHeightM: 0.72,
      shadowLengthM: 1.9,
      waterDepthM: 23.5,
      altitudeM: 5.8,
      latitude: 10.5582,
      longitude: 72.6248,
      riskLevel: 'MEDIUM',
      shadowVerified: true,
      acousticSignature: 'Elongated low-profile high backscatter streak aligned along heading 245° with localized acoustic shadow.',
      detectedAt: '2026-09-24T14:41:19Z',
      boundingBox: { ymin: 220, xmin: 240, ymax: 380, xmax: 410 },
      swathChannel: 'port',
      slantRangeM: 28.4,
      groundRangeM: 27.8,
      recommendation: 'Log in nautical hydrographic notice as potential dive vessel anchor snag point.',
    },
    {
      id: 'SSS-IND-2026-005',
      targetType: 'Submerged Plastic Drum / Benthic Waste',
      category: 'plastic_debris',
      confidence: 0.762,
      estimatedHeightM: 0.65,
      shadowLengthM: 1.5,
      waterDepthM: 20.2,
      altitudeM: 5.0,
      latitude: 10.5738,
      longitude: 72.6188,
      riskLevel: 'LOW',
      shadowVerified: true,
      acousticSignature: 'Cylindrical acoustic reflection with diffuse trailing acoustic shadow.',
      detectedAt: '2026-09-24T14:15:30Z',
      boundingBox: { ymin: 520, xmin: 600, ymax: 610, xmax: 690 },
      swathChannel: 'starboard',
      slantRangeM: 15.6,
      groundRangeM: 14.8,
      recommendation: 'Low navigation threat; collect during community reef cleanup mission.',
    },
  ],
};

export const AI4SHIPWRECKS_TRANSECT: SurveyTransect = {
  id: 'gulf_of_mannar_01',
  name: 'Gulf of Mannar Biosphere Survey (Tuticorin Offshore Waters)',
  locationName: 'Gulf of Mannar & Palk Strait, Indian Ocean',
  centerLat: 8.7833,
  centerLng: 78.2200,
  zoom: 13,
  vesselHeadingDeg: 140,
  vesselSpeedKnots: 4.2,
  swathWidthM: 150,
  frequencyKhz: 300,
  waterDepthAvgM: 38.0,
  description: 'AUV side-scan acoustic survey across shallow continental shelf and derelict trawl net corridors in the Indian Ocean.',
  sampleImage: '/samples/ai4shipwrecks_snag.jpg',
  trackline: [
    [8.7980, 78.2100],
    [8.7910, 78.2150],
    [8.7833, 78.2200],
    [8.7760, 78.2250],
    [8.7690, 78.2300],
  ],
  hazards: [
    {
      id: 'SSS-GOM-2026-101',
      targetType: 'Commercial Trawl Net Snagged on Submerged Cargo Keel',
      category: 'shipwreck_snag',
      confidence: 0.978,
      estimatedHeightM: 2.65,
      shadowLengthM: 7.4,
      waterDepthM: 39.2,
      altitudeM: 8.5,
      latitude: 8.7870,
      longitude: 78.2175,
      riskLevel: 'HIGH',
      shadowVerified: true,
      acousticSignature: 'Massive acoustic backscatter plume draped over 45m submerged cargo vessel keel, casting 7.4m acoustic shadow across silt seafloor.',
      detectedAt: '2026-09-23T11:08:22Z',
      boundingBox: { ymin: 250, xmin: 300, ymax: 750, xmax: 720 },
      swathChannel: 'port',
      slantRangeM: 38.6,
      groundRangeM: 37.6,
      recommendation: 'Marine sanctuary alert: Trawl net is placing structural hazard in critical Dugong (Dugong dugon) seagrass migration corridor. ROV net extraction advised.',
    },
    {
      id: 'SSS-GOM-2026-102',
      targetType: 'Derelict Crab Trap Array & Steel Bridle',
      category: 'derelict_trap',
      confidence: 0.892,
      estimatedHeightM: 1.15,
      shadowLengthM: 3.2,
      waterDepthM: 37.5,
      altitudeM: 8.1,
      latitude: 8.7800,
      longitude: 78.2225,
      riskLevel: 'MEDIUM',
      shadowVerified: true,
      acousticSignature: 'Series of 4 interconnected rectangular acoustic returns with regular acoustic shadow rhythm.',
      detectedAt: '2026-09-23T11:19:40Z',
      boundingBox: { ymin: 420, xmin: 580, ymax: 580, xmax: 820 },
      swathChannel: 'starboard',
      slantRangeM: 42.0,
      groundRangeM: 41.2,
      recommendation: 'Commercial fishery ghost gear; salvage to prevent benthic fauna mortality in Indian Ocean biosphere reserve.',
    },
  ],
};

export const ANDAMAN_TRANSECT: SurveyTransect = {
  id: 'andaman_havelock_03',
  name: 'Andaman Marine Sanctuary (Havelock Reef Shelf, Indian Ocean)',
  locationName: 'Andaman & Nicobar Archipelago, Indian Ocean',
  centerLat: 11.9800,
  centerLng: 93.0400,
  zoom: 13,
  vesselHeadingDeg: 165,
  vesselSpeedKnots: 4.0,
  swathWidthM: 120,
  frequencyKhz: 410,
  waterDepthAvgM: 28.5,
  description: 'Hydrographic side-scan mapping across volcanic coral shelf and oceanic drop-offs in the Andaman Sea (Indian Ocean).',
  sampleImage: '/samples/koh_tao_net.jpg',
  trackline: [
    [11.9950, 93.0300],
    [11.9880, 93.0350],
    [11.9800, 93.0400],
    [11.9720, 93.0450],
    [11.9650, 93.0500],
  ],
  hazards: [
    {
      id: 'SSS-AND-2026-201',
      targetType: 'Submerged Deepwater Longline Rigging',
      category: 'rope_rigging',
      confidence: 0.941,
      estimatedHeightM: 1.60,
      shadowLengthM: 4.1,
      waterDepthM: 29.0,
      altitudeM: 6.2,
      latitude: 11.9840,
      longitude: 93.0375,
      riskLevel: 'HIGH',
      shadowVerified: true,
      acousticSignature: 'Dense acoustic line returns with trailing shadow across coral drop-off.',
      detectedAt: '2026-09-24T16:10:00Z',
      boundingBox: { ymin: 280, xmin: 320, ymax: 600, xmax: 750 },
      swathChannel: 'port',
      slantRangeM: 22.8,
      groundRangeM: 21.9,
      recommendation: 'High hazard to pelagic species and manta rays; dispatch salvage vessel.',
    },
  ],
};

export const AVAILABLE_TRANSECTS: SurveyTransect[] = [
  KOH_TAO_TRANSECT,
  AI4SHIPWRECKS_TRANSECT,
  ANDAMAN_TRANSECT,
];

/**
 * Procedurally generates a realistic Side Scan Sonar waterfall data URL
 * representing port and starboard acoustic channels, nadir water column,
 * acoustic backscatter texturing, target highlight, and acoustic shadow void!
 */
export function generateSyntheticSonarImage(
  targetType: string = 'ghost_net',
  swathChannel: 'port' | 'starboard' = 'starboard',
  palette: 'bronze' | 'ocean' | 'grayscale' | 'amber' = 'bronze',
  slantRangeCorrected: boolean = false,
  locationName: string = 'Lakshadweep Archipelago, Indian Ocean',
  boundingBox?: { ymin: number; xmin: number; ymax: number; xmax: number },
  shadowLengthM: number = 4.2
): string {
  const canvas = document.createElement('canvas');
  canvas.width = 600;
  canvas.height = 800;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const w = canvas.width;
  const h = canvas.height;

  // Base background (ambient water / seabed backscatter)
  const imgData = ctx.createImageData(w, h);
  const data = imgData.data;

  const centerCol = w / 2;
  const waterColumnHalfWidth = slantRangeCorrected ? 0 : 42; // in slant-range corrected mode, water column is removed

  // Determine target bounds in pixel coordinates
  let targetX: number;
  let targetY: number;
  let halfBoxW: number;
  let halfBoxH: number;

  if (boundingBox) {
    const yminPx = (boundingBox.ymin / 1000) * h;
    const ymaxPx = (boundingBox.ymax / 1000) * h;
    const xminPx = (boundingBox.xmin / 1000) * w;
    const xmaxPx = (boundingBox.xmax / 1000) * w;
    targetX = (xminPx + xmaxPx) / 2;
    targetY = (yminPx + ymaxPx) / 2;
    halfBoxW = Math.max(25, (xmaxPx - xminPx) / 2);
    halfBoxH = Math.max(25, (ymaxPx - yminPx) / 2);
  } else {
    targetY = h * 0.45;
    targetX = swathChannel === 'starboard' ? centerCol + 140 : centerCol - 140;
    halfBoxW = 45;
    halfBoxH = 50;
  }

  const shadowDir = swathChannel === 'starboard' ? 1 : -1;
  const shadowDistPx = Math.max(50, Math.min(140, shadowLengthM * 20));

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * 4;
      const distFromCenter = Math.abs(x - centerCol);

      // Organic sandy seafloor ripple frequency & background speckle
      const ripple = Math.sin(y * 0.18 + x * 0.02) * 0.07 + Math.cos(x * 0.035 + y * 0.015) * 0.04;
      let intensity = 0.38 + ripple + ((Math.random() - 0.5) * 0.09);

      // Water column nadir band (black acoustic silence directly beneath boat before first seabed return)
      if (!slantRangeCorrected && distFromCenter < waterColumnHalfWidth) {
        intensity = 0.02 + (Math.random() * 0.015);
      } else if (!slantRangeCorrected && Math.abs(distFromCenter - waterColumnHalfWidth) < 3) {
        // First bottom return bright specular stripe
        intensity = 0.88 + (Math.random() * 0.1);
      } else {
        // Time varying gain (TVG) compensation gradient
        const rangeGain = 1.0 + (distFromCenter / (w / 2)) * 0.22;
        intensity *= rangeGain;
      }

      const dx = x - targetX;
      const dy = y - targetY;

      // Check target type categorization
      const isNet = targetType === 'ghost_net' || /net|gillnet|mesh/i.test(targetType);
      const isTrap = targetType === 'derelict_trap' || /trap|pot|bubu/i.test(targetType);
      const isRope = targetType === 'rope_rigging' || /rope|cable|hawser|longline|snag/i.test(targetType);
      const isPlastic = targetType === 'plastic_debris' || /plastic|drum|barrel|waste|sheet/i.test(targetType);

      // 1. GHOST NET / MONOFILAMENT MESH
      if (isNet) {
        if (Math.abs(dy) < halfBoxH * 0.85 && Math.abs(dx) < halfBoxW * 0.75) {
          const isMesh = (Math.sin(dx * 0.55) * Math.cos(dy * 0.55) > 0.02) || (Math.hypot(dx, dy) < halfBoxW * 0.4);
          const isFloat = Math.sin(dy * 0.8 + dx * 0.3) > 0.85;
          if (isMesh || isFloat) {
            intensity = 0.95 + (Math.random() * 0.05);
          }
        }
        // Acoustic Shadow (undulating trailing void)
        const sStart = targetX + (shadowDir * halfBoxW * 0.3);
        const sEnd = targetX + (shadowDir * (halfBoxW * 0.3 + shadowDistPx));
        if (shadowDir === 1 && x >= sStart && x <= sEnd && Math.abs(dy) < halfBoxH * 0.9) {
          intensity = 0.02 + (Math.random() * 0.02);
        } else if (shadowDir === -1 && x <= sStart && x >= sEnd && Math.abs(dy) < halfBoxH * 0.9) {
          intensity = 0.02 + (Math.random() * 0.02);
        }
      }
      // 2. DERELICT WIRE FISH TRAP (Orthogonal metallic box)
      else if (isTrap) {
        const inBox = Math.abs(dx) < halfBoxW * 0.7 && Math.abs(dy) < halfBoxH * 0.7;
        const isBorder = inBox && (
          Math.abs(dx) > halfBoxW * 0.55 ||
          Math.abs(dy) > halfBoxH * 0.55 ||
          Math.abs(dx - dy * 0.8) < 3.5 ||
          Math.abs(dx + dy * 0.8) < 3.5
        );
        if (isBorder) {
          intensity = 0.98 + (Math.random() * 0.02); // Sharp metallic frame highlight
        }
        // Crisp right-angled shadow
        const sStart = targetX + (shadowDir * halfBoxW * 0.65);
        const sEnd = targetX + (shadowDir * (halfBoxW * 0.65 + shadowDistPx));
        if (shadowDir === 1 && x >= sStart && x <= sEnd && Math.abs(dy) < halfBoxH * 0.72) {
          intensity = 0.01 + (Math.random() * 0.02);
        } else if (shadowDir === -1 && x <= sStart && x >= sEnd && Math.abs(dy) < halfBoxH * 0.72) {
          intensity = 0.01 + (Math.random() * 0.02);
        }
      }
      // 3. POLYPROPYLENE ROPE / MOORING CABLE SNAG
      else if (isRope) {
        const lineDist = Math.abs(dy - dx * 0.45);
        if (lineDist < 4.0 && Math.abs(dx) < halfBoxW * 0.9) {
          intensity = 0.96 + (Math.random() * 0.04); // High backscatter line
        }
        // Parallel shadow streak
        const sStart = targetX + (shadowDir * 12);
        const sEnd = targetX + (shadowDir * (12 + shadowDistPx));
        if (shadowDir === 1 && x >= sStart && x <= sEnd && Math.abs(dy - (x - sStart) * 0.45) < 14) {
          intensity = 0.02 + (Math.random() * 0.02);
        } else if (shadowDir === -1 && x <= sStart && x >= sEnd && Math.abs(dy - (sStart - x) * 0.45) < 14) {
          intensity = 0.02 + (Math.random() * 0.02);
        }
      }
      // 4. SUBMERGED PLASTIC DRUM / BENTHIC BARREL
      else if (isPlastic) {
        const inCylinder = Math.hypot(dx * 0.8, dy) < halfBoxW * 0.65;
        if (inCylinder) {
          intensity = 0.92 + (Math.random() * 0.08);
        }
        const sStart = targetX + (shadowDir * halfBoxW * 0.5);
        const sEnd = targetX + (shadowDir * (halfBoxW * 0.5 + shadowDistPx));
        if (shadowDir === 1 && x >= sStart && x <= sEnd && Math.abs(dy) < halfBoxH * 0.65) {
          intensity = 0.02 + (Math.random() * 0.02);
        } else if (shadowDir === -1 && x <= sStart && x >= sEnd && Math.abs(dy) < halfBoxH * 0.65) {
          intensity = 0.02 + (Math.random() * 0.02);
        }
      }
      // 5. SHIPWRECK KEEL / HEAVY MARITIME SNAG
      else {
        const inHull = Math.abs(dy) < halfBoxH * 0.85 && Math.abs(dx) < halfBoxW * 0.75;
        if (inHull && (Math.sin(dx * 0.4) > 0.1 || Math.abs(dx) < 6)) {
          intensity = 0.97 + (Math.random() * 0.03);
        }
        const sStart = targetX + (shadowDir * halfBoxW * 0.6);
        const sEnd = targetX + (shadowDir * (halfBoxW * 0.6 + shadowDistPx));
        if (shadowDir === 1 && x >= sStart && x <= sEnd && Math.abs(dy) < halfBoxH * 0.85) {
          intensity = 0.01 + (Math.random() * 0.02);
        } else if (shadowDir === -1 && x <= sStart && x >= sEnd && Math.abs(dy) < halfBoxH * 0.85) {
          intensity = 0.01 + (Math.random() * 0.02);
        }
      }

      // Map intensity to RGB
      const norm = Math.max(0, Math.min(1, intensity));
      let r = 0, g = 0, b = 0;

      if (palette === 'bronze') {
        r = Math.round(norm * 255);
        g = Math.round(Math.pow(norm, 1.25) * 195);
        b = Math.round(Math.pow(norm, 1.9) * 85);
      } else if (palette === 'ocean') {
        r = Math.round(Math.pow(norm, 2.0) * 85);
        g = Math.round(Math.pow(norm, 1.1) * 225);
        b = Math.round(norm * 255);
      } else if (palette === 'amber') {
        r = Math.round(norm * 255);
        g = Math.round(Math.pow(norm, 1.1) * 145);
        b = Math.round(Math.pow(norm, 2.6) * 20);
      } else {
        const val = Math.round(norm * 255);
        r = val; g = val; b = val;
      }

      data[idx] = r;
      data[idx + 1] = g;
      data[idx + 2] = b;
      data[idx + 3] = 255;
    }
  }

  ctx.putImageData(imgData, 0, 0);

  // Depth meter scale ticks on left and right margins
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
  ctx.lineWidth = 1;
  for (let yTick = 50; yTick <= h - 50; yTick += 70) {
    const depthVal = Math.round((yTick / h) * 70);
    ctx.beginPath();
    ctx.moveTo(0, yTick);
    ctx.lineTo(8, yTick);
    ctx.moveTo(w - 8, yTick);
    ctx.lineTo(w, yTick);
    ctx.stroke();

    ctx.font = '9px monospace';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.fillText(`${depthVal}m`, 11, yTick + 3);
    ctx.fillText(`${depthVal}m`, w - 28, yTick + 3);
  }

  // Port / Starboard Nadir Line
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(centerCol, 0);
  ctx.lineTo(centerCol, h);
  ctx.stroke();
  ctx.setLineDash([]);

  // Telemetry HUD overlay in pure Hydrographic styling (Indian Ocean)
  ctx.font = 'bold 11px monospace';
  ctx.fillStyle = 'rgba(255, 230, 180, 0.95)';
  ctx.fillText('RANGE: 75m   GAIN: 45dB   410 kHz', 16, 22);
  ctx.fillText(`SURVEY: ${locationName.toUpperCase()}`, 16, 38);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.font = 'bold 10px monospace';
  ctx.fillText('◄ PORT (75m)', 32, 60);
  ctx.fillText('STARBOARD (75m) ►', w - 145, 60);
  ctx.fillText('NADIR (BOAT PATH)', centerCol - 52, h - 18);

  return canvas.toDataURL('image/png');
}
