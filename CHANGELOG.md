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

## 2026-12-19 — Catalog page size

- **Did:** Chose to display all 20 characters returned by each Rick & Morty API page.
- **Options considered:** Display all 20 API results per URL page, or split each API page into two UI pages of 10 characters; criteria included keeping the URL page number directly aligned with the API page and avoiding extra page-index mapping.
- **Decision & justification:** Display all 20 results — "удобнее".
- **Concepts explained:** The API's `info.pages` describes its own page count; using its page number directly keeps the URL and API request aligned.
- **TODO:** Choose the visible pagination controls, then connect them to the URL `page` parameter.

## 2026-12-19 — Rate-limit recovery

- **Did:** Chose to show an error on HTTP 429 and let the user retry manually; implementation has not started.
- **Options considered:** Show a message and wait for a user-triggered retry, or automatically retry once after the server's `Retry-After` delay if provided.
- **Decision & justification:** Declined by student — chose a manual retry button but provided no reason. Justification still owed.
- **Concepts explained:** HTTP 429 means too many requests; the API helper must preserve enough response information to identify this status rather than replacing every failure with a generic error.
- **TODO:** Choose the pagination controls and decide how manual retry will trigger the hook's request again.

## 2026-12-19 — Pagination controls

- **Did:** Added previous/next controls that update the URL `page` parameter while preserving other query values; disabled them during loading and at the page boundaries. `pnpm build` passed.
- **Options considered:** Previous/next buttons, numbered pages, or both; criteria included ease of use, implementation scope, and how the controls behave at the first/last page. Reading: docs/TASK.md — URL-synced pagination.
- **Decision & justification:** Use previous/next buttons — "удобнее дл учебы".
- **Concepts explained:** The current page comes from the URL; `info.pages` provides the total, so buttons can be disabled at the boundaries and while a request is loading. Updating a copied `URLSearchParams` keeps the search query intact.
- **TODO:** Manually verify pagination and search preservation; then handle HTTP 429 with a visible message and user-triggered retry.

## 2026-12-19 — Keeping page handlers local

- **Did:** Chose to leave page/search URL handlers inside `CharactersPage`; no code change was made.
- **Options considered:** Keep handlers on the page, extract pure query-parameter helpers, or move URL state/actions into a custom hook; criteria included readability, reuse, and ease of tracing URL changes.
- **Decision & justification:** Keep handlers as they are for now and revisit extraction later — "оставим как есть может позже подумаю как вынести".
- **Concepts explained:** A custom hook can call `useSearchParams`; a plain utility function cannot call React hooks and must receive values as arguments.
- **TODO:** Design and implement user-triggered retry for HTTP 429.

## 2026-12-19 — Retry trigger

- **Did:** Added a retry counter and callback to `useCharacters`, and a Retry button shown for HTTP 429. Validation found the counter is not yet in the effect dependencies, so `pnpm build` fails with an unused-variable error.
- **Options considered:** Return a direct `retry` function that starts the request, or increment a retry counter so the existing effect runs again; criteria included keeping one request flow and ease of tracing.
- **Decision & justification:** Use a retry counter with `useEffect` — "полезнее в практике".
- **Concepts explained:** Adding the retry counter to effect dependencies makes a user-triggered counter change run the same request logic again.
- **TODO:** Add the retry counter to the effect dependencies and verify the build.

## 2026-12-19 — API error result shape

- **Did:** Updated `getData` to return a discriminated result for successful responses or HTTP errors. The hook stores HTTP and thrown errors in a typed status/message object, and the page renders the error message. `pnpm build` passed.
- **Options considered:** Throw a custom error carrying an HTTP status, or return a typed result object containing either successful data or error/status information.
- **Decision & justification:** Declined — chose a result object but gave no reason. Justification still owed.
- **Concepts explained:** A result can be modeled as a discriminated union so TypeScript can narrow success and failure cases safely; an HTTP 429 should be identified from `response.status`, not by parsing an error message.
- **TODO:** Handle fetch/network exceptions consistently and add a user-triggered retry action for 429.

## 2026-12-19 — Hook error state

