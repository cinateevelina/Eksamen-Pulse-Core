"use strict";




//ARRAY MED DE 3 FORSKELLIGE FARVER
const productVariants = [ //VARIABLENS NAVN 
    {
        color: "graphite black",
        image: "img/product/graphite-black.svg",
        alt: "PULSE Core in Graphite black"
    },

    {
        color: "forest green",
        image: "img/product/forest-green.svg",
        alt: "PULSE Core in Forest green"
    },

    {
        color: "titanium grey",
        image: "img/product/titanium-grey.svg",
        alt: "PULSE Core in Titanium grey"
    },
];

//HENTER HTML-ELEMENTER
const productImage = document.querySelector("#product-image"); //HENTER DET ENE PRODUKTBILLEDE //PRODUCTIMAGE - VARIABEL
const colorButtons = document.querySelectorAll(".color-option"); //HENTER ALLE 3 FARVEKNAPPER //COLORBUTTONS - VARIABEL

//REGISTRERING AF KLIK
//GENNEMGÅR ALLE 3 FARVEKNAPPER
colorButtons.forEach(button => { //COLORBUTTONS - INDEHOLDER DE 3 FARVER //FOREACH - GENNEMGÅR HVER ENKEL FARVEKNAP

    //REGISTRERER KLIK PÅ EN FARVEKNAP 
    button.addEventListener("click", () => { //LYTTER EFTER EN BESTEMT BEGIVENHED 

        //HENTER DEN VALGTE FARVE 
        const selectedColor = button.dataset.color; //SELECTEDCOLOR - VARIABEL, DER GEMMER DEN VALGTE FARVE 

        //FINDER DET BESTEMTE PRODUKT I ARRAYET 
        const variant = productVariants.find(item => item.color === selectedColor); //SELECTEDCOLOR - FARVENS NAVN

        //SKIFTER BILLEDET TIL DEN VALGTE
        productImage.src = variant.image; //PRODUCTIMAGE - VARIABLEN DER REFERERER TIL PRODUKTBILLEDET I HTML

        //OPDATERER ALT-TEKST
        productImage.alt = variant.alt;
        
        //FJERNE DEN TIDLIGERE MARKERING
        colorButtons.forEach(colorButton => {
            colorButton.classList.remove("selected");
            colorButton.setAttribute("aria-pressed", "false"); //IKKE NØDVENDIGT 
        });

        //TILFØJER MARKERING TIL DEN VALGTE FARVE
        button.classList.add("selected");
        button.setAttribute("aria-pressed", "true");

    });
});