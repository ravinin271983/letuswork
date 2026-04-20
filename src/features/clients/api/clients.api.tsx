import type { Client } from "../stores/clientStore";

//const API_BASE_URL = '/api/developers';
const MOCK_API_BASE_URL = '/mocks/clients.json';

export const addClient = async (client: Client): Promise<Client> => {
    try {
        const response = await fetch(MOCK_API_BASE_URL, {     
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(client),
        });
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error creating client:', error);
        throw error;
    }
};

export const getClients = async (): Promise<Client[]> => {
    try {
        const response = await fetch(MOCK_API_BASE_URL);  
        const data = await response.json();
        console.log('API data:', data);
        return data;
    } catch (error) {
        console.error('Error fetching clients:', error);
        throw error;
    }   
};

export const updateClient = async (client: Client) => {
    try {
        const response = await fetch(MOCK_API_BASE_URL, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(client),
        });
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error updating client:', error);
        throw error;
    }
};

export const deactivateClient = async (client: Client) => {
   updateClient({...client, status: 'inactive'});
};
