import { state, logout, icons } from '../main.js';

export function renderSidebar(activeHash) {
  const sidebar = document.createElement('aside');
  sidebar.className = 'sidebar';

  const isCM = state.role === 'county_manager';
  const initials = state.user?.email ? state.user.email.substring(0, 2).toUpperCase() : 'U';

  const cmNav = `
    <div class="sidebar-role">County Manager</div>
    <button class="nav-item ${activeHash === '#dashboard' ? 'active' : ''}" data-nav="#dashboard">${icons.dashboard} Dashboard</button>
    <button class="nav-item ${activeHash === '#permits' ? 'active' : ''}" data-nav="#permits">${icons.permit} Manage Permits</button>
    <button class="nav-item ${activeHash === '#resources' ? 'active' : ''}" data-nav="#resources">${icons.resource} Resources</button>
    <button class="nav-item ${activeHash === '#settings' ? 'active' : ''}" data-nav="#settings">${icons.settings} Settings</button>
  `;

  const generalNav = `
    <div class="sidebar-role">Drone Operator</div>
    <button class="nav-item ${activeHash === '#dashboard' ? 'active' : ''}" data-nav="#dashboard">${icons.dashboard} Dashboard</button>
    <button class="nav-item ${activeHash === '#county-permits' ? 'active' : ''}" data-nav="#county-permits">${icons.permit} County Permits</button>
    <button class="nav-item ${activeHash === '#flight-plans' ? 'active' : ''}" data-nav="#flight-plans">${icons.flight} Flight Plans</button>
    <div class="sidebar-role" style="margin-top:12px">Property Owner</div>
    <button class="nav-item ${activeHash === '#properties' ? 'active' : ''}" data-nav="#properties">${icons.property} Properties</button>
    <div class="sidebar-role" style="margin-top:12px">Account</div>
    <button class="nav-item ${activeHash === '#payments' ? 'active' : ''}" data-nav="#payments">${icons.payment} Payments</button>
    <button class="nav-item ${activeHash === '#resources' ? 'active' : ''}" data-nav="#resources">${icons.resource} Resources</button>
    <button class="nav-item ${activeHash === '#settings' ? 'active' : ''}" data-nav="#settings">${icons.settings} Settings</button>
  `;

  sidebar.innerHTML = `
    <div class="sidebar-header">${icons.logo}<h2>SkyTrade</h2></div>
    <nav class="sidebar-nav">${isCM ? cmNav : generalNav}</nav>
    <div class="sidebar-footer">
      <div class="user-badge" id="sidebar-user">
        <div class="user-avatar">${initials}</div>
        <div class="user-info">
          <div class="user-name">${state.user?.name || 'User'}</div>
          <div class="user-email">${state.user?.email || ''}</div>
        </div>
      </div>
      <button class="nav-item" id="logout-btn" style="margin-top:4px;color:var(--accent-rose)">${icons.logout} Sign Out</button>
    </div>
  `;

  sidebar.querySelectorAll('[data-nav]').forEach(btn => {
    btn.addEventListener('click', () => {
      window.location.hash = btn.dataset.nav;
    });
  });

  sidebar.querySelector('#logout-btn').addEventListener('click', logout);

  return sidebar;
}
