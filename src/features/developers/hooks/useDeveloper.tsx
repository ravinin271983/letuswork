import { useEffect } from "react";
import { useDeveloperStore, type DevelopersState } from "../stores/developerStore";

export const useDeveloper = () => {
    const {developers, loading, error, getDevelopers } = useDeveloperStore() as DevelopersState;

    useEffect(() => {
        getDevelopers(false); // Replace with your actual API endpoint
    }, [getDevelopers]);
    return { developers, loading, error, refetch: () => getDevelopers(true) };
};