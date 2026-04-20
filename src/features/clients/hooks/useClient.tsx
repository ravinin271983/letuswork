import { useEffect } from "react";
import { useClientStore, type ClientsState } from "../stores/clientStore";

export const useClient = () => {
    const {clients, loading, error, getClients } = useClientStore() as ClientsState;

    useEffect(() => {
        getClients(false); // Replace with your actual API endpoint
    }, [getClients]);
    return { clients, loading, error, refetch: () => getClients(true) };
};