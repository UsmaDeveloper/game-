function start() {
  let restart = "yes";

  while (restart.toLowerCase() === "yes") {
   
    let random = Math.floor(Math.random() * 6) + 1;

    let guess = prompt("Guess a number between 1 and 6:");


    if (guess === null) {
      alert("Game cancelled.");
      return;
    }

    guess = parseInt(guess);

    if (isNaN(guess) || guess < 1 || guess > 6) {
      alert("Please enter a valid number between 1 and 6.");
      continue;
    }

    if (guess === random) {
      alert(" Congratulations! You Win!!");
    } else {
      alert(" Oops!! Better luck next time.\nThe correct number was: " + random);
    }

   
    restart = prompt("Do you want to play again? (yes/no)");
  }

  alert("Thanks for playing!");
}
