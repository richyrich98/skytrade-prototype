import { state, updateState, showToast, navigate, icons } from '../main.js';

export function renderCMDashboard() {
  const page = document.createElement('div');
  page.className = 'animate-in';

  // First-time video
  if (state.firstVisit) {
    showVideoOverlay('county_manager');
    updateState({ firstVisit: false });
  }

  const hash = window.location.hash;
  if (hash === '#permits') return renderPermitsPage(page);
  return renderOverview(page);
}

// ===== DASHBOARD: Overview with quick stats and recent activity =====
function renderOverview(page) {
  page.innerHTML = `
    <div class="page-header">
      <h1>Dashboard</h1>
      <p>Welcome back, ${state.user?.name || 'Manager'}. Here's your county overview.</p>
    </div>

    <div class="stats-grid">
      <div class="stat-card purple">
        <div class="stat-icon purple">📋</div>
        <div class="stat-value">24</div>
        <div class="stat-label">Total Permits</div>
      </div>
      <div class="stat-card amber">
        <div class="stat-icon amber">⏳</div>
        <div class="stat-value">7</div>
        <div class="stat-label">Pending Review</div>
      </div>
      <div class="stat-card emerald">
        <div class="stat-icon emerald">✅</div>
        <div class="stat-value">15</div>
        <div class="stat-label">Approved</div>
      </div>
      <div class="stat-card rose">
        <div class="stat-icon rose">🛩️</div>
        <div class="stat-value">42</div>
        <div class="stat-label">Active Flights</div>
      </div>
    </div>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px">
      <div class="content-card">
        <h3>⏳ Requires Your Attention</h3>
        <div class="payment-card">
          <div class="payment-icon" style="background:rgba(245,158,11,0.15);color:var(--accent-amber)">📋</div>
          <div class="payment-details">
            <div class="payment-type">Alex Rivera</div>
            <div class="payment-description">Commercial permit — Downtown Airspace</div>
          </div>
          <span class="badge pending"><span class="badge-dot"></span> Pending</span>
        </div>
        <div class="payment-card">
          <div class="payment-icon" style="background:rgba(245,158,11,0.15);color:var(--accent-amber)">📋</div>
          <div class="payment-details">
            <div class="payment-type">Sarah Chen</div>
            <div class="payment-description">Recreational permit — Riverside Park</div>
          </div>
          <span class="badge pending"><span class="badge-dot"></span> Pending</span>
        </div>
        <div class="payment-card">
          <div class="payment-icon" style="background:rgba(245,158,11,0.15);color:var(--accent-amber)">📋</div>
          <div class="payment-details">
            <div class="payment-type">Emily Davis</div>
            <div class="payment-description">Commercial permit — Harbor District</div>
          </div>
          <span class="badge pending"><span class="badge-dot"></span> Pending</span>
        </div>
        <button class="btn btn-primary btn-sm btn-full" style="margin-top:12px" id="goto-permits">Review All Permits →</button>
      </div>

      <div class="content-card">
        <h3>📊 Recent Activity</h3>
        <div class="payment-card">
          <div class="payment-icon" style="background:rgba(16,185,129,0.15);color:var(--accent-emerald)">✅</div>
          <div class="payment-details">
            <div class="payment-type">Mike Johnson's permit approved</div>
            <div class="payment-description">Industrial Zone B — Mar 28</div>
          </div>
        </div>
        <div class="payment-card">
          <div class="payment-icon" style="background:rgba(244,63,94,0.15);color:var(--accent-rose)">❌</div>
          <div class="payment-details">
            <div class="payment-type">James Wilson's permit rejected</div>
            <div class="payment-description">Memorial Park — Mar 25</div>
          </div>
        </div>
        <div class="payment-card">
          <div class="payment-icon" style="background:rgba(16,185,129,0.15);color:var(--accent-emerald)">✅</div>
          <div class="payment-details">
            <div class="payment-type">Lisa Park's permit approved</div>
            <div class="payment-description">Tech Campus — Mar 24</div>
          </div>
        </div>
      </div>
    </div>
  `;

  setTimeout(() => {
    const btn = page.querySelector('#goto-permits');
    if (btn) btn.addEventListener('click', () => navigate('#permits'));
  }, 0);

  return page;
}

