import { useQuery } from "@tanstack/react-query";
import { API_ENDPOINT } from "../../constants";

export const useGetTasks = (listId: number) => {
  return useQuery({
    queryKey: ['lists', listId, 'tasks'],
    queryFn: async () => {
      const response = await fetch(`${API_ENDPOINT}/lists/${listId}/tasks`);

      if (!response.ok) {
        throw new Error('Error fetching tasks');
      }

      return response.json();
    }, 
  })
};
