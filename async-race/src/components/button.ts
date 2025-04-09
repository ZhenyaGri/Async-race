export class Button {
    constructor(
        private text: string,
        private type?: string,
    ){}

    render(): HTMLButtonElement {
        const button = document.createElement('button');
        button.textContent = this.text;
        if (this.type){
            button.classList.add(this.type);
        }
        
        return button;
    }
}