import { Route, Routes } from "react-router";
import { DailyDetailPage, HomePage } from "./pages";
import { Header } from "./components/Header";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

function App() {
  const queryClient = new QueryClient();
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/daily/:date" element={<DailyDetailPage />} />
        </Routes>
      </QueryClientProvider>
    </>
  );
}

export default App;
