import { sendRequest } from "../../../api";
import { baseURL } from "../../../api/constants";
import { CarResponse, Method } from "../../../api/types";
import { Car } from "../../../components/car";
import { CarView } from "./carView";

export class CarsContainer {
    private carsContainer: HTMLDivElement;
    private title: HTMLHeadingElement
    private pageNumber: HTMLParagraphElement;
    

    constructor() {
        this.carsContainer = document.createElement('div');
        this.carsContainer.classList.add('cars-container');
        this.title = document.createElement('h1');
        this.title.textContent = 'GARAGE (1)';
        this.pageNumber = document.createElement('p');
        this.pageNumber.textContent = 'Page #1';
        this.fetchData('GET', '/garage');
    }

    render(): HTMLDivElement {
        this.carsContainer.append(this.title, this.pageNumber);
        
        return this.carsContainer;
    }

    private addCarView(car: CarResponse): HTMLDivElement {
        const carView = new CarView(new Car(car.name, car.color, car.id)).render();
        return carView;
    }

    private updatePage(data: Array<CarResponse>) {
        this.title.textContent = `GARAGE (${data.length})`;
        //здесь подумать, как сделать, чтобы была пагинация
        for (const car of data) {
            const carView = this.addCarView(car);
            this.carsContainer.append(carView);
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