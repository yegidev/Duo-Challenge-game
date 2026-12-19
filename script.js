"use strict";
//selecting elements
const players = document.getElementsByClassName("player");
const diceEl = document.querySelector(".dice");
const score0El = document.querySelector("#score--0");
const score1El = document.querySelector("#score--1");
const btnRoll = document.querySelector(".btn--roll");
const btnNew = document.querySelector(".btn--new");
const btnHold = document.querySelector(".btn--hold");
const current0El = document.getElementById("current--0");
const current1El = document.getElementById("current--1");

const scores = [0, 0];
score0El.textContent = 0;
score1El.textContent = 0;
diceEl.classList.add("hidden");
let currentScore = 0;
let activePlayer = 0;
let playingStatus = true;

const switchPlayer = function () {
  document.getElementById(`current--${activePlayer}`).textContent = 0;
  activePlayer = activePlayer === 0 ? 1 : 0;
  currentScore = 0;
  //toggle()-->adds a class if there's no. removes the class if there's one!
  players[0].classList.toggle("player--active");
  players[1].classList.toggle("player--active");
};

btnRoll.addEventListener("click", function () {
  if (playingStatus) {
    //1.display visible
    diceEl.classList.remove("hidden");
    //2.random dice
    const diceNumber = Math.trunc(Math.random() * 6) + 1;

    diceEl.src = `dice-${diceNumber}.png`;
    //3.dice number into current score

    if (diceNumber !== 1) {
      currentScore += diceNumber;
      //current0El.textContent = currentScore;
      //I want it to be dynamic, so:
      document.getElementById(`current--${activePlayer}`).textContent =
        currentScore;
    } else {
      //4.check for 1;switch player
      switchPlayer();
    }
  }
});

btnHold.addEventListener("click", function () {
  if (playingStatus) {
    //1.save current score into global score
    scores[activePlayer] += currentScore;

    document.querySelector(`#score--${activePlayer}`).textContent =
      scores[activePlayer];
    //2.check if score>=30
    if (scores[activePlayer] >= 30) {
      //finish game
      playingStatus = false;
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.add("player--winner");
      diceEl.classList.add("hidden");
      document.querySelector(`#current--${activePlayer}`).textContent = 0;
    } else {
      //switch player
      switchPlayer();
    }
  }
});

btnNew.addEventListener("click", function () {
  score0El.textContent = 0;
  score1El.textContent = 0;
  diceEl.classList.add("hidden");
  currentScore = 0;
  scores[0] = 0;
  scores[1] = 0;
  playingStatus = true;
  current0El.textContent = 0;
  current1El.textContent = 0;
  document
    .querySelector(`.player--${activePlayer}`)
    .classList.remove("player--winner");
  activePlayer = 0;
  players[0].classList.add("player--active");
  players[1].classList.remove("player--active");
});
