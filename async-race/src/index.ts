import './styles/style.css'

import { Header } from './components/header';
import { Button } from './components/button';
import { GaragePage } from './pages/garage';

class App {
    private header: HTMLHeadElement;
    private garagePage: HTMLElement;

    constructor(){
        this.header = new Header(
            new Button('TO GARAGE', () => console.log('garage'), 'nav-button').render(),
            new Button('TO WINNERS', () => console.log('winners'), 'nav-button').render()
        ).render();

        this.garagePage = new GaragePage().render();

        document.body.append(this.header, this.garagePage);
    }

}

new App();