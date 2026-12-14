import Header from "./components/Header";
import QRCodeGenerator from "./components/QRCodeGenerator";
import { ThemeProvider, useTheme } from "./contexts/ThemeContext";
import { getTranslation } from "./utils/translations";

function AppShell() {
  const { language } = useTheme();

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-workspace">
        {getTranslation(language, "brand.skipToMain")}
      </a>

      <Header />

      <main id="main-workspace" className="app-main" tabIndex={-1}>
        <QRCodeGenerator />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppShell />
    </ThemeProvider>
  );
}
