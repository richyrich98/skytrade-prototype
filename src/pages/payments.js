import { state, showToast, navigate, icons } from '../main.js';

export function renderPayments() {
  const page = document.createElement('div');
  page.className = 'animate-in';

  page.innerHTML = `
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
  `;

  // Payment confirmation modal
  setTimeout(() => {
    page.querySelectorAll('.confirm-pay').forEach(btn => {
      btn.addEventListener('click', () => {
        const amount = btn.dataset.amount;
        const type = btn.dataset.type;
        showPaymentConfirm(amount, type, btn);
      });
    });

    page.querySelectorAll('.topup-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        page.querySelectorAll('.topup-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        btn.style.borderColor = 'var(--accent-emerald)';
        btn.style.color = 'var(--accent-emerald)';
      });
    });

    const topupSubmit = page.querySelector('#topup-submit');
    if (topupSubmit) {
      topupSubmit.addEventListener('click', () => {
        showToast('Credits added successfully!');
      });
    }
  }, 0);

  return page;
}

function showPaymentConfirm(amount, type, triggeredBtn) {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';

  const desc = type === 'airspace'
    ? 'Private Airspace Access Fee — Bridge Inspection flight'
    : 'County B Authorization Processing Fee';

  overlay.innerHTML = `
    <div class="modal-card" style="max-width:440px">
      <h2>💳 Confirm Payment</h2>
      <div style="background:var(--bg-glass);border:1px solid var(--border-glass);border-radius:var(--radius-md);padding:20px;margin:20px 0">
        <div style="display:flex;justify-content:space-between;margin-bottom:12px">
          <span style="color:var(--text-secondary)">Description</span>
          <span style="font-weight:500">${desc}</span>
        </div>
        <div style="display:flex;justify-content:space-between;margin-bottom:12px">
          <span style="color:var(--text-secondary)">Payment Method</span>
          <span style="font-weight:500">Credit Balance</span>
        </div>
        <div style="border-top:1px solid var(--border-glass);padding-top:12px;display:flex;justify-content:space-between">
          <span style="font-weight:600;font-size:1.1rem">Total</span>
          <span style="font-weight:700;font-size:1.1rem;color:var(--accent-emerald)">$${amount}</span>
        </div>
      </div>
      <div class="modal-actions">
        <button class="btn btn-secondary btn-lg" id="pay-cancel" style="flex:1">Cancel</button>
        <button class="btn btn-emerald btn-lg" id="pay-confirm" style="flex:1">Confirm Payment</button>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  overlay.querySelector('#pay-cancel').addEventListener('click', () => overlay.remove());
  overlay.querySelector('#pay-confirm').addEventListener('click', () => {
    overlay.remove();
    const card = triggeredBtn.closest('.payment-card');
    if (card) {
      card.style.borderColor = 'rgba(16,185,129,0.3)';
      card.style.background = 'rgba(16,185,129,0.04)';
      card.querySelector('.payment-amount').style.color = 'var(--accent-emerald)';
      card.querySelector('.payment-amount').textContent = '✓ Paid';
      triggeredBtn.remove();
    }
    showToast(`Payment of $${amount} completed successfully!`);
  });
}
