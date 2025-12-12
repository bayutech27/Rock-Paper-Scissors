// Geting the ID's and Classes

const btn1 = document.querySelector('#btn1');
const btn2 = document.querySelector('#btn2');
const btn3 = document.querySelector('#btn3');
const   winScore = document.querySelector('#win');
const tieScore  = document.querySelector('#tie');
const loseScore  = document.querySelector('#lose');
const totalGame = document.querySelector('#total-game');
const result = document.querySelector('.result');
const restart = document.querySelector('.restart');


// Setting the Logic

 let win = 0;
 let tie = 0;
 let lose = 0;
 let total = 0;

 function gamesPlayed(){
    total = win + tie + lose;
    totalGame.innerText = total;   
 };
 
 // When the Rock button is clicked
 btn1.addEventListener('click', () => {
    
    // Generate random number
    let randomNumber = Math.ceil(Math.random() * 3);

    if (randomNumber === 1) {
        result.textContent = 'You and Computer chose Rock. You TIE! 😏';
        tie += 1;
        tieScore.innerText = tie;

    }else if (randomNumber === 2){
        result.textContent = 'Computer chose Paper. You LOSE! 😧';
        lose += 1;
        loseScore.innerText = lose;
           
    } else{
        result.textContent = 'Computer chose Scissors. You WIN! 🏆 😀';
        win += 1;
        winScore.innerText = win;
       
    };
        gamesPlayed();
        saveWin();
        saveTie();
        saveLose();
        saveTotal();

});

//When the Paper button is cliked
btn2.addEventListener('click', () => {
    
    // Generate random number
    let randomNumber = Math.ceil(Math.random() * 3);

    if (randomNumber === 1) {
        result.textContent = 'Computer chose Rock. You WIN! 🏆 😃';
        win += 1;
        winScore.innerText = win;
        
    }else if (randomNumber === 2){
        result.textContent = 'You and Computer chose Paper. You TIE! 😏';
        tie += 1;
        tieScore.innerText = tie;
       
    } else{
        result.textContent = 'Computer chose Scissors. You LOSE! 😧';
        lose += 1;
        loseScore.innerText = lose;
    };
        gamesPlayed();
        saveWin();
        saveTie();
        saveLose();
        saveTotal();

});

//When the Scissors button is cliked
btn3.addEventListener('click', () => {
    //Generate random number
    let randomNumber = Math.ceil(Math.random() * 3);

    if (randomNumber === 1) {
        result.textContent = 'Computer chose Rock. You LOSE! 😧';
        lose += 1;
        loseScore.innerText = lose;
       
    }else if (randomNumber === 2){
        result.textContent = 'Computer chose Paper. You WIN! 🏆 😃';
        win += 1;
        winScore.innerText = win;
        
    } else{
        result.textContent = 'You and Computer chose Scissors. You TIE! 😏';
        tie += 1;
        tieScore.innerText = tie;
    };
        gamesPlayed();
        saveWin();
        saveTie();
        saveLose();
        saveTotal();

});
 
// When Restart button is clicked
restart.addEventListener('click', () => {

/*win -= 1 + (win += 1) - 2;
tie -= 1 + (tie += 1) - 2;
lose -= 1 + (lose += 1) - 2;
total -= 1 + (win += 1) - 2;*/


winScore.innerText = win -= 1 + (win += 1) - 2; 
tieScore.innerText = tie -= 1 + (tie += 1) - 2; 
loseScore.innerText = lose -= 1 + (lose += 1) - 2;
totalGame.innerText = total -= 1 + (total += 1) - 2;

result.textContent = 'Game Restarted. Make Your choice! ❤️';

        gamesPlayed();
        saveWin();
        saveTie();
        saveLose();
        saveTotal();

});

// save wins
function saveWin(){
    localStorage.setItem('wins', winScore.innerHTML);
};
winScore.innerHTML = localStorage.getItem('wins') || '';


//save ties
function saveTie(){

    localStorage.setItem('ties', tieScore.innerHTML);
};
tieScore.innerHTML = localStorage.getItem('ties') || '';


// save loses
function saveLose(){
    localStorage.setItem('loses', loseScore.innerHTML);
};
loseScore.innerHTML = localStorage.getItem('loses') || '';

// save total
function saveTotal(){
    localStorage.setItem('total', totalGame.innerHTML);
};

totalGame.innerHTML = localStorage.getItem('total') || '';
