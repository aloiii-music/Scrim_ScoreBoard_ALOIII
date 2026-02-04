let button1 = document.getElementById("HomeScore-btn-1")
let HomeScoreEl = document.getElementById("HomeScore")
let HomeScore = 0 


function increment_btn_one(){
    HomeScore += 1
    HomeScoreEl.textContent = HomeScore
    
}

let button2 = document.getElementById("HomeScore-btn-2")

function increment_btn_two(){
    HomeScore += 2
    HomeScoreEl.textContent = HomeScore
}

let button3 = document.getElementById("HomeScore-btn-3")

function increment_btn_three(){
    HomeScore += 3
    HomeScoreEl.textContent=HomeScore
}

let button0 = document.getElementById("HomeScore-btn-Zero")

function zero_btn(){
    HomeScore = 0 
    HomeScoreEl.textContent = HomeScore
}

