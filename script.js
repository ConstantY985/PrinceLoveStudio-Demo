const btn = document.getElementById("startBtn");

if(btn){
    btn.addEventListener("click",()=>{
        window.location.href="prenom.html";
    });
}

function verifier(){

const nom=document
.getElementById("prenom")
.value
.trim()
.toLowerCase();

if(nom==="emma" || nom==="émma"){

document.body.style.transition="1s";

document.body.style.background="#ff5c8a";

setTimeout(()=>{

window.location.href="lettre.html";

},1500);

}else{

document.getElementById("message").innerHTML=
"❌ Ce n'est pas le prénom qui fait battre mon cœur ❤️";

}

}
const lettre = `

Ma chère Emma,

Depuis que nos chemins se sont croisés, quelque chose a changé dans ma vie.

Chaque jour passé à tes côtés est un souvenir précieux que je garde dans mon cœur.

Ton sourire illumine mes journées, ton regard m'apaise et ta présence rend chaque instant plus beau.

Je ne sais pas ce que l'avenir nous réserve, mais une chose est certaine : je veux continuer à écrire cette belle histoire avec toi.

Merci pour les rires, les souvenirs, les petits moments et tous ceux qui restent encore à vivre.

J'espère que cette surprise te rappellera à quel point tu es importante pour moi.

Je t'aime aujourd'hui, demain et pour tous les jours à venir.

Avec tout mon amour,

Lucas ❤️


`;

let index = 0;

function ouvrirLettre(){

document.getElementById("enveloppe").style.display="none";

document.getElementById("lettre").style.display="block";

ecrire();

}

function ecrire(){

if(index < lettre.length){

document.getElementById("texte").innerHTML += lettre.charAt(index);

index++;

setTimeout(ecrire,40);

}

}
function agrandir(image){

document.getElementById("popup").style.display="flex";

document.getElementById("grandeImage").src=image.src;

}

function fermer(){

document.getElementById("popup").style.display="none";

}
function creerCoeur(){

const coeur=document.createElement("div");

coeur.className="coeur";

coeur.innerHTML="❤️";

coeur.style.left=Math.random()*100+"%";

coeur.style.animationDuration=
(5+Math.random()*5)+"s";

document.body.appendChild(coeur);


setTimeout(()=>{

coeur.remove();

},10000);

}

setInterval(creerCoeur,500);
function compteur(){

const debut=new Date("2026-06-04");
const maintenant=new Date();

const jours=Math.floor(
(maintenant-debut)/(1000*60*60*24)
);

const element=document.getElementById("jours");

if(element){

element.innerHTML=
"❤️ "+jours+" jours d'histoire avec Andréa";

}

}

compteur();
function creerAmour(){

    const element = document.createElement("div");

    element.className = "falling";

    const objets = [
        "❤️",
        "🌹",
        "💗",
        "✨"
    ];

    element.innerHTML =
    objets[Math.floor(Math.random()*objets.length)];


    element.style.left =
    Math.random()*100 + "%";


    element.style.animationDuration =
    (4 + Math.random()*6) + "s";


    element.style.fontSize =
    (15 + Math.random()*25) + "px";


    document.body.appendChild(element);


    setTimeout(()=>{

        element.remove();

    },10000);

}


setInterval(creerAmour,700);
document.addEventListener("DOMContentLoaded", ()=>{

    const musicBtn = document.getElementById("musicBtn");
    const musique = document.getElementById("musique");

    if(musique){

        const position = localStorage.getItem("positionMusique");

        if(position){
            musique.currentTime = parseFloat(position);
        }

        if(localStorage.getItem("musiqueActive") === "true"){

            musique.play().catch(()=>{});

        }

        setInterval(()=>{

            if(!musique.paused){

                localStorage.setItem(
                    "positionMusique",
                    musique.currentTime
                );

            }

        },1000);


        window.addEventListener("beforeunload", ()=>{

            localStorage.setItem(
                "positionMusique",
                musique.currentTime + 1
            );

        });

    }


    if(musicBtn && musique){

        musicBtn.addEventListener("click", ()=>{

            if(musique.paused){

                musique.play();

                localStorage.setItem(
                    "musiqueActive",
                    "true"
                );

                musicBtn.innerHTML="⏸️ Pause musique";


            }else{

                musique.pause();

                localStorage.setItem(
                    "musiqueActive",
                    "false"
                );

                musicBtn.innerHTML="🎵 Écouter la musique";

            }

        });

    }

});
function pluieAmour(){

const element=document.createElement("div");

element.className="falling";

element.innerHTML=
["❤️","🌹","💗","✨"][Math.floor(Math.random()*4)];


element.style.left=Math.random()*100+"%";

element.style.animationDuration=
(4+Math.random()*5)+"s";


document.body.appendChild(element);


setTimeout(()=>{

element.remove();

},10000);

}


setInterval(pluieAmour,500);