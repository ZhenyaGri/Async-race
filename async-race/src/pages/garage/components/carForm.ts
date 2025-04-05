import { Button } from "../../../components/button";
import { CarFormSection } from "./сarFormSection";

export class CarForm {
    private form: HTMLDivElement;
    private formCreate: HTMLFormElement;
    private formUpdate: HTMLFormElement;
    private buttonContainer: HTMLDivElement;
    private buttonRace: HTMLButtonElement;
    private buttonReset: HTMLButtonElement;
    private buttonGenerate: HTMLButtonElement;

    constructor(){
        this.form = document.createElement('div');
        this.form.classList.add('car-form');
        this.formCreate = new CarFormSection("CREATE").render();
        this.formUpdate = new CarFormSection("UPDATE").render();
        this.buttonContainer = document.createElement('div');
        this.buttonContainer.classList.add('button-container');
        this.buttonRace = new Button('RACE').render();
        this.buttonReset = new Button('RESET').render();
        this.buttonGenerate = new Button('GENERATE CARS').render();
    }
    render(): HTMLDivElement {
        this.buttonContainer.append(this.buttonRace, this.buttonReset, this.buttonGenerate);
        this.form.append(this.formCreate, this.formUpdate, this.buttonContainer);

        return this.form;
    }
} 