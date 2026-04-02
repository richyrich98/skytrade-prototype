import { state, updateState, showToast, icons } from '../main.js';

export function renderProperties() {
  const page = document.createElement('div');
  page.className = 'animate-in';

  if (state.poApplicationPending) return renderPending(page);
  if (!state.isPropertyOwner) return renderApplication(page);
  return renderDashboard(page);
}

function renderApplication(page) {
  page.innerHTML = `
    <div class="page-header">
      <h1>Properties</h1>
      <p>Become a property owner on SkyTrade to manage your airspace rights</p>
    </div>
    <div class="content-card" style="max-width:700px">
      <h3>🏠 Property Owner Application</h3>
      <p style="color:var(--text-secondary);font-size:0.9rem;margin-bottom:24px">
        To access the Properties section, please submit your details and a valid deed document for verification.
        Once approved by our admin team, you'll gain full access to register and manage your properties.
      </p>
      <div class="form-row">
        <div class="form-group"><label>Full Name</label><input class="form-input" placeholder="Your legal name" value="${state.user?.name || ''}" /></div>
        <div class="form-group"><label>Phone Number</label><input class="form-input" placeholder="+1 (555) 000-0000" /></div>
      </div>
      <div class="form-group"><label>Mailing Address</label><input class="form-input" placeholder="123 Main St, City, State, ZIP" /></div>
      <div class="form-group">
        <label>Property Deed Document</label>
        <div class="file-upload" id="deed-upload">
          <div class="file-upload-icon">📄</div>
          <p class="file-upload-text"><span>Click to upload your deed</span><br>PDF or scanned image (max 25MB)</p>
        </div>
      </div>
      <div style="display:flex;gap:12px;justify-content:flex-end;margin-top:20px">
        <button class="btn btn-primary btn-lg" id="po-submit">Submit for Review</button>
      </div>
    </div>
  `;

  setTimeout(() => {
    const upload = page.querySelector('#deed-upload');
    if (upload) upload.addEventListener('click', () => {
      upload.innerHTML = '<div class="file-upload-icon">✅</div><p class="file-upload-text">deed_document.pdf uploaded</p>';
      upload.style.borderColor = 'var(--accent-emerald)';
    });
    const submit = page.querySelector('#po-submit');
    if (submit) submit.addEventListener('click', () => {
      updateState({ poApplicationPending: true });
      showToast('Application submitted! Admin will review shortly.');
      window.location.hash = '#properties';
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });
  }, 0);
  return page;
}

function renderPending(page) {
  page.innerHTML = `
    <div class="page-header"><h1>Properties</h1><p>Your application is being reviewed</p></div>
    <div class="content-card" style="max-width:600px;text-align:center;padding:60px 40px">
      <div style="font-size:4rem;margin-bottom:16px">⏳</div>
      <h3 style="font-size:1.3rem;margin-bottom:12px">Application Under Review</h3>
      <p style="color:var(--text-secondary);margin-bottom:24px">Your property owner application and deed document are being reviewed by our admin team. You'll be notified once approved.</p>
      <button class="btn btn-emerald" id="mock-approve">🔧 Demo: Simulate Admin Approval</button>
    </div>
  `;
  setTimeout(() => {
    const btn = page.querySelector('#mock-approve');
    if (btn) btn.addEventListener('click', () => {
      updateState({ isPropertyOwner: true, poApplicationPending: false });
      showToast('Approved! You now have Property Owner access.');
      window.location.hash = '#properties';
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });
  }, 0);
  return page;
}

