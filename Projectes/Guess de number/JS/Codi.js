function jocusuari(max,min,intents){
    let num=Math.floor(Math.random() * (max - min+1) + min)
    let escollit=0
    let diferencia=num-escollit
    alert("Tens "+intents+" intents")
    while(diferencia!=0 && intents>0){
        escollit=Number(prompt("Introdueix un nombre de "+min+" a "+max))
        diferencia=num-escollit
        intents=comparacio(diferencia, intents)
    }
    if(intents==0){
        alert("Has perdut, t'has quedat sense intents.\nEl nombre era: "+num)
    }
}
function comparacio(diferencia,intents){
    if(diferencia<0){
        intents=intents-1
        alert("És més petit \nIntents restants: "+intents)
        return intents
    }else if(diferencia==0){
        alert("L'has endevinat")
    }else{
        intents=intents-1
        alert("És més gran \nIntents restants: "+intents)
        return intents
    }
}
function demanamax(){
    let max=0
    max=Number(prompt("Introdueix el nombre màxim: "))
    return max
}
function demanamin(){
    let min=0
    min=Number(prompt("Introdueix el nombre minim: "))
    return min
}
function demanaintents(){
    let intents=0
    intents=Number(prompt("Introdueix el nombre d'intents: "))
    return intents
}
function usuaripensa(){
   let max= demanamax()
   let min= demanamin()
   while (min >= max) {
    alert("El valor mínim ha de ser més petit que el valor màxim.")
    max= demanamax()
    min= demanamin()
   }
   let intents= demanaintents()
   jocordinador(max,min,intents)
}
function jocordinador(max,min,intents){
    let num=0
    let resultat=""
    while(resultat!="igual" && intents>0){
    num=Math.floor(Math.random() * (max - min+1) + min)
    resultat=prompt("És més gran, igual o més petit que "+num+"?")
    if (resultat=="igual"){
        alert("Ha guanyat l'ordinador")
    }else if(resultat=="més gran"){
        min=num+1
        intents=intents-1
        alert("Intents restants: "+intents)
    }else {
        max=num-1
        intents=intents-1
        alert("Intents restants: "+intents)
    }
}
if(intents==0){
    alert("Has guanyat, l'ordinador s'ha quedat sense intents.")
}
}
function usuariendevina(){
   let max= demanamax()
   let min= demanamin()
   let intents= demanaintents()
   jocusuari(max,min,intents)
}
function personalitza(){
    let resposta
    resposta=prompt("Què vols fer? \nendevinar o pensar en un nombre")
    if (resposta=="endevinar"){
        usuariendevina()
    }else if(resposta=="pensar en un nombre") {
        usuaripensa()
    }else{
        alert("Has introduït un valor incorrecte")
    }
}

let botofacil=document.getElementById("botofacil")
let botodificil=document.getElementById("botodificil")
let botousuari=document.getElementById("botousuari")
let botopersonalitzat=document.getElementById("botopersonalitzat")


botofacil.addEventListener("click", function espera1(){
    jocusuari(10,1,3)
})
botodificil.addEventListener("click", function espera2(){
    jocusuari(20,1,6)
})
botousuari.addEventListener("click", usuaripensa)
botopersonalitzat.addEventListener("click", personalitza)