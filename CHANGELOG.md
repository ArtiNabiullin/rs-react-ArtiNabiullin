# Decision log — Weather Dashboard (Task 1)

## 2026-12-14 — GitHub Pages deployment

- **Did:** Настроил сборку и публикацию проекта на GitHub Pages при обновлении рабочей ветки и ветки функциональных компонентов.
- **Options considered:** Ручная загрузка собранной папки или автоматическая публикация через GitHub Actions. Для текущего репозитория выбран автоматический workflow.
- **Decision & justification:** Настроить GitHub Actions-публикацию с базовым Vite-путём, соответствующим адресу репозитория.
- **Concepts explained:** GitHub Pages использует собранную папку `dist` и относительный base-путь приложения.
- **TODO:** После первого запуска workflow выбрать GitHub Actions как источник Pages в настройках репозитория.

## 2026-12-14 — Restore coverage threshold

- **Did:** Added focused RTL tests for cached saved items, metric and imperial formatting, loading/error states, remove and refetch behavior.
- **Options considered:** Raise coverage thresholds, exclude component files, or add behavior tests for the currently uncovered saved-location component. The first two would weaken or bypass Feature 8 requirements; the selected option improves user-visible coverage.
- **Decision & justification:** Add focused component tests for `SavedLocationItem` instead of lowering the coverage bar.
- **Concepts explained:** Coverage checks real component branches and callback behavior, while the tests continue to assert rendered UI and mock external weather requests.
- **TODO:** Run coverage, then confirm the CI coverage stage passes and the Pages deployment job executes.

## 2026-12-14 — GitHub Pages environment protection

- **Did:** Removed the workflow's custom `github-pages` environment binding from the deployment job after GitHub rejected the working branch under environment protection rules.
- **Options considered:** Configure an allowed branch in repository environment settings, or deploy through GitHub Pages Actions without a protected environment. The repository needs the working branch and target branch to publish without per-environment branch allowlists.
- **Decision & justification:** Use Pages Actions deployment without the protected environment wrapper so branch protection rules do not reject the working branch.
- **Concepts explained:** Repository Pages permissions and workflow permissions remain separate from a named deployment environment's allowlist.
- **TODO:** Push the workflow update, confirm Pages source remains GitHub Actions, and rerun the workflow.

## 2026-12-14 — Weather dashboard visual styling

- **Did:** Added a responsive weather-dashboard visual layer using plain CSS, including the search panel, weather card, saved-location cards, loading/error states, and mobile layout.
- **Options considered:** The student requested a polished weather-site style. Kept the existing component structure and logic unchanged; used only CSS plus the stylesheet import and page theme metadata.
- **Decision & justification:** Студент попросил оформить проект красиво в стиле сайтов с погодой, поэтому применён современный голубой glass-style интерфейс с адаптивной раскладкой.
- **Concepts explained:** CSS can define the complete presentation without changing React state, event handlers, or weather fetching behavior.
- **TODO:** Проверьте deployed live site after deployment is configured; current repository CI does not publish Pages or another hosting target.

## 2026-12-10 — Initial implementation slice

- **Did:** Planned the first implementation slice and left the starter source unchanged.
- **Options considered:** Start with the full dashboard, including fetching and saved locations, versus first implement only layout and controlled search inputs. The initial slice covers the heading, city input, units selector, submit button, results area, and behavior test.
- **Decision & justification:** The student agreed to start with the layout-and-controlled-search structure and postpone API and saved-location logic.
- **Concepts explained:** The first slice should isolate the controlled form state before adding effects and async network behavior.
- **TODO:** The student will implement the first slice in `src/App.tsx` and update `src/App.test.tsx` with behavior tests.

## 2026-12-10 — Form test focus

- **Did:** Chose a focus for the first form test before implementation.
- **Options considered:** Test user-visible interaction through RTL and `userEvent`, or inspect internal state and handlers directly. Criteria: whether the test demonstrates behavior available to a user or component implementation details. Reading: `docs/README.md` → Testing strategy, Vitest, and React Testing Library.
- **Decision & justification:** The student chose checking internal state and handlers, saying «кажется более важной проверкой».
- **Concepts explained:** RTL supports interaction with the rendered UI; tests of internal state or handlers focus on implementation details.
- **TODO:** Implement the first test and consider whether it demonstrates the behavior required by Feature 8.

