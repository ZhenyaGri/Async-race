import { Pagination } from "../components/pagination";
import { CarsContainer } from "../pages/garage/components/CarsContainer";
import { baseURL, countGenerateCars, limitCars, one } from "./constants";
import { CarCreate, CarResponse, Method} from "./types";

export function sendRequest<T>(method: Method, URL: string, body?: CarCreate): Promise<{data: T, headers: Record<string, string>}> {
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
        const headersObject: Record<string, string> = {};
        for (const [key, value] of response.headers.entries()) {
            headersObject[key] = value;
        }
        
        return {data: data, headers: headersObject};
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
        if (Pagination.currentPage * limitCars > CarsContainer.CarCount){
            const carView = carsContainer.createCarView(result.data);
            carsContainer.appendCar(carView);
        }
        await new Promise((r) => setTimeout(r, countGenerateCars));
      } catch (error) {
        console.error(`Error creating ${car.name}:`, error);
      }
    }
}

export async function loadPage(newPage: number, carsContainer: CarsContainer): Promise<boolean>  {
    try {
        const pageResponse = await sendRequest<CarResponse[]>('GET', `${baseURL}/garage?_page=${newPage}&_limit=7`);

        while (carsContainer.Container.firstChild) {
            carsContainer.Container.firstChild.remove();
        }
        
        let totalCount = 0;
        if (pageResponse.headers['x-total-count']) {
            totalCount = Number(pageResponse.headers['x-total-count']);
            if (carsContainer.carForm){
                carsContainer.carForm.setCarCount(totalCount);
            }
        }
                
        const currentPageCarsCount = pageResponse.data.length;
        for (const car of pageResponse.data) {
            const carView = carsContainer.createCarView(car);
            carsContainer.appendCar(carView);
        }
        if (totalCount <= (newPage - one) * limitCars + currentPageCarsCount) { //isLastPage
            return true;
        }
        return false;

    } catch (error) {
        console.error('Error loading page:', error);
        throw error;
    }
}

