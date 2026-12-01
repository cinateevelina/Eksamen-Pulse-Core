"use strict";


//HENTER ALLE SPØRGSMÅLSKNAPPER FRA HTML
const faqQuestions = document.querySelectorAll(".faq-question");

//GENNEMGÅR ALLE SPØRGSMÅLSKNAPPER 
faqQuestions.forEach(button => {

    //REGISTRERER KLIK PÅ DEN ENKELTE KNAP
    button.addEventListener("click", () => {

        //HENTER ID'ET TIL SVARET 
        const answerId = button.getAttribute("aria-controls"); //GETATTRIBUTE - HENTER VÆRDIEN AF EN HTML-ATTRIBUT

        //FINDER TILHØRENDE SVAR
        const answer = document.getElementById(answerId); //GETELEMENTBYID - FINDER ET HTML-ELEMENT UD FRA ID'ET

        //FINDER IKONET I DEN KLIKKEDE KNAP
        const icon = button.querySelector(".faq-icon");

        //UNDERSØGER OM SVARET ER SKJULT
        if (answer.hidden === true) { //=== SAMMENLIGNER VÆRDIER

            //ÅBNER SVARET
            answer.hidden = false; //GØR SVARET SYNLIGT

            //ÆNDRER + TIL -
             icon.textContent = "-"; //ÆNDRER DET VIUSELLE + ELLER - IKON

             //OPDATERER KNAPPENS TILSTAND TIL ÅBEN
             button.setAttribute("aria-expanded", "true");
    
        } else { //UDFØRES HVIS BETINGELSEN IKKE ER SAND

            //LUKKER SVARET 
            answer.hidden = true; //= TILDELER EN VÆRDI

            //ÆNDRER - TIL +
            icon.textContent = "+";

            //OPDATERER KNAPPENS TILSTAND TIL LUKKET
             button.setAttribute("aria-expanded", "false"); //ARIA-EXPANDED - KOMMUNIKERER KNAPPENS TILSTAND TIL BLANDT ANDET SKÆRMLÆSERE
        }
    });
});