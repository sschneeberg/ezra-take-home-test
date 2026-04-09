import { useQuery } from "@tanstack/react-query";
import { API_ENDPOINT } from "../../constants";

export const useGetTasks = (listId: number) => {
  return useQuery({
    queryKey: ['lists', listId, 'tasks'],
    queryFn: async (): Promise<Task[]> => {
      const response = await fetch(`${API_ENDPOINT}/lists/${listId}/tasks`);

      if (!response.ok) {
        throw new Error('Error fetching tasks');
      }

      const { data: tasks } = await response.json();
      return tasks;
    }, 
  })
};
