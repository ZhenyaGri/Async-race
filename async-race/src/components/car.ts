import { carImg } from "./constants";

export class Car {
    public carImage: HTMLDivElement;
    public svgContainer: HTMLDivElement;

    constructor(
        private name: string,
        private color: string,
        private id: number,       
    ){
        
        this.svgContainer = document.createElement('div');
        this.svgContainer.classList.add('container-car-svg');
        const container = document.createElement('div');
        container.classList.add('car-svg');
        this.svgContainer.append(container);

        this.carImage = container;
    }

    public getName(){
        return this.name;
    }

    public getColor(){
        return this.color;
    }

    public getId(){
        return this.id;
    }
    
    public async createCarElement(colorCar: string): Promise<HTMLElement> {
        const response = await fetch(carImg);
        if (!response.ok) {
            throw new Error(`Failed to fetch SVG: ${response.status}`);
        }
        const svgText = await response.text();
        const parser = new DOMParser();
        const svgDocument = parser.parseFromString(svgText, "image/svg+xml");
        const svgRoot = svgDocument.documentElement;
        svgRoot.setAttribute('fill', colorCar);
        
        this.carImage.append(svgRoot);
        return this.svgContainer;
    }

    public async updateCarColor(colorCar: string, CarContainer?: HTMLElement) {

        if (!CarContainer) {
            throw new Error('Car image container not found');
        }

        const svgElement = CarContainer.firstElementChild?.firstElementChild;
        
        if (!svgElement || svgElement.tagName !== 'svg') {
            throw new Error('Invalid car image structure - SVG element not found');
        }

        svgElement.setAttribute('fill', colorCar);
        return CarContainer;
    }
}