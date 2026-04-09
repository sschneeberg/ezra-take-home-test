import { useMutation } from "@tanstack/react-query";
import { API_ENDPOINT } from "../../constants";

export const useCreateTask = (listId: number) => {
  return useMutation({
    mutationKey: ['list', listId, 'task'],
    mutationFn: async (name: string) => {
      const response = await fetch(`${API_ENDPOINT}/lists/${listId}/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name }),
      });

      if (!response.ok) {
        throw new Error('Error creating task');
      }

      return response.json();
    },
  });
};