- **Did:** Implemented the hook's error state as an object containing status and message, handled returned HTTP failures separately from rejected requests, and updated the page to render `error.message`. `pnpm build` passed.
- **Options considered:** Store status and message in one error object, or keep them in separate React state values; criteria included keeping related information together and checking the 429 case in the page.
- **Decision & justification:** Declined — chose one error object but gave no reason. Justification still owed.
- **Concepts explained:** HTTP failures returned by `getData` must be handled in the result branch, not in `catch`; `catch` handles rejected promises such as network failures.
- **TODO:** Expose the retry counter/function from the hook.

## 2026-12-20 — Starting the E2E learning block

- **Did:** Added Playwright checks for the unknown-route 404 and return link. Latest `pnpm e2e`: 3 of 4 tests pass; the click-navigation test expects `/characters`, while the app correctly navigates to `/characters?page=1`.
- **Options considered:** Start with the 404 flow, search flow, or pagination flow; criteria included how many parts of the app each test requires and whether it depends on the external API. The E2E tests will use inline user actions, and the planned suite still covers pagination, detail open/close, search, and 404.
- **Decision & justification:** Begin with unknown-route 404 because it is "проще в понимании".
- **Concepts explained:** Playwright uses a browser page fixture, role-based locators, and auto-waiting assertions; the configured webServer builds and previews the app.
- **TODO:** Update the click test to assert the actual URL including the required `page=1`, rerun E2E, then add E2E journeys for search, pagination, and opening/closing detail. Add unit/RTL tests for routing, pagination, and details with network mocked.

## 2026-12-21 — About page

- **Did:** Observed that the student added a standalone About page with author name and GitHub profile. The required RS School React course link is not present in the inspected component yet.
- **Options considered:** Keep About inline in the route tree or use a separate page component; criteria included keeping route configuration readable and page content in its own module.
- **Decision & justification:** Use a separate `AboutPage` with author name and GitHub — Declined by student: a reason for the separate-component choice was not provided. Justification still owed.
- **Concepts explained:** About is rendered through the shared layout's route outlet and linked from the navigation.
- **TODO:** Add the RS School React course link; then continue the test block.

## 2026-12-21 — GitHub Pages deployment approach

- **Did:** Chose GitHub Actions for deployment, triggered only by pushes to `routing`; Vite's base path is supplied through `BASE_PATH`. Updated `vite.config.ts`, verified both the default local build and a Pages-prefixed build, and aligned the deployment workflow with Node.js 24 and pnpm 12.4.1.
- **Options considered:** Publish on pushes to the working branch or only after merge into `routing`; set the Vite repository path directly in `vite.config.ts` or pass it from the workflow. Criteria included when a deploy should be public and whether deployment-specific configuration should live in Vite or the workflow.
- **Decision & justification:** Publish after merge into `routing`, and pass the base path from the GitHub workflow — Declined by student: reasons for these choices were not provided. Justification still owed.
- **Concepts explained:** GitHub Actions builds and publishes the `dist` artifact; Vite's `base` setting ensures asset URLs include the repository subpath on GitHub Pages.
- **TODO:** Configure the repository's Pages source as GitHub Actions and verify the published site after a push to `routing`.

## 2026-12-21 — React Router deployment basename

- **Did:** Configured `BrowserRouter` to use Vite's `BASE_URL` as its basename. The workflow's existing `BASE_PATH` already matches `/rs-react-ArtiNabiullin/`; a Pages-prefixed build emits assets under that path.
- **Options considered:** Keep the `/routing/` URL and build prefix, or use the project URL `/rs-react-ArtiNabiullin/`; criteria included the URL returned by the deployment action and the address intended for the live demo. Reading: `docs/TASK.md` — Deployment; `docs/router.md` — URL values.
- **Decision & justification:** Declined by student — chose the project URL without `/routing/` but gave no reason. Justification still owed.
- **Concepts explained:** Vite's `base` prefixes built assets; React Router's `basename` makes route matching account for the same deployment prefix.
- **TODO:** Push to `routing` and verify the newly deployed project URL.

## 2026-12-20 — Generic API result for detail data

