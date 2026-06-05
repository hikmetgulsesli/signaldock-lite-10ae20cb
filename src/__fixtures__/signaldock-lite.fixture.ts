import { GameRuntimeState, createInitialState } from '../game/game-runtime';

export const fixtureRuntimeState: GameRuntimeState = {
  player: { lane: 1, position: 120 },
  obstacles: [
    { lane: 0, position: 300 },
    { lane: 2, position: 550 },
    { lane: 1, position: 800 },
  ],
  shards: [
    { lane: 0, position: 220 },
    { lane: 2, position: 420 },
  ],
  score: 340,
  energy: 78,
  lives: 2,
  paused: false,
  started: true,
  gameOver: false,
  speed: 3,
};

export const fixturePausedState: GameRuntimeState = {
  ...fixtureRuntimeState,
  paused: true,
};

export const fixtureGameOverState: GameRuntimeState = {
  ...fixtureRuntimeState,
  gameOver: true,
  lives: 0,
  energy: 0,
};

export function freshFixture(): GameRuntimeState {
  return createInitialState();
}
