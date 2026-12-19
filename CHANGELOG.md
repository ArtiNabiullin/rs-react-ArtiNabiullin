# Decision log — Character Catalog (Task 2)

## 2026-12-17 — Router choice

- **Did:** Presented the router options and recorded the student's choice; no implementation code was changed.
- **Options considered:** React Router or TanStack Router; criteria included nested layouts, params/search params, data-loading API, learning cost, and compatibility with the project stack. Reading: docs/router.md — Getting Started and API Reference.
- **Decision & justification:** React Router — "Более хорош и поезен для новичка".
- **Concepts explained:** The router decision is separate from the route/data implementation and is logged before coding.
- **TODO:** Choose React Router declarative or data mode, then define the URL schema.

## 2026-12-17 — React Router mode

- **Did:** Recorded the student's React Router mode choice; no implementation code was changed.
- **Options considered:** Declarative mode or data mode; criteria included where loading/error handling lives, testability, and app complexity. Reading: docs/router.md — Getting Started and data-router links.
- **Decision & justification:** Declarative mode — "Часто в источниках указано что он лучший для начального освоения Реакт роутера".
- **Concepts explained:** Declarative mode keeps route configuration and navigation in the React component model, while data mode centralizes loaders/actions around a browser router.
- **TODO:** Define the URL schema for page, search, and selected detail.

## 2026-12-17 — URL state schema

- **Did:** Recorded the student's URL state schema choice; no implementation code was changed.
- **Options considered:** All catalog state in query parameters, or page/search in query parameters with selected detail in a route parameter; criteria included shareable URLs, back/forward behavior, nested route structure, and synchronization. Reading: docs/router.md — Basic Routing (URL values) and Hooks (useSearchParams, useParams).
- **Decision & justification:** Page/search in query parameters and detail in a route parameter — "проще и чище".
- **Concepts explained:** useSearchParams can synchronize page/search, while useParams can read the selected character ID from the nested detail route.
- **TODO:** Choose unit-test strategy and E2E scope/structure.

## 2026-12-17 — Unit test approach

- **Did:** Recorded the student's choice to test components separately; no implementation code was changed.
- **Options considered:** Test components separately with mocked API data, test routes together through a memory router, or combine both approaches. Criteria included ease of understanding/debugging and whether route interactions are covered. Reading: docs/README.md — Vitest and React Testing Library links.
- **Decision & justification:** Test components separately — the student expects this to make tests easier to read and debug.
- **Concepts explained:** Mock API data lets tests run predictably without depending on the real network.
- **TODO:** Choose which visible user journeys to cover with Playwright and how to organize those tests.

## 2026-12-17 — Playwright test plan

- **Did:** Recorded the selected E2E scenario and test organization; no implementation code was changed.
- **Options considered:** Cover pagination, opening/closing a character detail, search, and 404; write each test inline or use a shared page-object helper. Criteria included assignment coverage and ease of reading/changing tests. Reading: docs/README.md — Playwright link.
- **Decision & justification:** Selected search as the E2E scenario and inline test steps — "отдельно проверять будет проще".
- **Concepts explained:** E2E tests check the app through visible user actions in a browser.
- **TODO:** Confirm E2E scope: the assignment also requires pagination, opening/closing detail, and 404 scenarios.

## 2026-12-17 — Playwright scope confirmed

- **Did:** Updated the E2E plan to include all four required user journeys; the student wants to begin by implementing the search flow.
- **Options considered:** Choose among pagination, detail open/close, search, and 404 scenarios; prioritize one first or work on all together. Criteria included the required assignment coverage and a manageable implementation order. Reading: docs/README.md — Playwright link.
- **Decision & justification:** Include all four scenarios and start with search — "реализуем все но начнем с поиска".
- **Concepts explained:** E2E coverage can be built incrementally: add one user journey, then extend the suite.
- **TODO:** Sketch the component/route structure before implementation; test steps will be written inline.

## 2026-12-17 — Initial route and layout sketch

