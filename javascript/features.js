"use strict";


//HENTER HTML-ELEMENTER FRA DOM
const featureButtons = document.querySelectorAll(".feature-card button"); //FEATUREBUTTONS - HENTER ALLE 4 PLUSKNAPPER
const featureDialog = document.querySelector("#feature-dialog"); //FEATUREDIALOG - HENTER DIALOGBOKSEN
const dialogImage = document.querySelector("#dialog-image"); //DIALOGIMAGE - HENTER BILLEDET, SOM SKAL UDSKIFTES
const closeFeatureDialog = document.querySelector("#close-feature-dialog"); //CLOSEFEATUREDIALOG - HENTER TILBAGEKNAPPEN 

//ARRAY MED DE 4 FEATURES
const features = [
{
    id: "activity",
    image: "img/features/activity-description.svg",
    alt: "Information about activity tracking"
},

{
    id: "heart-rate",
    image: "img/features/heart-rate-description.svg",
    alt: "Information about heart rate"
},

{
    id: "recovery",
    image: "img/features/recovery-description.svg",
    alt: "Information about recovery"
},

{
    id: "water-resistant",
    image: "img/features/water-resistant-description.svg",
    alt: "Information about water resistance"
}
];

//GENNEMGÅR ALLE 4 PLUSKNAPPER
featureButtons.forEach(button => { //FOREACH - GENNEMGÅR ALLE 4 PLUSKNAPPER

//REGISTRERER KLIK PÅ PLUSKNAPPEN
button.addEventListener("click", () => { //ADDEVENTLISTENER - LYTTER EFTER EN BESTEMT HANDLING

    const selectedFeature = button.dataset.feature; //DATASET.FEATURE - HENTER VÆRDIEN FRA KNAPPENS DATA-FEATURE I HTML

    const feature = features.find(item=>item.id === selectedFeature); //SELECTEDFEATURE - FINDER DET OBJEKT I ARRAYET, DER MATCHER KNAPPENS ID

    dialogImage.src = feature.image; //INDSÆTTER DEN VALGTE SVG FIL 

    dialogImage.alt = feature.alt; //INDSÆTTER DEN ALTERNATIVE TEKST

    featureDialog.showModal(); //ÅBNER DIALOGBOKSEN OVEN PÅ HJEMMESIDEN 

    });
});

//LUKKER BOKSEN VED KLIK PÅ TILBAGE KNAPPEN
closeFeatureDialog.addEventListener("click", () => {
    featureDialog.close();
});
