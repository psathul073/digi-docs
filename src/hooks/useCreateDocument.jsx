import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addDocFiles } from "../api/private";

export default function useCreateDocument() {

    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (formData) => {
            const res = await addDocFiles(formData);   
            return res;
        },
        onSuccess: (data) => {
            if (data?.type) {
                queryClient.invalidateQueries(['private_docs']);
            }
        },
        onError: (error) => {
            console.error("API Error:", error.response?.data);
        },
    })

}