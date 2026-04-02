import './styles.css';
import { renderLogin } from './pages/login.js';
import { renderCMDashboard } from './pages/cm-dashboard.js';
import { renderDODashboard } from './pages/do-dashboard.js';
import { renderProperties } from './pages/properties.js';
import { renderPayments } from './pages/payments.js';
import { renderResources } from './pages/resources.js';
import { renderSidebar } from './components/sidebar.js';
import { icons } from './components/icons.js';

// ===== App State =====
export const state = {
  user: JSON.parse(localStorage.getItem('st_user') || 'null'),
  role: localStorage.getItem('st_role') || null, // 'county_manager' | 'general'
  firstVisit: localStorage.getItem('st_firstVisit') !== 'false',
  isPropertyOwner: localStorage.getItem('st_isPO') === 'true',
  poApplicationPending: localStorage.getItem('st_poPending') === 'true',
};

export function updateState(updates) {
  Object.assign(state, updates);
  if (updates.user !== undefined) localStorage.setItem('st_user', JSON.stringify(updates.user));
  if (updates.role !== undefined) localStorage.setItem('st_role', updates.role);
  if (updates.firstVisit !== undefined) localStorage.setItem('st_firstVisit', String(updates.firstVisit));
  if (updates.isPropertyOwner !== undefined) localStorage.setItem('st_isPO', String(updates.isPropertyOwner));
  if (updates.poApplicationPending !== undefined) localStorage.setItem('st_poPending', String(updates.poApplicationPending));
}

export function logout() {
  localStorage.clear();
  Object.assign(state, { user: null, role: null, firstVisit: true, isPropertyOwner: false, poApplicationPending: false });
  window.location.hash = '#login';
}

// ===== Router =====
const routes = {
  '#login': renderLogin,
  '#dashboard': () => state.role === 'county_manager' ? renderCMDashboard() : renderDODashboard(),
  '#permits': () => renderCMDashboard(),
  '#county-permits': renderDODashboard,
  '#flight-plans': renderDODashboard,
  '#properties': renderProperties,
  '#payments': renderPayments,
  '#resources': renderResources,
};

export function navigate(hash) {
  window.location.hash = hash;
}

function render() {
  const app = document.getElementById('app');
  const hash = window.location.hash || '#login';

  if (!state.user && hash !== '#login') {
    window.location.hash = '#login';
    return;
  }

  if (state.user && hash === '#login') {
    window.location.hash = '#dashboard';
    return;
  }

  if (hash === '#login') {
    app.innerHTML = `<div class="bg-mesh"></div>`;
    app.appendChild(renderLogin());
    return;
  }

  // App layout with sidebar
  const layout = document.createElement('div');
  layout.className = 'app-layout';
  layout.innerHTML = `<div class="bg-mesh"></div>`;

  layout.appendChild(renderSidebar(hash));

  const main = document.createElement('div');
  main.className = 'main-content';

  const routeFn = routes[hash] || (() => state.role === 'county_manager' ? renderCMDashboard() : renderDODashboard());
  const page = routeFn();
  if (page) main.appendChild(page);

  layout.appendChild(main);
  app.innerHTML = '';
  app.appendChild(layout);
}

export function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `${type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ'} ${message}`;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

window.addEventListener('hashchange', render);
window.addEventListener('DOMContentLoaded', render);

export { icons };
