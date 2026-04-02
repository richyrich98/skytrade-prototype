import { state, updateState, navigate, icons, showToast } from '../main.js';

export function renderLogin() {
  const page = document.createElement('div');
  page.className = 'login-page';

  page.innerHTML = `
    <div class="login-card">
      <div class="login-logo">${icons.logo}<h1>SkyTrade</h1></div>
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
        ${icons.google} Continue with Google
      </button>
    </div>
  `;

  const handleLogin = (email) => {
    const name = email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

    if (email.endsWith('.gov')) {
      // Show modal FIRST, then set state on user choice
      showGovPrompt(email, name);
    } else {
      updateState({ user: { email, name }, firstVisit: true, role: 'general' });
      navigate('#dashboard');
    }
  };

  setTimeout(() => {
    const form = page.querySelector('#login-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        handleLogin(email);
      });
    }

    const googleBtn = page.querySelector('#google-btn');
    if (googleBtn) {
      googleBtn.addEventListener('click', () => {
        handleLogin('john.smith@county.gov');
      });
    }
  }, 0);

  return page;
}

function showGovPrompt(email, name) {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';

  overlay.innerHTML = `
    <div class="modal-card" style="text-align:center">
      <div style="font-size:3rem;margin-bottom:16px">🏛️</div>
      <h2 style="margin-bottom:8px">Government Email Detected</h2>
      <p style="color:var(--text-secondary);font-size:0.9rem;line-height:1.7;margin-bottom:28px">
        We noticed <strong style="color:var(--text-primary)">${email}</strong> is a government domain.<br/>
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
  `;

  document.body.appendChild(overlay);

  // Prevent clicks on overlay background from dismissing
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) e.stopPropagation();
  });

  overlay.querySelector('#gov-yes').addEventListener('click', () => {
    updateState({ user: { email, name }, firstVisit: true, role: 'county_manager' });
    overlay.remove();
    navigate('#dashboard');
  });

  overlay.querySelector('#gov-no').addEventListener('click', () => {
    updateState({ user: { email, name }, firstVisit: true, role: 'general' });
    overlay.remove();
    navigate('#dashboard');
  });
}
