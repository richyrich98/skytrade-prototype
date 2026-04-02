(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(){let e=document.createElement(`div`);e.className=`login-page`,e.innerHTML=`
    <div class="login-card">
      <div class="login-logo">${y.logo}<h1>SkyTrade</h1></div>
      <p class="login-subtitle">Drone airspace management platform</p>

      <form id="login-form">
        <div class="form-group">
          <label for="login-email">Email Address</label>
          <input class="form-input" type="email" id="login-email" placeholder="you@example.com" required />
        </div>
        <div class="form-group">
          <label for="login-password">Password</label>
          <input class="form-input" type="password" id="login-password" placeholder="••••••••" required />
        </div>
        <button type="submit" class="btn btn-primary btn-full btn-lg">Sign In</button>
      </form>

      <div class="divider">or</div>

      <button class="btn google-btn btn-full btn-lg" id="google-btn">
        ${y.google} Continue with Google
      </button>
    </div>
  `;let n=e=>{let n=e.split(`@`)[0].replace(/[._]/g,` `).replace(/\b\w/g,e=>e.toUpperCase());e.endsWith(`.gov`)?t(e,n):(x({user:{email:e,name:n},firstVisit:!0,role:`general`}),w(`#dashboard`))};return setTimeout(()=>{let t=e.querySelector(`#login-form`);t&&t.addEventListener(`submit`,e=>{e.preventDefault();let t=document.getElementById(`login-email`).value;n(t)});let r=e.querySelector(`#google-btn`);r&&r.addEventListener(`click`,()=>{n(`john.smith@county.gov`)})},0),e}function t(e,t){let n=document.createElement(`div`);n.className=`modal-overlay`,n.innerHTML=`
    <div class="modal-card" style="text-align:center">
      <div style="font-size:3rem;margin-bottom:16px">🏛️</div>
      <h2 style="margin-bottom:8px">Government Email Detected</h2>
      <p style="color:var(--text-secondary);font-size:0.9rem;line-height:1.7;margin-bottom:28px">
        We noticed <strong style="color:var(--text-primary)">${e}</strong> is a government domain.<br/>
        Do you plan to use SkyTrade as a <strong style="color:var(--accent-amber)">County Manager</strong><br/>
        to manage drone permits and authorizations?
      </p>
      <div class="modal-actions" style="flex-direction:column;gap:10px">
        <button class="btn btn-amber btn-lg btn-full" id="gov-yes">
          Yes, I'm a County Manager
        </button>
        <button class="btn btn-outline btn-lg btn-full" id="gov-no" style="color:var(--text-secondary)">
          No, continue as a regular user
        </button>
      </div>
    </div>
  `,document.body.appendChild(n),n.addEventListener(`click`,e=>{e.target===n&&e.stopPropagation()}),n.querySelector(`#gov-yes`).addEventListener(`click`,()=>{x({user:{email:e,name:t},firstVisit:!0,role:`county_manager`}),n.remove(),w(`#dashboard`)}),n.querySelector(`#gov-no`).addEventListener(`click`,()=>{x({user:{email:e,name:t},firstVisit:!0,role:`general`}),n.remove(),w(`#dashboard`)})}function n(){let e=document.createElement(`div`);return e.className=`animate-in`,b.firstVisit&&(o(`county_manager`),x({firstVisit:!1})),window.location.hash===`#permits`?i(e):r(e)}function r(e){return e.innerHTML=`
    <div class="page-header">
      <h1>Dashboard</h1>
      <p>Welcome back, ${b.user?.name||`Manager`}. Here's your county overview.</p>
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
  `,setTimeout(()=>{let t=e.querySelector(`#goto-permits`);t&&t.addEventListener(`click`,()=>w(`#permits`))},0),e}function i(e){return e.innerHTML=`
    <div class="page-header">
      <h1>Manage Permits</h1>
      <p>Review, approve, or reject incoming drone operation permits</p>
    </div>

    <div class="content-card" style="margin-bottom:24px">
      <h3>⚙️ Authorization Mode</h3>
      <div style="display:flex;gap:32px;align-items:center;flex-wrap:wrap">
        <div class="toggle-container">
          <div class="toggle ${b._autoApproval?`active`:``}" id="auto-toggle"></div>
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
          ${a()}
        </tbody>
      </table>
    </div>
  `,setTimeout(()=>{let t=e.querySelector(`#auto-toggle`);t&&t.addEventListener(`click`,()=>{b._autoApproval=!b._autoApproval,t.classList.toggle(`active`),E(b._autoApproval?`Auto-approval enabled`:`Manual review mode`)}),e.querySelectorAll(`.approve-btn`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.closest(`tr`);t.querySelector(`.badge`).className=`badge approved`,t.querySelector(`.badge`).innerHTML=`<span class="badge-dot"></span> Approved`,e.parentElement.innerHTML=`<span style="color:var(--accent-emerald);font-size:0.85rem">✓ Done</span>`,E(`Permit approved`)})}),e.querySelectorAll(`.reject-btn`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.closest(`tr`);t.querySelector(`.badge`).className=`badge rejected`,t.querySelector(`.badge`).innerHTML=`<span class="badge-dot"></span> Rejected`,e.parentElement.innerHTML=`<span style="color:var(--accent-rose);font-size:0.85rem">✕ Rejected</span>`,E(`Permit rejected`,`error`)})}),e.querySelectorAll(`.request-docs-btn`).forEach(e=>{e.addEventListener(`click`,()=>{E(`Document request sent to operator`,`info`)})})},0),e}function a(){return[{op:`Alex Rivera`,type:`Commercial`,loc:`Downtown Airspace`,date:`Apr 1, 2026`,status:`pending`},{op:`Sarah Chen`,type:`Recreational`,loc:`Riverside Park`,date:`Mar 30, 2026`,status:`pending`},{op:`Mike Johnson`,type:`Commercial`,loc:`Industrial Zone B`,date:`Mar 28, 2026`,status:`approved`},{op:`Emily Davis`,type:`Commercial`,loc:`Harbor District`,date:`Mar 27, 2026`,status:`pending`},{op:`James Wilson`,type:`Recreational`,loc:`Memorial Park`,date:`Mar 25, 2026`,status:`rejected`},{op:`Lisa Park`,type:`Commercial`,loc:`Tech Campus Area`,date:`Mar 24, 2026`,status:`approved`}].map(e=>`
    <tr>
      <td><strong>${e.op}</strong></td>
      <td>${e.type}</td>
      <td>${e.loc}</td>
      <td style="color:var(--text-muted)">${e.date}</td>
      <td><span class="badge ${e.status}"><span class="badge-dot"></span> ${e.status.charAt(0).toUpperCase()+e.status.slice(1)}</span></td>
      <td>
        ${e.status===`pending`?`
          <div style="display:flex;gap:6px">
            <button class="btn btn-emerald btn-sm approve-btn">Approve</button>
            <button class="btn btn-outline btn-sm request-docs-btn">Request Docs</button>
            <button class="btn btn-sm reject-btn" style="background:var(--accent-rose);color:white">Reject</button>
          </div>
        `:`<span style="color:var(--text-muted);font-size:0.85rem">${e.status===`approved`?`✓ Processed`:`✕ Processed`}</span>`}
      </td>
    </tr>
  `).join(``)}function o(e){let t=document.createElement(`div`);t.className=`video-overlay`,t.innerHTML=`
    <div class="video-container">
      <div class="video-placeholder">
        <div class="play-icon">▶</div>
        <p class="video-title">${e===`county_manager`?`Welcome to SkyTrade — County Manager`:`Welcome to SkyTrade — Drone Operations`}</p>
        <p class="video-subtitle">${e===`county_manager`?`Learn how to manage drone permits and authorizations for your county`:`Discover how to plan flights, request permits, and manage your operations`}</p>
      </div>
    </div>
    <div class="video-actions">
      <button class="btn btn-primary btn-lg" id="video-watch">Watch Introduction</button>
      <button class="btn btn-secondary btn-lg" id="video-skip">Skip for Now</button>
    </div>
    <p class="video-note">You can always access this video from the Resources section</p>
  `,document.body.appendChild(t),t.querySelector(`#video-watch`).addEventListener(`click`,()=>{E(`Playing introduction video...`,`info`),setTimeout(()=>t.remove(),1500)}),t.querySelector(`#video-skip`).addEventListener(`click`,()=>{t.remove(),E(`Video available anytime in Resources`,`info`)})}function s(){let e=document.createElement(`div`);e.className=`animate-in`;let t=window.location.hash;return b.firstVisit&&b.role===`general`&&(o(`drone_operator`),x({firstVisit:!1})),t===`#county-permits`?l(e):t===`#flight-plans`?u(e):c(e)}function c(e){return e.innerHTML=`
    <div class="page-header">
      <h1>Dashboard</h1>
      <p>Welcome back, ${b.user?.name||`Operator`}. Here's your overview.</p>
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
        <div class="stat-value">${b.isPropertyOwner?`4`:`0`}</div>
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
  `,e}function l(e){return e.innerHTML=`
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
  `,setTimeout(()=>{e.querySelectorAll(`.tab-btn`).forEach(t=>{t.addEventListener(`click`,()=>{e.querySelectorAll(`.tab-btn`).forEach(e=>e.classList.remove(`active`)),t.classList.add(`active`),document.getElementById(`tab-all`).style.display=t.dataset.tab===`all`?``:`none`,document.getElementById(`tab-apply`).style.display=t.dataset.tab===`apply`?``:`none`})});let t=e.querySelector(`#permit-submit`);t&&t.addEventListener(`click`,()=>{E(`Permit application submitted!`)});let n=e.querySelector(`#permit-cancel`);n&&n.addEventListener(`click`,()=>{e.querySelector(`.tab-btn[data-tab="all"]`)?.click()})},0),e}function u(e){return e.innerHTML=`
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
  `,setTimeout(()=>{e.querySelectorAll(`.tab-btn`).forEach(t=>{t.addEventListener(`click`,()=>{e.querySelectorAll(`.tab-btn`).forEach(e=>e.classList.remove(`active`)),t.classList.add(`active`),document.getElementById(`tab-plans`).style.display=t.dataset.tab===`plans`?``:`none`,document.getElementById(`tab-create`).style.display=t.dataset.tab===`create`?``:`none`})});let t=e.querySelector(`.map-placeholder`);t&&t.addEventListener(`click`,()=>{t.innerHTML=`<span style="position:relative;z-index:1;color:var(--accent-primary)">📍 Flight area defined — 1.2 km² radius</span>`,t.style.borderColor=`var(--accent-primary)`;let e=document.getElementById(`airspace-warning`);e&&(e.style.display=`block`)});let n=e.querySelector(`#initiate-payment`);n&&n.addEventListener(`click`,()=>{E(`Redirecting to Payments...`,`info`),setTimeout(()=>w(`#payments`),1e3)});let r=e.querySelector(`#fp-save`);r&&r.addEventListener(`click`,()=>{E(`Flight plan saved! Pending county authorization.`)});let i=e.querySelector(`#fp-cancel`);i&&i.addEventListener(`click`,()=>{e.querySelector(`.tab-btn[data-tab="plans"]`)?.click()})},0),e}function d(){let e=document.createElement(`div`);return e.className=`animate-in`,b.poApplicationPending?p(e):b.isPropertyOwner?m(e):f(e)}function f(e){return e.innerHTML=`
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
        <div class="form-group"><label>Full Name</label><input class="form-input" placeholder="Your legal name" value="${b.user?.name||``}" /></div>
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
  `,setTimeout(()=>{let t=e.querySelector(`#deed-upload`);t&&t.addEventListener(`click`,()=>{t.innerHTML=`<div class="file-upload-icon">✅</div><p class="file-upload-text">deed_document.pdf uploaded</p>`,t.style.borderColor=`var(--accent-emerald)`});let n=e.querySelector(`#po-submit`);n&&n.addEventListener(`click`,()=>{x({poApplicationPending:!0}),E(`Application submitted! Admin will review shortly.`),window.location.hash=`#properties`,window.dispatchEvent(new HashChangeEvent(`hashchange`))})},0),e}function p(e){return e.innerHTML=`
    <div class="page-header"><h1>Properties</h1><p>Your application is being reviewed</p></div>
    <div class="content-card" style="max-width:600px;text-align:center;padding:60px 40px">
      <div style="font-size:4rem;margin-bottom:16px">⏳</div>
      <h3 style="font-size:1.3rem;margin-bottom:12px">Application Under Review</h3>
      <p style="color:var(--text-secondary);margin-bottom:24px">Your property owner application and deed document are being reviewed by our admin team. You'll be notified once approved.</p>
      <button class="btn btn-emerald" id="mock-approve">🔧 Demo: Simulate Admin Approval</button>
    </div>
  `,setTimeout(()=>{let t=e.querySelector(`#mock-approve`);t&&t.addEventListener(`click`,()=>{x({isPropertyOwner:!0,poApplicationPending:!1}),E(`Approved! You now have Property Owner access.`),window.location.hash=`#properties`,window.dispatchEvent(new HashChangeEvent(`hashchange`))})},0),e}function m(e){return e.innerHTML=`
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
  `,setTimeout(()=>{e.querySelectorAll(`.tab-btn`).forEach(t=>{t.addEventListener(`click`,()=>{e.querySelectorAll(`.tab-btn`).forEach(e=>e.classList.remove(`active`)),t.classList.add(`active`),document.getElementById(`tab-props`).style.display=t.dataset.tab===`props`?``:`none`,document.getElementById(`tab-register`).style.display=t.dataset.tab===`register`?``:`none`})});let t=e.querySelector(`#address-search`);if(t){let e;t.addEventListener(`input`,()=>{clearTimeout(e),e=setTimeout(()=>{t.value.length>5&&(t.value.toLowerCase().includes(`birch`)?(document.getElementById(`gis-result`).style.display=``,document.getElementById(`manual-draw`).style.display=`none`):(document.getElementById(`gis-result`).style.display=`none`,document.getElementById(`manual-draw`).style.display=``))},500)})}let n=e.querySelector(`#reg-submit`);n&&n.addEventListener(`click`,()=>E(`Property submitted for admin approval!`));let r=e.querySelector(`#reg-cancel`);r&&r.addEventListener(`click`,()=>e.querySelector(`.tab-btn[data-tab="props"]`)?.click())},0),e}function h(){let e=document.createElement(`div`);return e.className=`animate-in`,e.innerHTML=`
    <div class="page-header">
      <h1>Payments</h1>
      <p>Manage transactions, complete pending payments, and top up your credits</p>
    </div>

    <div class="stats-grid">
      <div class="stat-card emerald">
        <div class="stat-icon emerald">💰</div>
        <div class="stat-value">$120.00</div>
        <div class="stat-label">Credit Balance</div>
      </div>
      <div class="stat-card purple">
        <div class="stat-icon purple">📊</div>
        <div class="stat-value">12</div>
        <div class="stat-label">Total Transactions</div>
      </div>
      <div class="stat-card amber">
        <div class="stat-icon amber">⏳</div>
        <div class="stat-value">2</div>
        <div class="stat-label">Pending Payments</div>
      </div>
      <div class="stat-card rose">
        <div class="stat-icon rose">💸</div>
        <div class="stat-value">$340.00</div>
        <div class="stat-label">Total Spent</div>
      </div>
    </div>

    <div class="content-card">
      <h3>⏳ Pending Payments</h3>
      <div class="payment-card" id="pay-airspace">
        <div class="payment-icon" style="background:rgba(245,158,11,0.15);color:var(--accent-amber)">🛩️</div>
        <div class="payment-details">
          <div class="payment-type">Private Airspace Access — Bridge Inspection</div>
          <div class="payment-description">Flight overlap with property at River Crossing</div>
        </div>
        <div class="payment-amount" style="color:var(--accent-amber)">$45.00</div>
        <button class="btn btn-amber btn-sm confirm-pay" data-amount="45.00" data-type="airspace">Pay Now</button>
      </div>
      <div class="payment-card" id="pay-permit">
        <div class="payment-icon" style="background:rgba(99,102,241,0.15);color:var(--accent-primary)">📋</div>
        <div class="payment-details">
          <div class="payment-type">County B Authorization Fee</div>
          <div class="payment-description">Permit application processing fee</div>
        </div>
        <div class="payment-amount" style="color:var(--accent-amber)">$25.00</div>
        <button class="btn btn-amber btn-sm confirm-pay" data-amount="25.00" data-type="permit">Pay Now</button>
      </div>
    </div>

    <div class="content-card">
      <h3>💰 Top Up Credits</h3>
      <div style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:16px">
        <button class="btn btn-outline topup-btn" data-amount="25">$25</button>
        <button class="btn btn-outline topup-btn" data-amount="50">$50</button>
        <button class="btn btn-outline topup-btn" data-amount="100">$100</button>
        <button class="btn btn-outline topup-btn" data-amount="250">$250</button>
        <div class="form-group" style="margin:0;flex:1;min-width:150px">
          <input class="form-input" type="number" placeholder="Custom amount" id="custom-topup" style="height:100%" />
        </div>
        <button class="btn btn-emerald" id="topup-submit">Add Credits</button>
      </div>
    </div>

    <div class="content-card">
      <h3>📊 Transaction History</h3>
      <table class="data-table">
        <thead><tr><th>Date</th><th>Description</th><th>Type</th><th>Amount</th><th>Status</th></tr></thead>
        <tbody>
          <tr><td style="color:var(--text-muted)">Apr 1, 2026</td><td>Airspace Access — Downtown Survey</td><td>Flight</td><td>$35.00</td><td><span class="badge approved"><span class="badge-dot"></span> Completed</span></td></tr>
          <tr><td style="color:var(--text-muted)">Mar 28, 2026</td><td>County A Permit Fee</td><td>Permit</td><td>$25.00</td><td><span class="badge approved"><span class="badge-dot"></span> Completed</span></td></tr>
          <tr><td style="color:var(--text-muted)">Mar 25, 2026</td><td>Credit Top-Up</td><td>Top-Up</td><td>$100.00</td><td><span class="badge approved"><span class="badge-dot"></span> Completed</span></td></tr>
          <tr><td style="color:var(--text-muted)">Mar 20, 2026</td><td>Airspace Access — Park Mapping</td><td>Flight</td><td>$55.00</td><td><span class="badge approved"><span class="badge-dot"></span> Completed</span></td></tr>
          <tr><td style="color:var(--text-muted)">Mar 15, 2026</td><td>County C Permit Fee</td><td>Permit</td><td>$25.00</td><td><span class="badge rejected"><span class="badge-dot"></span> Refunded</span></td></tr>
        </tbody>
      </table>
    </div>
  `,setTimeout(()=>{e.querySelectorAll(`.confirm-pay`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.amount,n=e.dataset.type;g(t,n,e)})}),e.querySelectorAll(`.topup-btn`).forEach(t=>{t.addEventListener(`click`,()=>{e.querySelectorAll(`.topup-btn`).forEach(e=>e.classList.remove(`active`)),t.classList.add(`active`),t.style.borderColor=`var(--accent-emerald)`,t.style.color=`var(--accent-emerald)`})});let t=e.querySelector(`#topup-submit`);t&&t.addEventListener(`click`,()=>{E(`Credits added successfully!`)})},0),e}function g(e,t,n){let r=document.createElement(`div`);r.className=`modal-overlay`,r.innerHTML=`
    <div class="modal-card" style="max-width:440px">
      <h2>💳 Confirm Payment</h2>
      <div style="background:var(--bg-glass);border:1px solid var(--border-glass);border-radius:var(--radius-md);padding:20px;margin:20px 0">
        <div style="display:flex;justify-content:space-between;margin-bottom:12px">
          <span style="color:var(--text-secondary)">Description</span>
          <span style="font-weight:500">${t===`airspace`?`Private Airspace Access Fee — Bridge Inspection flight`:`County B Authorization Processing Fee`}</span>
        </div>
        <div style="display:flex;justify-content:space-between;margin-bottom:12px">
          <span style="color:var(--text-secondary)">Payment Method</span>
          <span style="font-weight:500">Credit Balance</span>
        </div>
        <div style="border-top:1px solid var(--border-glass);padding-top:12px;display:flex;justify-content:space-between">
          <span style="font-weight:600;font-size:1.1rem">Total</span>
          <span style="font-weight:700;font-size:1.1rem;color:var(--accent-emerald)">$${e}</span>
        </div>
      </div>
      <div class="modal-actions">
        <button class="btn btn-secondary btn-lg" id="pay-cancel" style="flex:1">Cancel</button>
        <button class="btn btn-emerald btn-lg" id="pay-confirm" style="flex:1">Confirm Payment</button>
      </div>
    </div>
  `,document.body.appendChild(r),r.querySelector(`#pay-cancel`).addEventListener(`click`,()=>r.remove()),r.querySelector(`#pay-confirm`).addEventListener(`click`,()=>{r.remove();let t=n.closest(`.payment-card`);t&&(t.style.borderColor=`rgba(16,185,129,0.3)`,t.style.background=`rgba(16,185,129,0.04)`,t.querySelector(`.payment-amount`).style.color=`var(--accent-emerald)`,t.querySelector(`.payment-amount`).textContent=`✓ Paid`,n.remove()),E(`Payment of $${e} completed successfully!`)})}function _(){let e=document.createElement(`div`);e.className=`animate-in`;let t=b.role===`county_manager`;return e.innerHTML=`
    <div class="page-header">
      <h1>Resources</h1>
      <p>Videos, FAQs, product updates, and ${t?`support`:`latest news`}</p>
    </div>

    <div class="content-card" style="margin-bottom:24px">
      <h3>🎬 Platform Introduction</h3>
      <div style="display:flex;gap:20px;align-items:center;flex-wrap:wrap">
        <div style="width:200px;height:120px;background:linear-gradient(135deg,rgba(99,102,241,0.15),rgba(139,92,246,0.15));border-radius:var(--radius-md);display:flex;align-items:center;justify-content:center;font-size:2.5rem;flex-shrink:0;cursor:pointer" id="play-intro">▶️</div>
        <div>
          <h4 style="margin-bottom:4px">${t?`County Manager Guide`:`Getting Started with SkyTrade`}</h4>
          <p style="color:var(--text-secondary);font-size:0.85rem;margin-bottom:12px">${t?`Learn how to review permits, manage authorizations, and configure your county settings.`:`Learn how to apply for permits, create flight plans, and manage your airspace operations.`}</p>
          <button class="btn btn-primary btn-sm" id="watch-intro">Watch Video</button>
        </div>
      </div>
    </div>

    <h3 style="margin-bottom:16px;font-size:1.1rem">📰 Latest Updates & Features</h3>
    <div class="resources-grid" style="margin-bottom:32px">
      <div class="resource-card">
        <div class="resource-thumb video">🎥</div>
        <div class="resource-body">
          <div class="resource-title">New: Batch Permit Processing</div>
          <div class="resource-meta">Video • Apr 1, 2026 • 4 min</div>
        </div>
      </div>
      <div class="resource-card">
        <div class="resource-thumb article">📄</div>
        <div class="resource-body">
          <div class="resource-title">Understanding Airspace Classifications</div>
          <div class="resource-meta">Article • Mar 28, 2026 • 6 min read</div>
        </div>
      </div>
      <div class="resource-card">
        <div class="resource-thumb news">📢</div>
        <div class="resource-body">
          <div class="resource-title">SkyTrade Partners with FAA for Streamlined Approvals</div>
          <div class="resource-meta">News • Mar 25, 2026</div>
        </div>
      </div>
      <div class="resource-card">
        <div class="resource-thumb video">🎥</div>
        <div class="resource-body">
          <div class="resource-title">Property Registration Walkthrough</div>
          <div class="resource-meta">Video • Mar 22, 2026 • 5 min</div>
        </div>
      </div>
      <div class="resource-card">
        <div class="resource-thumb article">📄</div>
        <div class="resource-body">
          <div class="resource-title">Flight Plan Best Practices</div>
          <div class="resource-meta">Article • Mar 18, 2026 • 8 min read</div>
        </div>
      </div>
      <div class="resource-card">
        <div class="resource-thumb news">📢</div>
        <div class="resource-body">
          <div class="resource-title">New Payment Methods Now Available</div>
          <div class="resource-meta">News • Mar 15, 2026</div>
        </div>
      </div>
    </div>

    <div class="content-card">
      <h3>❓ Frequently Asked Questions</h3>
      <div class="faq-item">
        <button class="faq-question">How do I apply for a county drone permit? <span>${y.chevron}</span></button>
        <div class="faq-answer">Navigate to County Permits from the sidebar, click "Apply for Permit", select the county, fill in your operation details, and submit. Your application will be reviewed by the county manager, who may request additional documents.</div>
      </div>
      <div class="faq-item">
        <button class="faq-question">What happens when my flight overlaps private airspace? <span>${y.chevron}</span></button>
        <div class="faq-answer">When your flight plan overlaps with a registered property's airspace, you'll be notified and required to pay an access fee. The payment is initiated from the flight plan screen and completed in the Payments section. Once paid, your flight plan resumes the county authorization process.</div>
      </div>
      <div class="faq-item">
        <button class="faq-question">How do I register as a property owner? <span>${y.chevron}</span></button>
        <div class="faq-answer">Go to the Properties section from the sidebar. You'll be asked to fill out your details and upload a valid property deed. An admin will review your submission, and once approved, you'll have full access to register and manage properties.</div>
      </div>
      <div class="faq-item">
        <button class="faq-question">How do I receive payments for airspace access? <span>${y.chevron}</span></button>
        <div class="faq-answer">As a property owner, connect your Stripe account in the Properties section. Payments from drone operators accessing your airspace will be deposited directly to your connected Stripe account.</div>
      </div>
      ${t?`
      <div class="faq-item">
        <button class="faq-question">What's the difference between auto-approval and manual review? <span>${y.chevron}</span></button>
        <div class="faq-answer">Auto-approval automatically approves permits once the operator pays the county fee. Manual review requires you to individually review each permit request, view details, request additional documents if needed, and make an approval or rejection decision.</div>
      </div>
      `:``}
    </div>

    ${t?`
    <div class="content-card" style="margin-top:24px">
      <h3>💬 Ask a Question</h3>
      <p style="color:var(--text-secondary);font-size:0.9rem;margin-bottom:16px">Can't find what you're looking for? Send us your question and our support team will get back to you.</p>
      <div class="form-group"><label>Subject</label><input class="form-input" placeholder="Brief description of your question" /></div>
      <div class="form-group"><label>Details</label><textarea class="form-textarea" placeholder="Provide as much detail as possible..."></textarea></div>
      <button class="btn btn-primary" id="submit-query">Send Question</button>
    </div>
    `:``}
  `,setTimeout(()=>{e.querySelectorAll(`.faq-question`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.nextElementSibling;t.classList.toggle(`open`),e.querySelector(`span`).style.transform=t.classList.contains(`open`)?`rotate(180deg)`:``,e.querySelector(`span`).style.transition=`transform 0.3s ease`})});let t=e.querySelector(`#watch-intro`);t&&t.addEventListener(`click`,()=>E(`Playing introduction video...`,`info`));let n=e.querySelector(`#play-intro`);n&&n.addEventListener(`click`,()=>E(`Playing introduction video...`,`info`));let r=e.querySelector(`#submit-query`);r&&r.addEventListener(`click`,()=>E(`Question submitted! We'll respond shortly.`))},0),e}function v(e){let t=document.createElement(`aside`);t.className=`sidebar`;let n=b.role===`county_manager`,r=b.user?.email?b.user.email.substring(0,2).toUpperCase():`U`,i=`
    <div class="sidebar-role">County Manager</div>
    <button class="nav-item ${e===`#dashboard`?`active`:``}" data-nav="#dashboard">${y.dashboard} Dashboard</button>
    <button class="nav-item ${e===`#permits`?`active`:``}" data-nav="#permits">${y.permit} Manage Permits</button>
    <button class="nav-item ${e===`#resources`?`active`:``}" data-nav="#resources">${y.resource} Resources</button>
    <button class="nav-item ${e===`#settings`?`active`:``}" data-nav="#settings">${y.settings} Settings</button>
  `,a=`
    <div class="sidebar-role">Drone Operator</div>
    <button class="nav-item ${e===`#dashboard`?`active`:``}" data-nav="#dashboard">${y.dashboard} Dashboard</button>
    <button class="nav-item ${e===`#county-permits`?`active`:``}" data-nav="#county-permits">${y.permit} County Permits</button>
    <button class="nav-item ${e===`#flight-plans`?`active`:``}" data-nav="#flight-plans">${y.flight} Flight Plans</button>
    <div class="sidebar-role" style="margin-top:12px">Property Owner</div>
    <button class="nav-item ${e===`#properties`?`active`:``}" data-nav="#properties">${y.property} Properties</button>
    <div class="sidebar-role" style="margin-top:12px">Account</div>
    <button class="nav-item ${e===`#payments`?`active`:``}" data-nav="#payments">${y.payment} Payments</button>
    <button class="nav-item ${e===`#resources`?`active`:``}" data-nav="#resources">${y.resource} Resources</button>
    <button class="nav-item ${e===`#settings`?`active`:``}" data-nav="#settings">${y.settings} Settings</button>
  `;return t.innerHTML=`
    <div class="sidebar-header">${y.logo}<h2>SkyTrade</h2></div>
    <nav class="sidebar-nav">${n?i:a}</nav>
    <div class="sidebar-footer">
      <div class="user-badge" id="sidebar-user">
        <div class="user-avatar">${r}</div>
        <div class="user-info">
          <div class="user-name">${b.user?.name||`User`}</div>
          <div class="user-email">${b.user?.email||``}</div>
        </div>
      </div>
      <button class="nav-item" id="logout-btn" style="margin-top:4px;color:var(--accent-rose)">${y.logout} Sign Out</button>
    </div>
  `,t.querySelectorAll(`[data-nav]`).forEach(e=>{e.addEventListener(`click`,()=>{window.location.hash=e.dataset.nav})}),t.querySelector(`#logout-btn`).addEventListener(`click`,S),t}var y={logo:`<svg viewBox="0 0 40 40" fill="none"><defs><linearGradient id="lg" x1="0" y1="0" x2="40" y2="40"><stop stop-color="#6366f1"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient></defs><path d="M20 4L36 14v12L20 36 4 26V14z" fill="url(#lg)" opacity="0.15"/><path d="M20 8l12 7.5v9L20 32 8 24.5v-9z" fill="url(#lg)" opacity="0.3"/><path d="M20 12l8 5v6l-8 5-8-5v-6z" fill="url(#lg)"/><circle cx="20" cy="20" r="3" fill="white"/></svg>`,dashboard:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>`,permit:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,flight:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>`,property:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,payment:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>`,resource:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,settings:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,logout:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,google:`<svg viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>`,map:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>`,crew:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,aircraft:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>`,chevron:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>`},b={user:JSON.parse(localStorage.getItem(`st_user`)||`null`),role:localStorage.getItem(`st_role`)||null,firstVisit:localStorage.getItem(`st_firstVisit`)!==`false`,isPropertyOwner:localStorage.getItem(`st_isPO`)===`true`,poApplicationPending:localStorage.getItem(`st_poPending`)===`true`};function x(e){Object.assign(b,e),e.user!==void 0&&localStorage.setItem(`st_user`,JSON.stringify(e.user)),e.role!==void 0&&localStorage.setItem(`st_role`,e.role),e.firstVisit!==void 0&&localStorage.setItem(`st_firstVisit`,String(e.firstVisit)),e.isPropertyOwner!==void 0&&localStorage.setItem(`st_isPO`,String(e.isPropertyOwner)),e.poApplicationPending!==void 0&&localStorage.setItem(`st_poPending`,String(e.poApplicationPending))}function S(){localStorage.clear(),Object.assign(b,{user:null,role:null,firstVisit:!0,isPropertyOwner:!1,poApplicationPending:!1}),window.location.hash=`#login`}var C={"#login":e,"#dashboard":()=>b.role===`county_manager`?n():s(),"#permits":()=>n(),"#county-permits":s,"#flight-plans":s,"#properties":d,"#payments":h,"#resources":_};function w(e){window.location.hash=e}function T(){let t=document.getElementById(`app`),r=window.location.hash||`#login`;if(!b.user&&r!==`#login`){window.location.hash=`#login`;return}if(b.user&&r===`#login`){window.location.hash=`#dashboard`;return}if(r===`#login`){t.innerHTML=`<div class="bg-mesh"></div>`,t.appendChild(e());return}let i=document.createElement(`div`);i.className=`app-layout`,i.innerHTML=`<div class="bg-mesh"></div>`,i.appendChild(v(r));let a=document.createElement(`div`);a.className=`main-content`;let o=(C[r]||(()=>b.role===`county_manager`?n():s()))();o&&a.appendChild(o),i.appendChild(a),t.innerHTML=``,t.appendChild(i)}function E(e,t=`success`){let n=document.createElement(`div`);n.className=`toast ${t}`,n.innerHTML=`${t===`success`?`✓`:t===`error`?`✕`:`ℹ`} ${e}`,document.body.appendChild(n),setTimeout(()=>n.remove(),3e3)}window.addEventListener(`hashchange`,T),window.addEventListener(`DOMContentLoaded`,T);