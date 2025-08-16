let score = 0;
let curTime = 0;
let missedBalloon = 0;
let difficulty = 1300;
let updateScoreCookie = false;
let updateTimeCookie = false;
var playInterval
var timeInterval
var bScore = 0;
var bTime = 0;
const scoreElement = document.getElementById("score");
const bestScoreElement = document.getElementById("bestScore");
const sTimeElement = document.getElementById("sTime");
const bTimeElement = document.getElementById("bestTime");
const missNumElement = document.getElementById("missNum");
const gameArea = document.querySelector(".gameArea");
const gameOverElement = document.getElementById("gameOver");
const startElement = document.getElementById("gameStarter");
const finalScoreElement = document.getElementById("finalScore");
const finalTimeElement = document.getElementById("finalTime");

function setEasy() {
    difficulty = 1300;
}

function setMedium() {
    difficulty = 850;
}

function setHard() {
    difficulty = 600;
}

function popBalloon(balloon) {
    gameArea.removeChild(balloon);
    if (balloon.className == "balloon1") {
        score += 1;
    } else if (balloon.className == "balloon2") {
        score += 2;
    } else {
        score += 5;
    }

    scoreElement.innerHTML = score;
    if (bestScoreElement.innerHTML < score) {
        bestScoreElement.innerHTML = score;
        updateScoreCookie = true;
    }
}

let redNum = 0.6;
let blueNum = 0.9;

function spawnBalloon() {
    let balloon = document.createElement("div");

    // create balloons
    let randomDecimal = Math.random()
    if (randomDecimal <= redNum) {
        balloon.classList.add("balloon1");
    } else if (randomDecimal <= blueNum) {
        balloon.classList.add("balloon2");
    } else {
        balloon.classList.add("balloon3");
    }

    balloon.style.left = `${Math.random() * 90}vw`;  
    balloon.onclick = () => popBalloon(balloon);
    gameArea.appendChild(balloon);

    balloon.addEventListener("animationend", () => {
        gameArea.removeChild(balloon);
        missedBalloon++;
        missNumElement.innerHTML = missedBalloon;
        checkGameOver();
    });
}

function checkGameOver() {
    if (missedBalloon > 9) {
        if (updateScoreCookie) {
            document.cookie = "bestScore=" + score;
        }

        if (updateTimeCookie) {
            document.cookie = "bestTime=" + curTime;
        }
        finalScoreElement.innerHTML = score;
        finalTimeElement.innerHTML = curTime;
        gameOverElement.style.display = "block";
        clearInterval(playInterval)
        clearInterval(timeInterval)
        const balloons1 = gameArea.querySelectorAll(".balloon1");
        balloons1.forEach(balloon => {
            gameArea.removeChild(balloon);
        });
        const balloons2 = gameArea.querySelectorAll(".balloon2");
        balloons2.forEach(balloon => {
            gameArea.removeChild(balloon);
        });
        const balloons3 = gameArea.querySelectorAll(".balloon3");
        balloons3.forEach(balloon => {
            gameArea.removeChild(balloon);
        });
        
    }
}


function addTime() {
    curTime++;
    sTimeElement.innerHTML = curTime;
    if (curTime > bTimeElement.innerHTML) {
        bTimeElement.innerHTML = curTime;
        updateTimeCookie = true;
    }
    if (curTime == 20) {
        redNum -= 0.1;
        blueNum -= 0.1;
    }
    if (curTime == 40) {
        redNum -= 0.1;
        blueNum -= 0.1;
    }
    if (curTime == 60) {
        redNum -= 0.1;
        blueNum -= 0.1;
    }
    if (curTime == 100) {
        redNum -= 0.1;
        blueNum -= 0.1;
    }

}

function startGame() {
    if (startElement.innerHTML == "Start") {
        startElement.innerHTML = "Restart"
        playInterval = setInterval(spawnBalloon, difficulty);  
        timeInterval = setInterval(addTime, 1000);
    } else {
        score = 0;
        missedBalloon = 0;
        curTime = 0;
        redNum = 0.6;
        blueNum = 0.9;
        let updateScoreCookie = false;
        let updateTimeCookie = false;
        scoreElement.innerHTML = score;
        sTimeElement.innerHTML = curTime;
        missNumElement.innerHTML = missedBalloon;
        gameOverElement.style.display = "none";
        playInterval = setInterval(spawnBalloon, difficulty);  
        timeInterval = setInterval(addTime, 1000);
    }
}


function showRule() {
    let rule = document.getElementById("gameRule")
    rule.style.display = 'block'

}

function closeRule() {
    let rule = document.getElementById("gameRule")
    rule.style.display = 'none'

}

// update best score when open the window
window.onload = function() {
    var cookieArr = document.cookie.split(/[=;]/);
    for (var i = 0; i < cookieArr.length; i++) {
        var cookieKey = cookieArr[i].trim();
        if (cookieKey == "bestScore") {
            bScore = parseInt(cookieArr[i+1]);
        }
        if (cookieKey == "bestTime") {
            bTime = parseInt(cookieArr[i+1]);
        }
    };
    bestScoreElement.innerHTML = bScore;
    bTimeElement.innerHTML = bTime;
}