// ===== PERMITS: Full permit management with actions =====
function renderPermitsPage(page) {
  page.innerHTML = `
    <div class="page-header">
      <h1>Manage Permits</h1>
      <p>Review, approve, or reject incoming drone operation permits</p>
    </div>

    <div class="content-card" style="margin-bottom:24px">
      <h3>⚙️ Authorization Mode</h3>
      <div style="display:flex;gap:32px;align-items:center;flex-wrap:wrap">
        <div class="toggle-container">
          <div class="toggle ${state._autoApproval ? 'active' : ''}" id="auto-toggle"></div>
          <span class="toggle-label">Auto-Approval</span>
        </div>
        <p style="color:var(--text-muted);font-size:0.85rem;flex:1;min-width:200px">
          When enabled, permits are auto-approved once the operator pays the county fee. Disable for manual review of every request.
        </p>
      </div>
    </div>

    <div class="content-card">
      <h3>📋 All Permit Requests</h3>
      <table class="data-table">
        <thead>
          <tr>
            <th>Operator</th>
            <th>Type</th>
            <th>Location</th>
            <th>Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${generatePermitRows()}
        </tbody>
      </table>
    </div>
  `;

  setTimeout(() => {
    const toggle = page.querySelector('#auto-toggle');
    if (toggle) {
      toggle.addEventListener('click', () => {
        state._autoApproval = !state._autoApproval;
        toggle.classList.toggle('active');
        showToast(state._autoApproval ? 'Auto-approval enabled' : 'Manual review mode');
      });
    }

    page.querySelectorAll('.approve-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const row = btn.closest('tr');
        row.querySelector('.badge').className = 'badge approved';
        row.querySelector('.badge').innerHTML = '<span class="badge-dot"></span> Approved';
        btn.parentElement.innerHTML = '<span style="color:var(--accent-emerald);font-size:0.85rem">✓ Done</span>';
        showToast('Permit approved');
      });
    });

    page.querySelectorAll('.reject-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const row = btn.closest('tr');
        row.querySelector('.badge').className = 'badge rejected';
        row.querySelector('.badge').innerHTML = '<span class="badge-dot"></span> Rejected';
        btn.parentElement.innerHTML = '<span style="color:var(--accent-rose);font-size:0.85rem">✕ Rejected</span>';
        showToast('Permit rejected', 'error');
      });
    });

    page.querySelectorAll('.request-docs-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        showToast('Document request sent to operator', 'info');
      });
    });
  }, 0);

  return page;
}

function generatePermitRows() {
  const permits = [
    { op: 'Alex Rivera', type: 'Commercial', loc: 'Downtown Airspace', date: 'Apr 1, 2026', status: 'pending' },
    { op: 'Sarah Chen', type: 'Recreational', loc: 'Riverside Park', date: 'Mar 30, 2026', status: 'pending' },
    { op: 'Mike Johnson', type: 'Commercial', loc: 'Industrial Zone B', date: 'Mar 28, 2026', status: 'approved' },
    { op: 'Emily Davis', type: 'Commercial', loc: 'Harbor District', date: 'Mar 27, 2026', status: 'pending' },
    { op: 'James Wilson', type: 'Recreational', loc: 'Memorial Park', date: 'Mar 25, 2026', status: 'rejected' },
    { op: 'Lisa Park', type: 'Commercial', loc: 'Tech Campus Area', date: 'Mar 24, 2026', status: 'approved' },
  ];

  return permits.map(p => `
    <tr>
      <td><strong>${p.op}</strong></td>
      <td>${p.type}</td>
      <td>${p.loc}</td>
      <td style="color:var(--text-muted)">${p.date}</td>
      <td><span class="badge ${p.status}"><span class="badge-dot"></span> ${p.status.charAt(0).toUpperCase() + p.status.slice(1)}</span></td>
      <td>
        ${p.status === 'pending' ? `
          <div style="display:flex;gap:6px">
            <button class="btn btn-emerald btn-sm approve-btn">Approve</button>
            <button class="btn btn-outline btn-sm request-docs-btn">Request Docs</button>
            <button class="btn btn-sm reject-btn" style="background:var(--accent-rose);color:white">Reject</button>
          </div>
        ` : `<span style="color:var(--text-muted);font-size:0.85rem">${p.status === 'approved' ? '✓ Processed' : '✕ Processed'}</span>`}
      </td>
    </tr>
  `).join('');
}

export function showVideoOverlay(role) {
  const overlay = document.createElement('div');
  overlay.className = 'video-overlay';

  const title = role === 'county_manager'
    ? 'Welcome to SkyTrade — County Manager'
    : 'Welcome to SkyTrade — Drone Operations';
  const subtitle = role === 'county_manager'
    ? 'Learn how to manage drone permits and authorizations for your county'
    : 'Discover how to plan flights, request permits, and manage your operations';

  overlay.innerHTML = `
    <div class="video-container">
      <div class="video-placeholder">
        <div class="play-icon">▶</div>
        <p class="video-title">${title}</p>
        <p class="video-subtitle">${subtitle}</p>
      </div>
    </div>
    <div class="video-actions">
      <button class="btn btn-primary btn-lg" id="video-watch">Watch Introduction</button>
      <button class="btn btn-secondary btn-lg" id="video-skip">Skip for Now</button>
    </div>
    <p class="video-note">You can always access this video from the Resources section</p>
  `;

  document.body.appendChild(overlay);

  overlay.querySelector('#video-watch').addEventListener('click', () => {
    showToast('Playing introduction video...', 'info');
    setTimeout(() => overlay.remove(), 1500);
  });

  overlay.querySelector('#video-skip').addEventListener('click', () => {
    overlay.remove();
    showToast('Video available anytime in Resources', 'info');
  });
}