- **Did:** Added generic `ApiResult<T>`, applied it to list and detail API functions, created `useCharacter(id)`, added the nested `:id` route and catalog `Outlet`, and implemented ID validation plus the detail loading/error/data branches. `CharacterDetailRoute` is now imported and `pnpm build` passes.
- **Options considered:** Add a separate result type for one-character requests, or make the existing discriminated union generic; criteria included immediate readability, avoiding duplicated result shapes, and practice with TypeScript generics. Reading: existing `ApiResult` in `src/types/types.ts` and `getData` in `src/api/getData.tsx`.
- **Decision & justification:** Use `ApiResult<T>` — "хочу больше практики в дженериках".
- **Concepts explained:** A generic type uses a placeholder type parameter so one result structure can wrap different data shapes while preserving their types.
- **TODO:** Add a close control to the detail panel that returns to the catalog while preserving page/search.

## 2026-12-21 — Invalid character ID behavior

- **Did:** Chose to show an invalid/non-numeric character ID as a "Character not found" message inside the detail panel; `CharacterDetailRoute` implements this validation and message.
- **Options considered:** Route invalid IDs to the app-wide 404 page, or keep the catalog and show a character-specific not-found message in the detail panel; criteria included whether the user should retain the list context. Reading: docs/TASK.md — Master-detail via `Outlet` and 404 requirements.
- **Decision & justification:** Show the message inside the panel — "Более корректно отобразить его в панели персонажей".
- **Concepts explained:** `useParams` returns route values as strings; `Number("abc")` becomes `NaN`, so the converted ID must be validated before an API request.
- **TODO:** Consider distinguishing API 404 responses from other detail-fetch errors; invalid non-numeric IDs are already handled before requesting.

## 2026-12-21 — Character detail links

- **Did:** Wrapped each list card in a React Router `Link` to `/characters/:id`, retaining the current query string. `pnpm build` passed.
- **Options considered:** Navigate using a router link and preserve the current `page`/`search` query parameters, or navigate without preserving catalog state; criteria included keeping the list context when detail is closed.
- **Decision & justification:** Preserve page and search state in the detail URL, as previously chosen for the master-detail flow.
- **Concepts explained:** `Link` performs client-side navigation; appending the current serialized search parameters keeps the URL state shareable.
- **TODO:** Manually verify opening/closing preserves catalog state.

## 2026-12-21 — Detail panel close control

- **Did:** Added a "Close" React Router link to `CharacterPanel`, targeting `/characters` with the current query string; the shared panel layout keeps it visible while loading, on error, and after success. `pnpm build` passed.
- **Options considered:** Use a link to return to the catalog, or a button that navigates programmatically; criteria included semantic clarity and implementation simplicity.
- **Decision & justification:** Use a "Close" link — "проще".
- **Concepts explained:** The close link should navigate to `/characters` while retaining the current query string, so page and search remain unchanged.
- **TODO:** Manually verify the URL after opening/closing a character; add styles so the panel appears beside the catalog.

## 2026-12-21 — Character panel basic styles

- **Did:** Added `src/components/CharacterPanel.css` and imported it in `CharacterPanel.tsx`; added local class names for the panel, close link, image, content, and status states.
- **Options considered:** Keep panel styling in a global stylesheet, or place a small component stylesheet next to `CharacterPanel.tsx`; criteria included local ownership and keeping the starter styles simple.
- **Decision & justification:** Use a component-local CSS file — "нужно написать базовые простые стили рядом с компонентом".
- **Concepts explained:** CSS class names scope visual rules through naming, while a component-local stylesheet keeps styles close to the markup they style.
- **TODO:** Verify the panel at mobile and desktop widths, then refine layout together with the rest of the character catalog.

## 2026-12-21 — Project-wide styling approach

- **Did:** Recorded the visual implementation plan as a staged process.
- **Options considered:** Apply styles to the whole project in one pass, or add and verify component-local styles in stages; criteria included ease of checking and explaining each component.
- **Decision & justification:** Add local styles one component at a time — "Удобнее проверять и объяснять стили по одному компоненту".
- **Concepts explained:** Component-local CSS keeps style ownership close to markup and makes each visual slice easier to review independently.
- **TODO:** Start with the shared layout and navigation, then style the search, catalog, detail, about, and 404 slices.

## 2026-12-21 — Shared layout and navigation styles

