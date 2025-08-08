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
    let humanScore=0;
    let computerScore=0;
function playGame()
{
        function playRound(humanChoice, computerChoice)
        {
            if (humanChoice === null) 
            {
            return "Game cancelled.";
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
        const message=document.querySelector(".message")
        function giveresult(mess)
        {
            message.textContent=mess;
        }
        const humann=document.querySelector(".human");
        const comp=document.querySelector(".comp");

    function displayScore()
    {
        humann.textContent="Your Score "+humanScore;
        comp.textContent="Computer's Score "+computerScore;
        
    }
   const rock=document.querySelector(".Rock");
   const paper=document.querySelector(".Paper");
   const scissor=document.querySelector(".Scissor");
      function dunzo()
   {
    if(humanScore>=5)
    {
        giveresult("Yay!! you won the bout.");
        scissor.disabled= true;
        rock.disabled=true;
        paper.disabled=true;
        playag.style.display='block';

    }
    else if(computerScore>=5)
    {
        giveresult("Alas, You lost the bout");
        scissor.disabled= true;
        rock.disabled=true;
        paper.disabled=true;
        playag.style.display='block';
    }
   }
   rock.addEventListener("click",()=>{
    let a="rock";
    let b=getComputerChoice();
    let mess=playRound(a,b);
    displayScore();
    giveresult(mess);
    dunzo();


   });
   scissor.addEventListener("click",()=>{
    let a="scissor";
    let b=getComputerChoice();
    let mess=playRound(a,b);
    displayScore();
    giveresult(mess);
    dunzo();


   });

   paper.addEventListener("click",()=>{
    let a="paper";
    let b=getComputerChoice();
    let mess=playRound(a,b);
    displayScore();
    giveresult(mess);
    dunzo();
    


   });
   const playag=document.querySelector(".play");
   playag.addEventListener("click",()=>{
    humanScore=0;
    computerScore=0;
    message.textContent="";
    rock.disabled=false;
    paper.disabled=false;
    scissor.disabled=false;
    displayScore();
    playag.style.display='none';
   })
   


}
playGame();