import { useQuery } from "@tanstack/react-query";
import { API_ENDPOINT } from "../../constants";

export const useGetLists = () => {
  return useQuery({
    queryKey: ['lists'],
    queryFn: async (): Promise<List[]> => {
      const response = await fetch(`${API_ENDPOINT}/lists`);

      if (!response.ok) {
        throw new Error('Error fetching lists');
      }

      const { data: lists } = await response.json();
      return lists;
    }, 
  })
};