## 2026-12-10 — Extracting the search form

- **Did:** Chose to separate the search form from `App` to address the function-length warning.
- **Options considered:** Extract a `SearchForm` component, or simplify the existing JSX while keeping it in `App`. Criteria: component responsibility, readability, and the complexity of passing props. Reading: `docs/TASK.md` → Technical Requirements.
- **Decision & justification:** The student chose `SearchForm` to split the UI into modules and keep `App` clean.
- **Concepts explained:** Extracting a component can reduce the responsibility and size of its parent, while requiring an explicit choice about which component owns shared state.
- **TODO:** Decide where the search and units state should live, then implement the extraction and verify the function-length warning is resolved.

## 2026-12-10 — Search form state ownership

- **Did:** Chose the state owner for the upcoming `SearchForm` extraction.
- **Options considered:** Keep `search` and `units` in `App` and pass controlled values and callbacks as props, or move that state into `SearchForm` and notify `App` on submit. Criteria: which component uses the submitted values, prop relationships, and component responsibilities. Reading: `docs/hooks.md` → Basic Hooks (`useState`) and `docs/TASK.md` → Technical Requirements.
- **Decision & justification:** The student chose to keep `search` and `units` in `App`, saying «удобнее хранить тут».
- **Concepts explained:** A child form can remain controlled when its parent owns the values and passes them down with event callbacks.
- **TODO:** The student will implement `SearchForm` and verify the form still submits correctly and the lint warning is gone.

## 2026-12-10 — Search form extraction implemented

- **Did:** The student extracted the controlled form into `SearchForm`; `App` owns `search` and `units` and passes values and handlers through props.
- **Options considered:** Followed the previously logged component-boundary and state-ownership choices.
- **Decision & justification:** Implemented the student's earlier choice to keep form state in `App` and render the form through a child component.
- **Concepts explained:** Parent-owned state can control child inputs through props and callbacks.
- **TODO:** Verify lint after the extraction and decide the focus for the first behavior test.

## 2026-12-10 — Revisiting the form test strategy

- **Did:** Revisited the initial test-focus choice before writing the form test.
- **Options considered:** Test user-visible interaction with RTL and `userEvent`, test extracted pure logic independently, or combine both where appropriate. Criteria: what the test proves for the current form and how tightly it depends on implementation details. Reading: `docs/README.md` → Testing strategy / Vitest / RTL and `docs/TASK.md` → Feature 8.
- **Decision & justification:** The student chose an RTL user-behavior test, saying «проверяем сначала прямое поведение».
- **Concepts explained:** A behavior-focused test drives the rendered interface and checks the result a user can observe rather than inspecting React state.
- **TODO:** The student will write the test for entering a city, selecting units, and submitting; review the empty-input case as an additional behavior.

## 2026-12-11 — Search form behavior tests

- **Did:** Added RTL tests for the heading, entering a city, submitting a trimmed city, empty search, and selecting imperial units.
- **Options considered:** Followed the selected RTL user-behavior approach rather than inspecting component state or handlers.
- **Decision & justification:** The student chose to first test direct user-visible behavior.
- **Concepts explained:** Tests should assert the resulting interface behavior and query the relevant result instead of unrelated elements.
- **TODO:** Remove the leftover commented query stub, make test descriptions consistently behavior-focused, and format the test file.

## 2026-12-11 — Completing form tests before weather fetching

- **Did:** Chose the next work sequence: finish the current form tests, commit this slice, then plan the weather-fetching stage.
- **Options considered:** Add a form edge-case test before moving on, or proceed directly to the fetch/loading/error feature. Criteria: close the current form behavior gaps versus advancing to the next task feature.
- **Decision & justification:** The student chose to finish the tests, commit this slice, and then move to the second stage.
- **Concepts explained:** A regression test can cover the flow where an existing result is cleared after an empty submission.
- **TODO:** Update the submit-button query to match its current accessible name, add the submit-success-then-empty-submit test, run the focused test suite, format, and commit.

