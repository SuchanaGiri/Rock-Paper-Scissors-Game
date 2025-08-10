let userScore= 0;
let compScore=0;

const choices= document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const genCompChoice = () => {
    const options = ["rock","paper","scissors"];
    const randIdx =Math.floor( Math.random() *3); //random number generator
    return options[randIdx];
};

const drawGame =()=>{
    
       msg.innerText="Game was Draw. Play again."; 
       msg.style.backgroundColor="#081b31";  
}

const showWinner =(userWin,userChoice,compChoice)=>{
 if(userWin ){
    userScore++;
    userScorePara.innerText = userScore;
    
    msg.innerText=`Hurrah! You win .Your ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor="green";
 }
 else{
     compScore++;
    compScorePara.innerText = compScore;
     msg.innerText=`Oops! You Loose.Computer's ${compChoice} beats your ${userChoice}`;
     msg.style.backgroundColor="red";
 }
}
const playGame =(userChoice) => {
    console.log("user choice =",userChoice);
    //generate computer choice 
    const compChoice = genCompChoice();
        console.log("comp choice =",compChoice);

    if(userChoice === compChoice){
        //Draw
        drawGame();
    }
    else{
        let userWin =true;
        if(userChoice === "rock"){
            //scissors and paper
            userWin =compChoice === "paper"? false : true
        }
        else if(userChoice === "paper"){
            //scissors and rock
            userWin =compChoice === "scissors"? false : true
        }
        else{
            //rock and paper
            userWin =compChoice === "rock"? false : true
        }
        showWinner (userWin ,userChoice,compChoice);
    }
}

choices.forEach((choice) => {
    console.log(choice);
    choice.addEventListener("click",()=>{
        const userChoice = choice.getAttribute("id");
         playGame(userChoice);
    });
});