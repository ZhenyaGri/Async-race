import { loadPage } from "../api";
import { CarsContainer } from "../pages/garage/components/CarsContainer";
import { Button } from "./button";

export class Pagination {
    public carsContainer: CarsContainer;
    public container: HTMLDivElement;
    public buttonPrev: HTMLButtonElement; 
    public buttonNext: HTMLButtonElement;
    public currentPage: number;

    constructor(carsContainer: CarsContainer) {
        this.container = document.createElement('div');
        this.container.classList.add('pagination');
        this.buttonPrev = new Button('PREV').render();
        this.buttonNext = new Button('NEXT').render();
        this.carsContainer = carsContainer;
        this.currentPage = 1;
        this.initPagination();
    }

    render(): HTMLDivElement {
        this.container.append(this.buttonPrev, this.buttonNext);
        return this.container;

    }

    initPagination(){
        this.buttonPrev.addEventListener('click', () => this.handlePageChange('prev'));
        this.buttonNext.addEventListener('click', () => this.handlePageChange('next'));
        this.setDisabled(false, this.buttonPrev);
    }

    async handlePageChange(direction: 'prev' | 'next') {
        const newPage = direction === 'prev' ? --this.currentPage : ++this.currentPage;
    
        try {
            await loadPage(newPage, this.carsContainer);
            this.currentPage = newPage;
            console.log('Current page:', this.currentPage);
        } catch (error) {
            console.error('Page change failed:', error);

        }

    }

    public setDisabled(isDisabled: boolean, element: HTMLButtonElement) {
        element.disabled = isDisabled;
    }


}