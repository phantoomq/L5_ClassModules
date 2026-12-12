class MedicalCard {
    #patientName;
    #age;
    #hasAllergy;

    constructor(patientName, age, hasAllergy) {
        this.#patientName = patientName;
        this.#age = age;
        this.#hasAllergy = hasAllergy;
    }

    get patientName() {
        return this.#patientName;
    }
    set patientName(value) {
        if (typeof (value) == 'string' && value.length > 0) {
            this.#patientName = value;
        } else {
            console.log("Неверные данные для имени пациента!!!");
        }
    }

    get age() {
        return this.#age;
    }
    set age(value) {
        if (typeof (value) == 'number' && value >= 0 && value < 120) {
            this.#age = value;
        } else {
            console.log("Неверные данные для возраста пациента!!!");
        }
    }

    get hasAllergy() {
        return this.#hasAllergy;
    }
    set hasAllergy(value) {
        if (typeof (value) == 'boolean') {
            this.#hasAllergy = value;
        } else {
            console.log("Неверные данные для наличия аллергии!!!");
        }
    }

    show() {
        console.log(`Пациент: ${this.#patientName}, Возраст: ${this.#age}, Есть аллергия?: ${this.#hasAllergy}`);
    }

    delete() {
        this.#patientName = null;
        this.#age = null;
        this.#hasAllergy = null;
    }

    copy() {
        return this;
    }

    #markAllergy() {
        this.#hasAllergy = true;
    }

    addAllergy() {
        this.#markAllergy();
    }

    static clone(card) {
        return new MedicalCard(card.patientName, card.age, card.hasAllergy);
    }
}

export default MedicalCard;
