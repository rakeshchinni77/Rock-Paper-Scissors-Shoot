//score Reset
function scoreReset() {
  score = { Wins: 0, Ties: 0, Losses: 0 };
  localStorage.setItem('score', JSON.stringify(score));
  scoreDisplay();
  document.querySelector('.js-result').innerHTML = 'Try Again';
  document.querySelector('.js-moves').innerHTML = '';
  alert('Score Reset!');
}
//ComputerMove
function PickComputerMove() {
  const num = Math.random();
  let ComputerMove = '';
  if (num < 1 / 3) {
    ComputerMove = 'Rock';
  } else if (num < 2 / 3) {
    ComputerMove = 'Paper';
  } else {
    ComputerMove = 'Scissor';
  }
  return ComputerMove;
}
//getting the data from local storage
let score = JSON.parse(localStorage.getItem('score')) || {
  Wins : 0,
  Ties : 0,
  Losses : 0
}

// Update the score display
function scoreDisplay() {
  document.querySelector('.js-score-btn').innerHTML = `
  Wins : ${score.Wins}, Losses : ${score.Losses}, Ties : ${score.Ties}`;
}
scoreDisplay();
function PlayGame(PlayerMove) {
  // calling the computer move
  let ComputerMove = PickComputerMove();
  let result = '';
  //player move
  if (PlayerMove === 'Rock') {
    if (ComputerMove === 'Rock') {
      result = 'Tie';
    }
    else if (ComputerMove === 'Paper') {
      result = 'You Lose';
    }
    else if (ComputerMove === 'Scissor') {
      result = 'You Win';
    }
  }
  else if (PlayerMove === 'Paper') {
    if (ComputerMove === 'Rock') {
      result = 'You Win';
    }
    else if (ComputerMove === 'Paper') {
      result = 'Tie';
    }
    else if (ComputerMove === 'Scissor') {
      result = 'You Lose';
    }
  }
  else if (PlayerMove === 'Scissor') {
    if (ComputerMove === 'Rock') {
      result = 'You Lose';
    }
    else if (ComputerMove === 'Paper') {
      result = 'You Win';
    }
    else if (ComputerMove === 'Scissor') {
      result = 'Tie';
    }
  }
  if (result === 'You Win') {
    score.Wins += 1;
  }
  else if (result === 'You Lose') {
    score.Losses += 1;
  }
  else if (result === 'Tie') {
    score.Ties += 1;
  }
  // storing the data in local storage to prevent lose of data while page refreshing
  localStorage.setItem('score', JSON.stringify(score));
  //updating score in DOM
  scoreDisplay();
  document.querySelector('.js-result').innerHTML = result;
  document.querySelector('.js-moves').innerHTML = `
  You
    <img src="./Assets/${PlayerMove}.png" alt="image-cracked" class="move-icon">
    <img src="./Assets/${ComputerMove}.png" alt="image-cracked" class="move-icon">
    Computer`
}