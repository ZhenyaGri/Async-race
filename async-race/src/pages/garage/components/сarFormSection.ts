import { Button } from "../../../components/button";

export class CarFormSection {
    private form: HTMLFormElement;
    private inputNameCar: HTMLInputElement;
    private inputColorCar: HTMLInputElement;
    private button: HTMLButtonElement;

    constructor(buttonText: 'CREATE' | 'UPDATE') {
        this.form = document.createElement('form');
        this.form.id = `car-${buttonText.toLowerCase()}`;
        this.inputNameCar = document.createElement('input');
        this.inputColorCar = document.createElement('input');
        this.button = new Button(buttonText).render();
    }

    render(): HTMLFormElement {
        this.inputNameCar.type = 'text';
        this.inputNameCar.name = 'car-name';
        this.inputColorCar.type = 'color';
        this.inputColorCar.name = 'car-color';
        this.button.type = 'submit';
        this.form.append(this.inputNameCar, this.inputColorCar, this.button);
        return this.form;
    }
}