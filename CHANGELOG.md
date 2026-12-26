# Decision log — Mini-shop (Task 3)

## 2026-12-24 — Note

- Requested to defer CHANGELOG updates until the end of the day and keep them brief; I’ll keep decision records concise and update them as decisions are made.

## 2026-12-24 — Choosing the state library

- **Did:** Selected Redux Toolkit; implementation not started.
- **Options considered:** Redux Toolkit vs Zustand; compared structure/boilerplate, selective subscriptions, updates, tooling/persistence, test reset, and Task 4 pairing; read `docs/state-management.md` → Theory and Questions to weigh.
- **Decision & justification:** Redux Toolkit — “Для начинающего более полезный”.
- **Concepts explained:** None.
- **TODO:** Decide store shape before implementing it.

## 2026-12-24 — Choosing cart item data

- **Did:** Chose to store the product ID and quantity in each cart item.
- **Options considered:** Store `productId + quantity` or copy product data plus quantity; considered duplication and where product details come from.
- **Decision & justification:** “Храним в корзине только id и количество так как при полной копии будет лишний дубляж, больше текста и тд”.
- **Concepts explained:** Quantity belongs to the app's cart state, not the product API record.
- **TODO:** Decide where product data lives and how cart items look up product details.

## 2026-12-24 — Choosing product data location

- **Did:** Chose to keep the loaded product list in the Redux store; implementation not started.
- **Options considered:** Store products in Redux or keep them in page state; considered where the data is needed, how cart items resolve product IDs, and testability; read `docs/state-management.md` → Redux Toolkit guide and store shape.
- **Decision & justification:** Declined — chose Redux store but gave no reason. Justification still owed.
- **Concepts explained:** None.
- **TODO:** Plan product loading and its loading/error state.

## 2026-12-24 — Choosing the products API helper

- **Did:** Chose one `getProducts` function and updated it to request the full product list as `ProductsType[]`.
- **Options considered:** Change the helper to fetch the list or keep its single-product request and add a separate list helper; considered whether individual product lookup is needed.
- **Decision & justification:** Declined — chose one function for the list but gave no reason. Justification still owed.
- **Concepts explained:** `/products/{id}` requests one product, while the catalog needs a collection; `ProductsType[]` describes the returned product array.
- **TODO:** Build verification is blocked by unfinished JSX route elements in `src/App.tsx`.

## 2026-12-24 — Choosing API loading approach

- **Did:** Selected RTK Query for loading and caching products; implementation not started.
- **Options considered:** `createAsyncThunk` with request status in a slice or RTK Query; considered explicit lifecycle control, reuse/refetching, and Task 4 query-library pairing; read `docs/state-management.md` and its Redux references.
- **Decision & justification:** RTK Query — “продвинутый метод - не нужно все прописывать самому”.
- **Concepts explained:** RTK Query manages API request state and caching as part of its Redux Toolkit integration.
- **TODO:** Sketch where the API definition, store integration, and catalog query belong before implementation.

## 2026-12-24 — Defining the products API

- **Did:** Added an RTK Query API service for fetching the full products list.
- **Options considered:** Use the selected RTK Query endpoint instead of manually calling the existing `fetch` helper.
- **Decision & justification:** Implemented the previously selected RTK Query approach.
- **Concepts explained:** The endpoint's `ProductsType[]` result and generated hook provide the catalog data and request status.
- **TODO:** Connect the API reducer and middleware to the store, then provide the store to React.
