import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import { DashboardLayout } from './pages/DashboardLayout/DashboardLayout';
import { NotFoundPage } from './pages/NotFoundPage/NotFoundPage';
import { CharactersPage } from './pages/CharactersPage/CharactersPage';
import { CharacterDetailRoute } from './components/CharacterDetailRoute/CharacterDetailRoute';
import './App.css';
import { AboutPage } from './pages/AboutPage/AboutPage';

/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Character Catalog here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route index element={<Navigate to="/characters" replace />} />
          <Route path="characters" element={<CharactersPage />}>
            <Route path=":id" element={<CharacterDetailRoute />} />
          </Route>
          <Route path="about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
