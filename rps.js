function getComputerChoice()
{
    let rando=Math.random()
    if(rando <0.34)
        return "rock"
    else if(rando < 0.67)
        return "paper"
    else
        return "scissor"
}
function getHumanChoice()
{
    let choice=prompt("Enter 'rock', 'paper' or 'scissor':")
    if(choice == null)
        return null;
    choice=choice.toLowerCase()
    if(choice === "rock" || choice ==="paper" || choice ==="scissor")
        return choice;
    else
        return getHumanChoice()
}

function playGame()
{
    let humanScore=0;
    let computerScore=0;
        function playRound(humanChoice, computerChoice)
        {
            if (humanChoice === null) {
            console.log("Game cancelled.");
            return;
        }
            if(humanChoice==computerChoice)
            {
                return "It is a tie."
            }
            else if((humanChoice=="rock" && computerChoice=="scissor") || (humanChoice=="paper" && computerChoice=="rock") || (humanChoice=="scissor" && computerChoice=="paper"))
            {
                humanScore++;
                return "You win";
            }
            else
            {
                computerScore++;
                return "You lost.";

            }
        }
    for(let i=0;i<5;i++)
    {
        let a=getComputerChoice();
        let b=getHumanChoice();
        let c=playRound(b,a);
        console.log(c);
    }
    if(humanScore>computerScore)
        return "You won the whole thing";
    else if(computerScore>humanScore)
        return "you lost the bout";
    else
        return "its a tie";

}
console.log(playGame());