import { useMutation } from "@tanstack/react-query";
import { API_ENDPOINT } from "../../constants";

export const useCreateList = () => {
  return useMutation({
    mutationKey: ['list'],
    mutationFn: async (title: string): Promise<List> => {
      const response = await fetch(`${API_ENDPOINT}/lists`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title }),
      });

      if (!response.ok) {
        throw new Error('Error creating list');
      }

      const { data: list } = await response.json();
      return list;
    },
  });
};