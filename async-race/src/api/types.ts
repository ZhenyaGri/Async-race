
export type Method = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type CarResponse = {
    "name": string,
    "color": string,
    "id": number
}

export type CarCreate = {
    "name": string,
    "color": string,
}