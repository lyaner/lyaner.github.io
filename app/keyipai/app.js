/**
 * 课易排 (Smart Course Schedule) 独立网站客户端 JS 脚本
 */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initTabNavigation();
  initFeatureTabs();
});

/* 1. 主页面 View / Tab 切换 (软件主页 vs 操作指南) */
function switchTab(targetPageId) {
  const pages = document.querySelectorAll('.page-view');
  pages.forEach((p) => p.classList.remove('active'));

  const targetPage = document.getElementById(targetPageId);
  if (targetPage) {
    targetPage.classList.add('active');
  }

  const navLinks = document.querySelectorAll('.site-nav .nav-link');
  navLinks.forEach((link) => {
    if (link.getAttribute('data-target') === targetPageId) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function initTabNavigation() {
  const navLinks = document.querySelectorAll('.site-nav .nav-link');
  navLinks.forEach((link) => {
    const target = link.getAttribute('data-target');
    if (target && target.startsWith('page-')) {
      link.addEventListener('click', () => switchTab(target));
    }
  });
}

/* 2. 软件主页内部 Feature 展示 Tab 切换 */
function initFeatureTabs() {
  const tabBtns = document.querySelectorAll('.feat-tab-btn');
  const panes = document.querySelectorAll('.feat-pane');

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const tabId = btn.getAttribute('data-tab');

      tabBtns.forEach((b) => b.classList.remove('active'));
      panes.forEach((p) => p.classList.remove('active'));

      btn.classList.add('active');
      const targetPane = document.getElementById(tabId);
      if (targetPane) targetPane.classList.add('active');
    });
  });
}

/* 3. FAQ 展开与收起 */
function toggleFaq(btnElement) {
  const item = btnElement.closest('.faq-item');
  if (!item) return;

  const isOpen = item.classList.contains('open');
  const icon = item.querySelector('.faq-icon');

  if (isOpen) {
    item.classList.remove('open');
    if (icon) icon.textContent = '+';
  } else {
    item.classList.add('open');
    if (icon) icon.textContent = '−';
  }
}

/* 4. 暗黑 / 日间模式切换 */
function initTheme() {
  const toggleBtn = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('site_theme') || 'light';
  
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('site_theme', next);
      updateThemeIcon(next);
    });
  }
}

function updateThemeIcon(theme) {
  const iconSpan = document.querySelector('.theme-icon');
  if (iconSpan) {
    iconSpan.textContent = theme === 'dark' ? '☀️' : '🌙';
  }
}

/* 5. 平滑滚动到指定 Section */
function scrollToSec(secId) {
  const el = document.getElementById(secId);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/* 6. 操作指南 - 阶段 Pill 过滤 */
function filterStage(stageId, activePill) {
  const pills = document.querySelectorAll('.stage-pill');
  pills.forEach((p) => p.classList.remove('active'));

  if (activePill) activePill.classList.add('active');

  const stageBlocks = document.querySelectorAll('.stage-block');
  stageBlocks.forEach((block) => {
    if (stageId === 'all' || block.getAttribute('data-stage') === stageId) {
      block.style.display = 'flex';
    } else {
      block.style.display = 'none';
    }
  });
}

/* 7. 操作指南 - 搜索输入过滤 */
function filterGuideSteps() {
  const input = document.getElementById('guide-search-input');
  const clearBtn = document.getElementById('btn-clear-search');
  const query = input.value.trim().toLowerCase();

  if (clearBtn) {
    clearBtn.style.display = query ? 'block' : 'none';
  }

  const stepCards = document.querySelectorAll('.step-card');
  const stageBlocks = document.querySelectorAll('.stage-block');

  if (!query) {
    stepCards.forEach((c) => (c.style.display = 'flex'));
    stageBlocks.forEach((b) => (b.style.display = 'flex'));
    return;
  }

  stageBlocks.forEach((block) => {
    let hasMatch = false;
    const cards = block.querySelectorAll('.step-card');

    cards.forEach((card) => {
      const text = card.textContent.toLowerCase();
      const keywords = (card.getAttribute('data-keywords') || '').toLowerCase();
      if (text.includes(query) || keywords.includes(query)) {
        card.style.display = 'flex';
        hasMatch = true;
      } else {
        card.style.display = 'none';
      }
    });

    block.style.display = hasMatch ? 'flex' : 'none';
  });
}

function clearSearch() {
  const input = document.getElementById('guide-search-input');
  if (input) {
    input.value = '';
    filterGuideSteps();
  }
}

/* 8. 操作指南 - 步骤准备核对 Toggle */
function toggleStepCheck(btn) {
  const isChecked = btn.classList.contains('checked');
  if (isChecked) {
    btn.classList.remove('checked');
    btn.textContent = '○ 待核对';
  } else {
    btn.classList.add('checked');
    btn.textContent = '✓ 已核对完成';
  }
}
