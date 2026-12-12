import ChildMedicalCard from "./ChildMedicalCard.js";

let cards = [
    new ChildMedicalCard("Иван", 7, false, true),
    new ChildMedicalCard("Анна", 4, true, false)
];

cards.forEach(function (card) {
    card.show();
});
