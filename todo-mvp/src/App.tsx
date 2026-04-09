import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TaskListPage } from "./pages/TaskListPage";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 3,
      retryDelay: 500,
      staleTime: 1000 * 60 * 5, // 5 minutes
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TaskListPage />
    </QueryClientProvider>
  )
}

export default App