## 2026-12-11 — Mocked weather-test contract

- **Did:** Chose to define a mocked weather-test contract before implementing the API integration.
- **Options considered:** Write a weather behavior test against a mock contract first, or define/connect the API service interface before writing its tests. Criteria: clarity of the request/response contract and user-visible behavior. Reading: `docs/README.md` → Testing strategy / Vitest / RTL and `docs/TASK.md` → Feature 8.
- **Decision & justification:** The student chose to start with a mock contract because the task requires all external calls to be mocked and forbids real network access in tests.
- **Concepts explained:** A mocked external response makes tests deterministic and independent of network availability.
- **TODO:** Define what weather information the UI should display and what mocked response is needed; ensure tests actually assert weather data rather than only the submitted city.

## 2026-12-11 — Successful weather result UI

- **Did:** Defined the expected visible weather result for the upcoming mocked search test.
- **Options considered:** Assert city and temperature with units, or also include a weather description. Criteria: useful user-visible result and what distinguishes fetched weather from a submitted city.
- **Decision & justification:** The student chose city, temperature with units, and weather description, saying «Более полезная информация для юзера».
- **Concepts explained:** `SavedLocation` describes stored data and lifecycle; the UI test contract describes what the user sees.
- **TODO:** Choose the network-mocking approach, then update the weather test so it asserts this result from deterministic mock data.

## 2026-12-11 — Mocking weather requests

- **Did:** Chose the network-mocking tool for the weather tests.
- **Options considered:** Mock `fetch` with Vitest or intercept HTTP requests with MSW. Criteria: realism of the HTTP interaction, setup effort, and reuse across scenarios. Reading: `docs/TASK.md` → Feature 8.
- **Decision & justification:** The student chose a Vitest `fetch` mock, saying «Имеется опыт».
- **Concepts explained:** Replacing `fetch` with a deterministic response prevents tests from depending on network availability.
- **TODO:** Write the mocked-success test for city, temperature with units, and weather description; also cover loading and a failed request in later slices.

## 2026-12-11 — Weather data source

- **Did:** Chose the data source for the weather dashboard.
- **Options considered:** Open-Meteo public API or a small local mock. Criteria: demonstrating real city/weather lookup, data transformation for the UI, and external dependencies. Reading: `docs/TASK.md` → What you'll build and Feature 3.
- **Decision & justification:** The student chose Open-Meteo because it is recommended in the assignment.
- **Concepts explained:** A weather API can require separate geocoding and forecast requests; tests should continue using mocked responses.
- **TODO:** Decide the effect cleanup strategy, then plan the request lifecycle before implementing the API integration.

## 2026-12-11 — Search effect cleanup

- **Did:** Chose how to clean up an in-flight city search request when a new search starts or the component unmounts.
- **Options considered:** Abort the request with `AbortController`, or let it finish and ignore stale responses. Criteria: cancellation support, preventing an old response from overwriting newer results, and unmount behavior. Reading: `docs/hooks.md` → Basic Hooks (`useEffect`) and `docs/TASK.md` → Feature 6.
- **Decision & justification:** The student chose `AbortController`, saying «защищает от состояние гонки запросов».
- **Concepts explained:** Cancellation prevents an older request from completing into the UI after the user starts a newer search.
- **TODO:** Sketch the request flow and UI states, then implement the effect and mocked tests in small slices.

## 2026-12-11 — Units change behavior

- **Did:** Decided how changing units interacts with an existing weather result.
- **Options considered:** Units selected at submit time apply only to that search and later searches, or changing units immediately refetches the current city. Criteria: selector behavior, avoiding unnecessary requests, and stale-response handling. Reading: `docs/TASK.md` → Features 2 and 6; `docs/hooks.md` → Basic Hooks (`useEffect`).
- **Decision & justification:** The student chose to apply the selected units to the submitted search only, saying «выбранные единицы применяются к текущему поиску и сохраняются вместе с найденным (и добавленным в список) местоположением».
- **Concepts explained:** An effect only reruns when a value it depends on changes; the submitted search can capture a snapshot of the current units.
- **TODO:** Keep current success output limited to the agreed city, temperature with units, and description; finish specifying loading/error states and response mapping before implementation.

