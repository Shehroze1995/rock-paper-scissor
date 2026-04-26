console.log(
  `Welcome to Rock Paper Scissor Console Game - created By Shehroze Dev.`,
);

// creating global variables to keep track of score, rounds played and winner.

let computerScore = 0;
let humanScore = 0;
let tieScore = 0;
let roundsCompleted = 0;
let winner = null;

// function to get human choice

function getHumanChoice() {
  let choice = prompt("Please choose Rock, Paper, or Scissor", "");
  if (!choice) {
    choice = "Rock";
  } else {
    choice = choice[0].toUpperCase().concat(choice.substring(1).toLowerCase());
  }
  console.log(`Human has chosen ${choice}`);

  return choice;
}

// function to get computer choice

function getComputerChoice() {
  let choice = null;
  const randonNmb = Math.floor(Math.random() * 3);
  switch (randonNmb) {
    case 0:
      choice = "Rock";
      break;
    case 1:
      choice = "Paper";
      break;
    default:
      choice = "Scissor";
  }
  console.log(`Computer has chosen ${choice}`);
  return choice;
}

// function to check winner.

function checkWinner() {
  if (computerScore > humanScore) {
    winner = "Computer";
    console.log(
      `Ding!! ${roundsCompleted} rounds completed. Tie rounds ${tieScore}. Human scored ${humanScore}. Computer scored ${computerScore}. ${winner} wins. Human lost.`,
    );
  } else {
    winner = "Human";
    console.log(
      `Ding!! ${roundsCompleted} rounds completed. Tie rounds ${tieScore}. Human scored ${humanScore}. Computer scored ${computerScore}. ${winner} wins. Computer lost.`,
    );
  }
}

// function to play a round.

function playRound(humanChoice, computerChoice) {
  roundsCompleted += 1;
  if (
    (humanChoice == "Rock" && computerChoice == "Paper") ||
    (humanChoice == "Scissor" && computerChoice == "Rock") ||
    (humanChoice == "Paper" && computerChoice == "Scissor")
  ) {
    computerScore += 1;
    console.log(
      `Ding!! Round ${roundsCompleted} done. Computer wins this round as ${computerChoice} beats ${humanChoice}.`,
    );
  } else if (
    (humanChoice == "Scissor" && computerChoice == "Paper") ||
    (humanChoice == "Paper" && computerChoice == "Rock") ||
    (humanChoice == "Rock" && computerChoice == "Scissor")
  ) {
    humanScore += 1;
    console.log(
      `Ding!! Round ${roundsCompleted} done. Human wins this round as ${humanChoice} beats ${computerChoice}.`,
    );
  } else {
    tieScore += 1;
    console.log(
      `Ding!! Round ${roundsCompleted} done. It's a Tie. No one wins as both have chosen ${humanChoice}`,
    );
  }
}

// function to play 5 rounds

function playGame() {
  if (humanScore == 5 || computerScore == 5 || roundsCompleted == 5) {
    checkWinner();
  } else {
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
    playGame();
  }
}

playGame();
