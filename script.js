(() => {
  const MOBILE_BREAKPOINT = window.matchMedia("(max-width: 768px)");
  const STORAGE_KEY = "hungipark-snake-high-score";
  const GRID_SIZE = 20;
  const BASE_TICK_MS = 145;
  const MIN_TICK_MS = 75;
  const SWIPE_THRESHOLD = 26;
  const BODY_COLOR_PALETTE = ["#4ade80", "#38bdf8", "#f472b6", "#facc15"];
  const WIDTH_STEP = 0.5;
  const WIDTH_STEP_LENGTH = 10;
  const SPEED_STEP = 0.05;
  const SPEED_STEP_LENGTH = 5;

  const navToggle = document.querySelector(".nav-toggle");
  const primaryNav = document.querySelector(".primary-nav");
  const navLinks = document.querySelectorAll(".primary-nav a");

  const gameApp = document.querySelector("[data-game-app]");
  const canvas = document.querySelector(".game-canvas");
  const overlay = document.querySelector("[data-overlay]");
  const overlayTitle = document.querySelector("[data-overlay-title]");
  const overlayCopy = document.querySelector("[data-overlay-copy]");
  const scoreEl = document.querySelector("[data-score]");
  const highScoreEl = document.querySelector("[data-high-score]");
  const statusEl = document.querySelector("[data-status]");
  const actionButtons = document.querySelectorAll("[data-action]");
  const directionButtons = document.querySelectorAll("[data-direction]");

  const context = canvas ? canvas.getContext("2d") : null;

  const state = {
    running: false,
    paused: false,
    gameOver: false,
    loopId: null,
    pendingDirection: null,
    direction: "right",
    snake: [],
    food: { x: 0, y: 0 },
    score: 0,
    highScore: Number(window.localStorage.getItem(STORAGE_KEY) || 0),
    tickMs: BASE_TICK_MS,
    boardPx: 600,
    cellPx: 30,
    lastSwipe: null,
  };

  const DIRECTIONS = {
    up: { x: 0, y: -1 },
    down: { x: 0, y: 1 },
    left: { x: -1, y: 0 },
    right: { x: 1, y: 0 },
  };

  const opposite = {
    up: "down",
    down: "up",
    left: "right",
    right: "left",
  };

  function setStatus(text) {
    if (statusEl) {
      statusEl.textContent = text;
    }
  }

  function setOverlay(visible, title = "Game Over", copy = "Restart to play again.") {
    if (!overlay) return;
    overlay.hidden = !visible;
    if (overlayTitle) overlayTitle.textContent = title;
    if (overlayCopy) overlayCopy.textContent = copy;
  }

  function updateHUD() {
    if (scoreEl) scoreEl.textContent = String(state.score);
    if (highScoreEl) highScoreEl.textContent = String(state.highScore);
    setStatus(
      state.gameOver ? "Game Over" : state.paused ? "Paused" : state.running ? "Running" : "Ready"
    );
  }

  function commitHighScore() {
    if (state.score > state.highScore) {
      state.highScore = state.score;
      window.localStorage.setItem(STORAGE_KEY, String(state.highScore));
    }
    updateHUD();
  }

  function resizeCanvas() {
    if (!canvas) return;
    const size = Math.min(canvas.parentElement.clientWidth - 2, 620);
    const boardPx = Math.max(280, Math.floor(size));
    const devicePixelRatio = window.devicePixelRatio || 1;

    state.boardPx = boardPx;
    state.cellPx = boardPx / GRID_SIZE;

    canvas.style.width = "100%";
    canvas.style.height = "auto";
    canvas.width = Math.floor(boardPx * devicePixelRatio);
    canvas.height = Math.floor(boardPx * devicePixelRatio);
    context.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  }

  function randomCell() {
    return {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
  }

  function placeFood() {
    let candidate = randomCell();
    const occupied = new Set(state.snake.map((segment) => `${segment.x}:${segment.y}`));

    while (occupied.has(`${candidate.x}:${candidate.y}`)) {
      candidate = randomCell();
    }

    state.food = candidate;
  }

  function computeWidthMultiplier(snakeLength) {
    return 1 + WIDTH_STEP * Math.floor(snakeLength / WIDTH_STEP_LENGTH);
  }

  function computeTickMs(snakeLength) {
    const speedMultiplier = 1 + SPEED_STEP * Math.floor(snakeLength / SPEED_STEP_LENGTH);
    return Math.max(MIN_TICK_MS, Math.round(BASE_TICK_MS / speedMultiplier));
  }

  function resetGame(startRunning = false) {
    state.snake = [
      { x: 8, y: 10 },
      { x: 7, y: 10 },
      { x: 6, y: 10 },
    ];
    state.direction = "right";
    state.pendingDirection = null;
    state.score = 0;
    state.gameOver = false;
    state.paused = false;
    state.tickMs = computeTickMs(state.snake.length);
    placeFood();
    setOverlay(false);
    updateHUD();
    render();
    if (startRunning) {
      startLoop();
    } else {
      stopLoop();
      setStatus("Ready");
    }
  }

  function stopLoop() {
    if (state.loopId !== null) {
      window.clearInterval(state.loopId);
      state.loopId = null;
    }
    state.running = false;
  }

  function startLoop() {
    if (!canvas || !context) return;
    if (state.gameOver) {
      resetGame(false);
    }
    if (state.running) return;

    stopLoop();
    state.running = true;
    state.paused = false;
    setOverlay(false);
    updateHUD();
    state.loopId = window.setInterval(step, state.tickMs);
  }

  function pauseLoop() {
    if (!state.running || state.gameOver) return;

    state.paused = !state.paused;
    if (state.paused) {
      stopLoop();
      setStatus("Paused");
      setOverlay(true, "Paused", "Press Start or Pause to continue.");
    } else {
      startLoop();
    }
    updateHUD();
  }

  function togglePause() {
    if (state.gameOver) return;
    if (!state.running && !state.paused) return;

    if (state.paused) {
      state.paused = false;
      setOverlay(false);
      startLoop();
      return;
    }

    if (state.running) {
      state.paused = true;
      stopLoop();
      setOverlay(true, "Paused", "Press Start or Pause to continue.");
      updateHUD();
      return;
    }

    state.paused = true;
    setOverlay(true, "Paused", "Press Start or Pause to continue.");
    updateHUD();
  }

  function endGame(reasonTitle = "Game Over", reasonCopy = "Restart to play again.") {
    state.gameOver = true;
    state.running = false;
    state.paused = false;
    stopLoop();
    commitHighScore();
    setOverlay(true, reasonTitle, reasonCopy);
    setStatus("Game Over");
  }

  function queueDirection(nextDirection) {
    if (!DIRECTIONS[nextDirection]) return;

    const current = state.pendingDirection || state.direction;
    if (opposite[current] === nextDirection) return;
    if (current === nextDirection) return;

    state.pendingDirection = nextDirection;
  }

  function advanceSnake() {
    const directionName = state.pendingDirection || state.direction;
    state.pendingDirection = null;
    state.direction = directionName;

    const vector = DIRECTIONS[directionName];
    const head = state.snake[0];
    const nextHead = {
      x: head.x + vector.x,
      y: head.y + vector.y,
    };

    if (
      nextHead.x < 0 ||
      nextHead.x >= GRID_SIZE ||
      nextHead.y < 0 ||
      nextHead.y >= GRID_SIZE
    ) {
      endGame("Hit the wall", "Restart to try again.");
      return;
    }

    const ateFood = nextHead.x === state.food.x && nextHead.y === state.food.y;
    const collisionBody = state.snake.some((segment, index) => {
      if (index === state.snake.length - 1 && !ateFood) {
        return false;
      }
      return segment.x === nextHead.x && segment.y === nextHead.y;
    });

    if (collisionBody) {
      endGame("Snake collided", "You ran into yourself. Restart to play again.");
      return;
    }

    state.snake.unshift(nextHead);

    if (ateFood) {
      state.score += 10;
      state.tickMs = computeTickMs(state.snake.length);
      placeFood();
      commitHighScore();
      if (state.loopId !== null) {
        window.clearInterval(state.loopId);
        state.loopId = window.setInterval(step, state.tickMs);
      }
      updateHUD();
    } else {
      state.snake.pop();
      updateHUD();
    }
  }

  function step() {
    if (!state.running || state.paused || state.gameOver) {
      return;
    }
    advanceSnake();
    render();
  }

  function drawGrid() {
    context.fillStyle = "#0f172a";
    context.fillRect(0, 0, state.boardPx, state.boardPx);

    const cell = state.cellPx;
    context.strokeStyle = "rgba(148, 163, 184, 0.11)";
    context.lineWidth = 1;

    for (let i = 0; i <= GRID_SIZE; i += 1) {
      const offset = i * cell;
      context.beginPath();
      context.moveTo(offset, 0);
      context.lineTo(offset, state.boardPx);
      context.stroke();
      context.beginPath();
      context.moveTo(0, offset);
      context.lineTo(state.boardPx, offset);
      context.stroke();
    }
  }

  function drawFood() {
    const { x, y } = state.food;
    const cell = state.cellPx;
    const padding = Math.max(3, cell * 0.18);
    const size = cell - padding * 2;
    const px = x * cell + padding;
    const py = y * cell + padding;

    const gradient = context.createRadialGradient(
      px + size / 2,
      py + size / 2,
      2,
      px + size / 2,
      py + size / 2,
      size / 2
    );
    gradient.addColorStop(0, "#fef08a");
    gradient.addColorStop(1, "#f97316");
    context.fillStyle = gradient;
    context.beginPath();
    context.arc(px + size / 2, py + size / 2, size / 2, 0, Math.PI * 2);
    context.fill();
  }

  function drawSnake() {
    const cell = state.cellPx;
    const colorStage = Math.floor(state.snake.length / 3);
    const bodyColor = BODY_COLOR_PALETTE[colorStage % BODY_COLOR_PALETTE.length];
    const widthMultiplier = computeWidthMultiplier(state.snake.length);

    state.snake.forEach((segment, index) => {
      const padding = index === 0 ? cell * 0.12 : cell * 0.18;
      const baseSize = cell - padding * 2;
      const size = baseSize * widthMultiplier;
      const centerX = segment.x * cell + cell / 2;
      const centerY = segment.y * cell + cell / 2;
      const px = centerX - size / 2;
      const py = centerY - size / 2;

      context.fillStyle = index === 0 ? "#22c55e" : bodyColor;
      context.fillRect(px, py, size, size);
      context.fillStyle = "rgba(15, 23, 42, 0.15)";
      context.fillRect(px, py + size - 4, size, 4);

      if (index === 0) {
        context.fillStyle = "#0f172a";
        const eyeSize = Math.max(3, size * 0.08);
        const eyeOffsetX = size * 0.28;
        const eyeOffsetY = size * 0.28;
        context.beginPath();
        context.arc(px + eyeOffsetX, py + eyeOffsetY, eyeSize, 0, Math.PI * 2);
        context.arc(px + size - eyeOffsetX, py + eyeOffsetY, eyeSize, 0, Math.PI * 2);
        context.fill();
      }
    });
  }

  function render() {
    if (!context) return;
    drawGrid();
    drawFood();
    drawSnake();
  }

  function handlePointerDirection(direction) {
    queueDirection(direction);
  }

  function bindGameControls() {
    actionButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const action = button.dataset.action;
        if (action === "start") {
          startLoop();
        } else if (action === "pause") {
          togglePause();
        } else if (action === "restart") {
          resetGame(true);
        }
      });
    });

    directionButtons.forEach((button) => {
      button.addEventListener("click", () => {
        handlePointerDirection(button.dataset.direction);
        if (!state.running && !state.gameOver) {
          startLoop();
        }
      });
    });

    if (canvas) {
      let touchStart = null;

      canvas.addEventListener(
        "touchstart",
        (event) => {
          const touch = event.changedTouches[0];
          touchStart = { x: touch.clientX, y: touch.clientY };
        },
        { passive: true }
      );

      canvas.addEventListener(
        "touchend",
        (event) => {
          if (!touchStart) return;
          const touch = event.changedTouches[0];
          const deltaX = touch.clientX - touchStart.x;
          const deltaY = touch.clientY - touchStart.y;
          const distance = Math.max(Math.abs(deltaX), Math.abs(deltaY));

          if (distance < SWIPE_THRESHOLD) {
            touchStart = null;
            return;
          }

          event.preventDefault();

          if (Math.abs(deltaX) > Math.abs(deltaY)) {
            handlePointerDirection(deltaX > 0 ? "right" : "left");
          } else {
            handlePointerDirection(deltaY > 0 ? "down" : "up");
          }
          touchStart = null;
        },
        { passive: false }
      );
    }

    window.addEventListener("keydown", (event) => {
      const key = event.key.toLowerCase();
      const directionMap = {
        arrowup: "up",
        w: "up",
        arrowdown: "down",
        s: "down",
        arrowleft: "left",
        a: "left",
        arrowright: "right",
        d: "right",
      };

      if (key in directionMap) {
        event.preventDefault();
        queueDirection(directionMap[key]);
        if (!state.running && !state.gameOver) {
          startLoop();
        }
        return;
      }

      if (key === " " || key === "spacebar") {
        event.preventDefault();
        if (!state.running && !state.gameOver && !state.paused) {
          startLoop();
        } else {
          togglePause();
        }
        return;
      }

      if (key === "enter" && !state.running && !state.gameOver) {
        event.preventDefault();
        startLoop();
      }

      if (key === "r") {
        event.preventDefault();
        resetGame(true);
      }
    });
  }

  function bindNavigation() {
    if (!navToggle || !primaryNav) return;

    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (MOBILE_BREAKPOINT.matches) {
          primaryNav.classList.remove("is-open");
          navToggle.setAttribute("aria-expanded", "false");
        }
      });
    });

    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && MOBILE_BREAKPOINT.matches) {
        primaryNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  function init() {
    bindNavigation();
    bindGameControls();
    resizeCanvas();
    resetGame(false);
    updateHUD();
    render();
    window.addEventListener("resize", () => {
      resizeCanvas();
      render();
    });
  }

  if (canvas && context && gameApp) {
    init();
  }
})();
