import type { LoginPayload, User, } from "../../../app/auth/authContext";

const API_BASE_URL = '/api/auth';
const API_LOGOUT_URL = '/api/logout';
const MOCK_API_BASE_URL = '/mocks/auth.json';
const MOCK_API_LOGOUT_URL = '/mocks/logout';

export const verifyLogin = async (payload: LoginPayload): Promise<User> => {
    try {
        const response = await fetch(MOCK_API_BASE_URL, {     
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
        });
        const data = await response.json();
        const filteredUser = data.find((user: User) => user.email === payload.email);
        if (!filteredUser) {
            throw new Error('Invalid username or password');
        }
        return filteredUser;
    } catch (error) {
        console.error('Error creating project:', error);
        throw error;
    }
};

export const logout = async (): Promise<void> => {
    try {
        const response = await fetch(MOCK_API_LOGOUT_URL, {     
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
        });
        await response.json();
    } catch (error) {
        console.error('Error creating project:', error);
        throw error;
    }
};
