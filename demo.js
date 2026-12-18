var guessInput = document.getElementById("guessInput");
var result = document.getElementById("result");
var score = document.getElementById("score");
var totalscore = 10;
var randomNumber = Math.floor(Math.random()*10)+1;
function check()
{
    var enteredNumber = guessInput.value;
      if (guessInput.value === "") {
        result.textContent = "Please enter a number!";
        return;
    }
        guessInput.value = "";  // Clear input immediately

    if(Number(enteredNumber) == randomNumber)
    {
        console.log("you are right");
        result.textContent = "You are right!";
        alert("you won the game");
    }
    else
    {
        totalscore = totalscore -1;
        score.textContent = "Score:"+totalscore;
        result.textContent = "You are wrong!";
    }
}