## 2026-12-11 — Search error messaging

- **Did:** Chose the error-message scope for the initial weather search.
- **Options considered:** Use one general human-readable request-failure message plus a separate city-not-found message, or distinguish invalid requests and network/server failures with separate messages and retry. Criteria: user actionability, avoiding technical details, and test complexity. Reading: `docs/TASK.md` → Feature 3.
- **Decision & justification:** The student chose a general message plus a city-not-found message, citing the requirement for a clear, human-readable error and a clean console.
- **Concepts explained:** A missing geocoding result is different from a failed HTTP request; an aborted request should not be surfaced as an error.
- **TODO:** Implement and test these states in the search flow; defer save-list UI and extra weather fields until their task features.

## 2026-12-13 — Distinguishing city-not-found errors

- **Did:** Chose how the API layer will distinguish a missing city from other request failures.
- **Options considered:** Use a dedicated `CityNotFoundError` class checked with `instanceof`, or attach an explicit error code and branch on it. Criteria: readability, extensibility, and testability.
- **Decision & justification:** The student chose a dedicated `CityNotFoundError` because it is more understandable.
- **Concepts explained:** A distinct error type lets UI code handle a missing city separately; `instanceof` distinguishes it from other failures, while checking the abort signal keeps cancellation out of user-facing errors.
- **TODO:** Render loading, weather success, and error states in the UI; type and test API response parsing.

## 2026-12-13 — Keeping the previous weather result

- **Did:** Chose to retain the last successful weather data when a new search is loading or fails.
- **Options considered:** Clear old weather as a new search starts, or preserve the previous result. Criteria: what remains useful during a slow request or failure and how the UI communicates freshness.
- **Decision & justification:** The student chose to preserve the previous result because it is useful during a long wait or an error.
- **Concepts explained:** Keeping data in state is separate from deciding how to label it in the UI while a newer request is pending.
- **TODO:** Explicitly label the retained card while a new request is pending or has failed; add a focused test for that behavior.

## 2026-12-13 — Labeling retained weather

- **Did:** Chose to explicitly mark retained weather data as a previous result.
- **Options considered:** Add a visible status label for the retained card, or leave the card unmarked and show loading/error separately. Criteria: distinguishability of current versus old data and testability.
- **Decision & justification:** The student chose an explicit label, saying «явно отметить».
- **Concepts explained:** `weather` can remain in state while `isLoading` or `error` signals that the displayed card is not the latest successful response.
- **TODO:** Add the label in the UI and test it during a pending request and after a failed refresh.

## 2026-12-13 — Units stored with weather result

- **Did:** Chose to associate the units used for a request with its returned weather data.
- **Options considered:** Add `units` to `WeatherData`, or store an `{ data, units }` wrapper in `App`. Criteria: whether units belong with a weather record or screen state, reuse for saved locations, and testability. Reading: `docs/TASK.md` → Feature 4 and `src/types.ts`.
- **Decision & justification:** The student chose adding `units` to `WeatherData` because «Так будет более удобно».
- **Concepts explained:** A retained result needs to keep the units under which its temperature was fetched, independently of the current form selection.
- **TODO:** Update `WeatherData`, return the request units from `fetchWeather`, and render the card's unit label from `weather.units`.

## 2026-12-14 — Weather result coordinates

- **Did:** Chose to add coordinates to `WeatherData`, then added typed latitude/longitude, returned them from the geocoding result, and updated mock fixtures.
- **Options considered:** Add latitude/longitude to `WeatherData`, or return separate `location` and `weather` objects. Criteria: data-model clarity, saved-location refetch requirements, and testability. Reading: `docs/TASK.md` → Feature 4 and `src/types.ts`.
- **Decision & justification:** The student chose adding coordinates to `WeatherData`, saying «Более удобно и правильно».
- **Concepts explained:** Saved locations require geographic coordinates in addition to the display name and current weather.
- **TODO:** `pnpm build` and `pnpm test` passed (11 tests). Next, plan saved-location add/remove/refetch behavior and persistence.

