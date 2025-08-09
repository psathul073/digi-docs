import { useMutation, useQueryClient } from "@tanstack/react-query";
import { docToPublic } from "../api/private";

export const useDocToPublic = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (docId) => {
            const res = await docToPublic(docId);
            return res;
        },
        onSuccess: (data) => {
            if (data?.type) {
                queryClient.invalidateQueries(['public_docs', 'private_docs']);
            }
        },
        onError: (error) => {
            console.error("API Error:", error.response?.data);
        },

    })
}