    
document.getElementById("img_codi").addEventListener("click",executa)

let clients=""
let ubicació=""
let antiguitat=0
let codi=""
let dades=""

function executa(){

    codi=prompt("Introdueix el codi a descodificar:")
    dades=codi.split("-")

    if(dades[0]=="CP"){
    client="Client particular"
    }else if(dades[0]=="CE"){
        client="Empresa"
    }else{client="Client anònim"}

    if(dades[1]==10){
        ubicació="local"
    }else if(dades[1]==11){
        ubicació="comarcal"
    }else if(dades[1]==12){
        ubicació="nacional"
    }else if(dades[1]==20){
        ubicació="internacional"
    }else{ubicació="d'ubicació incerta"}

    if(isNaN(dades[2])){
        antiguitat="desconeguts"
    }else {antiguitat=dades[2]}

    alert(client+" "+ubicació+" amb "+antiguitat+" anys d'antiguitat.")

}

    