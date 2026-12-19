import { ThemeProvider } from "@mui/material/styles";
import { theme } from "@/theme";
import { BrowserRouter } from "react-router-dom";
import { SessionProvider } from "@/contexts/SessionProvider";
import AppRouter from "@/router/AppRouter";
export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <BrowserRouter>
        <SessionProvider>
          <AppRouter />
        </SessionProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}
