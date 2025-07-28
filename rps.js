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
let humanScore=0;
let computerScore=0;