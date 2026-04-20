import type { Developer } from "../stores/developerStore";

//const API_BASE_URL = '/api/developers';
const MOCK_API_BASE_URL = '/mocks/developers.json';

export const addDeveloper = async (developer: Developer): Promise<Developer> => {
    try {
        const response = await fetch(MOCK_API_BASE_URL, {     
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(developer),
        });
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error creating developer:', error);
        throw error;
    }
};

export const getDevelopers = async (): Promise<Developer[]> => {
    try {
        const response = await fetch(MOCK_API_BASE_URL);  
        const data = await response.json();
        console.log('API data:', data);
        return data;
    } catch (error) {
        console.error('Error fetching developers:', error);
        throw error;
    }   
};

export const updateDeveloper = async (developer: Developer) => {
    try {
        const response = await fetch(MOCK_API_BASE_URL, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(developer),
        });
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error updating developer:', error);
        throw error;
    }
};

export const deactivateDeveloper = async (developer: Developer) => {
   updateDeveloper({...developer, status: 'inactive'});
};