function renderDashboard(page) {
  page.innerHTML = `
    <div class="page-header">
      <h1>Properties</h1>
      <p>Manage your registered properties and airspace rights</p>
    </div>

    <div class="stats-grid">
      <div class="stat-card emerald"><div class="stat-icon emerald">🏠</div><div class="stat-value">4</div><div class="stat-label">Registered Properties</div></div>
      <div class="stat-card purple"><div class="stat-icon purple">✅</div><div class="stat-value">3</div><div class="stat-label">Verified</div></div>
      <div class="stat-card amber"><div class="stat-icon amber">⏳</div><div class="stat-value">1</div><div class="stat-label">Pending</div></div>
      <div class="stat-card rose"><div class="stat-icon rose">💰</div><div class="stat-value">$1,240</div><div class="stat-label">Total Earnings</div></div>
    </div>

    <div class="stripe-card" style="margin-bottom:24px">
      <div class="stripe-logo">💳</div>
      <div class="stripe-info">
        <h4>Stripe Connected</h4>
        <p>Receive airspace payments directly to your Stripe account ending in •••• 4242</p>
      </div>
      <button class="btn btn-outline btn-sm">Manage</button>
    </div>

    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:24px">
      <div class="tabs">
        <button class="tab-btn active" data-tab="props">My Properties</button>
        <button class="tab-btn" data-tab="register">Register New</button>
      </div>
    </div>

    <div id="tab-props">
      <div class="content-card">
        <table class="data-table">
          <thead><tr><th>Address</th><th>Type</th><th>Area</th><th>Status</th><th>Earnings</th></tr></thead>
          <tbody>
            <tr><td><strong>123 Oak Street</strong></td><td>Residential</td><td>0.5 acres</td><td><span class="badge approved"><span class="badge-dot"></span> Verified</span></td><td style="color:var(--accent-emerald)">$520</td></tr>
            <tr><td><strong>456 Maple Ave</strong></td><td>Commercial</td><td>1.2 acres</td><td><span class="badge approved"><span class="badge-dot"></span> Verified</span></td><td style="color:var(--accent-emerald)">$380</td></tr>
            <tr><td><strong>789 Pine Blvd</strong></td><td>Residential</td><td>0.8 acres</td><td><span class="badge approved"><span class="badge-dot"></span> Verified</span></td><td style="color:var(--accent-emerald)">$340</td></tr>
            <tr><td><strong>321 Elm Drive</strong></td><td>Agricultural</td><td>5.0 acres</td><td><span class="badge pending"><span class="badge-dot"></span> Pending</span></td><td style="color:var(--text-muted)">—</td></tr>
          </tbody>
        </table>
      </div>
    </div>

    <div id="tab-register" style="display:none">
      <div class="content-card">
        <h3>🏠 Register New Property</h3>
        <div class="form-group"><label>Search Address</label><input class="form-input" id="address-search" placeholder="Start typing an address..." /></div>
        <div id="gis-result" style="display:none">
          <div style="background:rgba(16,185,129,0.08);border:1px solid rgba(16,185,129,0.3);border-radius:var(--radius-md);padding:16px;margin-bottom:16px">
            <p style="color:var(--accent-emerald);font-weight:600;margin-bottom:8px">✅ GIS Data Found</p>
            <p style="color:var(--text-secondary);font-size:0.85rem">Property: 555 Birch Lane — 1.5 acres — Residential<br>Boundary auto-populated from county records.</p>
          </div>
        </div>
        <div id="manual-draw" style="display:none">
          <div style="background:rgba(245,158,11,0.08);border:1px solid rgba(245,158,11,0.3);border-radius:var(--radius-md);padding:16px;margin-bottom:16px">
            <p style="color:var(--accent-amber);font-weight:600;margin-bottom:8px">⚠️ No GIS Data Available</p>
            <p style="color:var(--text-secondary);font-size:0.85rem;margin-bottom:12px">Please draw the exact property polygon on the map and upload the deed document.</p>
          </div>
          <div class="form-group"><label>Draw Property Boundary</label><div class="map-placeholder"><span style="position:relative;z-index:1">🗺️ Click to draw property polygon</span></div></div>
          <div class="form-group"><label>Upload Deed Document</label><div class="file-upload"><div class="file-upload-icon">📄</div><p class="file-upload-text"><span>Click to upload</span></p></div></div>
        </div>
        <div style="display:flex;gap:12px;justify-content:flex-end;margin-top:20px">
          <button class="btn btn-secondary" id="reg-cancel">Cancel</button>
          <button class="btn btn-primary" id="reg-submit">Submit for Approval</button>
        </div>
      </div>
    </div>
  `;

  setTimeout(() => {
    page.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        page.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById('tab-props').style.display = btn.dataset.tab === 'props' ? '' : 'none';
        document.getElementById('tab-register').style.display = btn.dataset.tab === 'register' ? '' : 'none';
      });
    });

    const search = page.querySelector('#address-search');
    if (search) {
      let timer;
      search.addEventListener('input', () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          if (search.value.length > 5) {
            if (search.value.toLowerCase().includes('birch')) {
              document.getElementById('gis-result').style.display = '';
              document.getElementById('manual-draw').style.display = 'none';
            } else {
              document.getElementById('gis-result').style.display = 'none';
              document.getElementById('manual-draw').style.display = '';
            }
          }
        }, 500);
      });
    }

    const submit = page.querySelector('#reg-submit');
    if (submit) submit.addEventListener('click', () => showToast('Property submitted for admin approval!'));
    const cancel = page.querySelector('#reg-cancel');
    if (cancel) cancel.addEventListener('click', () => page.querySelector('.tab-btn[data-tab="props"]')?.click());
  }, 0);

  return page;
}
