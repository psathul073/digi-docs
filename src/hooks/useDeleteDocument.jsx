import { useMutation, useQueryClient } from "@tanstack/react-query";
import { docDelete } from "../api/private";

export const useDeleteDocuments = () => {

    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ( documentId ) => {
            const res = await docDelete(documentId);
            return res;
        },
        onSuccess: (data) => {
            if (data?.type) {
                queryClient.invalidateQueries(['private_docs', 'public_docs']);
            }
        },
        onError: (error) => {
            console.error("API Error:", error.response?.data);
        },
    });
}