import { useEffect } from "react";
import { useProjectStore, type ProjectState } from "../stores/projectStore";

export const useProject = () => {
    const {projects, loading, error, getProjects } = useProjectStore() as ProjectState;

    useEffect(() => {
        getProjects(false); // Replace with your actual API endpoint
    }, [getProjects]);
    return { projects, loading, error, refetch: () => getProjects(true) };
};