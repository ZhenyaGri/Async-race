import { sendRequest } from "../../../api";
import { baseURL } from "../../../api/constants";
import { Button } from "../../../components/button";
import { Car } from "../../../components/car";
import { removeOneCar } from "../../../components/constants";
import { Pagination } from "../../../components/pagination";
import { CarsContainer } from "./CarsContainer";

export class CarView {
    public carsContainer: CarsContainer;
    private carView: CarView;
    public View: HTMLDivElement;
    private carControl: HTMLDivElement;
    private buttonSelect: HTMLButtonElement;
    private buttonRemove: HTMLButtonElement;
    public name: HTMLParagraphElement;
    private buttonA: HTMLButtonElement;
    private buttonB: HTMLButtonElement;
    public CarImage: HTMLElement | undefined = undefined;
    public car: Car;
    

    constructor(car: Car, carsContainer: CarsContainer) {
        this.car = car;
        this.carView = this;
        this.carsContainer = carsContainer;
        this.carControl = document.createElement('div');
        this.carControl.classList.add('car-control');
        
        this.buttonSelect = new Button('SELECT').render();
        this.buttonRemove = new Button('REMOVE').render();
        this.name = document.createElement('p');
        
        this.buttonA = new Button('A').render();
        this.buttonB = new Button('B').render();
        
        this.View = document.createElement('div');
        this.View.classList.add('car-view');

        this.loadCarImage(this.car.getColor());

        this.buttonRemove.addEventListener(('click'), () => this.deleteCar());

        this.buttonSelect.addEventListener('click', () => this.setFormValues());

        this.render();
    }

    public setFormValues() {
        if (this.carsContainer.carForm){
            this.carsContainer.carForm.formUpdate.setFormDisabled(false);
            this.carsContainer.carForm.formUpdate.setInputs(this.car, this.carView, this.car.getName(), this.car.getColor());
        }

    }

    public render(): HTMLDivElement {
        this.name.textContent = this.car.getName();
    
        this.View.append(this.carControl);
        this.carControl.append(this.buttonSelect, this.buttonRemove, this.name, this.buttonA, this.buttonB);

        return this.View;
    }

    private async loadCarImage(colorCar: string) {
        this.CarImage = await this.car.createCarElement(colorCar);
        this.View.append(this.CarImage);
    }

    private async deleteCar() {
        try {
            const idCar = this.car.getId();
            const data = await sendRequest<object>('DELETE', `${baseURL}/garage/${idCar}`);
            this.View.remove();
            if (this.carsContainer.carForm){
                this.carsContainer.carForm.setCarCount(CarsContainer.CarCount + removeOneCar);
            }
            if (this.carsContainer.pagination){
                Pagination.currentPage -= 1;
                this.carsContainer.pagination.handlePageChange('next');
            }
            console.log(data);
        } catch (error) {
            console.error('Error deleting car:', error);
        }

    }

}