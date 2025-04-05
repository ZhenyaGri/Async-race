import { Button } from "../../../components/button";
import { Car } from "../../../components/car";

export class CarView {
    private carView: HTMLDivElement;
    private carControl: HTMLDivElement;
    private buttonSelect: HTMLButtonElement;
    private buttonRemove: HTMLButtonElement;
    private name: HTMLParagraphElement;
    private buttonA: HTMLButtonElement;
    private buttonB: HTMLButtonElement;
    private CarImage: HTMLElement | undefined = undefined;
    private car: Car;
    

    constructor(car: Car) {
        this.car = car
        this.carControl = document.createElement('div');
        this.carControl.classList.add('car-control');
        
        this.buttonSelect = new Button('SELECT').render();
        this.buttonRemove = new Button('REMOVE').render();
        this.name = document.createElement('p');
        
        this.buttonA = new Button('A').render();
        this.buttonB = new Button('B').render();
        
        this.carView = document.createElement('div');
        this.carView.classList.add('car-view');

        this.loadCarImage(this.car.getColor());

        this.render();
    }

    private async loadCarImage(colorCar: string) {
        this.CarImage = await this.car.createCarElement(colorCar);
        this.carView.append(this.CarImage)
      }

    render(): HTMLDivElement {
        this.name.textContent = this.car.getName();
    
        this.carView.append(this.carControl);
        this.carControl.append(this.buttonSelect, this.buttonRemove, this.name, this.buttonA, this.buttonB);
        return this.carView;
    }

}