import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchAllDocs } from "../api/private";

export const useInfiniteDocuments = (searchTerm) =>
    useInfiniteQuery({
        queryKey: ['private_docs', searchTerm],
        queryFn: ({ pageParam = null }) =>
            fetchAllDocs(pageParam, searchTerm),
        getNextPageParam: (lastPage) =>
            lastPage.hasMore ? lastPage.nextCursor : undefined,
    });
