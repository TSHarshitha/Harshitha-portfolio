'use strict';
/*
console.log(document.querySelector('.message').textContents)
document.querySelector('.message').textContent='correct vae'
document.querySelector('.number').textContent=14
console.log(document.querySelector('.guess').value)
document.querySelector('.guess').value=23
console.log(document.querySelector('.guess').value)
*/
let score = 20
let highscore = 0
let secretnumber = Math.trunc(Math.random() * 20) + 1

document.querySelector('.check').addEventListener('click', function () {
    const guess = Number(document.querySelector('.guess').value)
    console.log(guess)
    if (!guess) {
        document.querySelector('.message').textContent = 'Enter the no'
    }
    else if (guess === secretnumber) {
        document.querySelector('.number').textContent = secretnumber
        document.querySelector('.message').textContent = 'Nailed it 💗'
        document.querySelector('main').style.backgroundColor = '#a9f59aff'
        document.querySelector('.number').style.width = '30rem'
        if (score > highscore) {
            highscore = score;
            document.querySelector('.highscore').textContent = highscore
        }
    }
    else if (guess !== secretnumber) {
        if (score > 1) {
            document.querySelector('.message').textContent = guess > secretnumber ? 'Oops! Too high 💗 ' : 'Oops! Too low 💗'
            score--;
            document.querySelector('.score').textContent = score
        }
        else {
            document.querySelector('.message').textContent = 'You fought well, but lost 💗'
            document.querySelector('.score').textContent = '0'
        }
    }
})
//again assignment 
document.querySelector('.again').addEventListener('click', function () {
    score = 20
    secretnumber = Math.trunc(Math.random() * 20) + 1
    document.querySelector('.score').textContent = score;
    document.querySelector('.number').textContent = '?';
    document.querySelector('.message').textContent = 'Start guessing'
    document.querySelector('.guess').value = '';
    document.querySelector('main').style.backgroundColor =' #e7f5ff';
    document.querySelector('.number').style.width = '15rem'
})

