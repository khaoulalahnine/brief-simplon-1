document.addEventListener('DOMContentLoaded', () => {
  const notifs = document.querySelectorAll('.notif-card');
  const prevBtn = document.querySelector('.notif-btn.prev');
  const nextBtn = document.querySelector('.notif-btn.next');

  let currentIndex = 0;

  function showNotif(index) {
    notifs.forEach((n, i) => {
      n.classList.remove('active');
      n.style.display = 'none';  // إخفاء الكل
    });
    const current = notifs[index];
    current.classList.add('active');
    current.style.display = 'block'; // إظهار الحالي
  }

  prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + notifs.length) % notifs.length;
    showNotif(currentIndex);
  });

  nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % notifs.length;
    showNotif(currentIndex);
  });

  // تشغيل تلقائي كل 5 ثواني
  setInterval(() => {
    currentIndex = (currentIndex + 1) % notifs.length;
    showNotif(currentIndex);
  }, 5000);

  // إظهار أول notification عند التحميل
  showNotif(currentIndex);
});





