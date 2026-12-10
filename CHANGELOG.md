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