- **Did:** Recorded the student's draft: shared header navigation, a catalog with 10 cards per page, About, 404, and a character detail view.
- **Options considered:** Show detail as a modal over the catalog or as a panel beside it; criteria included the requirement to keep the catalog beside the detail and render the detail through a nested Outlet. Reading: docs/router.md — Navigation and Outlet.
- **Decision & justification:** Show detail as a panel beside the catalog — "так указано в задании".
- **Concepts explained:** A nested detail route can render inside the catalog layout while the catalog remains visible.
- **TODO:** Confirm the search behavior in the URL and finish the route/component sketch before coding.

## 2026-12-17 — Search interaction

- **Did:** Recorded that search will run after the user presses a button.
- **Options considered:** Update results while typing or after pressing a Search button; criteria included clarity and ease of use. Reading: docs/router.md — Hooks (`useSearchParams`).
- **Decision & justification:** Search on button click — "более понятный и удобный для пользователя".
- **Concepts explained:** A new search value updates the URL, resets the page number to 1, and refreshes the visible results.
- **TODO:** Choose the exact catalog and nested detail URL paths, then finalize the route sketch.

## 2026-12-17 — Catalog URL paths

- **Did:** Recorded the catalog and character-detail URL paths.
- **Options considered:** Place the catalog at `/` with detail at `/character/:id`, or place it at `/characters` with detail at `/characters/:id`; criteria included clarity and convenient direct access. Reading: docs/router.md — Navigation and Outlet / Hooks.
- **Decision & justification:** Use `/characters` and `/characters/:id` — "более понятный".
- **Concepts explained:** The `:id` portion is a route parameter that identifies which character detail to show.
- **TODO:** Finalize where the shared layout Outlet and catalog's detail Outlet belong, then start implementation.

## 2026-12-17 — Route structure planned

- **Did:** Finalized the student's route/layout plan before coding.
- **Options considered:** Use a shared layout Outlet for top-level pages and a nested Outlet in the catalog for character details; the detail could be a modal or a side panel. Criteria included the required nested layout, keeping the list visible, and the task's master-detail requirement. Reading: docs/router.md — Navigation and Outlet.
- **Decision & justification:** Keep the character details in a side panel beside the catalog — confirmed by the student after reviewing the requirement.
- **Concepts explained:** The layout Outlet switches between catalog/About/404; the catalog's own Outlet is the slot for the selected character detail. A loading message and an API error message are different from a 404 for an unknown address.
- **TODO:** Start implementing the router skeleton, then build the search flow first.

## 2026-12-18 — Catalog API choice

- **Did:** Recorded the selected API for the catalog; implementation has not started.
- **Options considered:** Use the suggested Rick & Morty API or another free paginated API; criteria included documentation, API key requirements, pagination, and search support. Reading: docs/TASK.md — suggested API.
- **Decision & justification:** Use Rick & Morty API — "Указан как рекомендуемый в таске".
- **Concepts explained:** The API is the source of character data that the catalog will request and display.
- **TODO:** Complete the 404 route, then implement the catalog loading state and first page of character data.

## 2026-12-18 — Catalog data hook

- **Did:** Chose to keep character fetching and its loading/error state in a separate `useCharacters` hook; implementation has not started.
- **Options considered:** Keep request and state in the catalog page, or move them into a custom hook; criteria included keeping display code readable and separating responsibilities. Reading: React Hooks theory and docs/TASK.md — suggested API.
- **Decision & justification:** Use a separate `useCharacters` hook — "Для декомпозиции функции и без свалки всей логики и отрисовки в один файл".
- **Concepts explained:** A custom hook can group reusable stateful logic; the page component can use its returned data to render the UI.
- **TODO:** Decide the character fields needed for each card, then implement the typed hook and loading/error states.

## 2026-12-18 — Character card fields

- **Did:** Selected the character fields to show on each catalog card.
- **Options considered:** Use only name and image, or also include species and character status; criteria included usefulness for identifying a character without cluttering the list. Reading: Rick & Morty API fields linked from docs/TASK.md.
- **Decision & justification:** Show name, image, species, and status — "самые полезные поля - глянул остальные они не так важны".
- **Concepts explained:** The API returns more data than the UI needs; the app can model and display only the fields used for this view.
- **TODO:** Define the TypeScript character type and implement the hook plus loading/error states.

## 2026-12-18 — API request helper

