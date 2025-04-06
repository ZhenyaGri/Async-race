import { Button } from "../../../components/button";
import { CarsContainer } from "./CarsContainer";
import { CarFormSection } from "./сarFormSection";

export class CarForm {
    private form: HTMLDivElement;
    public formCreate: CarFormSection;
    public formUpdate: CarFormSection;
    private buttonContainer: HTMLDivElement;
    private buttonRace: HTMLButtonElement;
    private buttonReset: HTMLButtonElement;
    private buttonGenerate: HTMLButtonElement;
    private parent: HTMLElement;

    constructor(parent: HTMLElement, carsContainer: CarsContainer){
        this.parent = parent;
        this.form = document.createElement('div');
        this.form.classList.add('car-form');
        this.formCreate = new CarFormSection("CREATE", carsContainer);
        this.formUpdate = new CarFormSection("UPDATE", carsContainer);
        this.buttonContainer = document.createElement('div');
        this.buttonContainer.classList.add('button-container');
        this.buttonRace = new Button('RACE').render();
        this.buttonReset = new Button('RESET').render();
        this.buttonGenerate = new Button('GENERATE CARS').render();
    }

    render(): HTMLDivElement {
        this.buttonContainer.append(this.buttonRace, this.buttonReset, this.buttonGenerate);
        this.form.append(this.formCreate.render(), this.formUpdate.render(), this.buttonContainer);

        return this.form;
    }

} 