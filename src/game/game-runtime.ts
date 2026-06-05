export interface GameEntity {
  lane: number;
  position: number;
}

export interface GameRuntimeState {
  player: GameEntity;
  obstacles: GameEntity[];
  shards: GameEntity[];
  score: number;
  energy: number;
  lives: number;
  paused: boolean;
  started: boolean;
  gameOver: boolean;
  speed: number;
}

const LANES = 3;
const TRACK_LENGTH = 1000;

function randLane(): number {
  return Math.floor(Math.random() * LANES);
}

function randPos(ahead = 800): number {
  return Math.floor(Math.random() * ahead) + 200;
}

export function createInitialState(): GameRuntimeState {
  return {
    player: { lane: 1, position: 50 },
    obstacles: Array.from({ length: 5 }, () => ({ lane: randLane(), position: randPos() })),
    shards: Array.from({ length: 4 }, () => ({ lane: randLane(), position: randPos() })),
    score: 0,
    energy: 100,
    lives: 3,
    paused: false,
    started: false,
    gameOver: false,
    speed: 2,
  };
}

export type GameAction =
  | { type: 'START' }
  | { type: 'PAUSE' }
  | { type: 'RESUME' }
  | { type: 'RESTART' }
  | { type: 'TICK'; delta: number }
  | { type: 'MOVE_LEFT' }
  | { type: 'MOVE_RIGHT' }
  | { type: 'SET_SPEED'; speed: number };

export function gameReducer(state: GameRuntimeState, action: GameAction): GameRuntimeState {
  switch (action.type) {
    case 'START':
      return { ...state, started: true, paused: false };
    case 'PAUSE':
      return { ...state, paused: true };
    case 'RESUME':
      return { ...state, paused: false };
    case 'RESTART':
      return createInitialState();
    case 'SET_SPEED':
      return { ...state, speed: action.speed };
    case 'MOVE_LEFT':
      return { ...state, player: { ...state.player, lane: Math.max(0, state.player.lane - 1) } };
    case 'MOVE_RIGHT':
      return { ...state, player: { ...state.player, lane: Math.min(LANES - 1, state.player.lane + 1) } };
    case 'TICK': {
      if (!state.started || state.paused || state.gameOver) return state;
      const step = state.speed * (action.delta / 16);
      let playerPos = state.player.position + step;
      if (playerPos >= TRACK_LENGTH) {
        playerPos = 50;
      }
      const player = { ...state.player, position: playerPos };

      const obstacles = state.obstacles.map((o) => {
        let np = o.position - step;
        if (np < -50) np = randPos(600) + TRACK_LENGTH;
        return { ...o, position: np };
      });

      const shards = state.shards.map((s) => {
        let np = s.position - step;
        if (np < -50) np = randPos(600) + TRACK_LENGTH;
        return { ...s, position: np };
      });

      let lives = state.lives;
      let energy = state.energy;
      let score = state.score;

      for (const o of obstacles) {
        if (o.lane === player.lane && Math.abs(o.position - player.position) < 12) {
          lives -= 1;
          energy = Math.max(0, energy - 20);
        }
      }

      const remainingShards: GameEntity[] = [];
      for (const s of shards) {
        if (s.lane === player.lane && Math.abs(s.position - player.position) < 12) {
          score += 10;
          energy = Math.min(100, energy + 5);
        } else {
          remainingShards.push(s);
        }
      }

      const gameOver = lives <= 0 || energy <= 0;

      return {
        ...state,
        player,
        obstacles,
        shards: remainingShards.length < shards.length ? remainingShards.concat({ lane: randLane(), position: randPos(600) + TRACK_LENGTH }) : shards,
        score,
        energy,
        lives: Math.max(0, lives),
        gameOver,
      };
    }
    default:
      return state;
  }
}

export interface GameRuntime {
  state: GameRuntimeState;
  dispatch: (action: GameAction) => void;
  start: () => void;
  pause: () => void;
  resume: () => void;
  restart: () => void;
  moveLeft: () => void;
  moveRight: () => void;
  setSpeed: (speed: number) => void;
  tick: (delta: number) => void;
  destroy: () => void;
}

export function createGameRuntime(): GameRuntime {
  let state = createInitialState();
  let listeners: Array<(s: GameRuntimeState) => void> = [];
  let raf = 0;
  let last = performance.now();
  let running = false;

  function notify() {
    for (const fn of listeners) fn(state);
  }

  function dispatch(action: GameAction) {
    state = gameReducer(state, action);
    notify();
  }

  function loop(now: number) {
    if (!running) return;
    const delta = now - last;
    last = now;
    dispatch({ type: 'TICK', delta });
    raf = requestAnimationFrame(loop);
  }

  function start() {
    if (running) return;
    running = true;
    last = performance.now();
    raf = requestAnimationFrame(loop);
    dispatch({ type: 'START' });
  }

  function pause() {
    running = false;
    cancelAnimationFrame(raf);
    dispatch({ type: 'PAUSE' });
  }

  function resume() {
    if (running) return;
    running = true;
    last = performance.now();
    raf = requestAnimationFrame(loop);
    dispatch({ type: 'RESUME' });
  }

  function restart() {
    running = false;
    cancelAnimationFrame(raf);
    dispatch({ type: 'RESTART' });
    start();
  }

  function destroy() {
    running = false;
    cancelAnimationFrame(raf);
    listeners = [];
  }

  const api: GameRuntime = {
    get state() {
      return state;
    },
    dispatch,
    start,
    pause,
    resume,
    restart,
    moveLeft: () => dispatch({ type: 'MOVE_LEFT' }),
    moveRight: () => dispatch({ type: 'MOVE_RIGHT' }),
    setSpeed: (speed: number) => dispatch({ type: 'SET_SPEED', speed }),
    tick: (delta: number) => dispatch({ type: 'TICK', delta }),
    destroy,
  };

  return api;
}
