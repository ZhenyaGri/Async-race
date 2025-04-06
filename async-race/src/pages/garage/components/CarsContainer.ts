import { sendRequest } from "../../../api";
import { baseURL } from "../../../api/constants";
import { CarResponse, Method } from "../../../api/types";
import { Car } from "../../../components/car";
import { addOneCar, initialCountCars } from "../../../components/constants";
import { CarForm } from "./carForm";
import { CarView } from "./carView";

export class CarsContainer {
    public carsContainer: CarsContainer;
    public Container: HTMLDivElement;
    public carForm?: CarForm;
    private title: HTMLHeadingElement
    private pageNumber: HTMLParagraphElement;
    public static CarCount: number = initialCountCars;

    constructor() {
        this.carsContainer = this;
        this.Container = document.createElement('div');
        this.Container.classList.add('cars-container');
        this.title = document.createElement('h1');
        this.title.textContent = 'GARAGE (1)';
        this.pageNumber = document.createElement('p');
        this.pageNumber.textContent = 'Page #1';
        this.Container.append(this.title, this.pageNumber);
        this.fetchData('GET', '/garage');
    }

    render(): HTMLDivElement {        
        return this.Container;
    }

    public addCarView(car: CarResponse): HTMLDivElement {
        const carView = new CarView(new Car(car.name, car.color, car.id), this.carsContainer).render();
        return carView;
    }

    public async updateCarView(car: CarResponse, carView: CarView) {
        carView.name.textContent = car.name;
        carView.CarImage = await carView.car.updateCarColor(car.color, carView.CarImage);
        if (carView.CarImage) {
            carView.View.append(carView.CarImage);
        }
        
    }

    

    public setCarCount(countCar: number) {
        CarsContainer.CarCount += countCar;
        this.title.textContent = `GARAGE (${CarsContainer.CarCount})`;
    }

    public setCarForm(carForm: CarForm) {
        this.carForm = carForm;
    }

    public appendCar(carView: HTMLDivElement): void {
        this.Container.append(carView);
        this.setCarCount(addOneCar);

        // Можно также обновить счетчик машин
        //this.updateCarCount();
    }

    private updatePage(data: Array<CarResponse>) {
        this.title.textContent = `GARAGE (${data.length})`;
        CarsContainer.CarCount += data.length;
        //здесь подумать, как сделать, чтобы была пагинация
        for (const car of data) {
            const carView = this.addCarView(car);
            this.Container.append(carView);
        }
    }


    private async fetchData(method: Method, path?: string) {
        try {
            const data = await sendRequest<CarResponse[]>(method, baseURL+(path || ''));
            console.log(data);
            this.updatePage(data);
        } catch (error) {
            console.error(error);
        }
        
    }


}