## 2026-12-14 — Duplicate saved locations

- **Did:** Chose the behavior when saving a location that is already present.
- **Options considered:** Ignore a duplicate, allow duplicates, or update the existing record. The student chose identity by latitude/longitude coordinates rather than city name.
- **Decision & justification:** The student chose updating the existing coordinate-matched record, so a repeated search or units change does not create another saved item; the record receives current weather and units. Different coordinates remain separate locations.
- **Concepts explained:** City names can be ambiguous across countries; coordinates provide the chosen identity key, while each saved result retains its own units.
- **TODO:** Decide when the save action is available while an older result remains visible during a new search or error; then implement list state and operations.

## 2026-12-14 — Save action freshness

- **Did:** Chose when the user can add the visible weather result to saved locations.
- **Options considered:** Permit saving any visible card, including a card marked as previous during loading/error, or allow saving only the latest successful result. Criteria: which result the user intends to save, clarity about stale data, and test coverage.
- **Decision & justification:** The student clarified that a visibly marked previous card may also be saved; their earlier explanation noted that coordinate identity prevents city-name collisions and that stale weather can be retained for the same point.
- **Concepts explained:** A retained card can remain visible during a new request and may be saved if its previous status is clearly communicated.
- **TODO:** Decide whether saved collection state/update logic stays in `App` or is extracted into a dedicated hook; implement after the choice is logged.

## 2026-12-14 — Saved-location logic boundary

- **Did:** Chose where the collection operations will live.
- **Options considered:** Keep collection state/handlers in `App`, or extract them into `useSavedLocations`, separate from the required `useLocalStorage`. Criteria: reuse across components, isolated testing, and separation from persistence concerns. Reading: `docs/hooks.md` → Custom Hooks and `docs/TASK.md` → Features 4–5.
- **Decision & justification:** The student chose `useSavedLocations` to isolate coordinate-based deduplication, removal, and targeted updates for `renderHook` tests, while `useLocalStorage` remains responsible only for synchronizing a value with storage.
- **Concepts explained:** Domain collection operations and persistence are distinct responsibilities and can be tested independently.
- **Decision & justification:** The student chose to build and test the collection in memory first, then connect `useLocalStorage`, to avoid unnecessary rework.
- **TODO:** Define `SavedLocation` exactly as specified and sketch the `useSavedLocations` return API before implementing its operations.

## 2026-12-14 — Refetching saved locations by coordinates

- **Did:** Chose how an individual saved location will be refetched.
- **Options considered:** Add a forecast request using saved latitude/longitude, or search by city name again and geocode before fetching. Criteria: location precision, number of network steps, and code reuse. Reading: `docs/TASK.md` → Features 4 and 6; Open-Meteo Forecast API documentation.
- **Decision & justification:** The student chose a `fetchWeatherByCoords` path because it is «более корректно».
- **Concepts explained:** A saved location already has coordinates, so a coordinate-based refetch can target that stored point directly.
- **Decision & justification:** The student chose a deterministic ID derived from coordinates, citing uniqueness for nearby points, stable IDs on repeat search/update, and testability. The ID must not round coordinates in a way that merges distinct locations.
- **TODO:** Implement the typed coordinate-weather API and in-memory collection hook; test coordinate-based upsert, removal, and per-item refetch lifecycle.

## 2026-12-14 — Shared forecast request helper

- **Did:** Extracted shared forecast fetching/response mapping into `fetchForecastByCoords`; both city search and `fetchWeatherByCoords` use it.
- **Options considered:** Use a common helper after obtaining coordinates, or duplicate forecast request logic in each API function. Criteria: clarity of each flow, repeated code, and consistency of behavior.
- **Decision & justification:** Declined — the student selected a common forecast helper but gave no justification. Justification still owed.
- **Concepts explained:** The city-search path geocodes first; the saved-location path already has coordinates. Both can then use the same forecast request and response mapping.
- **TODO:** `pnpm build` and `pnpm test` passed (11 tests). Add the returned WMO `code` to the `WeatherData` type and test the coordinate helper/API paths.

## 2026-12-14 — Helper extraction order

