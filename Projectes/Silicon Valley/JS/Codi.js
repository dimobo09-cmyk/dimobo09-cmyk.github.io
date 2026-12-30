var llocs = new Array();

llocs[0] = ["Google","37.4220","-122.0841","img/google.png", "Google va ser una de les empreses tecnològiques més importants del món. Fou coneguda pel seu cercador, Android, Google Maps, YouTube i els seus serveis al núvol.", "1600 Amphitheatre Pkwy, Mountain View, CA 94043", "https://about.google", "37.5220", "img/google-icon.png", "#F8813A"]

llocs[1] = ["Meta","37.4849","-122.1484","img/meta.png", "Meta va ser l’empresa responsable de Facebook, Instagram, WhatsApp i altres plataformes socials. També va desenvolupar projectes relacionats amb la intel·ligència artificial, la realitat virtual i el metavers.", "1 Meta Way, Menlo Park, CA 94025", "https://www.meta.com", "37.5849", "img/meta-icon.png", "#00C992" ]

llocs[2] = ["Apple","37.3347","-122.0089","img/Apple.jpg", "Apple fou coneguda per crear productes com l’iPhone, l’iPad, el Mac i l’Apple Watch. Destaca per combinar tecnologia, disseny i facilitat d’ús. La seva seu, Apple Park, és un dels edificis més reconeixibles de Silicon Valley.", "One Apple Park Way, Cupertino, CA 95014", "https://www.apple.com", "37.4347", "img/apple-icon.png",  "#A3A3A3"]

llocs[3] = ["Nvidia","37.3709","-121.9671","img/NVIDIA.jpg", "Nvidia va destacar per les seves targetes gràfiques, però també fou clau en la intel·ligència artificial, els videojocs, els centres de dades i la computació avançada.", "2788 San Tomas Expressway, Santa Clara, CA 95051", "https://www.nvidia.com", "37.4709", "img/NVIDIA-icon.png", "#76B900"]

llocs[4] = ["HP","37.4432","-122.1558","img/HP.jpg", "HP fou una empresa històrica de Silicon Valley especialitzada en ordinadors, impressores i solucions tecnològiques. Va ser una de les companyies que va ajudar a impulsar el creixement tecnològic de la zona.", "1501 Page Mill Road, Palo Alto, CA 94304", "https://www.hp.com","37.5432", "img/HP-icon.png", "#e0e0e0"]

llocs[5] = ["Intel","37.3876","-121.9634","img/intel.jpg", "Intel fou una de les empreses més importants en la fabricació de processadors i components electrònics. Va ser una peça clau en l’evolució de la informàtica moderna.", "2200 Mission College Blvd, Santa Clara, CA 95054", "https://www.intel.com", "37.4876", "img/intel-icon.png", "#64BDFF"]

llocs[6] = ["Adobe","37.3304","-121.8940","img/adobe.jpg", "Adobe fou famosa pels seus programes de disseny, edició i creativitat digital, com Photoshop, Illustrator, Premiere Pro i Acrobat. Les seves eines s’utilitzaven en fotografia, vídeo, disseny gràfic, publicitat i creació de contingut professional.", "345 Park Avenue, San Jose, CA 95110", "https://www.adobe.com", "37.4304", "img/adobe-icon.png", "#FF0000"]

llocs[7] = ["Sony","37.36934766875313","-121.91370956330478","img/SONY.png", "Sony va ser una empresa tecnològica japonesa amb presència en entreteniment, videojocs, música, cinema i electrònica. És coneguda per PlayStation, càmeres, televisors i productes audiovisuals.", "2207 Bridgepointe Pkwy, San Mateo, CA 94404", "https://www.sony.com", "37.46934766875313", "img/sony-icon.png", "#c99600"]

llocs[8] = ["Cisco","37.4098","-121.9422","img/cisco.jpg", "Cisco estava especialitzada en xarxes, comunicacions i seguretat informàtica. Les seves tecnologies permetien connectar ordinadors, servidors i empreses a internet de manera eficient i segura.", "3098 Olsen Drive, San Jose, CA 95128", "https://www.cisco.com","37.5098", "img/cisco-icon.png", "#004BAF"]

llocs[9] = ["Tesla","37.505458750183834","-121.94436302580824","img/tesla.jpg", "Tesla fou coneguda pels seus cotxes elèctrics, bateries i solucions d’energia sostenible. Va impulsar la popularització del vehicle elèctric i també treballava en programari, conducció assistida i sistemes energètics per a llars i empreses.", "45500 Fremont Blvd, Fremont, CA 94538", "https://www.tesla.com/","37.605458750183834", "img/tesla-icon.png", "#E82127"]

var map = L.map('map').setView([37.432493926914574, -121.98002444400943], 1)
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map)

var markers = [] // Array que guardara els punts 

