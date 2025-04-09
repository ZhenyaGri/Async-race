import { WinnersTable } from "./winnersTable";


export class PageTitle {
    public pageTitle: HTMLDivElement;
    public title: HTMLHeadingElement;
    public pageNumber: HTMLParagraphElement;

    
    constructor(){
        this.pageTitle = document.createElement('div');
        this.pageTitle.classList.add('page-title');
        this.title = document.createElement('h1');
        this.title.textContent = 'WINNERS (1)';
        this.pageNumber = document.createElement('p');
        this.pageNumber.textContent = 'Page #1';
        this.pageTitle.append(this.title, this.pageNumber);
    }

    public setCarCount(winnerCount: number) {
        WinnersTable.WinnersCount = winnerCount;
        this.title.textContent = `WINNERS (${winnerCount})`;
    }

    render() {
        return this.pageTitle;
    }
}