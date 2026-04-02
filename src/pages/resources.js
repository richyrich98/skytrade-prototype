import { state, showToast, icons } from '../main.js';

export function renderResources() {
  const page = document.createElement('div');
  page.className = 'animate-in';
  const isCM = state.role === 'county_manager';

  page.innerHTML = `
    <div class="page-header">
      <h1>Resources</h1>
      <p>Videos, FAQs, product updates, and ${isCM ? 'support' : 'latest news'}</p>
    </div>

    <div class="content-card" style="margin-bottom:24px">
      <h3>🎬 Platform Introduction</h3>
      <div style="display:flex;gap:20px;align-items:center;flex-wrap:wrap">
        <div style="width:200px;height:120px;background:linear-gradient(135deg,rgba(99,102,241,0.15),rgba(139,92,246,0.15));border-radius:var(--radius-md);display:flex;align-items:center;justify-content:center;font-size:2.5rem;flex-shrink:0;cursor:pointer" id="play-intro">▶️</div>
        <div>
          <h4 style="margin-bottom:4px">${isCM ? 'County Manager Guide' : 'Getting Started with SkyTrade'}</h4>
          <p style="color:var(--text-secondary);font-size:0.85rem;margin-bottom:12px">${isCM ? 'Learn how to review permits, manage authorizations, and configure your county settings.' : 'Learn how to apply for permits, create flight plans, and manage your airspace operations.'}</p>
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
        <button class="faq-question">How do I apply for a county drone permit? <span>${icons.chevron}</span></button>
        <div class="faq-answer">Navigate to County Permits from the sidebar, click "Apply for Permit", select the county, fill in your operation details, and submit. Your application will be reviewed by the county manager, who may request additional documents.</div>
      </div>
      <div class="faq-item">
        <button class="faq-question">What happens when my flight overlaps private airspace? <span>${icons.chevron}</span></button>
        <div class="faq-answer">When your flight plan overlaps with a registered property's airspace, you'll be notified and required to pay an access fee. The payment is initiated from the flight plan screen and completed in the Payments section. Once paid, your flight plan resumes the county authorization process.</div>
      </div>
      <div class="faq-item">
        <button class="faq-question">How do I register as a property owner? <span>${icons.chevron}</span></button>
        <div class="faq-answer">Go to the Properties section from the sidebar. You'll be asked to fill out your details and upload a valid property deed. An admin will review your submission, and once approved, you'll have full access to register and manage properties.</div>
      </div>
      <div class="faq-item">
        <button class="faq-question">How do I receive payments for airspace access? <span>${icons.chevron}</span></button>
        <div class="faq-answer">As a property owner, connect your Stripe account in the Properties section. Payments from drone operators accessing your airspace will be deposited directly to your connected Stripe account.</div>
      </div>
      ${isCM ? `
      <div class="faq-item">
        <button class="faq-question">What's the difference between auto-approval and manual review? <span>${icons.chevron}</span></button>
        <div class="faq-answer">Auto-approval automatically approves permits once the operator pays the county fee. Manual review requires you to individually review each permit request, view details, request additional documents if needed, and make an approval or rejection decision.</div>
      </div>
      ` : ''}
    </div>

    ${isCM ? `
    <div class="content-card" style="margin-top:24px">
      <h3>💬 Ask a Question</h3>
      <p style="color:var(--text-secondary);font-size:0.9rem;margin-bottom:16px">Can't find what you're looking for? Send us your question and our support team will get back to you.</p>
      <div class="form-group"><label>Subject</label><input class="form-input" placeholder="Brief description of your question" /></div>
      <div class="form-group"><label>Details</label><textarea class="form-textarea" placeholder="Provide as much detail as possible..."></textarea></div>
      <button class="btn btn-primary" id="submit-query">Send Question</button>
    </div>
    ` : ''}
  `;

  setTimeout(() => {
    page.querySelectorAll('.faq-question').forEach(q => {
      q.addEventListener('click', () => {
        const answer = q.nextElementSibling;
        answer.classList.toggle('open');
        q.querySelector('span').style.transform = answer.classList.contains('open') ? 'rotate(180deg)' : '';
        q.querySelector('span').style.transition = 'transform 0.3s ease';
      });
    });

    const watchBtn = page.querySelector('#watch-intro');
    if (watchBtn) watchBtn.addEventListener('click', () => showToast('Playing introduction video...', 'info'));

    const playIntro = page.querySelector('#play-intro');
    if (playIntro) playIntro.addEventListener('click', () => showToast('Playing introduction video...', 'info'));

    const queryBtn = page.querySelector('#submit-query');
    if (queryBtn) queryBtn.addEventListener('click', () => showToast('Question submitted! We\'ll respond shortly.'));
  }, 0);

  return page;
}
