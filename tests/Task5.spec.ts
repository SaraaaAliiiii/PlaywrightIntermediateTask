import { test, expect } from "@playwright/test";
import {getBooks, getBookById} from '../api/endpoint';
let response;
let jsonResponse;

test('Task 5', async({request})=>{
    response = await getBooks(request);
    jsonResponse = await response.json();
    console.log(jsonResponse);
    expect (response.status()).toBe(200);

});


test('get specific book', async ({ request }) => {
    const book = await getBookById(2, request);

    expect(book.id).toBe(2);
    console.log('Book title is: ', book.title);
});

    
