// js/cat.js — Кот Луни (спрайт) + перетаскивание + масштабирование + реплики
(function () {
  const PHRASES = [
    'Привет! Я кот Луни 🐱',
    'Выбирай класс — полетели! 🚀',
    'Крутые глаголы — это суперсила! ⚡',
    'Давай учить буквы? 🔤',
    'Ты справишься! 💪',
    'Мяу! Пять минут в день — и ты молодец! ⏰',
    'Меня можно перетащить и увеличить! 🐾'
  ];

  const IMG_CANDIDATES = [
    'assets/lunni.png', 'assets/lunni.PNG', 'assets/Lunni.png',
    'img/lunni.png', 'images/lunni.png', 'lunni.png', 'lunni.PNG',
    'assets/lunni.jpg', 'assets/lunni.webp', 'assets/cat.png', 'assets/cat.webp'
  ];

  document.addEventListener('DOMContentLoaded', () => {
    const box = document.getElementById('mascot');
    if (!box) return;

    // Создаем обертку для анимации покачивания, чтобы она не мешала перетаскиванию
    const inner = document.createElement('div');
    inner.className = 'mascot__inner';

    const img = document.createElement('img');
    img.className = 'mascot__img';
    img.alt = 'Кот Луни';

    const hitbox = document.createElement('div');
    hitbox.className = 'mascot__hitbox';

    const bubble = document.createElement('div');
    bubble.className = 'mascot__bubble';
    bubble.setAttribute('role', 'status');
    bubble.setAttribute('aria-live', 'polite');

    inner.appendChild(img);
    inner.appendChild(hitbox);
    inner.appendChild(bubble);
    box.innerHTML = '';
    box.appendChild(inner);

    // Загрузка картинки (с fallback)
    let pathIdx = 0;
    let shownFallback = false;
    const showFallback = () => {
      if (shownFallback) return;
      shownFallback = true;
      img.style.display = 'none';
      const fb = document.createElement('div');
      fb.className = 'mascot__fallback';
      fb.textContent = '🐱';
      inner.insertBefore(fb, hitbox);
    };
    const tryNext = () => {
      if (pathIdx >= IMG_CANDIDATES.length) return showFallback();
      img.src = IMG_CANDIDATES[pathIdx++];
    };
    img.addEventListener('load', () => console.log('🦉 Lunni загружен:', img.src));
    img.addEventListener('error', tryNext);
    tryNext();

    // Реплики
    let i = -1;
    let hideTimer = null;
    const speak = () => {
      i = (i + 1) % PHRASES.length;
      const text = PHRASES[i];
      bubble.textContent = text;
      bubble.classList.add('is-visible');
      box.title = text;
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => bubble.classList.remove('is-visible'), 3500);
    };

    // === ПЕРЕТАСКИВАНИЕ И ЗУМ ===
    let currentX = 0, currentY = 0, currentScale = 1;
    
    // Восстанавливаем сохраненную позицию и зум при загрузке
    try {
      const saved = JSON.parse(localStorage.getItem('lunnglish.mascotState') || '{}');
      if (saved.x !== undefined) currentX = saved.x;
      if (saved.y !== undefined) currentY = saved.y;
      if (saved.scale !== undefined) currentScale = saved.scale;
    } catch (e) {}

    function applyTransform() {
      box.style.setProperty('--tx', currentX + 'px');
      box.style.setProperty('--ty', currentY + 'px');
      box.style.setProperty('--scale', currentScale);
    }
    function saveState() {
      localStorage.setItem('lunnglish.mascotState', JSON.stringify({
        x: currentX, y: currentY, scale: currentScale
      }));
    }
    applyTransform();

    let activePointers = new Map();
    let initialPinchDist = 0;
    let initialScale = 1;
    let isDragging = false;
    let startX, startY;
    let pointerStartX, pointerStartY;
    let dragDistance = 0;

    hitbox.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      hitbox.setPointerCapture(e.pointerId);
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (activePointers.size === 1) {
        isDragging = true;
        dragDistance = 0;
        pointerStartX = e.clientX;
        pointerStartY = e.clientY;
        startX = e.clientX - currentX;
        startY = e.clientY - currentY;
        box.style.transition = 'none'; // Отключаем плавность при перетаскивании
      } else if (activePointers.size === 2) {
        isDragging = false;
        const pts = Array.from(activePointers.values());
        initialPinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        initialScale = currentScale;
      }
    });

    hitbox.addEventListener('pointermove', (e) => {
      if (!activePointers.has(e.pointerId)) return;
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (activePointers.size === 2) {
        // Пинч-зум (два пальца)
        const pts = Array.from(activePointers.values());
        const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        if (initialPinchDist > 0) {
          const factor = dist / initialPinchDist;
          currentScale = Math.max(0.5, Math.min(initialScale * factor, 2.5)); // От 0.5x до 2.5x
          applyTransform();
        }
      } else if (isDragging) {
        // Перетаскивание
        const nx = e.clientX - startX;
        const ny = e.clientY - startY;
        dragDistance = Math.hypot(e.clientX - pointerStartX, e.clientY - pointerStartY);
        currentX = nx;
        currentY = ny;
        applyTransform();
      }
    });

    const endPointer = (e) => {
      if (!activePointers.has(e.pointerId)) return;
      activePointers.delete(e.pointerId);
      
      if (activePointers.size === 0) {
        isDragging = false;
        box.style.transition = 'transform 0.2s ease';
        saveState();
      } else if (activePointers.size === 1) {
        const remaining = Array.from(activePointers.values())[0];
        startX = remaining.x - currentX;
        startY = remaining.y - currentY;
        pointerStartX = remaining.x;
        pointerStartY = remaining.y;
        isDragging = true;
      }
    };
    hitbox.addEventListener('pointerup', endPointer);
    hitbox.addEventListener('pointercancel', endPointer);

    // Зум колесиком мыши на ПК
    box.addEventListener('wheel', (e) => {
      if (e.target.closest('.mascot__hitbox')) {
        e.preventDefault();
        const zoomSens = 0.0015;
        currentScale = Math.max(0.5, Math.min(currentScale - e.deltaY * zoomSens, 2.5));
        applyTransform();
        saveState();
      }
    }, { passive: false });

    // Клик (реплики) если не было перетаскивания
    hitbox.addEventListener('click', (e) => {
      if (dragDistance < 10) {
        speak();
        box.dispatchEvent(new Event('boop'));
      }
    });

    setTimeout(speak, 800);
  });
})();