// Fem un bucle per tots els llocs de la llista de punts     
for(let x=0;x< llocs.length;x++) {

    // Aquest popup es la caixa emergent que es mostra al fer clic a un POI en el mapa
    var popup = L.popup({
    maxWidth: 300,
    maxHeight: 200
    })

    var img_icon = L.divIcon({

        className: "icona-poi",
        html:
            '<div class="pin-poi" style="background-color:' + llocs[x][9] + '">' +
                '<div class="cercle-logo">' +
                    '<img src="' + llocs[x][8] + '" class="logo-poi">' +
                '</div>' +
            '</div>',
        iconSize: [46, 58],
        iconAnchor: [23, 58],
        popupAnchor: [-5, -55]

    })
    
    var popup = L.popup()
    .setLatLng([llocs[x][1],llocs[x][2]]) // agafa coordenades del punt
    .setContent(

        '<div class="popup-empresa">' +

            '<h4 class="popup-nom">' +
                llocs[x][0] +
            '</h4>' +

            '<p class="popup-direccio">' +
                llocs[x][5] +
            '</p>' +

            '<a class="popup-visita" href="' + llocs[x][6] + '" target="_blank">' +
                'VISITA' +
            '</a>' +

        '</div>'

    )
    
    // Crea contingut del POI que apareixerà quan cliquem 
    let marker=(L.marker([llocs[x][1],llocs[x][2]],{

        opacity: 0,
        icon: img_icon

    }).bindPopup(popup).addTo(map)) // afegim el punt al mapa i també l'afegim a l'array de punts que es diu markers 
    marker.index = x
    markers.push(marker)
}


map.on("popupopen", function (info) {

    var posi= info.popup._source.index //demana el nom de la popup que s'ha obert i troba la posició de la empresa dins la array markers
    mostra_foto(posi)
    mou_bombolla(posi)
    map.flyTo([llocs[posi][7], llocs[posi][2]], 10)

})

// Funció que controla la visiblitats del punts segons cliquem sobre del nom del lloc. Fa efecte interruptor de si/no           
function visibilitat(index) {
    
    var  opacity = markers[index].options.opacity

    if (opacity == 0) {

        markers[index].setOpacity(1)
        mostra_foto(index)
        mou_bombolla(index)

    } else {

        markers[index].setOpacity(0)
        document.getElementById("element-"+index).classList.remove("visitats")
        document.getElementById("element-"+index).classList.remove("gran")

        if(document.getElementById("nom-empresa").textContent == llocs[index][0]){
            amaga_foto()
            document.getElementById("bombolla-llista").style.opacity=0
            map.flyTo([37.432493926914574, -121.98002444400943], 10)

        }
        
    }
    
}

// Fem la llista de punts que conté un enllaç que al clicar mostra el punt al mapa si esta amagat i a l'inreves 
var frase = '<div id="bombolla-llista"></div>'

for (x = 0; x < llocs.length; x++) {

    frase += "<a href='javascript:visibilitat(" + x + ")'class='element-llista' id='element-" + x + "'><li>" +
    llocs[x][0] +"</li></a>";

}

// Omplim la capa llista amb la llista de punts 
document.getElementById("llista").innerHTML = frase

// Mostra la foto quan passem per sobre un LI del nom de lloc 
function mostra_foto(event) {

    var foto = llocs[event][3]; // Agafem la url de la foto de la llista 
    var frase = '<img src="' + foto + '"/>' // Construim per veure la imatge 
    document.getElementById("foto").innerHTML = frase // Enviem a la capa foto 
    document.getElementById("nom-empresa").innerHTML = llocs[event][0]
    document.getElementById("text-descripcio").style.fontSize="18px"
    document.getElementById("text-descripcio").innerHTML = llocs[event][4]
    map.flyTo([llocs[event][7], llocs[event][2]], 10)

}

// Funció per amagar la foto 
function amaga_foto() {

    document.getElementById("foto").innerHTML = ""
    document.getElementById("nom-empresa").innerHTML = "ARXIU TECNOLÒGIC"
    document.getElementById("text-descripcio").innerHTML = "Benvingut al Museu Espacial de Silicon Valley. Des d’aquesta nau, podràs observar alguns dels punts més importants de la història tecnològica. Cada POI representa una empresa que va canviar la manera com ens comuniquem, treballem, ens movem i entenem el món digital. Explora el mapa, activa els punts i descobreix les grans companyies que van formar aquest univers d’innovació."
    document.getElementById("text-descripcio").style.fontSize="23px"

}

document.getElementById("boto-info").addEventListener("click", ()=> {

    amaga_foto()
    document.getElementById("bombolla-llista").style.opacity= 0

    for (x = 0; x < llocs.length; x++) {
        document.getElementById("element-"+x).classList.remove("gran")
    }

    map.flyTo([37.432493926914574, -121.98002444400943], zoomActual)

})

function mou_bombolla(posi) {

    for (x = 0; x < llocs.length; x++) {
        document.getElementById("element-"+x).classList.remove("gran") //fes que tots els elements de la llista tinguin la mateixa mida
    }

    var element = document.getElementById("element-" + posi) //agafa l'id de l'element que ha estat seleccionat
    var bombolla = document.getElementById("bombolla-llista") //inicialitza la variable bombolla fent referència a l'id del div creat en frase
    bombolla.style.opacity= 1 
    
    element.classList.add("gran")
    element.classList.add("visitats")

    //fer que la bombolla tingui les mateixes mides i posició que l'element de la llista
    bombolla.style.width = element.offsetWidth-5 + "px"
    bombolla.style.height = element.offsetHeight+10 + "px"
    bombolla.style.left = element.offsetLeft + "px"
    bombolla.style.top = element.offsetTop-6 + "px"

}

var musica = document.getElementById("musica-fons")
var botoMusica = document.getElementById("home")
var musica_activa = true

botoMusica.addEventListener("click", ()=> {

    if (musica.paused) {
        musica.play()
        musica_activa = true
        botoMusica.classList.add("musica-activa")
    } else {
        musica.pause()
        musica_activa = false
        botoMusica.classList.remove("musica-activa")
    }
    
})