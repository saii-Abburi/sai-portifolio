(() => {
  const WALK_SPEED = 180; // px/sec
  const FLY_SPEED = 210;  // px/sec for Charizard
  const STOP_RADIUS = 52; // px away from cursor

  const CHARIZARD_FRAMES = {
    idle: [{ r: 0, c: 0 }, { r: 0, c: 1 }, { r: 0, c: 2 }, { r: 0, c: 3 }],
    walk: [{ r: 1, c: 0 }, { r: 1, c: 1 }, { r: 1, c: 2 }, { r: 1, c: 3 }, { r: 1, c: 4 }, { r: 1, c: 5 }],
    move1: [{ r: 2, c: 0 }, { r: 2, c: 1 }, { r: 2, c: 2 }, { r: 2, c: 2 }, { r: 3, c: 0 }, { r: 3, c: 0 }, { r: 3, c: 1 }],
    move2: [{ r: 4, c: 0 }, { r: 4, c: 1 }, { r: 4, c: 2 }, { r: 4, c: 3 }, { r: 4, c: 4 }, { r: 4, c: 5 }],
    move3: [{ r: 2, c: 3 }, { r: 2, c: 4 }, { r: 2, c: 5 }],
    sleep: [{ r: 5, c: 2 }, { r: 5, c: 3 }]
  };

  const JIRAIYA_FRAMES = {
    idle: [{ r: 0, c: 6 }, { r: 0, c: 7 }, { r: 0, c: 8 }, { r: 0, c: 9 }],
    walk: [{ r: 1, c: 6 }, { r: 1, c: 7 }, { r: 1, c: 8 }, { r: 1, c: 9 }, { r: 1, c: 10 }, { r: 1, c: 11 }],
    move1: [{ r: 2, c: 6 }, { r: 2, c: 7 }, { r: 2, c: 8 }, { r: 3, c: 8 }, { r: 3, c: 9 }, { r: 3, c: 10 }, { r: 3, c: 11 }],
    move2: [{ r: 4, c: 6 }, { r: 4, c: 7 }, { r: 4, c: 8 }, { r: 4, c: 8 }, { r: 4, c: 9 }, { r: 4, c: 9 }],
    move3: [{ r: 0, c: 7 }, { r: 1, c: 8 }, { r: 0, c: 10 }],
    sleep: [{ r: 5, c: 7 }, { r: 5, c: 8 }]
  };

  const CHARACTER_MOVES = {
    charizard: {
      label: 'CHARIZARD',
      thumb: '🐉',
      moves: [
        { key: '1', icon: '🔥', title: 'Flamethrower', anim: 'move1', hasJump: false },
        { key: '2', icon: '🪽', title: 'Wing Gust / Ground Roar', anim: 'move2', hasJump: false },
        { key: '3', icon: '⚡', title: 'Sky Jump', anim: 'move3', hasJump: true },
        { key: 'S', icon: '⏸️', title: 'Stop / Follow', anim: 'sleep', hasJump: false }
      ]
    },
    jiraiya: {
      label: 'JIRAIYA',
      thumb: '🐸',
      moves: [
        { key: '1', icon: '🌀', title: 'Rasengan', anim: 'move1', hasJump: false },
        { key: '2', icon: '🐸', title: 'Toad & Scroll Summon', anim: 'move2', hasJump: false },
        { key: '3', icon: '💨', title: 'Shinobi Flip', anim: 'move3', hasJump: true },
        { key: 'S', icon: '⏸️', title: 'Stop / Follow', anim: 'sleep', hasJump: false }
      ]
    },
    dog: {
      label: 'DOG',
      thumb: '🐶',
      moves: [
        { key: '1', icon: '🦴', title: 'Bark / Sit', anim: 'idle', hasJump: false },
        { key: '2', icon: '🔄', title: 'Backflip', anim: 'flip', hasJump: true },
        { key: '3', icon: '🐾', title: 'Dash', anim: 'dash', hasJump: false },
        { key: 'S', icon: '⏸️', title: 'Stop / Follow', anim: 'sleep', hasJump: false }
      ]
    },
    cat: {
      label: 'CAT',
      thumb: '🐱',
      moves: [
        { key: '1', icon: '🐟', title: 'High Pounce', anim: 'jump', hasJump: true },
        { key: '2', icon: '✨', title: 'Paw Swipe', anim: 'dash', hasJump: false },
        { key: '3', icon: '💫', title: 'Spin', anim: 'spin', hasJump: false },
        { key: 'S', icon: '⏸️', title: 'Stop / Follow', anim: 'sleep', hasJump: false }
      ]
    }
  };

  const PIXEL_SVGS = {
    dog: `<svg viewBox="0 0 16 16" width="72" height="72" shape-rendering="crispEdges" class="pet-pixel-svg" aria-hidden="true"><rect x="4" y="8" width="7" height="4" fill="#F59E0B"/><rect x="3" y="7" width="1" height="2" fill="#D97706"/><rect x="2" y="6" width="1" height="1" fill="#D97706"/><rect x="9" y="8" width="1" height="4" fill="#FF7BAC"/><rect x="9" y="4" width="4" height="4" fill="#F59E0B"/><rect x="9" y="3" width="2" height="2" fill="#92400E"/><rect x="11" y="5" width="1" height="1" fill="#111111"/><rect x="13" y="6" width="1" height="1" fill="#111111"/><rect x="4" y="12" width="2" height="2" fill="#F59E0B"/><rect x="9" y="12" width="2" height="2" fill="#F59E0B"/></svg>`,
    cat: `<svg viewBox="0 0 16 16" width="72" height="72" shape-rendering="crispEdges" class="pet-pixel-svg" aria-hidden="true"><rect x="4" y="8" width="7" height="4" fill="#111111"/><rect x="6" y="9" width="3" height="2" fill="#FF7A00"/><rect x="2" y="6" width="2" height="3" fill="#111111"/><rect x="9" y="4" width="4" height="4" fill="#111111"/><rect x="9" y="2" width="1" height="2" fill="#FF7A00"/><rect x="12" y="2" width="1" height="2" fill="#111111"/><rect x="10" y="5" width="1" height="1" fill="#B8F228"/><rect x="12" y="5" width="1" height="1" fill="#B8F228"/><rect x="4" y="12" width="2" height="2" fill="#111111"/><rect x="9" y="12" width="2" height="2" fill="#FF7A00"/></svg>`
  };

  // Offscreen sprite sheet processor
  const sheetState = {
    loaded: false,
    canvas: document.createElement('canvas'),
    frameWidth: 0,
    frameHeight: 0
  };

  const img = new Image();
  img.src = 'spritesheet.jpg';
  img.onload = () => {
    const offscreen = sheetState.canvas;
    offscreen.width = img.width;
    offscreen.height = img.height;
    const octx = offscreen.getContext('2d', { willReadFrequently: true });
    octx.drawImage(img, 0, 0);

    const imageData = octx.getImageData(0, 0, offscreen.width, offscreen.height);
    const data = imageData.data;
    for (let i = 0; i < data.length; i += 4) {
      if (data[i] < 18 && data[i + 1] < 18 && data[i + 2] < 18) {
        data[i + 3] = 0;
      }
    }
    octx.putImageData(imageData, 0, 0);

    sheetState.frameWidth = Math.floor(img.width / 12);
    sheetState.frameHeight = Math.floor(img.height / 6);
    sheetState.loaded = true;
  };

  // Overlay & 140x140 unclipped stage
  const overlay = document.createElement('div');
  overlay.className = 'pet-overlay';
  overlay.setAttribute('aria-hidden', 'true');

  const petWrap = document.createElement('div');
  petWrap.className = 'pet-companion state-idle';
  petWrap.id = 'petCompanion';

  const petCanvas = document.createElement('canvas');
  petCanvas.width = 140;
  petCanvas.height = 140;
  petCanvas.className = 'pet-canvas';

  const petSvgHolder = document.createElement('div');
  petSvgHolder.className = 'pet-svg-holder';
  petSvgHolder.style.display = 'none';

  const petHitbox = document.createElement('div');
  petHitbox.className = 'pet-hitbox';
  petHitbox.title = 'Click for Moves & Keybinds';
  petHitbox.setAttribute('role', 'button');
  petHitbox.setAttribute('aria-label', 'Open companion icon action bar');

  const sleepBadge = document.createElement('div');
  sleepBadge.className = 'pet-sleep-badge';
  sleepBadge.textContent = 'Zzz...';

  const iconBar = document.createElement('div');
  iconBar.className = 'pet-icon-bar';
  iconBar.id = 'petIconBar';

  const switcherPopover = document.createElement('div');
  switcherPopover.className = 'pet-switcher-popover';
  switcherPopover.id = 'petSwitcherPopover';
  switcherPopover.setAttribute('role', 'menu');

  petWrap.appendChild(petCanvas);
  petWrap.appendChild(petSvgHolder);
  petWrap.appendChild(petHitbox);
  petWrap.appendChild(sleepBadge);
  overlay.appendChild(petWrap);
  overlay.appendChild(iconBar);
  overlay.appendChild(switcherPopover);
  document.body.appendChild(overlay);

  const pctx = petCanvas.getContext('2d');
  pctx.imageSmoothingEnabled = false;

  const state = {
    character: 'jiraiya',
    enabled: true,
    x: window.innerWidth * 0.25,
    y: window.innerHeight * 0.72,
    targetX: window.innerWidth * 0.25,
    targetY: window.innerHeight * 0.72,
    facingRight: false,
    sleeping: false,
    menuOpen: false,
    switcherOpen: false,
    animState: 'idle',
    frameIndex: 0,
    frameTimer: 0,
    lastTime: performance.now(),
    jumpOffset: 0,
    dashOffsetX: 0,
    isActing: false,
    activeMove: null,
    activeHasJump: false,
    actionElapsed: 0,
    actionDuration: 900
  };

  function setAnimState(newState) {
    if (state.animState !== newState) {
      state.animState = newState;
      state.frameIndex = 0;
      state.frameTimer = 0;
      petWrap.classList.remove('state-idle', 'state-walk', 'state-attack', 'state-sleep');
      petWrap.classList.add(`state-${newState}`);
    }
  }

  function flashHudKey(keyLabel) {
    const flashEl = document.getElementById('hudKeyFlash');
    if (!flashEl) return;
    clearTimeout(state.flashTimeout);
    flashEl.textContent = `[${keyLabel}]`;
    flashEl.classList.add('is-visible');
    state.flashTimeout = setTimeout(() => {
      flashEl.classList.remove('is-visible');
    }, 700);
  }

  function highlightIconButton(keyUpper) {
    const btn = iconBar.querySelector(`.icon-action-btn[data-key="${keyUpper}"]`);
    if (!btn) return;
    btn.classList.add('is-triggered');
    setTimeout(() => btn.classList.remove('is-triggered'), 350);
  }

  function toggleSleep() {
    state.sleeping = !state.sleeping;
    sleepBadge.classList.toggle('is-visible', state.sleeping);
    setAnimState(state.sleeping ? 'sleep' : 'idle');

    const stopBtn = document.getElementById('hudStopBtn');
    if (stopBtn) {
      stopBtn.textContent = state.sleeping ? '▶' : '⏸';
    }
    if (state.menuOpen) renderIconBar();
  }

  function renderIconBar() {
    const config = CHARACTER_MOVES[state.character];
    if (!config) return;
    iconBar.innerHTML = config.moves
      .map((m) => {
        const icon = m.key === 'S' ? (state.sleeping ? '▶️' : '⏸️') : m.icon;
        return `
          <button class="icon-action-btn" data-key="${m.key}" title="${m.title} (${m.key})" aria-label="${m.title} (Key ${m.key})">
            <span class="icon-glyph">${icon}</span>
            <span class="icon-key-badge">${m.key}</span>
          </button>
        `;
      })
      .join('');

    const barW = 204;
    const barH = 60;
    let left = state.x - barW / 2;
    let top = state.y + 46;
    if (left + barW > window.innerWidth - 12) left = window.innerWidth - barW - 12;
    if (left < 12) left = 12;
    if (top + barH > window.innerHeight - 12) top = state.y - 104;
    if (top < 72) top = 72;

    iconBar.style.left = `${left}px`;
    iconBar.style.top = `${top}px`;
  }

  function openIconBar(open) {
    state.menuOpen = open;
    if (open) {
      renderIconBar();
      iconBar.classList.add('is-open');
    } else {
      iconBar.classList.remove('is-open');
    }
  }

  function executeMoveByKey(keyUpper) {
    if (!state.enabled) return;
    const config = CHARACTER_MOVES[state.character];
    if (!config) return;
    const move = config.moves.find((m) => m.key === keyUpper);
    if (!move) return;

    flashHudKey(move.key);
    highlightIconButton(move.key);

    if (move.anim === 'sleep') {
      toggleSleep();
      return;
    }

    if (state.sleeping) toggleSleep();
    openIconBar(false);

    state.isActing = true;
    state.activeMove = move.anim;
    state.activeHasJump = Boolean(move.hasJump);
    state.actionElapsed = 0;

    if (state.character === 'charizard' || state.character === 'jiraiya') {
      const frameMap = state.character === 'charizard' ? CHARIZARD_FRAMES : JIRAIYA_FRAMES;
      const framesLen = (frameMap[move.anim] || frameMap.idle).length;
      state.actionDuration = (framesLen - 1) * 150 + 350;
      setAnimState(move.anim);
    } else {
      state.actionDuration = 900;
      setAnimState('walk');
      if (move.anim === 'spin' || move.anim === 'flip') {
        petWrap.classList.add('is-spinning');
      }
    }
  }

  function openSwitcher(open) {
    state.switcherOpen = open;
    if (!open) {
      switcherPopover.classList.remove('is-open');
      return;
    }
    openIconBar(false);
    const items = [
      { id: 'jiraiya', icon: '🐸', name: 'Jiraiya' },
      { id: 'charizard', icon: '🐉', name: 'Charizard' },
      { id: 'dog', icon: '🐶', name: 'Dog' },
      { id: 'cat', icon: '🐱', name: 'Cat' },
      { id: 'off', icon: '🚫', name: 'Hide' }
    ];
    switcherPopover.innerHTML = items
      .map(
        (it) => `
      <button class="switcher-item ${state.character === it.id ? 'is-active' : ''}" data-char="${it.id}" role="menuitem">
        <span class="switcher-icon">${it.icon}</span>
        <span>${it.name}</span>
      </button>
    `
      )
      .join('');

    const popW = 160;
    const popH = 210;
    let left = state.x + 48;
    let top = state.y - 60;
    if (left + popW > window.innerWidth - 12) left = state.x - popW - 48;
    if (left < 12) left = 12;
    if (top < 72) top = 72;
    if (top + popH > window.innerHeight - 12) top = window.innerHeight - popH - 12;

    switcherPopover.style.left = `${left}px`;
    switcherPopover.style.top = `${top}px`;
    switcherPopover.classList.add('is-open');
  }

  function setCharacter(charName) {
    openIconBar(false);
    openSwitcher(false);

    if (charName === 'off') {
      state.enabled = false;
      petWrap.style.display = 'none';
      return;
    }

    state.enabled = true;
    state.character = charName;
    petWrap.style.display = 'block';

    if (charName === 'charizard' || charName === 'jiraiya') {
      petCanvas.style.display = 'block';
      petSvgHolder.style.display = 'none';
    } else {
      petCanvas.style.display = 'none';
      petSvgHolder.style.display = 'block';
      petSvgHolder.innerHTML = PIXEL_SVGS[charName] || '';
    }
  }

  // Hitbox Left-Click -> Icon Action Bar; Right-Click -> Character Switcher
  petHitbox.addEventListener('click', (e) => {
    e.stopPropagation();
    openSwitcher(false);
    openIconBar(!state.menuOpen);
  });

  petHitbox.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    e.stopPropagation();
    openSwitcher(!state.switcherOpen);
  });

  iconBar.addEventListener('click', (e) => {
    e.stopPropagation();
    const btn = e.target.closest('.icon-action-btn');
    if (btn && btn.dataset.key) {
      executeMoveByKey(btn.dataset.key);
    }
  });

  switcherPopover.addEventListener('click', (e) => {
    e.stopPropagation();
    const item = e.target.closest('.switcher-item');
    if (item && item.dataset.char) {
      setCharacter(item.dataset.char);
    }
  });

  document.addEventListener('click', (e) => {
    if (!petWrap.contains(e.target) && !iconBar.contains(e.target)) {
      openIconBar(false);
    }
    if (!petWrap.contains(e.target) && !switcherPopover.contains(e.target)) {
      openSwitcher(false);
    }
  });

  // Global Hotkeys: 1, 2, 3, S, Esc
  document.addEventListener('keydown', (e) => {
    const tag = document.activeElement && document.activeElement.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || (document.activeElement && document.activeElement.isContentEditable)) {
      return;
    }
    if (e.key === 'Escape') {
      openIconBar(false);
      openSwitcher(false);
      return;
    }
    const keyUpper = e.key.toUpperCase();
    if (['1', '2', '3', 'S'].includes(keyUpper)) {
      executeMoveByKey(keyUpper);
    }
  });

  // Pointer & Touch tracking
  function updateTarget(clientX, clientY) {
    if (state.sleeping || state.menuOpen || state.switcherOpen || !state.enabled) return;
    state.targetX = clientX;
    state.targetY = clientY;
  }

  window.addEventListener('mousemove', (e) => updateTarget(e.clientX, e.clientY));
  window.addEventListener('touchstart', (e) => {
    if (e.touches && e.touches[0]) updateTarget(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });
  window.addEventListener('touchmove', (e) => {
    if (e.touches && e.touches[0]) updateTarget(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });

  function drawSpriteFrame(dtMs) {
    if (!sheetState.loaded) return;
    const frameMap = state.character === 'charizard' ? CHARIZARD_FRAMES : JIRAIYA_FRAMES;
    const frames = frameMap[state.animState] || frameMap.idle;

    state.frameTimer += dtMs;

    if (state.animState.startsWith('move')) {
      const isLastFrame = state.frameIndex >= frames.length - 1;
      const interval = isLastFrame ? 350 : 150;
      if (state.frameTimer >= interval) {
        state.frameTimer = 0;
        if (!isLastFrame) {
          state.frameIndex += 1;
        }
      }
    } else {
      const interval = 130;
      if (state.frameTimer >= interval) {
        state.frameTimer = 0;
        state.frameIndex = (state.frameIndex + 1) % frames.length;
      }
    }

    const frame = frames[state.frameIndex % frames.length];
    const sx = Math.floor(frame.c * sheetState.frameWidth);
    const sy = Math.floor(frame.r * sheetState.frameHeight);

    pctx.clearRect(0, 0, 140, 140);
    pctx.save();
    pctx.imageSmoothingEnabled = false;

    const drawSize = 72;
    const offset = (140 - drawSize) / 2;

    if (state.facingRight) {
      pctx.translate(140, 0);
      pctx.scale(-1, 1);
    }

    pctx.drawImage(
      sheetState.canvas,
      sx, sy, sheetState.frameWidth, sheetState.frameHeight,
      offset, offset, drawSize, drawSize
    );
    pctx.restore();
  }

  function animate(now) {
    const rawDt = (now - state.lastTime) / 1000;
    state.lastTime = now;
    const dt = Math.min(rawDt, 0.05); // Clamp max 0.05s
    const dtMs = dt * 1000;

    if (state.enabled) {
      if (state.isActing) {
        state.actionElapsed += dtMs;
        if (state.actionElapsed >= state.actionDuration) {
          state.isActing = false;
          state.activeMove = null;
          state.activeHasJump = false;
          state.jumpOffset = 0;
          state.dashOffsetX = 0;
          petWrap.classList.remove('is-spinning');
          setAnimState(state.sleeping ? 'sleep' : 'idle');
        } else {
          const progress = state.actionElapsed / state.actionDuration;
          state.jumpOffset = state.activeHasJump ? -Math.sin(progress * Math.PI) * 75 : 0;
          if (state.activeMove === 'dash') {
            state.dashOffsetX = Math.sin(progress * Math.PI * 4) * 36;
          }
        }
      } else if (!state.sleeping && !state.menuOpen && !state.switcherOpen) {
        const dxCursor = state.targetX - state.x;
        const dyCursor = state.targetY - state.y;
        const distCursor = Math.hypot(dxCursor, dyCursor);

        let destX = state.x;
        let destY = state.y;
        if (distCursor > STOP_RADIUS) {
          const angle = Math.atan2(dyCursor, dxCursor);
          destX = state.targetX - Math.cos(angle) * STOP_RADIUS;
          destY = state.targetY - Math.sin(angle) * STOP_RADIUS;
        }

        const dx = destX - state.x;
        const dy = destY - state.y;
        const dist = Math.hypot(dx, dy);

        if (dist > 4) {
          const speed = state.character === 'charizard' ? FLY_SPEED : WALK_SPEED;
          const step = Math.min(dist, speed * dt);
          state.x += (dx / dist) * step;
          state.y += (dy / dist) * step;

          if (Math.abs(dx) > 0.5) {
            state.facingRight = dx > 0;
          }
          setAnimState('walk');
        } else {
          setAnimState('idle');
        }
      }

      if (state.character === 'charizard' || state.character === 'jiraiya') {
        drawSpriteFrame(dtMs);
      } else {
        petSvgHolder.style.transform = state.facingRight ? 'scaleX(-1)' : 'scaleX(1)';
      }

      petWrap.style.transform = `translate3d(${state.x - 70 + state.dashOffsetX}px, ${state.y - 70 + state.jumpOffset}px, 0)`;
    }

    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);

  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setCharacter('off');
  }

  window.PetCompanion = {
    setCharacter,
    executeMoveByKey,
    toggleSleep,
    getState: () => ({ ...state })
  };
})();
