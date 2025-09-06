let gameseq = [];
let userseq = [];
let btns = ['green', 'red', 'yellow', 'blue'];
let start = false;
let level = 0;

let h2 = document.querySelector("h2");

// Start game on keypress
document.addEventListener("keydown", function () {
    if (!start) {
        start = true;
        level = 0;
        gameseq = [];
        userseq = [];
        h2.innerText = "Game Started!";
        setTimeout(levelup, 500);
    }
});

// Flash effect for Simon's sequence
function btnflash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 250);
}

// Flash effect for user press
function userflash(btn) {
    btn.classList.add("userflash");
    setTimeout(function () {
        btn.classList.remove("userflash");
    }, 150);
}

// Go to next level
function levelup() {
    userseq = [];
    level++;
    h2.innerText = `Level ${level}`;
    // Pick random button
    let randomnum = Math.floor(Math.random() * 4);
    let randombtn = btns[randomnum];
    gameseq.push(randombtn);

    // Show the sequence to the user
    let i = 0;
    let interval = setInterval(() => {
        let btn = document.getElementById(gameseq[i]);
        btnflash(btn);
        i++;
        if (i >= gameseq.length) clearInterval(interval);
    }, 600);
}

// Check user's answer
function check(idx) {
    if (userseq[idx] !== gameseq[idx]) {
        h2.innerText = `Game Over! Score: ${level} (Press any key to restart)`;
        document.body.classList.add("game-over");
        setTimeout(() => document.body.classList.remove("game-over"), 200);
        start = false;
        gameseq = [];
        userseq = [];
        level = 0;
        return;
    }
    if (userseq.length === gameseq.length) {
        setTimeout(levelup, 1000);
    }
}

// Handle user button press
let allbtns = document.querySelectorAll(".btn");
for (let btn of allbtns) {
    btn.addEventListener("click", function () {
        if (!start) return;
        let btnid = this.getAttribute("id");
        userseq.push(btnid);
        userflash(this);
        check(userseq.length - 1);
    });
}
