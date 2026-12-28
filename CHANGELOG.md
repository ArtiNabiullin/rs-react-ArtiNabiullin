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

## 2026-12-26 — Choosing the router

- **Did:** Confirmed React Router as the routing approach already used by the app.
- **Options considered:** React Router, TanStack Router, or no router; weighed navigation needs, setup, prior experience, and read `docs/router.md`.
- **Decision & justification:** React Router — “уже реализовывал его и он пока удобнее чем танстак”.
- **Concepts explained:** Existing route code is implementation; the choice and reason are now recorded.
- **TODO:** Inspect the catalog in the running app before building the cart.

## 2026-12-26 — Choosing cart state shape

- **Did:** Chose an object keyed by product ID to hold cart quantities.
- **Options considered:** Array of `{ productId, quantity }` entries or an object keyed by product ID; compared lookup/update, product details, selectors, and tests; read the Redux Toolkit guide in `docs/state-management.md`.
- **Decision & justification:** “У наших товаров не так много полей — будет проще при работе с товарами обращаться напрямую к id карточки, чем каждый раз перебирать массивы”.
- **Concepts explained:** Cart stores ID-to-quantity; product details remain in the RTK Query cache.
- **TODO:** Decide quantity action behavior before implementing the cart slice.

## 2026-12-26 — Choosing cart quantity behavior

- **Did:** Chose to increment quantity when adding an existing item and remove the item when decrementing from one.
- **Options considered:** Increment on repeat add or leave unchanged; remove at quantity one or keep one and require separate removal; considered user-visible behavior.
- **Decision & justification:** “То что я указал уже удобнее для юзера”.
- **Concepts explained:** The cart's quantity rules determine reducer behavior and focused tests.
- **TODO:** Implement the cart slice in small steps.

## 2026-12-26 — Adding the cart increment action

- **Did:** Added a typed cart slice action that initializes an item's quantity to one and increments it on repeat add.
- **Options considered:** Applied the previously selected object-by-ID state and add behavior.
- **Decision & justification:** Implemented the recorded cart state and action decisions.
- **Concepts explained:** Redux Toolkit uses Immer so reducer draft updates produce immutable state.
- **TODO:** Format the slice, register its reducer in the store, then add decrement/remove behavior.

## 2026-12-26 — Registering cart state

- **Did:** Formatted the cart slice, clarified its action names, and registered its reducer in the Redux store.
- **Options considered:** Added the cart reducer alongside the RTK Query reducer so cart state and API cache remain separate.
- **Decision & justification:** Implemented the previously selected cart state design.
- **Concepts explained:** The `cart` key in the store contains the cart slice state.
- **TODO:** Add and verify decrement/removal reducers.

## 2026-12-26 — Adding cart quantity controls

- **Did:** Added increment, decrement, and remove reducers; decrementing a missing item is a no-op, and decrementing one removes the item.
- **Options considered:** Applied the chosen quantity behavior: repeated adds increase, decrement from one removes, and explicit removal deletes the entry.
- **Decision & justification:** Implemented the previously recorded cart behavior.
- **Concepts explained:** `delete` removes an item's ID from the cart map; the missing-item guard prevents invalid quantity updates.
- **TODO:** Export actions together and add focused reducer tests before wiring the UI.

## 2026-12-26 — Choosing cart summary placement

- **Did:** Chose a compact, always-visible fixed summary at the screen edge.
- **Options considered:** Fixed summary or expandable header summary; considered visibility, content overlap, and mobile usability.
- **Decision & justification:** Always-visible fixed summary — “пользователю будет удобно видеть количество товаров и общ суммму перед глазами”.
- **Concepts explained:** The shared `Layout` remains mounted while nested route content in `Outlet` changes.
- **TODO:** Implement the shared summary calculations and fixed-position component.

## 2026-12-26 — Sharing cart calculations

- **Did:** Chose shared selectors/helper calculations for CartPage and the fixed summary.
- **Options considered:** Reuse common selectors/helper or duplicate calculation in the summary; considered duplication, simplicity, and testing.
- **Decision & justification:** Shared calculations — “более удобно”.
- **Concepts explained:** CartPage's local render calculations are not available to components rendered on other routes.
- **TODO:** Extract and test shared cart summary calculations.

## 2026-12-28 — Organizing basic styles

- **Did:** Prepared to place the basic application styles in CSS files beside the components and pages that use them.
- **Options considered:** Component-adjacent CSS, a single `src/App.css`, or a hybrid with global and page-local CSS; weighed simple structure and ease of finding styles.
- **Decision & justification:** CSS рядом с компонентами — “Сохранить простую структуру и легче находить стили нужного компонента”.
- **Concepts explained:** Adjacent styles keep each component's presentation close to its markup and are imported only by the component that needs them.
- **TODO:** Add the styles and verify the catalog, cart, navigation, theme, and not-found views.
