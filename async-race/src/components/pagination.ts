import { loadPage } from "../api";
import { one } from "../api/constants";
import { CarsContainer } from "../pages/garage/components/CarsContainer";
import { Button } from "./button";

export class Pagination {
    public carsContainer: CarsContainer;
    public container: HTMLDivElement;
    public buttonPrev: HTMLButtonElement; 
    public buttonNext: HTMLButtonElement;
    static currentPage: number;

    constructor(carsContainer: CarsContainer) {
        this.container = document.createElement('div');
        this.container.classList.add('pagination');
        this.buttonPrev = new Button('PREV').render();
        this.buttonNext = new Button('NEXT').render();
        this.carsContainer = carsContainer;
        Pagination.currentPage = 0;
        this.handlePageChange("next");
        this.initPagination();
    }

    render(): HTMLDivElement {
        this.container.append(this.buttonPrev, this.buttonNext);
        return this.container;

    }

    initPagination(){
        this.buttonPrev.addEventListener('click', () => this.handlePageChange('prev'));
        this.buttonNext.addEventListener('click', () => this.handlePageChange('next'));
    }

    async handlePageChange(direction: 'prev' | 'next') {
        const newPage = direction === 'prev' ? --Pagination.currentPage : ++Pagination.currentPage;

        if (this.carsContainer.carForm){
            this.carsContainer.carForm.pageNumber.textContent = `Page #${Pagination.currentPage}`;
        }
        
        this.setDisabled(Pagination.currentPage <= one, this.buttonPrev);//установка кнопки если она первая
        
    
        try {
            const isLastPage = await loadPage(newPage, this.carsContainer);
            Pagination.currentPage = newPage;
            this.setDisabled(isLastPage, this.buttonNext); //установка кнопки если последняя

            console.log('Current page:', Pagination.currentPage);
        } catch (error) {
            console.error('Page change failed:', error);

        }

    }

    public setDisabled(isDisabled: boolean, element: HTMLButtonElement = this.buttonNext) {
        element.disabled = isDisabled;
    }


}