"use strict";


//HENTER HTML-ELEMENTER FRA DOM
const featureCards = document.querySelectorAll(".feature-card") 

//GENNEMGÅR HVERT FEATURE KORT VED HJÆLP AF ITERATION
featureCards.forEach (card => {

    const front = card.querySelector(".feature-front"); //HENTER FORSIDEN AF DET ENKELTE KORT
    const back = card.querySelector(".feature-back"); //HENTER BAGSIDEN AF DET ENKELTE KORT
    const openButton = card.querySelector(".feature-open"); //HENTER PLUS KNAPPEN
    const closeButton = card.querySelector(".feature-close"); //HENTER MINUS KNAPPEN

//ÅBNER BAGSIDEN 
openButton.addEventListener("click",() => { //REGISTRERER KLIK PÅ PLUS KNAPPEN

    front.hidden = true; //SKJULER FORSIDEN
    back.hidden = false; //VISER BAGSIDEN

    });

//LUKKER BAGSIDEN
closeButton.addEventListener("click",() => { //REGISTRERER KLIK PÅ MINUS KNAPPEN

    front.hidden = false;
    back.hidden = true;

    });

});



