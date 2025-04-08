import { sendRequest } from "../../../api";
import { baseURL, limitCars, one } from "../../../api/constants";
import { CarResponse } from "../../../api/types";
import { Button } from "../../../components/button";
import { Car } from "../../../components/car";
import { Pagination } from "../../../components/pagination";
import { CarsContainer } from "./CarsContainer";
import { CarView } from "./carView";

export class CarFormSection {
    public form: HTMLFormElement;
    private inputNameCar: HTMLInputElement;
    private inputColorCar: HTMLInputElement;
    public button: HTMLButtonElement;
    private carsContainer: CarsContainer;

    constructor(buttonText: 'CREATE' | 'UPDATE', carsContainer: CarsContainer) {
        this.carsContainer = carsContainer;
        this.form = document.createElement('form');
        this.form.id = `car-${buttonText.toLowerCase()}`;
        this.inputNameCar = document.createElement('input');
        this.inputColorCar = document.createElement('input');
        this.button = new Button(buttonText).render();
        if (buttonText === 'UPDATE') {
            this.setFormDisabled(true);
        } else {
            this.addSubmitListener();
        }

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

    public addSubmitListener() {
        this.form.addEventListener('submit', async (event) => {
            event.preventDefault();
            const name = this.inputNameCar.value;
            const color = this.inputColorCar.value;
            const data = await sendRequest<CarResponse>('POST', baseURL+'/garage', {
                name: name,
                color : color
            });

            // тут нужно вызвать метод открытия кнопки next, если элемент добавился не на эту странницу
            if (this.carsContainer.pagination){
                this.carsContainer.pagination.setDisabled(Pagination.currentPage * limitCars > CarsContainer.CarCount);
            }
            if (Pagination.currentPage * limitCars > CarsContainer.CarCount){
                const carView = this.carsContainer.createCarView(data.data); //если на страннице есть место для карточки
                this.carsContainer.appendCar(carView);
            }

            if (this.carsContainer.carForm){
                this.carsContainer.carForm.setCarCount(CarsContainer.CarCount + one);
            }

        });
    }

    public setFormDisabled(isDisabled: boolean) {
        this.inputNameCar.value = '';
        this.inputColorCar.value = '';
        this.inputNameCar.disabled = isDisabled;
        this.inputColorCar.disabled = isDisabled;
        this.button.disabled = isDisabled;
    }

    public setInputs(car: Car, carView: CarView, nameCar: string, colorCar: string) {
        this.inputNameCar.value = nameCar;
        this.inputColorCar.value = colorCar;
        this.updateCar(car, carView);
    }

    private updateCar(car: Car, carView: CarView) {
        this.form.addEventListener('submit', async (event) => {
            event.preventDefault();
            const name = this.inputNameCar.value;
            const color = this.inputColorCar.value;
            try {
                const data = await sendRequest<CarResponse>('PUT', `${baseURL}/garage/${car.getId()}`, {
                    name: name,
                    color : color
                });
                console.log(data);

                this.carsContainer.updateCarView(data.data, carView);
                this.button
            }
            catch (error) {
                throw new Error(`Failed to update car ${car.getId()}: ${error instanceof Error ? error.message : 'Unknown error'}`);
            }
            if (carView.carsContainer.carForm){
                carView.carsContainer.carForm.formUpdate.setFormDisabled(true);
            }                       

        });
    }

    

}