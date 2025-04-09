import { Pagination } from "../../components/pagination";
import { PageTitle } from "./components/pageTitle";
import { WinnersTable } from "./components/winnersTable";

export class WinnersPage {
    private pageTitle: PageTitle;
    private page: HTMLElement;
    private pagination: Pagination;
    public winnersTable: WinnersTable;

    constructor(){
        this.page = document.createElement('main');
        this.pageTitle = new PageTitle();
        this.winnersTable = new WinnersTable(this.pageTitle);
        this.pagination = new Pagination(this.winnersTable);
    }

    render() {
        this.page.append(this.pageTitle.render(), this.winnersTable.render(), this.pagination.render());
        return this.page;
    }
}