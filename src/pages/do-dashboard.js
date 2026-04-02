import { state, updateState, showToast, navigate, icons } from '../main.js';
import { showVideoOverlay } from './cm-dashboard.js';

export function renderDODashboard() {
  const page = document.createElement('div');
  page.className = 'animate-in';
  const hash = window.location.hash;

  if (state.firstVisit && state.role === 'general') {
    showVideoOverlay('drone_operator');
    updateState({ firstVisit: false });
  }

  if (hash === '#county-permits') return renderCountyPermits(page);
  if (hash === '#flight-plans') return renderFlightPlans(page);
  return renderDashboardHome(page);
}

function renderDashboardHome(page) {
  page.innerHTML = `
    <div class="page-header">
      <h1>Dashboard</h1>
      <p>Welcome back, ${state.user?.name || 'Operator'}. Here's your overview.</p>
    </div>

    <div class="stats-grid">
      <div class="stat-card purple">
        <div class="stat-icon purple">🛩️</div>
        <div class="stat-value">3</div>
        <div class="stat-label">Active Flight Plans</div>
      </div>
      <div class="stat-card amber">
        <div class="stat-icon amber">📋</div>
        <div class="stat-value">2</div>
        <div class="stat-label">Pending Permits</div>
      </div>
      <div class="stat-card emerald">
        <div class="stat-icon emerald">💰</div>
        <div class="stat-value">$120</div>
        <div class="stat-label">Credits Balance</div>
      </div>
      <div class="stat-card rose">
        <div class="stat-icon rose">🏠</div>
        <div class="stat-value">${state.isPropertyOwner ? '4' : '0'}</div>
        <div class="stat-label">Properties</div>
      </div>
    </div>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px">
      <div class="content-card">
        <h3>🛩️ Recent Flight Plans</h3>
        <div class="payment-card">
          <div class="payment-icon" style="background:rgba(99,102,241,0.15);color:var(--accent-primary)">✈</div>
          <div class="payment-details">
            <div class="payment-type">Operation Alpha</div>
            <div class="payment-description">Downtown Survey — Apr 2</div>
          </div>
          <span class="badge approved"><span class="badge-dot"></span> Active</span>
        </div>
        <div class="payment-card">
          <div class="payment-icon" style="background:rgba(245,158,11,0.15);color:var(--accent-amber)">✈</div>
          <div class="payment-details">
            <div class="payment-type">Bridge Inspection</div>
            <div class="payment-description">River Crossing — Apr 3</div>
          </div>
          <span class="badge pending"><span class="badge-dot"></span> Pending</span>
        </div>
        <button class="btn btn-outline btn-sm btn-full" style="margin-top:12px" onclick="window.location.hash='#flight-plans'">View All Flight Plans →</button>
      </div>

      <div class="content-card">
        <h3>📋 Permit Status</h3>
        <div class="payment-card">
          <div class="payment-icon" style="background:rgba(16,185,129,0.15);color:var(--accent-emerald)">📄</div>
          <div class="payment-details">
            <div class="payment-type">County A Permit</div>
            <div class="payment-description">Commercial drone operations</div>
          </div>
          <span class="badge approved"><span class="badge-dot"></span> Approved</span>
        </div>
        <div class="payment-card">
          <div class="payment-icon" style="background:rgba(245,158,11,0.15);color:var(--accent-amber)">📄</div>
          <div class="payment-details">
            <div class="payment-type">County B Permit</div>
            <div class="payment-description">Awaiting review</div>
          </div>
          <span class="badge pending"><span class="badge-dot"></span> Pending</span>
        </div>
        <button class="btn btn-outline btn-sm btn-full" style="margin-top:12px" onclick="window.location.hash='#county-permits'">View All Permits →</button>
      </div>
    </div>
  `;
  return page;
}

