export class Button {
    constructor(
        private text: string,
        private onClick?: () => void,
        private type?: string,
    ){}

    render(): HTMLButtonElement {
        const button = document.createElement('button');
        button.textContent = this.text;
        if (this.type){
            button.classList.add(this.type);
        }
        if (this.onClick){
            button.addEventListener('click', this.onClick);
        }
        return button;
    }
}