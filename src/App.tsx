import React, { useEffect } from 'react';
import { initIsometricStudio } from './studioEngine.js';
import './styles.css';

const STUDIO_MARKUP = `
  <!-- Top Ranch Utility & Telemetry Bar -->
  <header class="top-bar">
    <div class="top-bar-left">
      <span class="top-bar-title">Heartland Horse Ranch</span>
      <span class="top-bar-subtitle">16&times;16 equestrian sim &bull; 264 tiles</span>
    </div>

    <div class="top-bar-center">
      <div class="ranch-telemetry-bar">
        <div class="telemetry-pill" title="Ranch Treasury (Earned from daily boarding, harvest & show prizes)">
          <span class="telemetry-label">Funds</span>
          <span class="telemetry-val" id="ranch-funds">$1,450</span>
        </div>
        <div class="telemetry-pill clickable" id="ranch-buy-hay-btn" title="Alfalfa & Oat Hay Bales (Click to restock +15 bales for $60)">
          <span class="telemetry-label">Feed</span>
          <span class="telemetry-val"><span id="ranch-hay">48</span> bales</span>
          <span class="telemetry-badge">+Buy</span>
        </div>
        <div class="telemetry-pill" title="Horses living on your ranch">
          <span class="telemetry-label">Herd</span>
          <span class="telemetry-val"><span id="ranch-horse-count">6</span> horses</span>
        </div>
        <div class="telemetry-pill" title="Championship Ribbons won in Equestrian Shows">
          <span class="telemetry-label">Ribbons</span>
          <span class="telemetry-val" id="ranch-ribbons">3 ★</span>
        </div>
        <button type="button" class="telemetry-pill clickable" id="ranch-time-btn" title="Click to cycle Ranch Time of Day lighting (Morning, Day, Golden Hour, Starlight)">
          <span class="telemetry-val" id="ranch-day-clock">Day 1 &bull; Sunlit Day</span>
        </button>
      </div>
    </div>

    <div class="top-bar-right">
      <button type="button" class="builder-action-btn gold" id="ranch-3d-preview-btn" title="Open interactive Three.js Procedural 3D Horse Animation Preview">3D Horse Preview</button>
      <button type="button" class="builder-action-btn accent" id="ranch-ride-toggle" title="Mount selected horse and ride with WASD or Arrow keys">Trail Ride</button>
      <button type="button" class="builder-action-btn gold" id="ranch-derby-btn" title="Enter your horses in Show Jumping, Trail Trials, or Barrel Racing">Horse Show</button>
      <button type="button" class="builder-text-btn active" id="builder-animate-toggle" title="Toggle live ranch simulation">Live Sim</button>
      <button type="button" class="builder-text-btn" id="builder-undo-btn">Undo</button>
      <div class="zoom-group">
        <button type="button" class="zoom-btn" id="builder-zoom-out" title="Zoom out">&minus;</button>
        <span id="builder-zoom-readout" class="zoom-readout" title="Reset zoom to 100%">100%</span>
        <button type="button" class="zoom-btn" id="builder-zoom-in" title="Zoom in">&plus;</button>
      </div>
      <button type="button" class="builder-text-btn" id="builder-reset-view-btn">Center</button>
      <button type="button" class="builder-action-btn primary" id="builder-export-btn">Snapshot PNG</button>
    </div>
  </header>

  <!-- Left Fixed Ranch Control Panel / Sidebar -->
  <aside class="builder-sidebar" id="builder-sidebar">
    <!-- Primary Sidebar Mode Tabs + Collapse Button -->
    <div class="sidebar-mode-tabs">
      <button type="button" class="sidebar-mode-tab active" data-sidebar-tab="build" id="tab-btn-build">
        <span>Ranch Builder</span>
        <span class="tab-count">264 Tiles</span>
      </button>
      <button type="button" class="sidebar-mode-tab" data-sidebar-tab="horses" id="tab-btn-horses">
        <span>Horse Herd &amp; Care</span>
        <span class="tab-count" id="tab-horse-badge">6 Active</span>
      </button>
      <button type="button" class="panel-close-btn sidebar-close-btn" id="sidebar-close-btn" title="Hide Ranch Panel" aria-label="Hide Ranch Panel">&times;</button>
    </div>

    <!-- Presets Section -->
    <div class="sidebar-section-presets">
      <div class="sidebar-header">
        <span>Ranch Layouts</span>
        <span id="ranch-daily-income-readout" class="income-tag">+$140/day</span>
      </div>
      <div class="preset-pill-grid">
        <button type="button" class="preset-pill active" data-preset="village">Heartland Stud Ranch</button>
        <button type="button" class="preset-pill" data-preset="riverside">Mustang River Valley</button>
        <button type="button" class="preset-pill" data-preset="market">Grand Dressage Academy</button>
        <button type="button" class="preset-pill" data-preset="spacious">Frontier Mesa Range</button>
        <button type="button" class="preset-pill span-2" data-preset="meadow">Clear to Clover Pasture</button>
      </div>
    </div>

    <!-- BUILD TAB PANE -->
    <div class="sidebar-tab-pane active" id="sidebar-pane-build">
      <!-- Active Brush Card -->
      <div class="sidebar-brush-card" id="sidebar-brush-card">
        <div class="brush-thumb-wrap">
          <img id="sidebar-brush-img" class="brush-thumb pixelated" src="" alt="Active brush" />
        </div>
        <div class="brush-info">
          <div class="brush-title" id="sidebar-brush-name">Split-Rail Horse Paddock</div>
          <div class="brush-meta" id="sidebar-brush-meta">H01 &bull; ranch</div>
          <div class="brush-doc" id="sidebar-brush-doc">Clover grazing paddock with cedar split-rail fence and water trough.</div>
        </div>
      </div>

      <!-- Palette Categories -->
      <div class="sidebar-section-categories">
        <div class="sidebar-header">
          <span>Facility &amp; Terrain Filters</span>
          <button type="button" class="place-horse-mode-btn" id="ranch-summon-click-btn" title="When active, clicking a tile moves your selected horse there">Move Horse on Click: Off</button>
        </div>
        <div class="category-pills-wrap">
          <button type="button" class="builder-text-btn category-pill active" data-tray-cat="ranch">Equestrian &amp; Ranch (26)</button>
          <button type="button" class="builder-text-btn category-pill" data-tray-cat="all">All (264)</button>
          <button type="button" class="builder-text-btn category-pill" data-tray-cat="building">Barns &amp; Lodges (56)</button>
          <button type="button" class="builder-text-btn category-pill" data-tray-cat="road">Trails &amp; Creeks (36)</button>
          <button type="button" class="builder-text-btn category-pill" data-tray-cat="decoration">Pastures &amp; Decor (12)</button>
          <button type="button" class="builder-text-btn category-pill" data-tray-cat="terrain">Meadows &amp; Crops (44)</button>
          <button type="button" class="builder-text-btn category-pill" data-tray-cat="biome">Biomes &amp; Coasts (58)</button>
          <button type="button" class="builder-text-btn category-pill" data-tray-cat="landmark">Wildlife &amp; Outposts (50)</button>
        </div>
      </div>

      <!-- Tile Palette Grid -->
      <div class="sidebar-tray-grid" id="builder-tray">
        <!-- Populated via JavaScript -->
      </div>
    </div>

    <!-- HORSES TAB PANE -->
    <div class="sidebar-tab-pane" id="sidebar-pane-horses">
      <!-- Selected Horse Care & Training Inspector -->
      <div class="horse-inspector-card" id="horse-inspector-card">
        <div class="horse-inspector-top">
          <canvas id="horse-portrait-canvas" width="56" height="56" class="pixelated horse-portrait-canvas"></canvas>
          <div class="horse-inspector-heading">
            <div class="horse-name-row">
              <span class="horse-inspector-name" id="inspector-horse-name">Starlight</span>
              <span class="horse-ribbon-badge" id="inspector-horse-ribbons">★ 1</span>
            </div>
            <div class="horse-inspector-breed" id="inspector-horse-breed">Arabian &bull; Dapple Grey</div>
            <div class="horse-inspector-activity" id="inspector-horse-activity">Cantering in round pen</div>
          </div>
        </div>

        <div class="horse-stats-grid">
          <div class="horse-stat-row">
            <span class="stat-label">Fullness</span>
            <div class="stat-bar-track"><div class="stat-bar-fill fill-green" id="stat-bar-hunger" style="width: 85%"></div></div>
            <span class="stat-num" id="stat-val-hunger">85%</span>
          </div>
          <div class="horse-stat-row">
            <span class="stat-label">Coat &amp; Hoof</span>
            <div class="stat-bar-track"><div class="stat-bar-fill fill-blue" id="stat-bar-groom" style="width: 90%"></div></div>
            <span class="stat-num" id="stat-val-groom">90%</span>
          </div>
          <div class="horse-stat-row">
            <span class="stat-label">Stamina</span>
            <div class="stat-bar-track"><div class="stat-bar-fill fill-amber" id="stat-bar-energy" style="width: 78%"></div></div>
            <span class="stat-num" id="stat-val-energy">78%</span>
          </div>
        </div>

        <div class="horse-skills-strip">
          <div class="skill-chip">
            <span class="skill-chip-label">Speed</span>
            <span class="skill-chip-val" id="skill-val-speed">Lv 4</span>
          </div>
          <div class="skill-chip">
            <span class="skill-chip-label">Jumping</span>
            <span class="skill-chip-val" id="skill-val-jumping">Lv 3</span>
          </div>
          <div class="skill-chip">
            <span class="skill-chip-label">Dressage</span>
            <span class="skill-chip-val" id="skill-val-obedience">Lv 4</span>
          </div>
        </div>

        <div class="horse-action-grid">
          <button type="button" class="horse-care-btn" id="btn-feed-horse" title="Feed 1 bale of sweet alfalfa & crisp apple (+30% Fullness, +10% Stamina)">Feed Hay &amp; Apple</button>
          <button type="button" class="horse-care-btn" id="btn-groom-horse" title="Curry comb coat & pick hooves (+35% Coat & Hoof)">Brush &amp; Hoof Pick</button>
          <button type="button" class="horse-care-btn" id="btn-train-horse" title="Run training drills in nearest Round Pen, Arena, or Track (+Skill XP)">Train Drill</button>
          <button type="button" class="horse-care-btn" id="btn-focus-horse" title="Center camera on this horse">Locate on Ranch</button>
        </div>
      </div>

      <!-- Herd Roster Header + Adopt New Horse -->
      <div class="herd-roster-header">
        <span>Ranch Herd Roster</span>
        <button type="button" class="adopt-horse-btn" id="btn-adopt-horse" title="Adopt a new horse into your ranch pastures ($250)">+ Adopt Horse ($250)</button>
      </div>

      <!-- Scrollable Herd Roster List -->
      <div class="herd-roster-list" id="herd-roster-list">
        <!-- Populated dynamically via studioEngine.js -->
      </div>
    </div>

    <!-- Sidebar Footer -->
    <div class="sidebar-footer">
      <span>Click tile: paint &bull; Click horse: inspect &bull; Space: pan &bull; Scroll: zoom</span>
    </div>
  </aside>

  <!-- Canvas Container -->
  <div id="canvas-container">
    <canvas id="builder-canvas"></canvas>

    <!-- Corner Reopen Pills (shown only when corresponding panel is closed) -->
    <button type="button" class="canvas-corner-pill corner-top-left hidden" id="reopen-sidebar-pill" title="Open Ranch Builder & Herd Panel">
      <span>Ranch Menu</span>
    </button>
    <button type="button" class="canvas-corner-pill corner-top-right hidden" id="reopen-status-pill" title="Show Tile Coordinate & Brush Status">
      <span>Status</span>
    </button>
    <button type="button" class="canvas-corner-pill corner-bottom-left hidden" id="reopen-dock-pill" title="Open Horse Quick-Care Dock">
      <span>Herd Dock</span>
    </button>

    <!-- Floating Ranch Status & Trail Ride HUD -->
    <div class="canvas-hud-top">
      <div class="canvas-status-bar" id="canvas-status-bar">
        <div class="top-bar-status" id="builder-coord-status">Active: Split-Rail Horse Paddock (h01_paddock_fence)</div>
        <button type="button" class="panel-close-btn status-close-btn" id="status-bar-close-btn" title="Hide status readout" aria-label="Hide status readout">&times;</button>
      </div>
      <div class="trail-ride-banner hidden" id="trail-ride-banner">
        <span class="trail-ride-text">
          <strong>Trail Ride Mode:</strong> Riding <span id="ride-horse-name">Starlight</span> &mdash; Use <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or <kbd>Arrows</kbd> to ride, <kbd>Space</kbd> to jump, or click any tile.
        </span>
        <button type="button" class="trail-ride-exit-btn" id="ride-dismount-btn">Dismount</button>
        <button type="button" class="panel-close-btn dark-close-btn" id="trail-banner-close-btn" title="Hide riding tip banner" aria-label="Hide riding tip banner">&times;</button>
      </div>
    </div>

    <!-- Floating Quick Horse Care Dock on Canvas -->
    <div class="canvas-horse-dock" id="canvas-horse-dock">
      <div class="dock-horse-pills" id="dock-horse-pills"></div>
      <div class="dock-care-actions">
        <button type="button" class="dock-action-btn" id="dock-feed-btn" title="Feed selected horse (1 Hay Bale)">Feed</button>
        <button type="button" class="dock-action-btn" id="dock-groom-btn" title="Brush & groom selected horse">Groom</button>
        <button type="button" class="dock-action-btn" id="dock-train-btn" title="Send selected horse to training ring">Train</button>
        <button type="button" class="dock-action-btn" id="dock-whistle-btn" title="Toggle click-on-tile to call horse to that pasture">Call to Tile</button>
      </div>
      <button type="button" class="panel-close-btn dock-close-btn" id="dock-close-btn" title="Hide Horse Quick-Care Dock" aria-label="Hide Horse Quick-Care Dock">&times;</button>
    </div>
  </div>

  <!-- Equestrian Show & Derby Competition Modal -->
  <div class="snapshot-modal-backdrop" id="derby-modal" role="dialog" aria-modal="true" aria-labelledby="derby-modal-title">
    <div class="snapshot-modal-card derby-modal-card">
      <div class="snapshot-modal-header">
        <div>
          <h2 class="snapshot-modal-title" id="derby-modal-title">Heartland Equestrian Show &amp; Derby</h2>
          <p class="snapshot-modal-subtitle">Enter your trained ranch horses in regional events to earn prize purses and championship ribbons</p>
        </div>
        <button type="button" class="snapshot-modal-close" id="derby-modal-close" title="Close show dialog" aria-label="Close show dialog">&times;</button>
      </div>

      <div class="derby-modal-body">
        <div class="derby-contender-bar">
          <div>
            <div class="derby-section-label">Selected Contender</div>
            <div class="derby-contender-name" id="derby-horse-summary">Starlight (Arabian • Speed Lv 4 • Jumping Lv 3 • Dressage Lv 4)</div>
          </div>
          <select id="derby-horse-select" class="derby-horse-select" aria-label="Choose competing horse"></select>
        </div>

        <div class="derby-events-grid">
          <div class="derby-event-card">
            <div class="derby-event-badge">Pleasure &amp; Trail</div>
            <h3 class="derby-event-title">Meadow Bridle Trail Trial</h3>
            <p class="derby-event-desc">Judges evaluate calm gait, coat turnout, and responsiveness across creek bridges and timber gates.</p>
            <div class="derby-event-meta">Entry: $40 &bull; 1st Prize: $160 + 1 ★ Ribbon</div>
            <button type="button" class="builder-action-btn primary derby-enter-btn" data-derby-event="trail">Compete ($40)</button>
          </div>

          <div class="derby-event-card">
            <div class="derby-event-badge">Western Speed</div>
            <h3 class="derby-event-title">Cloverleaf Barrel Derby</h3>
            <p class="derby-event-desc">High-speed timed sprint around three cloverleaf barrels in the dirt track arena.</p>
            <div class="derby-event-meta">Entry: $80 &bull; 1st Prize: $320 + 1 ★ Ribbon</div>
            <button type="button" class="builder-action-btn primary derby-enter-btn" data-derby-event="barrel">Compete ($80)</button>
          </div>

          <div class="derby-event-card">
            <div class="derby-event-badge">Championship</div>
            <h3 class="derby-event-title">Grand Prix Oxer Show Jumping</h3>
            <p class="derby-event-desc">Clear striped oxer rails, water hazards, and double combinations without a rail fault.</p>
            <div class="derby-event-meta">Entry: $150 &bull; 1st Prize: $600 + 2 ★ Ribbons</div>
            <button type="button" class="builder-action-btn gold derby-enter-btn" data-derby-event="jumping">Compete ($150)</button>
          </div>
        </div>

        <div class="derby-result-box" id="derby-result-box">
          Select a horse and choose an equestrian event above to begin the competition run.
        </div>
      </div>

      <div class="snapshot-modal-footer">
        <span class="derby-tip">Tip: Build Round Pens, Show-Jumping Arenas, and Derby Tracks on your ranch to boost horse skill levels!</span>
        <button type="button" class="snapshot-action-btn" id="derby-modal-dismiss">Back to Ranch</button>
      </div>
    </div>
  </div>

  <!-- Snapshot Modal Dialog -->
  <div class="snapshot-modal-backdrop" id="snapshot-modal" role="dialog" aria-modal="true" aria-labelledby="snapshot-modal-title">
    <div class="snapshot-modal-card">
      <div class="snapshot-modal-header">
        <div>
          <h2 class="snapshot-modal-title" id="snapshot-modal-title">Ranch Snapshot Exported</h2>
          <p class="snapshot-modal-subtitle">4,352 &times; 2,432 pixels &bull; Full 16&times;16 horse ranch &bull; 256&times;256 pixel tiles</p>
        </div>
        <button type="button" class="snapshot-modal-close" id="snapshot-modal-close" title="Close snapshot dialog">&times;</button>
      </div>

      <div class="snapshot-modal-body">
        <img id="snapshot-modal-img" class="snapshot-preview-img pixelated" alt="16x16 horse ranch snapshot" />
      </div>

      <div class="snapshot-modal-footer">
        <div style="display: flex; gap: 0.75rem; align-items: center; flex-wrap: wrap;">
          <a id="snapshot-modal-download-link" class="snapshot-action-btn primary" download="heartland-horse-ranch-16x16.png">Download PNG</a>
          <button type="button" id="snapshot-modal-copy-btn" class="snapshot-action-btn">Copy image</button>
          <a id="snapshot-modal-open-link" class="snapshot-action-link" target="_blank" rel="noopener">Open full size &rarr;</a>
        </div>
        <button type="button" class="snapshot-action-link" id="snapshot-modal-dismiss-btn">Done</button>
      </div>
    </div>
  </div>

  <!-- 3D Procedural Horse Animation Preview Modal (Open on load for user approval) -->
  <div class="snapshot-modal-backdrop open" id="horse-3d-modal" role="dialog" aria-modal="true" aria-labelledby="horse-3d-modal-title">
    <div class="snapshot-modal-card horse-3d-modal-card">
      <div class="snapshot-modal-header">
        <div>
          <h2 class="snapshot-modal-title" id="horse-3d-modal-title">Stage 1: Three.js Equine Osteological Hierarchy, Neutral Pose &amp; Runtime Telemetry</h2>
          <p class="snapshot-modal-subtitle">70 Instantiated Nodes: 32 Articulating Joints (28 excl. 4 PIP) &bull; 18 Root &amp; Deformation Controls (SI Root, Lumbar/Thoracic Regional, Scapular Synsarcosis, Shafts) &bull; 6 Animation Helpers &bull; 14 Visual Landmarks (incl. Bilateral Patella &amp; Calcaneal)</p>
        </div>
        <button type="button" class="snapshot-modal-close" id="horse-3d-modal-close" title="Close 3D preview and return to 2D ranch" aria-label="Close 3D preview">&times;</button>
      </div>

      <div class="horse-3d-modal-body">
        <iframe id="horse-3d-iframe" src="/horse3d.html" title="Procedural 3D Horse Animation Preview" class="horse-3d-iframe"></iframe>
      </div>

      <div class="snapshot-modal-footer">
        <div style="display: flex; gap: 0.75rem; align-items: center; flex-wrap: wrap;">
          <a href="/horse3d.html" download="procedural-3d-horse.html" class="snapshot-action-btn primary">Download Self-Contained HTML</a>
          <a href="/horse3d.html" target="_blank" rel="noopener" class="snapshot-action-btn">Open Standalone Tab &rarr;</a>
          <span class="derby-tip">Preview mode: 2D ranch remains untouched until you approve the 3D horse animation.</span>
        </div>
        <button type="button" class="snapshot-action-btn" id="horse-3d-modal-dismiss">Back to 2D Ranch</button>
      </div>
    </div>
  </div>
`;

export default function App() {
  useEffect(() => {
    initIsometricStudio();
  }, []);

  return (
    <div
      style={{ width: '100%', height: '100%' }}
      dangerouslySetInnerHTML={{ __html: STUDIO_MARKUP }}
    />
  );
}
