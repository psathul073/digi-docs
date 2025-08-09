import { useQuery } from "@tanstack/react-query";
import { fetchDocURLs } from "../api/public";

export const useFetchDocURLs = (docId) => {
    return useQuery({
        queryKey: ['public_docs'],
        queryFn : async () => {
            const res = await fetchDocURLs(docId);
            return res;
        }
    })
}