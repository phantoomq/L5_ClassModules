import MedicalCard from './MedicalCard.js';

class ChildMedicalCard extends MedicalCard {
    #isVaccinated;

    constructor(patientName, age, hasAllergy, isVaccinated) {
        super(patientName, age, hasAllergy);
        this.#isVaccinated = isVaccinated;
    }

    get isVaccinated() {
        return this.#isVaccinated;
    }
    set isVaccinated(value) {
        if (typeof (value) == 'boolean') {
            this.#isVaccinated = value;
        } else {
            console.log("Неверные данные для вакцинации!!!");
        }
    }

    show() {
        console.log(`Пациент: ${this.patientName}, Возраст: ${this.age}, Есть аллергия?: ${this.hasAllergy}, Вакцинирован?: ${this.#isVaccinated}`);
    }

    delete() {
        super.delete();
        this.#isVaccinated = null;
    }

    copy() {
        return this;
    }

    static clone(card) {
        return new ChildMedicalCard(card.patientName, card.age, card.hasAllergy, card.isVaccinated);
    }
}

export default ChildMedicalCard;
