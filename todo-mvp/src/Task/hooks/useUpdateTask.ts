import { useMutation } from "@tanstack/react-query";
import { API_ENDPOINT } from "../../constants";

export const useUpdateTask = (taskId: number) => {
  return useMutation({
    mutationKey: ['task', taskId],
    mutationFn: async (isCompleted: boolean) => {
      const response = await fetch(`${API_ENDPOINT}/tasks/${taskId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isCompleted }),
      });

      if (!response.ok) {
        throw new Error('Error updating task');
      }

      return response.json();
    },
  });
};