function renderCountyPermits(page) {
  page.innerHTML = `
    <div class="page-header">
      <h1>County Permits</h1>
      <p>Apply for and manage your drone operation permits</p>
    </div>

    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:24px">
      <div class="tabs">
        <button class="tab-btn active" data-tab="all">All Permits</button>
        <button class="tab-btn" data-tab="apply">Apply for Permit</button>
      </div>
    </div>

    <div id="tab-all">
      <div class="content-card">
        <table class="data-table">
          <thead><tr><th>County</th><th>Type</th><th>Submitted</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            <tr><td><strong>County A</strong></td><td>Commercial</td><td style="color:var(--text-muted)">Mar 20, 2026</td><td><span class="badge approved"><span class="badge-dot"></span> Approved</span></td><td><button class="btn btn-outline btn-sm">View</button></td></tr>
            <tr><td><strong>County B</strong></td><td>Commercial</td><td style="color:var(--text-muted)">Mar 28, 2026</td><td><span class="badge pending"><span class="badge-dot"></span> Pending</span></td><td><button class="btn btn-outline btn-sm">View</button></td></tr>
            <tr><td><strong>County C</strong></td><td>Recreational</td><td style="color:var(--text-muted)">Mar 15, 2026</td><td><span class="badge rejected"><span class="badge-dot"></span> Rejected</span></td><td><button class="btn btn-outline btn-sm reapply-btn">Reapply</button></td></tr>
          </tbody>
        </table>
      </div>
    </div>

    <div id="tab-apply" style="display:none">
      <div class="content-card">
        <h3>📋 New Permit Application</h3>
        <div class="form-row">
          <div class="form-group"><label>County</label><select class="form-select"><option>Select County</option><option>County A</option><option>County B</option><option>County C</option></select></div>
          <div class="form-group"><label>Operation Type</label><select class="form-select"><option>Commercial (Part 107)</option><option>Recreational</option></select></div>
        </div>
        <div class="form-group"><label>Description of Operations</label><textarea class="form-textarea" placeholder="Describe your planned drone operations, purpose, and scope..."></textarea></div>
        <div class="form-group"><label>Supporting Documents</label><div class="file-upload" id="permit-upload"><div class="file-upload-icon">📎</div><p class="file-upload-text"><span>Click to upload</span> or drag and drop<br>PDF, DOC, or images (max 10MB)</p></div></div>
        <div style="display:flex;gap:12px;justify-content:flex-end;margin-top:20px">
          <button class="btn btn-secondary" id="permit-cancel">Cancel</button>
          <button class="btn btn-primary" id="permit-submit">Submit Application</button>
        </div>
      </div>
    </div>
  `;

  setTimeout(() => {
    page.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        page.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById('tab-all').style.display = btn.dataset.tab === 'all' ? '' : 'none';
        document.getElementById('tab-apply').style.display = btn.dataset.tab === 'apply' ? '' : 'none';
      });
    });
    const submitBtn = page.querySelector('#permit-submit');
    if (submitBtn) submitBtn.addEventListener('click', () => { showToast('Permit application submitted!'); });
    const cancelBtn = page.querySelector('#permit-cancel');
    if (cancelBtn) cancelBtn.addEventListener('click', () => { page.querySelector('.tab-btn[data-tab="all"]')?.click(); });
  }, 0);

  return page;
}

