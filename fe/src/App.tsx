import { BrowserRouter as Router } from "react-router-dom";
import { ThemeProvider } from "@/components/theme-provider";
import { SidebarConfigProvider } from "@/contexts/sidebar-context";
import { AppRouter } from "@/components/router/app-router";
import { Toaster } from "@/components/ui/toaster";
import { useEffect } from "react";

function App() {
  // useEffect(() => {
  //   initGTM();
  // }, []);

  const basename = import.meta.env.VITE_BASENAME;

  return (
    <div
      className="font-sans antialiased"
      style={{ fontFamily: "var(--font-inter)" }}
    >
      <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
        <SidebarConfigProvider>
          <Router basename={basename}>
            <AppRouter />
          </Router>
        </SidebarConfigProvider>
        <Toaster />
      </ThemeProvider>
    </div>
  );
}

export default App;
