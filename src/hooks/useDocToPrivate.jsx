import { useMutation, useQueryClient } from "@tanstack/react-query";
import { docToPrivate } from "../api/private";

export const useDocToPrivate = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (docId) => {
            const res = await docToPrivate(docId);
            return res;
        },
        onSuccess: (data) => {
            if (data?.type) {
                queryClient.invalidateQueries(['public_docs','private_docs']);
            }
        },
        onError: (error) => {
            console.error("API Error:", error.response?.data);
        },

    })
}