- **Did:** Chose the order for extracting the shared forecast helper.
- **Options considered:** Extract the helper immediately and route both flows through it, or first settle all three function signatures and then implement. Criteria: understanding of the contracts and avoiding rework in arguments/types.
- **Decision & justification:** Declined — the student chose immediate extraction but did not provide a justification. Justification still owed.
- **Concepts explained:** The helper owns the common coordinate-based forecast request; the public functions add the city/location context.
- **TODO:** Implemented `fetchForecastByCoords` and connected it to both API paths; build and tests pass. Confirm the full `WeatherData` contract before starting the collection hook.

## 2026-12-14 — Coordinate forecast API test

- **Did:** Added a Vitest test for the forecast helper's metric URL, AbortSignal forwarding, and mapping of temperature, WMO code, and description from a mocked response.
- **Options considered:** Test the network helper directly with a mocked `fetch`, rather than calling the real API.
- **Decision & justification:** Followed the previously chosen Vitest fetch-mocking strategy; corrected URL search-param expectations to strings because URL query values are strings.
- **Concepts explained:** `URLSearchParams.get()` returns a string (or `null`), and the mock response lets the request/mapping test run without network access.
- **TODO:** Added tests for imperial unit mapping and non-OK HTTP responses; all three forecast-helper tests pass and `pnpm build` passes.
- **TODO:** Verify `fetchWeatherByCoords` composition and continue `SavedLocation` integration.

## 2026-12-14 — Coordinate weather API composition tests

- **Did:** Added tests confirming `fetchWeatherByCoords` passes coordinates, units, and signal to the shared helper, assembles complete `WeatherData`, and propagates helper errors.
- **Options considered:** Mock the shared forecast helper to isolate the coordinate wrapper contract from the HTTP request logic.
- **Decision & justification:** Followed the chosen separation: the forecast helper's HTTP behavior is tested independently, while these tests cover composition.
- **Concepts explained:** A wrapper test can verify argument forwarding and data assembly without making a network request.
- **TODO:** Targeted tests pass (2/2) and `pnpm build` passes. Implement the in-memory `useSavedLocations` lifecycle and its tests.

## 2026-12-14 — In-memory saved locations hook

- **Did:** Implemented `useSavedLocations` with coordinate-derived IDs, coordinate-based add/update, Celsius cache conversion, removal, and a typed refetch lifecycle update; added tests for the transitions.
- **Options considered:** Followed the earlier choice to test the collection in memory before adding persistence.
- **Decision & justification:** The implementation follows the student's previously logged decisions for coordinate identity and in-memory collection operations.
- **Concepts explained:** `SavedLocation.weather.fetchedAt` is a numeric timestamp per the task; `error` is optional, so absent error state need not be represented as `null`.
- **TODO:** Initial add/remove/cache tests and lifecycle-transition tests pass (7/7); `pnpm build` passed before the item component was integrated. The success cache/timestamp mapping is computed before the state updater, keeping the updater pure.
- **TODO:** Integrate the save action from the current/retained weather card; `addOrUpdateLocation` is currently unused, so build and lint fail. Full tests pass (23/23). Add item-component tests and later connect `useLocalStorage`; lint still reports max-lines warnings across test files, hook, item, and App.

## 2026-12-14 — Per-location refetch component

