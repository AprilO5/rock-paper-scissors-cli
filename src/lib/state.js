let state = {
  player: 0,
  computer: 0
};

export function getState() {
  return state;
}

export function updateState(result) {
  if (result.winner === "player") {
    state.player += 1;
  } else if (result.winner === "computer") {
    state.computer += 1;
  }
}