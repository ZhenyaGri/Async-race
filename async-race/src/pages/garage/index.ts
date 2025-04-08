import { Pagination } from "../../components/pagination";
import { CarForm } from "./components/carForm";
import { CarsContainer } from "./components/CarsContainer";

export class GaragePage {
    private page: HTMLElement;
    private carForm: CarForm;
    private carsContainer: CarsContainer;
    private pagination: Pagination;

    constructor(){
        this.page = document.createElement('main');
        this.carsContainer = new CarsContainer();

        this.carForm = new CarForm(this.page, this.carsContainer);
        this.carsContainer.setCarForm(this.carForm);
        this.pagination = new Pagination(this.carsContainer);
        this.carsContainer.setPagination(this.pagination);

    }

    render(): HTMLElement{

        this.page.append(this.carForm.render(), this.carsContainer.Container, this.pagination.render());

        return this.page;
    }

}