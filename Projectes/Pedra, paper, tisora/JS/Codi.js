function aleatori(){
    return Math.floor(Math.random() * (3 - 1+1) + 1)
}
function traduccio(jugada){
    if (jugada==1){
        return "pedra"
    }else if(jugada==2){
        return "paper"
    }else if(jugada==3){
        return "tisores"
    }else{
        return "Null"
    }
}
function comparacio(PC, jugador){
    if(PC==jugador){
        alert("Empat!")
    }else if(PC==3 && jugador==1){
        alert("Has guanyat!")
        guanyatsjugador=guanyatsjugador+1
    }else if(PC==1 && jugador==2){
        alert("Has guanyat!")
        guanyatsjugador=guanyatsjugador+1
    }else if(PC==2 && jugador==3){
        alert("Has guanyat!")
        guanyatsjugador=guanyatsjugador+1
    }else {
        alert("Has perdut")
        guanyatsPC=guanyatsPC+1
    }
    actmarcador()
}
function programa(eleccio){
    let PC= aleatori()
    alert("Has escollit "+traduccio(eleccio))
    alert("El capità Ordinador ha escollit "+traduccio(PC))
    comparacio(PC,eleccio)
    if(guanyatsPC==3){
        alert("T'has ofegat! \n El marcador final és: 3-"+guanyatsjugador)
        reinicia()
    }else if(guanyatsjugador==3){
        alert("Has guanyat! Pots viure! \n El marcador final és: 3-"+guanyatsPC)
        reinicia()
    }
}
function reinicia(){
    guanyatsPC=0
    guanyatsjugador=0
    actmarcador()
}
function actmarcador(){
    marcadorjugador.textContent = guanyatsjugador
    marcadorPC.textContent = guanyatsPC
}
let botopedra=document.getElementById("botopedra")
let botopaper=document.getElementById("botopaper")
let bototisores=document.getElementById("bototisores")
let botoreinicia=document.getElementById("botoreinicia")
let jugador=0
let guanyatsPC=0
let guanyatsjugador=0
let marcadorjugador = document.getElementById("jugador")
let marcadorPC = document.getElementById("PC")

botopedra.addEventListener("click", function espera1(){
    programa(1)
})
botopaper.addEventListener("click", function espera2(){
    programa(2)
})
bototisores.addEventListener("click", function espera3(){
    programa(3)
})
botoreinicia.addEventListener("click", reinicia)
