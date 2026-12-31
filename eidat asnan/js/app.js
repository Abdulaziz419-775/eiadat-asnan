
document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.querySelector('.menu-toggle');
  const topNav = document.getElementById('topNav');
  const sideNav = document.getElementById('sideNav');
  const root = document.documentElement;

  if (menuBtn && topNav) {
    menuBtn.addEventListener('click', () => {
      const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!expanded));
      topNav.classList.toggle('open');
    });
  }

  // Apply demo settings
  const settingsForm = document.getElementById('settingsForm');
  if (settingsForm) {
    settingsForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const form = new FormData(settingsForm);
      const primary = form.get('primary');
      const sidebar = form.get('sidebar');
      if (primary) root.style.setProperty('--primary', primary);
      if (sidebar === 'on') {
        if (sideNav) sideNav.style.display = 'block';
        document.querySelector('.container').style.marginRight = '240px';
      } else {
        if (sideNav) sideNav.style.display = 'none';
        document.querySelector('.container').style.marginRight = '0';
      }
    });
  }

  // Appointment form (demo)
  const apForm = document.getElementById('appointmentForm');
  if (apForm) {
    apForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(apForm);
      const requiredFields = ['fullName','phone','service','date','time'];
      const ok = requiredFields.every(k => (fd.get(k) || '').toString().trim().length > 0);
      if (!ok) { alert('يرجى تعبئة الحقول المطلوبة'); return; }
      document.getElementById('successDialog').hidden = false;
    });
  }

  // Add patient form (demo)
  const addForm = document.getElementById('addPatientForm');
  if (addForm) {
    addForm.addEventListener('submit', (e) => {
      e.preventDefault();
      document.getElementById('savedDialog').hidden = false;
    });
  }

  // Dialog close buttons
  document.querySelectorAll('[data-close]').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.closest('.dialog').hidden = true;
    });
  });
});