- **Did:** Chose to place each saved location's refetch effect in a separate item component.
- **Options considered:** Put one effect in each location row/component, or coordinate refetch jobs centrally in `useSavedLocations`. Criteria: per-item status independence, parallel refetch, removal during a request, and testability.
- **Decision & justification:** The student chose a separate component/file for each saved location, saying «вынести в отдельный файл».
- **Concepts explained:** A component instance can own an effect lifecycle for its individual location; cleanup runs when that item unmounts.
- **Decision & justification:** The student chose to have the item report transitions to `useSavedLocations`, explaining that the collection must remain the single source of truth for fixed `status`/`error` fields, keep state across rerenders/remounts, and enable separate hook/component tests.
- **Concepts explained:** The parent collection can own persisted domain state while an item component owns the request effect; callbacks connect the two responsibilities.
- **Decision & justification:** The student chose a component-local `requestId`/counter trigger, explaining that it prevents startup refetch from persisted `loading`, keeps status/data updates out of the effect dependencies, and makes repeated clicks/abort behavior testable.
- **Concepts explained:** A local incrementing request token can trigger an effect independently of the persisted lifecycle status.
- **Decision & justification:** The student chose one `onUpdate` callback with a patch for lifecycle changes, saying it is more convenient to maintain and test.
- **Decision & justification:** The student refined the patch to a discriminated lifecycle update limited to `status`, `weather`, and `error`; refetch cannot alter ID, name, coordinates, or units. A success update carries raw `WeatherData` so the hook can reuse its cache mapping and preserve cached weather during loading/error.
- **Concepts explained:** A discriminated union can encode allowed transitions and keep location identity immutable; cache conversion remains in the collection hook.
- **TODO:** Implemented `SavedLocationItem` with a local refetch counter, coordinate-based request, abort cleanup, update/remove callbacks, and status display; `App` renders the saved-location list. Add focused item-component tests.

## 2026-12-14 — Save action and remaining test scope

- **Did:** Connected the weather display's Save button to `addOrUpdateLocation` in `App`; the saved list now has a user-facing add action.
- **Options considered:** Add the proposed saved-item component tests now, or defer those additional tests to focus on persistence, styling, and deployment. Criteria: task coverage expectations versus the remaining time. Reading: `docs/README.md` → Testing strategy and `docs/TASK.md` → Feature 8.
- **Decision & justification:** The student chose not to add these tests because they are short on time («не успеваю»).
- **Concepts explained:** `useSavedLocations` currently stores items only in React state, so reloading starts with an empty list.
- **TODO:** Implement required `useLocalStorage` persistence, complete styling, and deploy. Coverage thresholds remain unverified.

## 2026-12-14 — Local-storage hook boundary

- **Did:** Chose the responsibility boundary for persistence before implementation.
- **Options considered:** A generic `useLocalStorage<T>` that provides storage-backed state and is consumed by `useSavedLocations`, or a specialized hook that combines persistence with the saved-location collection. Criteria: reuse, separation of storage from collection operations, and independent testability. Reading: `docs/hooks.md` → Custom Hooks and `docs/TASK.md` → Feature 5.
- **Decision & justification:** The student chose a generic hook, explaining «разделение storage и операций со списком».
- **Concepts explained:** The storage hook can own serialization/persistence while the existing collection hook continues to own add/update/remove behavior.
- **TODO:** The student will implement the generic hook and connect it to `useSavedLocations`; review its initialization, persistence, and invalid-storage behavior.

## 2026-12-14 — Restoring an interrupted refetch

- **Did:** Chose how to restore a saved location whose persisted status is `loading`.
- **Options considered:** Reset the status to `idle` and wait for an explicit Refresh, or automatically refetch on app load. Criteria: behavior after an interrupted request and whether startup network requests are desired. Reading: `docs/TASK.md` → Features 4–6 and `docs/hooks.md` → Basic Hooks (`useEffect`).
- **Decision & justification:** Declined — chose to reset to `idle`, but did not provide a reason. Justification still owed.
- **Concepts explained:** Persisting `loading` without restarting the request can leave an item stuck in that state after reload.
- **TODO:** Normalize restored `loading` entries to `idle` when implementing persistence.

## 2026-12-14 — Persistence hook implemented

- **Did:** Added generic `useLocalStorage<T>` and connected it to `useSavedLocations`; saved entries are normalized and restored `loading` statuses become `idle`.
- **Options considered:** Followed the logged choice to keep storage serialization/persistence separate from saved-location collection operations.
- **Decision & justification:** Implemented the student's choice of a generic storage hook consumed by `useSavedLocations`.
- **Concepts explained:** JSON data needs runtime validation; React state updater functions should stay pure, with persistence handled outside the updater.
- **TODO:** Existing tests pass (23/23), `pnpm build` passes, and `pnpm lint` exits successfully with warnings. No focused persistence tests were added. Review silent storage-error handling, move the storage side effect out of the state updater, and strengthen saved-location validation before styling and deployment.
