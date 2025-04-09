import { one } from "../api/constants";
import { Button } from "./button";

export interface IPageContainer {
    loadPage(page: number): Promise<boolean>; // Метод для обновления контента
    pageNumber?: HTMLElement; // Опциональное свойство, если есть у всех контейнеров
}

export class Pagination {
    public contentContainer: IPageContainer;
    public container: HTMLDivElement;
    public buttonPrev: HTMLButtonElement; 
    public buttonNext: HTMLButtonElement;
    public currentPage: number;

    constructor(contentContainer: IPageContainer) {
        this.container = document.createElement('div');
        this.container.classList.add('pagination');
        this.buttonPrev = new Button('PREV').render();
        this.buttonNext = new Button('NEXT').render();
        this.contentContainer = contentContainer;
        this.currentPage = 0;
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
        const newPage = direction === 'prev' ? --this.currentPage : ++this.currentPage;


        if (this.contentContainer.pageNumber){
            this.contentContainer.pageNumber.textContent = `Page #${this.currentPage}`;
        }
        
        this.setDisabled(this.currentPage <= one, this.buttonPrev);//установка кнопки если она первая
        
    
        try {
            const isLastPage = await this.contentContainer.loadPage(newPage);
            this.currentPage = newPage;
            this.setDisabled(isLastPage, this.buttonNext); //установка кнопки если последняя

            console.log('Current page:', this.currentPage);
        } catch (error) {
            console.error('Page change failed:', error);

        }

    }

    public setDisabled(isDisabled: boolean, element: HTMLButtonElement = this.buttonNext) {
        element.disabled = isDisabled;
    }

}