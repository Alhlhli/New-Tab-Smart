// The extension links here. Only a top-level web page can ask to install itself.
(() => {
  if (window.top !== window || IS_ANDROID_APK || !/^https?:$/.test(location.protocol)) return;

  const standalone = matchMedia('(display-mode: standalone), (display-mode: fullscreen), (display-mode: minimal-ui)');
  const controls = [$('installMobile'), $('guideInstall'), $('installApp')];
  const help = $('installHelp');
  const installedKey = 'tv_app_installed';
  let installed = store.get(installedKey) === '1';
  let promptEvent;
  let busy = false;

  function update() {
    const hidden = installed || standalone.matches || navigator.standalone === true;
    for (const control of controls) control.hidden = hidden;
    if (hidden && help.open) help.close();
  }

  function instructions() {
    $('installSteps').textContent = tr(appleMobile
      ? 'افتح اللوحة في Safari، واضغط على مشاركة، ثم «إضافة إلى الشاشة الرئيسية». فعّل «فتح كتطبيق ويب» إن ظهر، ثم اضغط «إضافة».'
      : 'من قائمة المتصفح اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية». إذا لم يظهر الخيار، افتح اللوحة في Chrome أو Edge.');
    if (!help.open) help.showModal();
  }

  async function install(event) {
    event.preventDefault();
    if (busy || installed) return;
    busy = true;
    try {
      if (appleMobile) {
        instructions();
      } else if (promptEvent) {
        const request = promptEvent;
        promptEvent = null;
        await request.prompt();
        await request.userChoice;
      } else if (typeof navigator.install === 'function') {
        await navigator.install();
      } else {
        instructions();
      }
    } catch (error) {
      if (error.name !== 'AbortError') instructions();
    } finally {
      busy = false;
    }
  }

  for (const control of controls) control.addEventListener('click', install);
  standalone.addEventListener('change', update);
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    if (appleMobile) return;
    promptEvent = event;
    if (installed) store.remove(installedKey);
    installed = false;
    update();
  });
  window.addEventListener('appinstalled', () => {
    promptEvent = null;
    installed = true;
    store.set(installedKey, '1');
    update();
  });
  update();

  if (window.isSecureContext && 'serviceWorker' in navigator && document.querySelector('meta[name=application-version]')) {
    navigator.serviceWorker.register('./web-worker.js').catch(error => {
      console.warn('[New Tab Smart] Offline mode unavailable', error);
    });
  }
})();
