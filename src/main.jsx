import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./assets/style/index.css";
import App from "./Apps/App";
import { Provider } from "react-redux";
import { store } from "./components/store/Store";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./i18n/i18n";
const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </Provider>
  </StrictMode>,
);
