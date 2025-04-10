import { CarsContainer } from "../pages/garage/components/CarsContainer";
import { baseURL, limitCars, one} from "./constants";
import { CarCreate, CarResponse, Method} from "./types";

export function sendRequest<T>(method: Method, URL: string, body?: CarCreate): Promise<{data: T, headers: Record<string, string>}> {
    const headers = {'Content-Type': 'application/json'};
    return fetch(URL, {
        method: method,
        headers: headers,
        body: body ? JSON.stringify(body): undefined,
    }).then(async response => {
        if (!response.ok) {
            let errorText: string;
            try {
                const errorJson = await response.json();
                errorText = JSON.stringify(errorJson);
            } catch {
                errorText = await response.text();
            }
            throw new Error(errorText);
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
    const promises = cars.map(car => 
        sendRequest<CarResponse>("POST", `${baseURL}/garage`, car)
            .then(result => {
                if (carsContainer.pagination && carsContainer.pagination.currentPage * limitCars > CarsContainer.CarCount) {
                    const carView = carsContainer.createCarView(result.data);
                    carsContainer.appendCar(carView);
                } else if (carsContainer.pagination) {
                    carsContainer.pagination.setDisabled(false);
                }
                if (carsContainer.carForm) {
                    carsContainer.carForm.setCarCount(CarsContainer.CarCount + one);
                }
                return result;
            })
            .catch(error => {
                console.error(`Error creating ${car.name}:`, error);
                return ;
            })
    );
    await Promise.all(promises);
}



