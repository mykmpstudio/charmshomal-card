/* ==========================================================================
   CHARM SHOMAL — Master Atelier Touch-First Motion Engine (v9, 60/120fps)
   1) Brand-Emerald Opening Splash
   2) Auto 4-Scene Subtle Leather Slideshow
   3) 3D Flippable Leather Plaque (Front / Compact Logo + "چرم شمال" + QR Back)
   4) Unified Flying-Map Branch Switcher + Pin Drop Bounce
   5) Swipeable 7-Photo Real Showroom & Product Gallery + Lightbox
   6) Dual-Emblem 3D 180° Flipping & Thumb-Draggable UNESCO / National Coins
   ========================================================================== */

(function () {
  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  function toFa(num) {
    return String(num).replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)]);
  }

  function haptic(ms) {
    if (navigator.vibrate) {
      try { navigator.vibrate(ms || 10); } catch (_) {}
    }
  }

  // Toast Feedback Helper (with bespoke check-circle SVG)
  let toastEl = null;
  let toastTimer = null;
  const CHECK_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#F4DDB3" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>';

  function showToast(message) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'cs-toast';
      toastEl.setAttribute('role', 'status');
      document.body.appendChild(toastEl);
    }
    toastEl.innerHTML = `${CHECK_SVG}<span>${message}</span>`;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  // --------------------------------------------------------------------------
  // 1. Opening Splash (~0.92s, tap to skip immediately)
  // --------------------------------------------------------------------------
  const splash = document.getElementById('brandSplash');
  let splashClosed = false;

  function dismissSplash() {
    if (splashClosed) return;
    splashClosed = true;
    document.body.classList.add('page-ready');
    if (splash) {
      splash.classList.add('is-leaving');
      setTimeout(() => splash.classList.add('is-gone'), 540);
    }
  }

  if (!splash || prefersReduced) {
    document.body.classList.add('page-ready');
    if (splash) splash.classList.add('is-gone');
  } else {
    splash.addEventListener('click', dismissSplash);
    setTimeout(dismissSplash, 920);
  }

  // --------------------------------------------------------------------------
  // 2. Fully Automatic 4-Scene Subtle Raw Leather Crossfade Slideshow
  // --------------------------------------------------------------------------
  const slides = Array.from(document.querySelectorAll('.cinema-slide'));
  if (slides.length > 1 && !prefersReduced) {
    let cur = 0;
    let timer = null;
    function nextSlide() {
      slides[cur].classList.remove('is-active');
      cur = (cur + 1) % slides.length;
      slides[cur].classList.add('is-active');
      timer = setTimeout(nextSlide, 5800);
    }
    timer = setTimeout(nextSlide, 5800);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) clearTimeout(timer);
      else timer = setTimeout(nextSlide, 4200);
    });
  }

  // --------------------------------------------------------------------------
  // 3. 3D 180° Flippable Leather Plaque (Front <-> Minimal Logo, Phone & Link)
  // --------------------------------------------------------------------------
  const plaqueFlipper = document.getElementById('plaqueFlipper');
  const flipToBack = document.getElementById('flipToBack');
  const flipToFront = document.getElementById('flipToFront');

  if (plaqueFlipper && flipToBack && flipToFront) {
    flipToBack.addEventListener('click', () => {
      haptic(12);
      plaqueFlipper.classList.add('is-flipped');
    });
    flipToFront.addEventListener('click', () => {
      haptic(10);
      plaqueFlipper.classList.remove('is-flipped');
    });
  }

  // --------------------------------------------------------------------------
  // 4. Unified Morphing Branch Switcher (Sliding Oak Pill + Map Flight + Pin Drop)
  // --------------------------------------------------------------------------
  const branches = {
    babol: {
      name: 'شعبه بابل',
      tag: 'طبقه اول',
      floatTitle: 'بابل • بازار مبل زرگرمحله',
      coords: '36.5466° N, 52.6797° E',
      addr: 'بابل، میدان ششم بهمن، بازار مبل زرگرمحله، طبقه اول، چرم شمال',
      gmap: 'https://maps.app.goo.gl/sEWLaVwtqs3wMwBx6',
      neshan: 'https://nshn.ir/?lat=36.5465929&lng=52.6797112',
      copyLabel: 'آدرس شعبه بابل کپی شد'
    },
    babolsar: {
      name: 'شعبه بابلسر',
      tag: 'دالان وست • پلاک ۱۲۸',
      floatTitle: 'بابلسر • مجتمع رویال مال',
      coords: '36.6927° N, 52.5908° E',
      addr: 'بابلسر، روبروی شهرک دریاکنار، مجتمع رویال مال، طبقه همکف، دالان وست، پلاک ۱۲۸، چرم شمال',
      gmap: 'https://maps.app.goo.gl/EWjDDawZHNKNghXu5',
      neshan: 'https://nshn.ir/?lat=36.6926708&lng=52.5907909',
      copyLabel: 'آدرس شعبه بابلسر کپی شد'
    }
  };

  const branchTrack = document.getElementById('branchTrack');
  const branchBtns = document.querySelectorAll('[data-branch-select]');
  const mapImgBabol = document.getElementById('mapImgBabol');
  const mapImgBabolsar = document.getElementById('mapImgBabolsar');
  const branchPin = document.getElementById('branchPin');
  const branchBody = document.getElementById('branchBody');
  const branchMapLink = document.getElementById('branchMapLink');
  const branchFloatTitle = document.getElementById('branchFloatTitle');
  const branchCoords = document.getElementById('branchCoords');
  const branchName = document.getElementById('branchName');
  const branchTag = document.getElementById('branchTag');
  const branchAddr = document.getElementById('branchAddr');
  const btnGmap = document.getElementById('btnGmap');
  const btnNeshan = document.getElementById('btnNeshan');
  const btnCopyAddr = document.getElementById('btnCopyAddr');

  const COPY_ICON_SVG = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2.5"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
  const COPIED_ICON_SVG = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';

  let activeBranch = 'babol';

  function selectBranch(key) {
    if (!branches[key] || key === activeBranch) return;
    activeBranch = key;
    const b = branches[key];
    haptic(10);

    if (branchTrack) branchTrack.setAttribute('data-active', key);
    branchBtns.forEach((btn) => {
      const match = btn.getAttribute('data-branch-select') === key;
      btn.classList.toggle('is-active', match);
      btn.setAttribute('aria-selected', match ? 'true' : 'false');
    });

    if (mapImgBabol && mapImgBabolsar) {
      mapImgBabol.classList.toggle('is-active', key === 'babol');
      mapImgBabolsar.classList.toggle('is-active', key === 'babolsar');
    }

    if (branchPin && !prefersReduced) {
      branchPin.classList.remove('is-dropping');
      void branchPin.offsetWidth;
      branchPin.classList.add('is-dropping');
      setTimeout(() => branchPin.classList.remove('is-dropping'), 600);
    }

    if (branchBody) branchBody.classList.add('is-swapping');
    setTimeout(() => {
      if (branchMapLink) branchMapLink.href = b.gmap;
      if (branchFloatTitle) branchFloatTitle.textContent = b.floatTitle;
      if (branchCoords) branchCoords.textContent = b.coords;
      if (branchName) branchName.textContent = b.name;
      if (branchTag) branchTag.textContent = b.tag;
      if (branchAddr) branchAddr.textContent = b.addr;
      if (btnGmap) btnGmap.href = b.gmap;
      if (btnNeshan) btnNeshan.href = b.neshan;
      if (btnCopyAddr) {
        btnCopyAddr.setAttribute('data-copy', b.addr);
        btnCopyAddr.setAttribute('data-copy-label', b.copyLabel);
        btnCopyAddr.classList.remove('copied');
        btnCopyAddr.innerHTML = `${COPY_ICON_SVG}<span class="copy-txt">کپی آدرس</span>`;
      }
      if (branchBody) branchBody.classList.remove('is-swapping');
    }, 150);
  }

  branchBtns.forEach((btn) => {
    btn.addEventListener('click', () => selectBranch(btn.getAttribute('data-branch-select')));
  });

  // --------------------------------------------------------------------------
  // 5. Swipeable 7-Photo Real Showroom & Product Gallery + Zoom Lightbox
  // --------------------------------------------------------------------------
  const galleryViewport = document.getElementById('galleryViewport');
  const galleryTrack = document.getElementById('galleryTrack');
  const gallerySlides = Array.from(document.querySelectorAll('.gallery-slide'));
  const galleryDots = Array.from(document.querySelectorAll('[data-slide-to]'));
  const galleryCounter = document.getElementById('galleryCounter');
  const galleryPrev = document.getElementById('galleryPrev');
  const galleryNext = document.getElementById('galleryNext');
  const galleryZoomBtn = document.getElementById('galleryZoomBtn');

  const lbBackdrop = document.getElementById('galleryLightbox');
  const lbImg = document.getElementById('lbImg');
  const lbCaption = document.getElementById('lbCaption');
  const lbCounter = document.getElementById('lbCounter');
  const lbClose = document.getElementById('lbClose');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');

  let gIndex = 0;
  const gTotal = gallerySlides.length;
  let gAutoTimer = null;

  function syncLightbox() {
    if (!lbImg || !gallerySlides[gIndex]) return;
    const imgEl = gallerySlides[gIndex].querySelector('img');
    const cap = gallerySlides[gIndex].getAttribute('data-caption') || '';
    if (imgEl) lbImg.src = imgEl.getAttribute('src');
    if (lbCaption) lbCaption.textContent = cap;
    if (lbCounter) lbCounter.textContent = `${toFa(gIndex + 1)} از ${toFa(gTotal)}`;
  }

  function goToSlide(idx, userAction) {
    if (!galleryTrack || gTotal === 0) return;
    gIndex = ((idx % gTotal) + gTotal) % gTotal;
    galleryTrack.classList.remove('is-dragging');
    galleryTrack.style.transform = `translate3d(-${gIndex * 100}%, 0, 0)`;

    galleryDots.forEach((dot, i) => dot.classList.toggle('is-active', i === gIndex));
    if (galleryCounter) galleryCounter.textContent = `${toFa(gIndex + 1)} از ${toFa(gTotal)}`;

    if (lbBackdrop && lbBackdrop.classList.contains('is-open')) {
      syncLightbox();
    }

    if (userAction) {
      haptic(8);
      scheduleGalleryAuto(8500);
    }
  }

  function scheduleGalleryAuto(delay) {
    clearTimeout(gAutoTimer);
    if (prefersReduced || gTotal <= 1) return;
    gAutoTimer = setTimeout(() => {
      if (!document.hidden && (!lbBackdrop || !lbBackdrop.classList.contains('is-open'))) {
        goToSlide(gIndex + 1, false);
      }
      scheduleGalleryAuto(4800);
    }, delay);
  }

  if (galleryTrack && gTotal > 0) {
    scheduleGalleryAuto(4800);

    if (galleryPrev) galleryPrev.addEventListener('click', () => goToSlide(gIndex - 1, true));
    if (galleryNext) galleryNext.addEventListener('click', () => goToSlide(gIndex + 1, true));

    galleryDots.forEach((dot) => {
      dot.addEventListener('click', () => {
        goToSlide(Number(dot.getAttribute('data-slide-to')), true);
      });
    });

    // Responsive Touch Swipe Gesture on Gallery Stage
    if (galleryViewport) {
      let startX = 0;
      let startY = 0;
      let deltaX = 0;
      let tracking = false;
      let lockedHoriz = false;

      galleryViewport.addEventListener('touchstart', (e) => {
        if (e.target.closest('button') || e.touches.length !== 1) return;
        tracking = true;
        lockedHoriz = false;
        deltaX = 0;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        clearTimeout(gAutoTimer);
      }, { passive: true });

      galleryViewport.addEventListener('touchmove', (e) => {
        if (!tracking || e.touches.length !== 1) return;
        const dx = e.touches[0].clientX - startX;
        const dy = e.touches[0].clientY - startY;
        if (!lockedHoriz && Math.abs(dx) > 8) {
          if (Math.abs(dx) > Math.abs(dy)) {
            lockedHoriz = true;
            galleryTrack.classList.add('is-dragging');
          } else {
            tracking = false;
            return;
          }
        }
        if (lockedHoriz) {
          deltaX = dx;
          const pct = (dx / galleryViewport.clientWidth) * 100;
          galleryTrack.style.transform = `translate3d(${-(gIndex * 100) + pct}%, 0, 0)`;
        }
      }, { passive: true });

      function endTouch() {
        if (!tracking) return;
        tracking = false;
        if (lockedHoriz && Math.abs(deltaX) > 42) {
          if (deltaX < 0) goToSlide(gIndex + 1, true);
          else goToSlide(gIndex - 1, true);
        } else {
          goToSlide(gIndex, false);
          scheduleGalleryAuto(6000);
        }
      }

      galleryViewport.addEventListener('touchend', endTouch, { passive: true });
      galleryViewport.addEventListener('touchcancel', endTouch, { passive: true });
    }
  }

  function openLightbox() {
    if (!lbBackdrop) return;
    haptic(10);
    clearTimeout(gAutoTimer);
    syncLightbox();
    lbBackdrop.classList.add('is-open');
    lbBackdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }

  function closeLightbox() {
    if (!lbBackdrop) return;
    lbBackdrop.classList.remove('is-open');
    lbBackdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    scheduleGalleryAuto(5000);
  }

  if (galleryZoomBtn) galleryZoomBtn.addEventListener('click', openLightbox);
  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', () => goToSlide(gIndex - 1, true));
  if (lbNext) lbNext.addEventListener('click', () => goToSlide(gIndex + 1, true));
  if (lbBackdrop) {
    lbBackdrop.addEventListener('click', (e) => {
      if (e.target === lbBackdrop) closeLightbox();
    });
  }

  // --------------------------------------------------------------------------
  // 6. Dual-Emblem 3D 180° Flipping & Thumb-Draggable Gold/Bronze Coins Modal
  // --------------------------------------------------------------------------
  const sealData = {
    unesco: {
      en: 'UNESCO SEAL OF EXCELLENCE',
      title: 'دارنده مهر اصالت صنایع دستی یونسکو',
      desc: 'نشان بین‌المللی اصالت، خلاقیت و کیفیت ممتاز در تولید آثار چرم دست‌دوز؛ اعطاشده به شرکت صنایع دستدوز چرم شمال ایرانیان بر پایه استانداردهای جهانی یونسکو.'
    },
    national: {
      en: 'NATIONAL HANDICRAFTS EXCELLENCE',
      title: 'دارنده گواهینامه ملی مرغوبیت و برتری صنایع دستی',
      desc: 'تاییدیه رسمی برتری کیفیت در انتخاب چرم طبیعی، استحکام دوخت دست‌دوز و مهارت تولید؛ همراه با مجوز رسمی تولید از سازمان میراث فرهنگی و صنایع دستی.'
    }
  };

  const sealModal = document.getElementById('sealModal');
  const sealClose = document.getElementById('sealClose');
  const sealCopy = document.getElementById('sealCopy');
  const sealEn = document.getElementById('sealEn');
  const sealTitle = document.getElementById('sealTitle');
  const sealDesc = document.getElementById('sealDesc');
  const sealTabs = document.querySelectorAll('[data-seal-tab]');
  const coinRotator = document.getElementById('coinRotator');

  let currentSeal = 'unesco';
  let baseRotY = 0;

  function setSealView(key, animateText) {
    currentSeal = key === 'national' ? 'national' : 'unesco';
    baseRotY = currentSeal === 'national' ? 180 : 0;
    const item = sealData[currentSeal];

    sealTabs.forEach((tab) => {
      tab.classList.toggle('active', tab.getAttribute('data-seal-tab') === currentSeal);
    });

    if (coinRotator) {
      coinRotator.style.transition = 'transform 0.78s cubic-bezier(0.22, 1, 0.36, 1)';
      coinRotator.style.transform = `rotateY(${baseRotY}deg) rotateX(0deg)`;
    }

    const applyText = () => {
      if (sealEn) sealEn.textContent = item.en;
      if (sealTitle) sealTitle.textContent = item.title;
      if (sealDesc) sealDesc.textContent = item.desc;
      if (sealCopy) sealCopy.classList.remove('is-swapping');
    };

    if (animateText && sealCopy) {
      sealCopy.classList.add('is-swapping');
      setTimeout(applyText, 160);
    } else {
      applyText();
    }
  }

  function openSeal(key) {
    if (!sealModal) return;
    haptic(12);
    setSealView(key, false);
    sealModal.classList.add('is-open');
    sealModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }

  function closeSeal() {
    if (!sealModal) return;
    sealModal.classList.remove('is-open');
    sealModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  document.querySelectorAll('[data-open-seal]').forEach((btn) => {
    btn.addEventListener('click', () => openSeal(btn.getAttribute('data-open-seal')));
  });

  sealTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetKey = tab.getAttribute('data-seal-tab');
      if (targetKey === currentSeal) return;
      haptic(12);
      setSealView(targetKey, true);
    });
  });

  if (sealClose) sealClose.addEventListener('click', closeSeal);
  if (sealModal) {
    sealModal.addEventListener('click', (e) => {
      if (e.target === sealModal) closeSeal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeSeal();
      closeLightbox();
    }
  });

  // Thumb-Draggable 3D Spin on BOTH faces of the Coin!
  if (coinRotator && !prefersReduced) {
    let dragging = false;
    let dragX = 0;
    let dragY = 0;
    let lastX = 0;
    let lastY = 0;

    coinRotator.addEventListener('pointerdown', (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      dragX = 0;
      dragY = 0;
      coinRotator.style.transition = 'none';
      coinRotator.setPointerCapture(e.pointerId);
      haptic(8);
    });

    coinRotator.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      dragY = Math.max(-55, Math.min(55, dragY + dx * 0.65));
      dragX = Math.max(-36, Math.min(36, dragX - dy * 0.55));
      coinRotator.style.transform = `rotateY(${(baseRotY + dragY).toFixed(1)}deg) rotateX(${dragX.toFixed(1)}deg) scale(1.05)`;
    });

    function releaseCoin() {
      if (!dragging) return;
      dragging = false;
      coinRotator.style.transition = 'transform 0.58s cubic-bezier(0.22, 1, 0.36, 1)';
      coinRotator.style.transform = `rotateY(${baseRotY}deg) rotateX(0deg)`;
    }

    coinRotator.addEventListener('pointerup', releaseCoin);
    coinRotator.addEventListener('pointercancel', releaseCoin);
  }

  // --------------------------------------------------------------------------
  // 7. Guaranteed Touch-Press Spring + Golden Liquid Ripple + Copy Address
  // --------------------------------------------------------------------------
  document.addEventListener('pointerdown', (e) => {
    const fxEl = e.target.closest('.touch-fx');
    if (fxEl) {
      fxEl.classList.add('is-pressed');
      clearTimeout(fxEl._pressTimer);
      fxEl._pressTimer = setTimeout(() => fxEl.classList.remove('is-pressed'), 180);
    }

    if (!prefersReduced) {
      const target = e.target.closest('.ripple-btn');
      if (target) {
        const rect = target.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height) * 1.45;
        const ripple = document.createElement('span');
        ripple.className = 'cs-ripple';
        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;
        ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
        ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
        target.appendChild(ripple);
        setTimeout(() => ripple.remove(), 550);
      }
    }
  }, { passive: true });

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    const text = btn.getAttribute('data-copy');
    const label = btn.getAttribute('data-copy-label') || 'کپی شد';

    const finishCopy = () => {
      haptic(14);
      showToast(label);
      btn.classList.add('copied');
      btn.innerHTML = `${COPIED_ICON_SVG}<span class="copy-txt">کپی شد</span>`;
      clearTimeout(btn._copyTimer);
      btn._copyTimer = setTimeout(() => {
        btn.classList.remove('copied');
        btn.innerHTML = `${COPY_ICON_SVG}<span class="copy-txt">کپی آدرس</span>`;
      }, 1800);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(finishCopy).catch(finishCopy);
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      finishCopy();
    }
  });
})();
