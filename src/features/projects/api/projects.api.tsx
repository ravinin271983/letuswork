import type { Project } from "../stores/projectStore";

const API_BASE_URL = '/api/projects';
const MOCK_API_BASE_URL = '/mocks/projects.json';

export const addProject = async (project: Project): Promise<Project> => {
    try {
        const response = await fetch(API_BASE_URL, {     
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(project),
        });
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error creating project:', error);
        throw error;
    }
};

export const getProjects = async (): Promise<Project[]> => {
    try {
        const response = await fetch(MOCK_API_BASE_URL);  
        const data = await response.json();
        console.log('API data:', data);
        return data;
    } catch (error) {
        console.error('Error fetching projects:', error);
        throw error;
    }   
};

export const updateProject = async (project: Project) => {
    try {
        const response = await fetch(`/api/projects`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(project),
        });
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error updating project:', error);
        throw error;
    }
};

export const deleteProject = async (id: number) => {
    try {
        const response = await fetch(`/api/projects/${id}`, {
            method: 'DELETE',
        });
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error deleting project:', error);
        throw error;
    }
};
