import { Navigate, Route, Routes } from 'react-router';
import { Layout } from './components/Layout/Layout';
import { CatalogPage } from './pages/ProductsPage/CatalogPage';
import { CartPage } from './pages/CartPage/CartPage';
import { NotFoundPage } from './pages/NotFoundPage/NotFoundPage';

export const AppRoute = () => (
  <Routes>
    <Route path="/" element={<Layout />}>
      <Route index element={<Navigate to="catalog" replace />} />
      <Route path="catalog" element={<CatalogPage />}>
        <Route path="cart" element={<CartPage />}></Route>
      </Route>
      <Route path="cart" element={<CartPage />}></Route>
      <Route path="*" element={<NotFoundPage />}></Route>
    </Route>
  </Routes>
);