- **Did:** Added `getData(page, search)` to build the Rick & Morty API URL, fetch the response, check `response.ok`, and return the parsed payload. `pnpm build` passed.
- **Options considered:** Call `fetch` inside the hook's effect, or call a separate API function from the hook; criteria included separating network code from React state and keeping responsibilities clear.
- **Decision & justification:** Use a separate API function — the student expects this to prevent repeated requests.
- **Concepts explained:** A separate function separates network code but does not itself prevent repeated requests; `useEffect` dependencies control when the request starts, while cleanup/abort can handle an outdated in-flight request. Query parameters follow `?` in the URL.
- **TODO:** Implement the hook's effect and loading/error states, then connect it to the catalog page.

## 2026-12-19 — Character loading hook

- **Did:** Implemented `useCharacters(page, search)` and connected it to `CharactersPage`, which reads URL parameters and renders loading, error, and character-card states. `pnpm build` passed.
- **Options considered:** Keep request/state in the page or separate the data logic into a custom hook; criteria included keeping display code readable and separating responsibilities.
- **Decision & justification:** Use a separate hook — "Для декомпозиции функции и без свалки всей логики и отрисовки в один файл".
- **Concepts explained:** `useEffect` runs after rendering and again when its dependencies change; the hook returns current state, and React re-renders consumers after state updates.
- **TODO:** Update the outdated App smoke-test assertion; then add the search form and URL update behavior.

## 2026-12-19 — Default catalog route

- **Did:** Added an index route that redirects `/` to `/characters` and updated the smoke-test assertion to check the visible catalog text. `pnpm test` passed.
- **Options considered:** Redirect `/` to the existing `/characters` route, or move the catalog itself to `/`; update the stale test assertion to the current app behavior, or temporarily remove it.
- **Decision & justification:** Redirect to `/characters` and update the existing assertion — "удобнее".
- **Concepts explained:** An index route can match the parent path `/`; `<Navigate replace>` changes the URL to the catalog route without adding an extra history entry.
- **TODO:** Rename the outdated smoke-test description and test title when replacing the catalog placeholder.

## 2026-12-19 — Search form component

- **Did:** Chose to build the search form as a separate `SearchForm` component; implementation has not started.
- **Options considered:** Put the form inside `CharactersPage`, or create a separate component; criteria included keeping the current page readable and supporting future reuse. Reading: docs/router.md — Hooks (`useSearchParams`).
- **Decision & justification:** Use a separate `SearchForm` component — "понятнее и легче поддерживать".
- **Concepts explained:** The form keeps the text being typed as a draft; submitting sends it to the page, which updates URL search params and resets `page` to `1`.
- **TODO:** Define the props between the page and form, then implement the form and submit behavior.

## 2026-12-19 — Search draft ownership

- **Did:** Chose to keep the not-yet-submitted search text inside `SearchForm`; implementation has not started.
- **Options considered:** Keep the draft in `SearchForm` and notify the page on submit, or keep it in `CharactersPage` and pass controlled value/change props. Criteria included clarity of responsibilities and data flow. Reading: docs/router.md — Hooks (`useSearchParams`).
- **Decision & justification:** Keep the draft in `SearchForm` — "Чёткое разделение ответственности".
- **Concepts explained:** The URL contains the applied search; the form's local state contains the draft until submission.
- **TODO:** Verify search and browser back/forward behavior in the running app.

## 2026-12-19 — Search form and URL integration

- **Did:** Added a `SearchForm` with local draft state and connected submit to `CharactersPage`, which updates `search` and resets `page` to `1`. The form remains visible while results load or an error is shown. `pnpm build` passed.
- **Options considered:** Keep the search form in the page or separate it; keep the draft in the form or page. The student chose a separate form and local draft for separation of responsibilities.
- **Decision & justification:** Separate `SearchForm` and keep its draft locally — "понятнее и легче поддерживать"; "Чёткое разделение ответственности".
- **Concepts explained:** Submitting the form updates URL query parameters, which changes the hook inputs and triggers a new fetch. `preventDefault()` prevents a browser page reload.
- **TODO:** Manually verify that submitting a search updates results and URL; check how the input behaves when navigating Back/Forward.
