import { CarResponse } from "../../../api/types";
import { Car } from "../../../components/car";
import { initialCountCars } from "../../../components/constants";
import { Pagination } from "../../../components/pagination";
import { CarForm } from "./carForm";
import { CarView } from "./carView";

export class CarsContainer {
    public carsContainer: CarsContainer;
    public Container: HTMLDivElement;
    public carForm?: CarForm;
    public pagination?: Pagination;
    public static CarCount: number = initialCountCars;


    constructor() {
        this.carsContainer = this;
        this.Container = document.createElement('div');
        this.Container.classList.add('cars-container');
    }

    render(): HTMLDivElement {        
        return this.Container;
    }

    public createCarView(car: CarResponse): HTMLDivElement {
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

    public setCarForm(carForm: CarForm) {
        this.carForm = carForm;
    }

    public setPagination(pagination: Pagination) {
        this.pagination = pagination;
    }

    public appendCar(carView: HTMLDivElement): void {
        this.Container.append(carView);
    }
    /*
    private updatePage(data: Array<CarResponse>) {
        this.title.textContent = `GARAGE (${data.length})`;
        CarsContainer.CarCount += data.length;
        //здесь подумать, как сделать, чтобы была пагинация
        for (const car of data) {
            const carView = this.createCarView(car);
            this.Container.append(carView);
        }
    }

    private async fetchData(method: Method, path?: string) {
        try {
            const data = await sendRequest<CarResponse[]>(method, baseURL+(path || ''));
            console.log(data);
            this.updatePage(data.data);
        } catch (error) {
            console.error(error);
        }
    }
    */
}