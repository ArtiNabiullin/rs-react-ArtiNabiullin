import { HashRouter } from 'react-router';
import { ThemeProvider } from './context/Theme/ThemeContext';
import { AppRoute } from './AppRoute';

/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to build the
 * whole Mini-shop here — read docs/TASK.md, plan the approach with your assistant, and
 * build it in small, understood steps. Replace this component as you go, and
 * record each decision in CHANGELOG.md.
 */
export function App() {
  return (
    <ThemeProvider>
      <HashRouter basename={import.meta.env.BASE_URL}>
        <AppRoute />
      </HashRouter>
    </ThemeProvider>
  );
}
