import { CarForm } from "./components/carForm";
import { CarsContainer } from "./components/CarsContainer";

export class GaragePage {
    private page: HTMLElement;
    private carForm: HTMLDivElement;
    private carsContainer: HTMLDivElement;

    constructor(){
        this.page = document.createElement('main');
        this.carForm = new CarForm().render();
        this.carsContainer = new CarsContainer().render();
    }

    render(): HTMLElement{

        this.page.append(this.carForm, this.carsContainer);

        return this.page;
    }

}