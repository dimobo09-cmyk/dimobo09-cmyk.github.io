var musica= new Array()
musica[0]= ["autistic.png","Autistic Warrior","Rollercoaster Life","life.png","life.mp3","Nascut i criat a Long Island, Nova York. La seva trajectòria va començar ben d'hora, ja que amb només 14 anys ja treballava com a DJ tant en l'àmbit escolar com en festes privades. Aquesta experiència com a punxadiscos li va permetre comprendre profundament la cultura musical i va encendre en ell una ambició que l'ha acompanyat des de llavors: complir el seu somni de convertir-se en compositor i intèrpret.","https://autisticwarrior.com/"]
musica[1]= ["jeff.png","Jeff The Second","Wait For Me","jeff_img.png","wait.mp3","Jeff the Second és un guitarrista i productor musical resident a Los Angeles, conegut pel seu estil EDM N' Roll. Després d'anys com a músic de sessió a París, va llançar el seu projecte en solitari fusionant rock i electrònica. Amb èxits com Sleepless i Jetfire, destaca per les seves actuacions enèrgiques on combina la producció de DJ amb solos de guitarra elèctrica.","https://www.youtube.com/channel/UCKBQRa1_ZugRI6USGwxkcug"]
musica[2]= ["usuari.png","Rene1905","The Perfect Stranger","stranger.png","stranger.mp3","A més de la seva passió per la fotografia, Rene1905 comparteix a Pixabay una col·lecció de composicions musicals d'estil cinemàtic i ambiental. Les seves pistes, sovint descrites com a relaxants, busquen evocar emocions profundes i atmosferes serenes. És un creador versàtil que ofereix contingut lliure de drets per a projectes audiovisuals, fusionant la seva sensibilitat visual amb un sentit auditiu harmònic.","https://pixabay.com/es/users/rene1905-9706866/"]

var posi=0
var mode_premium=false
var mode_random=false

var boto_confi=document.getElementById("boto_confi")
var audio=document.getElementById("audio")
var boto_premium=document.getElementById("boto_premium")
var boto_mode_color=document.getElementById("boto_aspecte")
var boto_random=document.getElementById("boto_random")
var boto_aceptar=document.getElementById("boto_aceptar")
var contenidor_confi=document.getElementById("confi")


for(x=0; x< musica.length; x++) {

	document.getElementById("img"+x).src = "img/" + musica[x][3]

}

boto_confi.addEventListener("click", () => {

	if (contenidor_confi.style.display === "flex"){

		contenidor_confi.style.display= "none"

		if(window.innerWidth < 600){

			document.getElementById("titol").style.display="flex"

		}

	}
	else {

		document.getElementById("confi").style.display = "flex"

		if(window.innerWidth < 600){

			document.getElementById("titol").style.display="none"

		}
	}

})

boto_random.addEventListener("click", () => {

	if(mode_random!=true){
		mode_random=true
		document.getElementById("img_mode_random").src="img/barajar2.png"
	}else{
		mode_random=false
		document.getElementById("img_mode_random").src="img/barajar.png"
	}

})

boto_mode_color.addEventListener("click", ()=> {

	document.documentElement.classList.toggle("dark")

	if(document.documentElement.classList.contains("dark")){document.getElementById("img_modecolor").src="img/soleado.png"}
	else{

		if(mode_premium!=true){document.getElementById("img_logo").src="img/logo1.png"}

		document.getElementById("img_modecolor").src="img/luna.png"
	}
})

boto_premium.addEventListener("click", ()=> {

	if(mode_premium!=true){

	 mode_premium=true
	 boto_premium.innerHTML="Cancel·lar Subscripció"
	 document.getElementById("subs").style.display="flex"
	 document.getElementById("img_logo").src="img/logo3.png"
	 document.getElementById("titol").innerHTML= "DIMOBOX Premium"
	 document.getElementById("img"+posi).style.boxShadow="10px 10px 8px 3px rgba(148, 148, 40, 0.667)"


	}else{

		mode_premium=false
		boto_premium.innerHTML="Passa't a PREMIUM"
		document.getElementById("img_logo").src="img/logo1.png"
		document.getElementById("titol").innerHTML= "DIMOBOX"
		document.getElementById("img"+posi).style.boxShadow="10px 10px 8px 3px rgba(43, 117, 54, 0.499)"
	}
	
})

boto_aceptar.addEventListener("click", ()=>{document.getElementById("subs").style.display="none"})

audio.addEventListener("timeupdate", () => {

	if(audio.currentTime>=60 && mode_premium!=true){

		document.getElementById("img"+posi).style.boxShadow="10px 10px 8px 3px #7d7d7d93"


		if(mode_random==true){
			random()
		}else{seguent()}

	}else if(audio.currentTime==audio.duration){
			document.getElementById("img"+posi).style.boxShadow="10px 10px 8px 3px #7d7d7d93"

			if(mode_random==true){
				random()
			}else{seguent()}
		}
})

audio.addEventListener("play", () => {
	document.getElementById("portada").classList.add("girant");
});
  
audio.addEventListener("pause", () => {
	document.getElementById("portada").classList.remove("girant");
});


play(posi)
audio.pause()

	
function play(numero) {

	document.getElementById("img"+posi).style.boxShadow="10px 10px 8px 3px #7d7d7d93"
	posi= numero	
	document.getElementById("img_autor").src= "img/" + musica[posi][0]
	document.getElementById("text_bio").innerHTML="<b>"+ musica[posi][1]+"<b/>"
	document.getElementById("titol_can").innerHTML= musica[posi][2]
	document.getElementById("portada").src= "img/" + musica[posi][3]
	audio.src= "audio/" + musica[posi][4]
	document.getElementById("descripcio").innerHTML= musica[posi][5]
	document.getElementById("link_bio").href=musica[posi][6]

	audio.play()

	if(mode_premium==false){
		document.getElementById("img"+posi).style.boxShadow="10px 10px 8px 3px rgba(43, 117, 54, 0.499)"
	}else{
		document.getElementById("img"+posi).style.boxShadow="10px 10px 8px 3px rgba(148, 148, 40, 0.667)"
	}
}

function sobre(numero) {

	if(window.innerWidth >= 600){

		document.getElementById("sob"+numero).innerHTML = musica[numero][2]+ "<br/><br/>"+ musica[numero][1]

		if(document.documentElement.classList.contains("dark")){document.getElementById("musi"+numero).style.borderBottom="1px solid rgba(232, 253, 235, 0.25)"}
		else{document.getElementById("musi"+numero).style.borderBottom="1px solid rgba(0, 0, 0, 0.25)"}

	}

}

function sortir(numero) {

document.getElementById("sob"+numero).innerHTML = ""
document.getElementById("musi"+numero).style.borderBottom=""


}

function seguent(){

	if(posi==musica.length-1){posi=0}
	else{posi++}
	play(posi)

}

function random(){

	posi1=posi
	posi2=posi

	while(posi1==posi2){
		posi2= Math.floor(Math.random() * (2 - 0+1) + 0)
	}

	play(posi2)

}
