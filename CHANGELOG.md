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

## 2026-12-27 — Rendering the cart view

- **Did:** Added cart-page rendering from shared cart calculations, including total items, total price, empty-cart state, and product cards.
- **Options considered:** The implementation uses the shared `useCartSummary` hook; the alternatives discussed at the time are not recorded.
- **Decision & justification:** Unresolved (not student's call) — the original decision and justification were not present in the existing log.
- **Concepts explained:** A cart entry stores only product ID and quantity; product details come from the RTK Query cache.
- **TODO:** Verify quantity controls and persistence through unit and E2E tests.

## 2026-12-27 — Persisting the cart

- **Did:** Added `localStorage` load/save helpers and registered a listener middleware that saves cart changes.
- **Options considered:** The implementation uses storage helpers and a store listener; the alternatives discussed at the time are not recorded.
- **Decision & justification:** Unresolved (not student's call) — the original decision and justification were not present in the existing log.
- **Concepts explained:** The store is rehydrated from saved cart data during initialization, and subsequent cart actions trigger persistence.
- **TODO:** Add storage and reducer tests for load, save, and quantity edge cases.

## 2026-12-27 — Adding theme Context

- **Did:** Added the theme provider, theme toggle, localStorage persistence, and `data-theme` attribute update.
- **Options considered:** The implementation uses React Context; the alternatives discussed at the time are not recorded.
- **Decision & justification:** Unresolved (not student's call) — the original decision and justification were not present in the existing log.
- **Concepts explained:** Context consumers read the theme and toggle function; the effect is the only direct DOM/theme synchronization in the app.
- **TODO:** Add provider, hook-error, toggle, and persistence unit tests.

## 2026-12-29 — Adding Playwright E2E coverage

- **Did:** Added Playwright journeys for theme switching/persistence, adding to cart, quantity controls, cart navigation, and reload persistence.
- **Options considered:** The specs use a local API fixture and inline selectors; the alternatives discussed at the time are not recorded.
- **Decision & justification:** Unresolved (not student's call) — the original decision and justification were not present in the existing log.
- **Concepts explained:** `page.route` replaces network data for stable E2E setup, and navigation/reload checks verify persisted behavior.
- **TODO:** Finish unit coverage and verify all unit tests against the coverage thresholds.

## 2026-12-29 — Choosing the unit test strategy

- **Did:** Started store-first unit tests using short, beginner-level cases with one or two assertions each.
- **Options considered:** Store-first, component-first, or balanced coverage; compared setup effort and whether tests catch reducer, selector, Context, and UI behavior. For the coverage target, either keep only the simplest tests below 80% or add more small cases until the target is met.
- **Decision & justification:** Store-first — «потому что вся логика завязана на сторе».
- **Concepts explained:** Store tests cover cart behavior and state transformations before component and Context tests verify integration; each test can stay focused even when the suite has multiple cases.
- **TODO:** Continue adding simple tests until coverage reaches 80%; verify tests, lint, formatting, and build.

## 2026-12-29 — Keeping unit tests beginner-friendly

- **Did:** Adjusted the test-writing approach to keep each case simple and limited to one or two assertions.
- **Options considered:** Keep only basic tests and accept coverage below 80%, or add more short cases until the configured 80% threshold is met.
- **Decision & justification:** Add small tests until the threshold is met.
- **Concepts explained:** A larger number of small tests can keep each test understandable while increasing overall coverage.
- **TODO:** Finish the remaining simple coverage cases and run project checks.

## 2026-12-29 — Completing unit tests

- **Did:** Added simple reducer, storage, theme, cart summary, cart page, and product card tests; the suite now has 22 passing tests.
- **Options considered:** Kept to the chosen store-first strategy and added short component cases only where needed for the coverage target.
- **Decision & justification:** Used one or two assertions per test and added small cases until statement coverage exceeded the required 80%.
- **Concepts explained:** Reducers can be tested by comparing the returned state; RTL tests can check visible output and user actions.
- **TODO:** Unit tests are complete. Earlier implementation decisions marked unresolved still need the student's original rationale if available.

## 2026-12-29 — Covering successful catalog loading

- **Did:** Added an RTL test with a local API response and verified that the catalog renders the product after loading.
- **Options considered:** Test the second theme toggle, non-empty cart rendering, or successful catalog loading; weighed behavior relevance and keeping the test simple.
- **Decision & justification:** Declined — chose successful catalog loading but gave no reason. Justification still owed.
- **Concepts explained:** A successful query should replace the loading state with rendered product cards.
- **TODO:** Branch coverage is now 84.37%; justification still owed.

## Short written rationale (in README.md or CHANGELOG.md) explaining why theme is in Context and cart is in the store:

I’ll try to explain it the way I’ve come to understand it) In this context, all elements subscribed to it get re-rendered; therefore, it’s best suited for components with simple logic that don’t update very often—which makes it very convenient for theming. Conversely, a state manager is typically used for components with more complex logic, frequent updates, and constant re-rendering.
