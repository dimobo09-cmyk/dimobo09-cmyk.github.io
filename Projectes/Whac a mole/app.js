
function cookie(){
    if (getCookie("clau")==1234) {
        capa_joc.style.display = "grid"
        document.documentElement.style.backgroundImage="url('imatges/castell1.png')"
        document.getElementById("titol").style.color="white"

    }else {
        document.documentElement.style.backgroundImage="url('imatges/inici2.png')"
        capa_acces.style.display="flex"
    }
}

function accedir(){
    formulari = document.querySelectorAll(".text_form")
    if(formulari[1].value== 1234){
        var expira = new Date();
        expira.setTime(expira.getTime() + (1000 * 60 * 5));
        document.cookie = "clau=" + formulari[1].value + ";expires=" + expira.toUTCString()
        capa_acces.style.display="none"
        document.documentElement.style.backgroundImage="url('imatges/castell1.png')"
        document.getElementById("titol").style.color="white"
        capa_joc.style.display="grid"
    }else {
        document.getElementById("missatge").innerHTML="Contrasenya incorrecta"
    }
}

function getCookie(name) {
    var value = "; " + document.cookie;
    var parts = value.split("; " + name + "=");
    if (parts.length == 2) return parts[1].split(";")[0]
}

function temps() {
    currentTime--
    timeLeft.textContent = "Temps: "+currentTime
    if (currentTime == 0) {
        document.getElementById("punt_final").innerHTML="Has aconseguit eliminar a "+result+" paneroles."
        reiniciar_partida()
    }
}

function reiniciar_partida(){
    clearInterval(temporitzador)
    clearInterval(timerId)
    currentTime=60
    timeLeft.textContent = "Temps: "+currentTime
    result=0
    score.textContent = "Puntuació: "+result
    squares.forEach(squares => {squares.classList.remove("mole1")})
    squares.forEach(squares => {squares.classList.remove("mole2")})
    joc=false
    capa_over.style.display="flex"
}

function randomSquare() {
    squares.forEach(squares => {squares.classList.remove("mole2")})
    squares.forEach(squares => {squares.classList.remove("mole1")})
    let casella_mole=squares[Math.floor(Math.random() * 9)] 
    let num=Math.floor(Math.random() * 10)
    if (num==1){
        num=1
    }else {num=2}
    casella_mole.classList.add('mole'+num)
}

function moveMole() {
    if(joc==false){
        joc=true
        timerId = setInterval(randomSquare, 1000)
        temporitzador = setInterval(temps, 1000)
    }
}

const squares = document.querySelectorAll('.square')
const mole = document.querySelector('.mole')
const timeLeft = document.querySelector('#time-left')
const score = document.querySelector('#score')
const capa_joc= document.getElementById("capa_joc")
const capa_acces= document.getElementById("capa_acces1")
const capa_over= document.getElementById("game_over")

let result = 0
let currentTime = 60
let timerId = null
let usuari=""
let contrasenya=""
let formulari=""
let temporitzador=""
let joc=false

squares.forEach (square => {
    square.addEventListener('mousedown', () => {
    if (square.classList.contains("mole2")) {
    result++
    score.textContent = "Puntuació: "+result
    square.classList.remove("mole2")
    hitPosition = null
    }else if(square.classList.contains("mole1")){
        square.classList.remove("mole1")
        document.getElementById("punt_final").innerHTML="Has aconseguit eliminar a "+result+" paneroles i a Will Smith"
        reiniciar_partida()

    }
})
})

cookie()

document.getElementById("enviar_formulari").addEventListener("click", ()=>{accedir()})

document.getElementById("boto_jugar").addEventListener("click", ()=>{moveMole()})

document.getElementById("acceptar").addEventListener("click", ()=>{capa_over.style.display="none"})





