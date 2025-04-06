
export type Method = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type CarResponse = {
    createCarElement(colorCar: any): HTMLElement | undefined;
    "name": string,
    "color": string,
    "id": number
}