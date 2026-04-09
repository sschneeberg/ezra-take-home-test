import { useMutation } from "@tanstack/react-query";
import { API_ENDPOINT } from "../../constants";

export const useUpdateTask = (listId: number, taskId: number) => {
  return useMutation({
    mutationKey: ['list', listId, 'task', taskId],
    mutationFn: async (isCompleted: boolean): Promise<Task> => {
      const response = await fetch(`${API_ENDPOINT}/lists/${listId}/tasks/${taskId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isCompleted }),
      });

      if (!response.ok) {
        throw new Error('Error updating task');
      }

      const { data: updatedTask } = await response.json();
      return updatedTask;
    },
  });
};