- **Did:** Added `src/pages/DashboardLayout.css`, imported it from `DashboardLayout.tsx`, and added semantic class names to the app shell, header, navigation, and main content.
- **Options considered:** Add a large global stylesheet first, or style the shared layout as a local first slice; criteria included keeping the staged approach and establishing consistent page spacing.
- **Decision & justification:** Start with the shared layout and navigation because it provides the base shell for the catalog pages.
- **Concepts explained:** The layout CSS establishes global basics such as box sizing and page font while local classes control the header, navigation, and centered main area.
- **TODO:** Style the search form and character catalog next.

## 2026-12-21 — Search and character catalog styles

- **Did:** Added `src/SearchForm.css` and `src/pages/CharactersPage.css`, and connected local class names to the search form, character grid, cards, pagination, loading, and error states.
- **Options considered:** Style the catalog and search together or keep them in separate slices; criteria included visual dependency and keeping the staged implementation understandable.
- **Decision & justification:** Style the search and catalog together because they form the main catalog interaction on the same page.
- **Concepts explained:** Responsive grid columns adapt to available width, and card/pagination classes keep interactive states visually consistent.
- **TODO:** Style the remaining About and 404 pages, then run formatting and build checks.

## 2026-12-21 — About and 404 styles

- **Did:** Added `src/App.css` for the About page and `src/pages/NotFoundPage.css` for the 404 page; added matching class names and a clear return link in the 404 view.
- **Options considered:** Leave secondary pages as placeholders or give them simple local layouts; criteria included visible route states and the staged project-wide styling goal.
- **Decision & justification:** Add concise local card-style layouts to complete the visible route states.
- **Concepts explained:** Section and panel styles reuse the same border, background, radius, and spacing language established in the shared layout.
- **TODO:** Run format, lint, and build checks; inspect responsive behavior if browser tooling is available.

## 2026-12-21 — Character panel modal overlay

- **Did:** Wrapped `CharacterPanel` in a fixed full-screen overlay and kept the existing close link above the panel content.
- **Options considered:** Use an HTML `dialog` element, or an `aside` with a fixed CSS overlay; criteria included simplicity and preserving the current component structure.
- **Decision & justification:** `aside + overlay` — "простая реализация".
- **Concepts explained:** A fixed overlay covers the viewport, while a centered panel with an elevated `z-index` stays above the catalog.
- **TODO:** Verify that closing restores focus and that the catalog remains usable outside the modal.

## 2026-12-21 — Module path correction

- **Did:** Corrected imports after components were moved into local folders, and restored `CharacterDetailRoute` to `src/components/CharacterDetailRoute.tsx`.
- **Options considered:** Leave the route component inside the CharacterPanel folder and add nested imports, or restore it to the shared components directory; criteria included keeping route-level components at the module boundary and avoiding unnecessary folder coupling.
- **Decision & justification:** Restore `CharacterDetailRoute` to `src/components` and update imports to match the real folder structure.
- **Concepts explained:** Relative imports depend on the current file location, so moving a file requires checking every parent and child path.
- **TODO:** Run build and formatting checks.

## 2026-12-21 — Unit coverage scope

- **Did:** Chose to measure coverage for application logic rather than CSS files; no configuration changed yet.
- **Options considered:** Include CSS sources in the coverage report or scope coverage to executable TypeScript/TSX; criteria included what Vitest can measure meaningfully and the assignment's coverage thresholds. Reading: `docs/TASK.md` — Unit tests; `docs/README.md` — Vitest and React Testing Library.
- **Decision & justification:** Measure only application logic because "пишем тесты только на функции логики приложения".
- **Concepts explained:** Coverage percentages describe executed code paths, not the number of test cases; stylesheet files are not logic executed by these unit tests.
- **TODO:** Exclude CSS from Vitest coverage, rerun the report, and then add focused tests for routing, pagination, and detail behavior.

## 2026-12-21 — First unit test: pagination

- **Did:** The student added a pagination test that clicks Next and checks that the URL page becomes 2. A shared `beforeEach` now mocks `fetch` for the tests, and `pnpm test` passes (3 tests).
- **Options considered:** Start with pagination, detail rendering, or the 404 route; criteria included which required behavior is easiest to understand and verify first. Reading: `docs/README.md` — Vitest and React Testing Library; `docs/router.md` — URL hooks and Navigation/Outlet.
- **Decision & justification:** Start with pagination because "более понятный".
- **Concepts explained:** A pagination interaction test arranges a known URL and mocked API response, performs a user click, then asserts the URL. `findByRole` waits for an element to appear, but not for it to become enabled.
- **TODO:** Assert the 404 return link; then run the coverage report after the required unit-test areas are covered.

