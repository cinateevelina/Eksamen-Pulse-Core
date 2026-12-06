"use strict";


//HENTER ALLE FAQ-ELEMENTER FRA DOM
const faqItems = document.querySelectorAll(".faq-item");

//GENNEMGÅR HVERT FAQ-ELEMENT
faqItems.forEach(item => {

    
    //HENTER SPØRGSMÅLET, SVARET OG IKONET
    const question = item.querySelector(".faq-question"); 

    const answer = item.querySelector(".faq-answer"); 

    const icon = item.querySelector(".faq-icon");

    //REGISTRERER KLIK PÅ SPØRGSMÅLET
    question.addEventListener("click", () => {

        //UNDERSØGER OM SVARET ER SKJULT
        if (answer.hidden === true) { //=== SAMMENLIGNER VÆRDIER

            //ÅBNER SVARET
            answer.hidden = false; //GØR SVARET SYNLIGT

            //ÆNDRER + TIL -
             icon.textContent = "-"; //ÆNDRER DET VISUELLE + ELLER - IKON

    
        } else { //UDFØRES HVIS BETINGELSEN IKKE ER SAND

            //LUKKER SVARET 
            answer.hidden = true; //= TILDELER EN VÆRDI

            //ÆNDRER - TIL +
            icon.textContent = "+";
        }
    });
});