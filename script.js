'use strict';

const btnnew = document.getElementById('btnnew');
const btnroll = document.getElementById('btnroll');
const btnhold = document.getElementById('btnhold');
const dice = document.querySelector('.dice');
let current1 = 0;
let player1 = 0;
let current2 = 0;
let player2 = 0;
let activeplayer = 0;

btnnew.addEventListener('click', () => {
  location.reload();
});

function switchplayer() {
  document.getElementById(`current--${activeplayer}`).textContent = 0;

  if (activeplayer == 0) {
    current1 = 0;
    activeplayer = 1;
  } else {
    current2 = 0;
    activeplayer = 0;
  }
  document.querySelector('.player--0').classList.toggle('player--active');
  document.querySelector('.player--1').classList.toggle('player--active');
};

function checkDice(randomNumber) {
  if (randomNumber == 1) {
    document.getElementById(`current--${activeplayer}`).textContent = 0;
    switchplayer();
  }
};

btnroll.addEventListener('click', () => {
  const randomNumber = Math.floor(Math.random() * 6) + 1;
  dice.classList.remove('hidden');
  dice.src = `dice-${randomNumber}.png`;
  checkDice(randomNumber);
  if (randomNumber == 1) {
    return;
  }
  if (activeplayer == 0) {
    current1 += randomNumber;
    document.getElementById('current--0').textContent = current1;
  } else {
    current2 += randomNumber;
    document.getElementById('current--1').textContent = current2;
  }
});

function playerwin() {
  btnhold.disabled = true;
  btnroll.disabled = true;
  dice.classList.add('hidden');
}

document.getElementById('btnhold').addEventListener('click', () => {
  dice.classList.add('hidden');

  if (activeplayer == 0) {
    player1 += current1;
    document.getElementById('score--0').textContent = player1;
    document.getElementById('current--0').textContent = 0;
  } else {
    player2 += current2;
    document.getElementById('score--1').textContent = player2;
    document.getElementById('current--1').textContent = 0;
  }
  if (player1 >= 100) {
    document.querySelector('.player--1').classList.add('player--winner');
    playerwin();
    return;
  } else if (player2 >= 100) {
    document.querySelector('.player--0').classList.add('player--winner');
    playerwin();
    return;
  }
  
  switchplayer();
});