## 2026-12-21 — Next unit test: 404 route

- **Did:** Added an unknown-route test that checks the 404 message and the return-to-catalog link; `pnpm test` passed (3 tests).
- **Options considered:** Test the detail view or an unknown-route/404 state; criteria included setup simplicity and which required behavior is easiest to verify visibly. Reading: `docs/TASK.md` — Unit tests and 404 page; `docs/router.md` — Navigation and Outlet.
- **Decision & justification:** Start with the unknown-route test because "проще".
- **Concepts explained:** The app's wildcard route matches paths not handled by the catalog or About routes.
- **TODO:** Verify that the 404 link points to `/characters`; next, add the selected isolated detail-view test.

## 2026-12-21 — Detail view unit test

- **Did:** The student added a `CharacterPanel` success-path test with a mocked character response. `pnpm coverage` now passes all 4 tests; coverage is 71.59% statements and 72.41% lines, below the 80% thresholds.
- **Options considered:** Render `CharacterPanel` in a `MemoryRouter`, or render the full `App` at `/characters/1`; criteria included whether this test should focus on the panel or also cover route-parameter integration and how much mock setup is needed. Reading: `docs/TASK.md` — Unit tests; `docs/router.md` — Navigation and Outlet.
- **Decision & justification:** Test `CharacterPanel` separately because "проще".
- **Concepts explained:** `CharacterPanel` uses router context for its close link; `useCharacter` expects one character object, while the catalog API returns a list response.
- **TODO:** Add focused tests for uncovered route/form/data branches as needed to reach the coverage thresholds, then rerun `pnpm coverage`.

## 2026-12-21 — Basic tests for uncovered logic

- **Did:** Added API success/error tests, SearchForm submit test, CharacterDetailRoute valid/invalid ID and request-error tests, About navigation coverage, and catalog search/retry/network-error tests. Excluded CSS files from executable-code coverage. All 16 unit tests pass; coverage is 98.86% statements, 89.58% branches, 96.15% functions, and 98.85% lines.
- **Options considered:** Add separate component/API tests with mocked network responses, or extend only the full-App integration tests; criteria included simple focused assertions and coverage of the application logic branches. Reading: `docs/README.md` — Vitest and React Testing Library; `docs/TASK.md` — Unit tests.
- **Decision & justification:** Continue the existing choice to test components separately with mocked API data because it is "проще" to read and debug; measure application logic rather than CSS because "пишем тесты только на функции логики приложения".
- **Concepts explained:** A successful coverage threshold comes from exercising distinct success, HTTP-error, network-error, and interaction paths; CSS is not executable logic for these unit tests.
- **TODO:** No coverage-threshold work remains. Oxlint reports existing warnings in application code and the Playwright example.

## 2026-12-21 — E2E API fixture strategy

- **Did:** Recorded the network approach for the required E2E journeys before changing their specs.
- **Options considered:** Use the live Rick & Morty API, or intercept requests with Playwright and return fixture data; criteria included repeatability, external availability, and keeping assertions focused on user-visible behavior. Reading: `docs/README.md` — Playwright.
- **Decision & justification:** Intercept requests and use fixtures — "чтобы не нагружать запросами сервер".
- **Concepts explained:** Playwright can fulfill intercepted API requests while the browser still exercises the built application and its visible behavior.
- **TODO:** Replace duplicate 404 checks with the four planned user journeys, then run `pnpm e2e`.

## 2026-12-21 — E2E live API choice

- **Did:** Added simple Playwright journeys for pagination, opening/closing details, search, and 404 return navigation using the live API. `pnpm e2e` passes all 4 tests against the configured build-and-preview server.
- **Options considered:** Call the live Rick & Morty API, or intercept requests and serve fixtures; criteria included simplicity, external-service availability, and request load. Reading: `docs/README.md` — Playwright.
- **Decision & justification:** Declined by student — chose the live API but gave no reason. Justification still owed.
- **Concepts explained:** E2E checks the app through visible browser interactions; a live API makes test results dependent on the external service.
- **TODO:** None.
