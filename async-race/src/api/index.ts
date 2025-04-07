
import { CarsContainer } from "../pages/garage/components/CarsContainer";
import { baseURL, countGenerateCars } from "./constants";
import { CarCreate, CarResponse, Method } from "./types";

export function sendRequest<T>(method: Method, URL: string, body?: unknown): Promise<T> {
    const headers = {'Content-Type': 'application/json'};
    return fetch(URL, {
        method: method,
        headers: headers,
        body : body ? JSON.stringify(body): undefined,
    }).then(async response => {
        if (!response.ok) {
            const error = await response.json();
            throw new Error(JSON.stringify(error));
        }
        
        
        const data: T = await response.json();
        return data;
    })
}

export async function uploadCars(cars: CarCreate[], carsContainer: CarsContainer): Promise<void> {
    for (const car of cars) {
      try {
        const result = await sendRequest<CarResponse>(
          "POST",
          `${baseURL}/garage`,
          car
        );
        const carView = carsContainer.createCarView(result);
        carsContainer.appendCar(carView);
        await new Promise((r) => setTimeout(r, countGenerateCars));
      } catch (error) {
        console.error(`Error creating ${car.name}:`, error);
      }
    }
}

export async function loadPage(newPage: number, carsContainer: CarsContainer) {
    try {
        const data = await sendRequest<CarResponse[]>('GET', `${baseURL}/garage?_page=${newPage}&_limit=7`);
        carsContainer.Container.innerHTML = '';
        for (const car of data) {
            const carView = carsContainer.createCarView(car);
            carsContainer.appendCar(carView);
        }
        // через header узнать сколько всего элементов
        //придется исправить sendRequest
        console.log(data);
    } catch (error) {
        console.error('Error loading page:', error);
        throw error;
    }
    return carsContainer;
}

