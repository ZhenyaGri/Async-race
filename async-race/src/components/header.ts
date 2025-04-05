

export class Header {
    constructor(
        public buttonGarage: HTMLButtonElement,
        public buttonWinners: HTMLButtonElement,
    ){}

    render(): HTMLHeadElement {
        const header = document.createElement('header');
        const navigate = document.createElement('nav');
        header.append(navigate);
        navigate.append(this.buttonGarage)
        navigate.append(this.buttonWinners);
        return header;
    }
}