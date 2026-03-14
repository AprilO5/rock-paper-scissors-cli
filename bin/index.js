#!/usr/bin/env node

import inquirer from "inquirer";
import { playRound } from "../src/lib/gameLogic.js";
import { getState, updateState } from "../src/lib/state.js";

async function startGame() {
  const answer = await inquirer.prompt([
    {
      type: "list",
      name: "playerChoice",
      message: "Choose rock, paper, or scissors:",
      choices: ["rock", "paper", "scissors"]
    }
  ]);

  const result = playRound(answer.playerChoice);

  updateState(result);

  const state = getState();

  console.log(result.message);
  console.log(`Score → Player: ${state.player} Computer: ${state.computer}`);
}

startGame();