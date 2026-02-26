(function initMiniApp() {
  const tg = window.Telegram?.WebApp;
  const title = document.getElementById('title');
  const username = document.getElementById('username');
  const countEl = document.getElementById('count');
  const incrementButton = document.getElementById('increment');
  const metaList = document.getElementById('meta');
  const backendStatus = document.getElementById('backend-status');

  let count = 0;

  function renderMeta(key, value) {
    const item = document.createElement('li');
    item.textContent = `${key}: ${value}`;
    metaList.appendChild(item);
  }

  function applyUserInfo() {
    const user = tg?.initDataUnsafe?.user;

    if (!user) {
      username.textContent = 'کاربر ناشناس';
      return;
    }

    const fullName = [user.first_name, user.last_name].filter(Boolean).join(' ');
    title.textContent = `سلام ${fullName || 'دوست من'} 👋`;
    username.textContent = `@${user.username || 'بدون‌نام‌کاربری'}`;
  }


  async function checkBackend() {
    if (!backendStatus) {
      return;
    }

    try {
      const response = await fetch('/api/health');
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      backendStatus.textContent = `✅ بک‌اند فعال است (${data.service})`;
    } catch {
      backendStatus.textContent = '❌ بک‌اند در دسترس نیست. با `npm start` اجرا کنید.';
    }
  }
  function syncMainButton() {
    if (!tg?.MainButton) {
      return;
    }

    tg.MainButton.setText(`ثبت مقدار ${count}`);

    if (count > 0) {
      tg.MainButton.show();
    } else {
      tg.MainButton.hide();
    }
  }

  incrementButton.addEventListener('click', () => {
    count += 1;
    countEl.textContent = String(count);
    syncMainButton();
  });

  if (!tg) {
    username.textContent = 'Telegram WebApp در این مرورگر در دسترس نیست.';
    renderMeta('env', 'browser-only');
    checkBackend();
    return;
  }

  tg.ready();
  tg.expand();

  applyUserInfo();
  renderMeta('platform', tg.platform || 'unknown');
  renderMeta('version', tg.version || 'unknown');
  renderMeta('colorScheme', tg.colorScheme || 'unknown');

  tg.onEvent('mainButtonClicked', () => {
    const payload = JSON.stringify({ count, timestamp: Date.now() });
    tg.sendData(payload);
  });

  syncMainButton();
  checkBackend();
})();
