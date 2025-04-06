
import { Method } from "./types";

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

        // Безопасное получение данных с проверкой типа
        const data: T = await response.json();
        return data;
        
    })
}

