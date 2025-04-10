import { sendRequest } from "../../../api";
import { baseURL, translationPerSecond } from "../../../api/constants";
import { Button } from "../../../components/button";
import { Car } from "../../../components/car";
import { removeOneCar } from "../../../components/constants";
import { CarsContainer } from "./CarsContainer";

export class CarView {
    public carsContainer: CarsContainer;
    private carView: CarView;
    public View: HTMLDivElement;
    private carControl: HTMLDivElement;
    private buttonSelect: HTMLButtonElement;
    private buttonRemove: HTMLButtonElement;
    public name: HTMLParagraphElement;
    private buttonA: HTMLButtonElement;
    private buttonB: HTMLButtonElement;
    public CarImage: HTMLElement | undefined = undefined;
    public car: Car;
    private animationId: number | undefined;
    
    

    constructor(car: Car, carsContainer: CarsContainer) {
        this.car = car;
        this.carView = this;
        this.carsContainer = carsContainer;
        this.carControl = document.createElement('div');
        this.carControl.classList.add('car-control');
        
        this.buttonSelect = new Button('SELECT').render();
        this.buttonRemove = new Button('REMOVE').render();
        this.name = document.createElement('p');
        
        this.buttonA = new Button('A').render();
        this.buttonB = new Button('B').render();
        
        this.View = document.createElement('div');
        this.View.classList.add('car-view');

        this.loadCarImage(this.car.getColor());
        this.buttonA.addEventListener('click', () => {
            this.animationRaceCar();
            this.buttonA.disabled = true;
            this.buttonB.disabled = false;

        });

        this.buttonB.addEventListener('click', () => {
            this.animationResetCar();
            this.buttonB.disabled = true;
            this.buttonA.disabled = false;
        });

        this.buttonB.disabled = true;

        this.buttonRemove.addEventListener(('click'), () => this.deleteCar());

        this.buttonSelect.addEventListener('click', () => this.setFormValues());

        this.render();
    }

    public async animationRaceCar() {
        const startResponse = await sendRequest<{ velocity: number; distance: number }>(
            'PATCH',
            `${baseURL}/engine?id=${this.car.getId()}&status=started`
        );
        const { velocity } = startResponse.data;
        console.log(startResponse.data);
        let startTime: null | number;
        let currentLeft = 0;
        let animationRunning = true;

        const animate = (currentTime: number) => {
            if (!startTime) startTime = currentTime;
            const elapsedTime = currentTime - startTime;
            currentLeft = Math.min(velocity * elapsedTime / translationPerSecond, this.car.svgContainer.offsetWidth);
            if (this.car.carImage) this.car.carImage.style.left = `${currentLeft}px`;
            if (currentLeft >= this.car.svgContainer.offsetWidth - this.car.carImage.offsetWidth) {
                animationRunning = false;
            }
            if (animationRunning){
                this.animationId = requestAnimationFrame(animate);
            }
            
        };
    
        this.animationId = requestAnimationFrame(animate);
    
        try {
            await sendRequest<{ success: boolean }>(
                'PATCH',
                `${baseURL}/engine?id=${this.car.getId()}&status=drive`
            );
        } catch {
            console.log('The engine is broken.');
            animationRunning = false;
        }
    }

    public stopAnimation() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = undefined;
        }
    }
    
    
    public async animationResetCar() {    
        try {
            if (!this.car.carImage){
                return;
            }
            this.stopAnimation();

            await sendRequest(
                'PATCH',
                `${baseURL}/engine?id=${this.car.getId()}&status=stopped`
            );

            this.car.carImage.style.left = '0';
    
        } catch (error) {
            console.error('Failed to stop car:', error);
        }
    }

    public setFormValues() {
        if (this.carsContainer.carForm){
            this.carsContainer.carForm.formUpdate.setFormDisabled(false);
            this.carsContainer.carForm.formUpdate.setInputs(this.car, this.carView, this.car.getName(), this.car.getColor());
        }

    }

    public render(): HTMLDivElement {
        this.name.textContent = this.car.getName();
    
        this.View.append(this.carControl);
        this.carControl.append(this.buttonSelect, this.buttonRemove, this.name, this.buttonA, this.buttonB);

        return this.View;
    }

    private async loadCarImage(colorCar: string) {
        this.CarImage = await this.car.createCarElement(colorCar);
        this.View.append(this.CarImage);
    }

    private async deleteCar() {
        try {
            const idCar = this.car.getId();
            const data = await sendRequest<object>('DELETE', `${baseURL}/garage/${idCar}`);
            this.View.remove();
            if (this.carsContainer.carForm){
                this.carsContainer.carForm.setCarCount(CarsContainer.CarCount + removeOneCar);
            }
            if (this.carsContainer.pagination){
                this.carsContainer.pagination.currentPage -= 1;
                this.carsContainer.pagination.handlePageChange('next');
            }
            console.log(data);
        } catch (error) {
            console.error('Error deleting car:', error);
        }

    }

}