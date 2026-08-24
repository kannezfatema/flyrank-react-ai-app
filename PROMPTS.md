# Prompts Used During AI-Assisted Development

## Overview

This document contains the main prompts used during the development of the React Movie Explorer application. AI was used as a development assistant to help generate, improve, review, and verify the application.

The development process included two approaches:

- **Round One:** A broader prompt with fewer constraints.
- **Round Two:** A more precise prompt with explicit requirements, file references, expected behavior, and verification steps.

---

# Round One Prompt

Create a simple React + TypeScript Movie Explorer application.

Requirements:

- Build the application using React and TypeScript.
- Create reusable components.
- Include a header for the application.
- Add a search input for searching movies.
- Display a collection of movies.
- Create reusable movie cards.
- Display movie information such as title, year, genre, rating, and image where appropriate.
- Use mock movie data instead of requiring an external API.
- Keep the application responsive and visually clear.
- Use simple, maintainable component structure.
- Do not add unnecessary dependencies.

After generating the application, review the generated files and ensure the project can run successfully.

---

# Round Two Prompt

Review the existing React Movie Explorer application before making changes.

Inspect the following files:

- `src/App.tsx`
- `src/components/MovieList.tsx`

Improve the existing movie search behavior without redesigning the application or adding unnecessary dependencies.

## Search Requirements

1. Search should be case-insensitive.
2. Leading and trailing whitespace in the search query should be ignored.
3. An empty search query should display all movies.
4. If no movies match the search query, display a clear and user-friendly "No movies found" message.
5. Preserve the existing movie list functionality and UI as much as possible.

## Code Requirements

- Keep the implementation in TypeScript.
- Modify only the files necessary for this feature.
- Do not add a new external dependency.
- Keep components reusable and maintainable.
- Avoid unnecessary refactoring.
- Ensure the existing application behavior is not broken.

## Accessibility Requirements

- Ensure the search input has an accessible label or appropriate `aria-label`.
- Keep the "No movies found" state understandable for users.

## Verification Requirements

After implementing the changes:

1. Review the modified files.
2. Run `npm run lint`.
3. Run `npm run build`.
4. Inspect the final changes using Git.
5. Report which files were modified and summarize the changes.

Do not consider the task complete until the lint and build checks have completed successfully.

---

# AI Review and Follow-Up Process

After AI generated the Round Two changes, the following checks were performed:

- The modified files were reviewed.
- Git status was checked.
- A focused Git diff was inspected for:
  - `src/App.tsx`
  - `src/components/MovieList.tsx`
- `npm run lint` completed successfully.
- `npm run build` completed successfully.

The final Round Two changes improved search filtering and added a clear empty-result state while keeping the existing application structure.

---

# Manual Improvements and Review

AI-generated code was not accepted blindly. The generated changes were reviewed before being committed.

The main improvements verified during review were:

- Search queries are normalized using trimming and case-insensitive comparison.
- Empty search queries continue to display the full movie list.
- Searches with no matching movies display a clear "No movies found" message.
- Only the necessary files were modified.
- Lint and production build verification were completed successfully.

This process demonstrated that AI can accelerate implementation, but the developer is still responsible for reviewing generated code, checking requirements, testing edge cases, and deciding whether the final implementation is correct.