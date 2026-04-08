const score = JSON.parse(localStorage.getItem('score')) || {
      wins: 0,
      losses: 0,
      ties: 0
    };

    Useri();

    const Statements = {
      win: 'You Win!',
      lose: 'You Lose!'
    };

    const A = 'Rock', B = 'Paper', C = 'Scissors';
    let Comp;

    function RPS(choice) {
      const rand = Math.random();

      if (rand <= 1 / 3) {
        Comp = B;
      } else if (rand <= 2 / 3) {
        Comp = A;
      } else {
        Comp = C;
      }


      document.querySelector('.js-moves').innerHTML =
        ` You 
    <img src="images/${choice}-emoji.png" class ="move-icon">
    <img src="images/${Comp}-emoji.png" class ="move-icon">
    Computer`;

      if (choice === Comp) {
        document.querySelector('.js-result').innerHTML = 'Tie!';
        Mathe('tie');
      } else {
        Check(choice);
      }
    }

    function Check(choice) {
      if (
        (choice === B && Comp === A) ||
        (choice === A && Comp === C) ||
        (choice === C && Comp === B)
      ) {
        document.querySelector('.js-result').innerHTML = Statements.win;
        Mathe('win');
      } else {
        document.querySelector('.js-result').innerHTML = Statements.lose;
        Mathe('lose');
      }
    }

    function Mathe(result) {
      if (result === 'win') score.wins++;
      else if (result === 'lose') score.losses++;
      else score.ties++;
      localStorage.setItem('score', JSON.stringify(score));
      Useri();
    }

    function Useri() {
      document.querySelector('.js-score').innerHTML =
        `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`;
    }

    function Reset() {
      score.wins = 0;
      score.losses = 0;
      score.ties = 0;
      localStorage.setItem('score', JSON.stringify(score));
      Useri();
      document.querySelector('.js-moves').innerHTML = '';
      document.querySelector('.js-result').innerHTML = 'Score was reset.';
    }