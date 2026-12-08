"use strict";

//ARRAY MED OBJEKTER FOR DE 3 FARVEVARIANTER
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

//HENTER HTML-ELEMENTER FRA DOM
const productImage = document.querySelector("#product-image"); //HENTER DET ENE PRODUKTBILLEDE //PRODUCTIMAGE - VARIABEL
const colorButtons = document.querySelectorAll(".color-option"); //HENTER ALLE 3 FARVEKNAPPER //COLORBUTTONS - VARIABEL

//GENNEMGÅR ALLE 3 FARVEKNAPPER
colorButtons.forEach(button => { //COLORBUTTONS - INDEHOLDER DE 3 FARVER //FOREACH - GENNEMGÅR HVER ENKEL FARVEKNAP

    //REGISTRERER KLIK PÅ EN FARVEKNAP 
    button.addEventListener("click", () => { //LYTTER EFTER EN BESTEMT BEGIVENHED 

        //HENTER DEN VALGTE FARVE FRA DATA-COLOR
        const selectedColor = button.dataset.color; //SELECTEDCOLOR - VARIABEL, DER GEMMER DEN VALGTE FARVE 

        //FINDER DET FØRSTE OBJEKT I ARRAYET, HVOR FARVEN MATCHER DEN VALGTE FARVE
        const variant = productVariants.find(item => item.color === selectedColor); //SELECTEDCOLOR - FARVENS NAVN

        //SKIFTER BILLEDET TIL DET VALGTE
        productImage.src = variant.image; //PRODUCTIMAGE - VARIABLEN DER REFERERER TIL PRODUKTBILLEDET I HTML

        //OPDATERER ALT-ATTRIBUT
        productImage.alt = variant.alt;
        
        //FJERNER CLASSEN SELECTED FRA ALLE FARVEKNAPPER
        colorButtons.forEach(colorButton => {
            colorButton.classList.remove("selected");
        });

        //TILFØJER CLASSEN SELECTED TIL DEN VALGTE FARVEKNAP
        button.classList.add("selected");

    });
});