function renderFlightPlans(page) {
  page.innerHTML = `
    <div class="page-header">
      <h1>Flight Plans</h1>
      <p>Create and manage your drone flight operations</p>
    </div>

    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:24px">
      <div class="tabs">
        <button class="tab-btn active" data-tab="plans">My Flight Plans</button>
        <button class="tab-btn" data-tab="create">Create Flight Plan</button>
      </div>
    </div>

    <div id="tab-plans">
      <div class="content-card">
        <table class="data-table">
          <thead><tr><th>Title</th><th>Area</th><th>Date</th><th>Airspace</th><th>Status</th></tr></thead>
          <tbody>
            <tr><td><strong>Operation Alpha</strong></td><td>Downtown</td><td style="color:var(--text-muted)">Apr 2</td><td><span class="badge info"><span class="badge-dot"></span> Public</span></td><td><span class="badge approved"><span class="badge-dot"></span> Active</span></td></tr>
            <tr><td><strong>Bridge Inspection</strong></td><td>River Cross</td><td style="color:var(--text-muted)">Apr 3</td><td><span class="badge pending"><span class="badge-dot"></span> Private</span></td><td><span class="badge pending"><span class="badge-dot"></span> Payment Required</span></td></tr>
            <tr><td><strong>Park Survey</strong></td><td>Memorial Park</td><td style="color:var(--text-muted)">Apr 5</td><td><span class="badge info"><span class="badge-dot"></span> Public</span></td><td><span class="badge pending"><span class="badge-dot"></span> Pending Auth</span></td></tr>
          </tbody>
        </table>
      </div>
    </div>

    <div id="tab-create" style="display:none">
      <div class="content-card">
        <h3>✈️ New Flight Plan</h3>
        <div class="form-row">
          <div class="form-group"><label>Title</label><input class="form-input" placeholder="e.g., Downtown Survey" /></div>
          <div class="form-group"><label>Operation Type</label><select class="form-select"><option>Recreational</option><option>Commercial (Part 107)</option></select></div>
        </div>
        <div class="form-group"><label>Description</label><textarea class="form-textarea" placeholder="Describe the flight mission..."></textarea></div>
        <div class="form-group"><label>Flight Area</label><div class="map-placeholder"><span style="position:relative;z-index:1">🗺️ Click to define flight area on map</span></div></div>
        <div class="form-row">
          <div class="form-group"><label>Start Time</label><input class="form-input" type="datetime-local" /></div>
          <div class="form-group"><label>Duration (min)</label><input class="form-input" type="number" value="30" /></div>
        </div>

        <div id="airspace-warning" style="display:none;background:rgba(245,158,11,0.08);border:1px solid rgba(245,158,11,0.3);border-radius:var(--radius-md);padding:16px;margin-top:16px">
          <p style="color:var(--accent-amber);font-weight:600;margin-bottom:4px">⚠️ Private Airspace Overlap Detected</p>
          <p style="color:var(--text-secondary);font-size:0.85rem;margin-bottom:12px">Your flight area overlaps with private airspace owned by a registered property owner. A payment of <strong style="color:var(--text-primary)">$45.00</strong> is required to access this airspace.</p>
          <button class="btn btn-amber btn-sm" id="initiate-payment">Initiate Payment →</button>
        </div>

        <div style="display:flex;gap:12px;justify-content:flex-end;margin-top:20px">
          <button class="btn btn-secondary" id="fp-cancel">Cancel</button>
          <button class="btn btn-primary" id="fp-save">Save Operation</button>
        </div>
      </div>
    </div>
  `;

  setTimeout(() => {
    page.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        page.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById('tab-plans').style.display = btn.dataset.tab === 'plans' ? '' : 'none';
        document.getElementById('tab-create').style.display = btn.dataset.tab === 'create' ? '' : 'none';
      });
    });

    const mapEl = page.querySelector('.map-placeholder');
    if (mapEl) {
      mapEl.addEventListener('click', () => {
        mapEl.innerHTML = '<span style="position:relative;z-index:1;color:var(--accent-primary)">📍 Flight area defined — 1.2 km² radius</span>';
        mapEl.style.borderColor = 'var(--accent-primary)';
        const warn = document.getElementById('airspace-warning');
        if (warn) warn.style.display = 'block';
      });
    }

    const payBtn = page.querySelector('#initiate-payment');
    if (payBtn) payBtn.addEventListener('click', () => {
      showToast('Redirecting to Payments...', 'info');
      setTimeout(() => navigate('#payments'), 1000);
    });

    const saveBtn = page.querySelector('#fp-save');
    if (saveBtn) saveBtn.addEventListener('click', () => {
      showToast('Flight plan saved! Pending county authorization.');
    });
    const cancelBtn = page.querySelector('#fp-cancel');
    if (cancelBtn) cancelBtn.addEventListener('click', () => {
      page.querySelector('.tab-btn[data-tab="plans"]')?.click();
    });
  }, 0);

  return page;
}
