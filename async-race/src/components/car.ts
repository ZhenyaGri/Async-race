import { carImg } from "./constants";

export class Car {
    public carImage?: HTMLDivElement;

    constructor(
        private name: string,
        private color: string,
        private id: number,       
    ){}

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
    
    
        const container = document.createElement('div');
        container.classList.add('car-svg');

        container.append(svgRoot);
        this.carImage = container;
        return container;
    }

    public async updateCarColor(colorCar: string, CarImage?: HTMLElement) {

        if (!CarImage) {
            throw new Error('Car image container not found');
        }

        const svgElement = CarImage.firstElementChild;
        
        if (!svgElement || svgElement.tagName !== 'svg') {
            throw new Error('Invalid car image structure - SVG element not found');
        }

        svgElement.setAttribute('fill', colorCar);
        return CarImage;
    }
}