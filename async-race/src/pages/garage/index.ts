import { CarForm } from "./components/carForm";
import { CarsContainer } from "./components/CarsContainer";

export class GaragePage {
    private page: HTMLElement;
    private carForm: CarForm;
    private carsContainer: CarsContainer;

    constructor(){
        this.page = document.createElement('main');
        this.carsContainer = new CarsContainer();

        this.carForm = new CarForm(this.page, this.carsContainer);
        this.carsContainer.setCarForm(this.carForm);
    }

    render(): HTMLElement{

        this.page.append(this.carForm.render(), this.carsContainer.Container);

        return this.page;
    }

}