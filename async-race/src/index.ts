import './styles/style.css'

import { Header } from './components/header';
import { Button } from './components/button';
import { GaragePage } from './pages/garage';
import { WinnersPage } from './pages/winners';

class App {
    private header: Header;
    private garagePage: GaragePage;
    private winnersPage: WinnersPage;

    constructor(){
        this.header = new Header(
            new Button('TO GARAGE', 'nav-button').render(),
            new Button('TO WINNERS', 'nav-button').render()
        );

        this.garagePage = new GaragePage();
        this.winnersPage = new WinnersPage();

        document.body.append(this.header.render(), this.garagePage.render());
        this.header.buttonGarage.disabled = true;

        this.header.buttonGarage.addEventListener('click', () => this.changePage(this.header.buttonGarage, this.header.buttonWinners));
        this.header.buttonWinners.addEventListener('click', () => {
            this.changePage(this.header.buttonWinners, this.header.buttonGarage);
            if (this.winnersPage.winnersTable.pagination){
                this.winnersPage.winnersTable.pagination.currentPage -= 1;
                this.winnersPage.winnersTable.pagination.handlePageChange('next'); //исправила на следующую странницу, может неверно

            }
        });
    }

    changePage(thisButton: HTMLButtonElement, button: HTMLButtonElement) {
        thisButton.disabled = true;
        const lastChild = document.body.lastChild;
        if (lastChild) {
            lastChild.remove();
        }
        if (thisButton === this.header.buttonGarage) {
            document.body.append(this.garagePage.render());
        } else {
            document.body.append(this.winnersPage.render());
        }
        button.disabled = false;
    }
    

}

new App();