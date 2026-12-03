
import type { APIRequestContext } from '@playwright/test';

const baseURL = 'https://fakerapi.it/api/v2/books';

export async function getBooks(request: APIRequestContext){
    const response = request.get(baseURL);
    return response;
}

 export async function getBookById(id: number, request: APIRequestContext) {
     const response = await request.get(baseURL);
        const body = await response.json();
        
        return body.data[id - 1];
 }


