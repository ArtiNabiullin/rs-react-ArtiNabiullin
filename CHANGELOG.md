# Decision log — Weather Dashboard (Task 1)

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

- **Did:** Chose how to make geocoded coordinates available to the saved-locations feature.
- **Options considered:** Add latitude/longitude to `WeatherData`, or return separate `location` and `weather` objects. Criteria: data-model clarity, saved-location refetch requirements, and testability. Reading: `docs/TASK.md` → Feature 4 and `src/types.ts`.
- **Decision & justification:** The student chose adding coordinates to `WeatherData`, saying «Более удобно и правильно».
- **Concepts explained:** Saved locations require geographic coordinates in addition to the display name and current weather.
- **TODO:** Add typed latitude/longitude to `WeatherData`, return them from the geocoding result, and update mocked `WeatherData` fixtures in tests.
