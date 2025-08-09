import { useMutation, useQueryClient } from "@tanstack/react-query";
import { docUpdate } from "../api/private";

export const useUpdateDocuments = () => {

    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ formData, documentId }) => {
            const res = await docUpdate(formData, documentId);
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