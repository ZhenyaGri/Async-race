import { sendRequest } from "../../../api";
import { baseURL, fixedTwo, limitCars, one } from "../../../api/constants";
import { CarResponse, Winner, WinnerResponse } from "../../../api/types";
import { Car } from "../../../components/car";
import { initialCount } from "../../../components/constants";
import { Pagination } from "../../../components/pagination";
import { PageTitle } from "./pageTitle";

export class WinnersTable {

    public Container: HTMLDivElement;
    private table: HTMLTableElement;
    private thead: HTMLTableSectionElement;
    private tbody: HTMLTableSectionElement;
    public pagination?: Pagination;
    public static WinnersCount: number = initialCount;
    public pageTitle: PageTitle;


    constructor(pageTitle: PageTitle) {
        this.pageTitle = pageTitle;
        this.Container = document.createElement('div');
        this.Container.classList.add('winners-container');

        this.table = document.createElement('table');
        this.table.classList.add('winners-table');
        
        this.thead = this.table.createTHead();
        this.tbody = this.table.createTBody();
        this.createHeader();

    }

    render(): HTMLDivElement {        
        this.Container.append(this.table);
        return this.Container;
    }

    private createHeader(): void {
        const headerRow = this.thead.insertRow();
        const columns = ['№', 'Car', 'Name', 'Wins', 'Best Time (seconds)'];
        
        for (const columnText of columns) {
            const th = document.createElement('th');
            th.textContent = columnText;
            headerRow.append(th);
        }
    }

    public async addRow(winner: Winner): Promise<void> {
        const row = this.tbody.insertRow();
        
        const numberCell = row.insertCell();
        numberCell.textContent = winner.id.toString();
        
        const carCell = row.insertCell();
        const carElement = await new Car(winner.name, winner.color, winner.id).createCarElement(winner.color);
        carCell.append(carElement);
        
        const nameCell = row.insertCell();
        nameCell.textContent = winner.name;
        
        const winsCell = row.insertCell();
        winsCell.textContent = winner.wins.toString();
        
        const timeCell = row.insertCell();
        timeCell.textContent = winner.time.toFixed(fixedTwo);
    }

    public setPagination(pagination: Pagination) {
        this.pagination = pagination;
    }
    /*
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
    
    public appendCar(carView: HTMLDivElement): void {
        this.Container.append(carView);
    }
    */
    public async loadPage(newPage: number): Promise<boolean>  {
            try {
                const pageResponse = await sendRequest<WinnerResponse[]>('GET', `${baseURL}/winners?_page=${newPage}&_limit=7`);
        
                while (this.Container.firstChild) {
                    this.Container.firstChild.remove();
                }
                
                let totalCount = 0;
                
                if (pageResponse.headers['x-total-count']) {
                    totalCount = Number(pageResponse.headers['x-total-count']);
                    this.pageTitle.setCarCount(totalCount);
                }
                        
                const currentPageCarsCount = pageResponse.data.length;
                for (const element of pageResponse.data) {
                    const data = await sendRequest<CarResponse>('GET', `${baseURL}/garage/${element.id}`);
                    const winner = {
                        ...element,
                        name: data.data.name,
                        color: data.data.color,
                    }
                    this.addRow(winner);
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