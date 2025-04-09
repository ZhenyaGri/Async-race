import { sendRequest } from "../../../api";
import { baseURL, limitCars, one } from "../../../api/constants";
import { CarResponse } from "../../../api/types";
import { Car } from "../../../components/car";
import { initialCount } from "../../../components/constants";
import { Pagination } from "../../../components/pagination";
import { CarForm } from "./carForm";
import { CarView } from "./carView";

export class CarsContainer {
    public carsContainer: CarsContainer;
    public Container: HTMLDivElement;
    public carForm?: CarForm;
    public pageNumber?: HTMLParagraphElement;
    public pagination?: Pagination;
    public static CarCount: number = initialCount;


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
        this.pageNumber = this.carForm.pageNumber;
    }

    public setPagination(pagination: Pagination) {
        this.pagination = pagination;
    }

    public appendCar(carView: HTMLDivElement): void {
        this.Container.append(carView);
    }

    public async loadPage(newPage: number): Promise<boolean>  {
        try {
            const pageResponse = await sendRequest<CarResponse[]>('GET', `${baseURL}/garage?_page=${newPage}&_limit=7`);
    
            while (this.Container.firstChild) {
                this.Container.firstChild.remove();
            }
            
            let totalCount = 0;
            if (pageResponse.headers['x-total-count']) {
                totalCount = Number(pageResponse.headers['x-total-count']);
                if (this.carForm){
                    this.carForm.setCarCount(totalCount);
                }
            }
                    
            const currentPageCarsCount = pageResponse.data.length;
            for (const car of pageResponse.data) {
                const carView = this.createCarView(car);
                this.appendCar(carView);
            }
            if (totalCount <= (newPage - one) * limitCars + currentPageCarsCount) { //isLastPage
                return true;
            }
            return false;
    
        } catch (error) {
            console.error('Error loading page:', error);
            throw error;
        }
    }
    
}