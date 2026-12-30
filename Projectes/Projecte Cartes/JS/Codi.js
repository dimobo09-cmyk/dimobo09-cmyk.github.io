function botoinfo(){
	var info = document.getElementById("info")
	if (info.style.display === "none"){
     info.style.display = "block"
     document.getElementById("boto_tancar").style.backgroundImage="url(icon/creu.png)"
    }else{
    document.getElementById("boto_tancar").style.backgroundImage="url(icon/lupa.png)"
    info.style.display = "none"
    }

}


function joc(){

    joc_iniciat=true

    document.getElementById("tapadera").style.display="none"
    document.getElementById("tapadera").style.zIndex="-1"

    reiniciar_partida()
    omplir()
    mostra_cartes()

}

function reiniciar_partida() {

    if (timerId !== null) clearInterval(timerId)
    if (timeoutParella !== null) clearTimeout(timeoutParella)
  
    timerId = null
    temps_iniciat = false
  
    fetes = 0
    intents = 0
    segons = 80

    torn = 0
    parella1 = null
    parella2 = null
    timeoutParella = null
  
    document.getElementById("temps").innerHTML = "Dies: 80"
    document.getElementById("intents").innerHTML = "Intents: 0"
    document.getElementById("parelles").innerHTML = "Visitats: 0"
  
    for (let i = 0; i < botons.length; i++) {
      botons[i].disabled = false
      botons[i].style.backgroundImage = ""
      album[i] = ""
    }
}

function omplir() {
	for (var a = 0; a < 8; a++)  {
		for(b=1; b < 3 ; b++)  {
	  		var omplert = true
		    while(omplert==true)  {
				var posi = Math.floor(Math.random() * 16)
		        if(botons[posi].style.backgroundImage == "") omplert = false
  	    	}
     		var imatge ="url(" + 'img/' +a+ ".png)"
     		botons[posi].style.backgroundImage= "url(icon/Revers_transparent.png)"
     		album[posi] = imatge
    	 }
  	}
}

function mostra_cartes(){
    for(posi=0; posi<botons.length; posi++){
    botons[posi].style.backgroundImage=album[posi]
    botons[posi].disabled=true
    }
    setTimeout(function(){
        for (var i = 0; i < botons.length; i++) {
          botons[i].style.backgroundImage = "url(icon/Revers_transparent.png)"
          botons[i].disabled=false

        }
      }, 1000)
}


function clicar(event) {

    if(joc_iniciat==false) return

    if(temps_iniciat==false) {
        timerId=setInterval('comptador()',1000)
        temps_iniciat=true
    }

	var botoPulsat = event.target
	var index = botons.indexOf(botoPulsat)

    if (timeoutParella !== null) {
        clearTimeout(timeoutParella)
        timeoutParella = null
    
        botons[parella1].style.backgroundImage = "url(icon/Revers_transparent.png)"
        botons[parella2].style.backgroundImage = "url(icon/Revers_transparent.png)"
        botons[parella1].disabled = false

        parella1 = null
        parella2 = null
    
        torn = 0
    }

    torn++

    if(torn > 2 ) return 

	if(torn ==1 ) {

    parella1 = index 
	botons[parella1].style.backgroundImage= album[parella1] 
    botons[parella1].disabled = true 

    }

	if(torn == 2 ){
		intents++

        parella2=index
        botons[parella2].style.backgroundImage = album[parella2]

		document.getElementById("intents").innerHTML= "Intents: " + intents

        if(album[parella1] == album[parella2] ){
            fetes++
            document.getElementById("parelles").innerHTML= "Visitats: " + fetes

            if(fetes ==8) acabar_partida()

            botons[parella2].disabled = true
            torn=0

            parella1 = null
            parella2 = null

        } 

        else
        {
            timeoutParella=setTimeout(function(){

            botons[parella1].style.backgroundImage= "url(icon/Revers_transparent.png)"
            botons[parella2].style.backgroundImage= "url(icon/Revers_transparent.png)"

            torn=0

            botons[parella1].disabled = false 

            timeoutParella=null 

            parella1 = null
            parella2 = null

            }, 2000)
        }
	} 	
}

function comptador()
{
	var conta = document.getElementById("temps")
    segons--
    conta.innerHTML = "Dies: " + segons
    if(segons == 0) acabar_partida()
}

function acabar_partida()
{
    temps_trigat=80-segons

    if(timerId!==null)clearInterval(timerId)

    document.getElementById("final").style.display="flex"
    document.getElementById("formulari").style.display="flex"

    if(fetes==8){
        document.getElementById("imatge_final").style.backgroundImage="url(icon/victory.png)"
    } else document.getElementById("imatge_final").style.backgroundImage="url(icon/gameover.png)"

    temps_iniciat=false
    timerId=null
    joc_iniciat=false
}


function leaderboard(nom){

    document.getElementById("final").style.display="none"
    document.getElementById("formulari").style.display="none"
    document.getElementById("tapadera").style.zIndex="500"
    document.getElementById("tapadera").style.display="block"

    document.getElementById("temps").innerHTML = "Dies: 80"
    document.getElementById("intents").innerHTML = "Intents: 0"
    document.getElementById("parelles").innerHTML = "Visitats: 0"

    ranquing.push([nom,fetes,intents,temps_trigat])
    ordenar()
    mostrallistat()
}

function mostrallistat(){
    lloc=1
    elements_ranquing="<tr><th>Posició</th><th>Nom</th><th>Llocs Visitats</th><th>Intents</th><th>Dies trigats</th></tr>"
    for(posi=0;posi<ranquing.length;posi++){
        elements_ranquing+="<tr><td>"+lloc+"</td><td>"+ranquing[posi][0]+
        "</td><td>"+ranquing[posi][1]+"</td><td>"+ranquing[posi][2]+"<td>"+ranquing[posi][3]+"</td></tr>"
        lloc++
    }
    document.getElementById("table_leaderboard").innerHTML=elements_ranquing
}

function ordenar(){
    ranquing.sort(function (a,b){
        if(a[1]===b[1]){
            if(a[2]===b[2]){
                return a[3]-b[3]
            }else {
                return a[2]-b[2]
            }
        }else {
            return b[1]-a[1]
        }
    })
}


var joc_iniciat= false

var album = new Array(16)

var fetes = 0 
var intents = 0 
var segons = 80 

var torn = 0 
var parella1 =null
var parella2= null
var timeoutParella= null

var botons = Array.from(document.getElementsByTagName("button"))

var timerId = null
var temps_iniciat=false

var ranquing=[["Carme",8,12,67],["Gabriel",8,24,19],["Rosa",8,12,73],["Santiago",5,13,80],["Simón",6,20,80]]

var temps_trigat=0

document.getElementById("boto_tancar").addEventListener("click",botoinfo)

document.getElementById("boto_jugar").addEventListener("click", joc)

botons.forEach(x => x.addEventListener("click", clicar))

document.getElementById("enviar_formulari").addEventListener("click", function(){leaderboard(document.getElementById("text_formulari").value)})

document.getElementById("formulari").addEventListener("submit", function(i){
    i.preventDefault()
})

ordenar()
mostrallistat()
