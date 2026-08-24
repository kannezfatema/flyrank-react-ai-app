# AI Development Workflow Comparison

## Overview

This assignment was completed by building and improving a React + TypeScript Movie Explorer application with AI as a development assistant. The same feature was developed across two branches: `round-one` and `round-two`.

## Round One

Round One was created using a broad initial prompt. The AI generated the basic movie explorer structure, including reusable React components, mock movie data, a search bar, movie cards, and movie list functionality.

The main advantage of this approach was speed. The application could be created quickly without manually writing every component from scratch. However, the vague instructions meant that some implementation decisions were left to the AI.

## Round Two

For Round Two, a much more precise prompt was used. The AI was first instructed to inspect the existing files before making changes. The prompt specified the exact files to review, expected search behavior, TypeScript requirements, accessibility expectations, restrictions on dependencies, and verification steps.

The Round Two implementation improved the movie search experience. Search became case-insensitive, leading and trailing whitespace was ignored, an empty query displayed all movies, and a clear "No movies found" message was displayed when there were no matches.

The main modified files were `src/App.tsx` and `src/components/MovieList.tsx`.

## Correctness and Edge Cases

The precise Round Two prompt explicitly defined expected behavior for empty queries, whitespace, case differences, and unmatched searches. This made the generated implementation easier to verify against specific requirements.

The application was checked using `npm run lint` and `npm run build`. Both commands completed successfully.

## Accessibility

The Round Two prompt required the search input to have an accessible label or appropriate `aria-label`. This requirement made accessibility part of the implementation rather than something considered only after development.

## Manual Review and AI Correction

The AI-generated code was reviewed instead of being accepted blindly. The changes were inspected with Git, including a focused diff of `src/App.tsx` and `src/components/MovieList.tsx`.

One important lesson from the development process was that AI-generated code still needs verification. In the earlier development process, generated functionality did not always match the intended behavior and required correction through more precise instructions. This demonstrated why developers need to understand the code and test AI output.

## Review Effort

Round One required more interpretation because the initial prompt was less specific. Round Two required more effort in prompt writing but reduced ambiguity during implementation and review.

The comparison shows that precise prompts are more effective for controlled development because they define requirements, constraints, file boundaries, expected behavior, and verification steps before code is generated.

## Conclusion

AI significantly accelerated the development process, but the developer remained responsible for defining requirements, reviewing generated code, testing the application, identifying edge cases, and deciding which changes should be kept. The Round Two workflow demonstrated that clear prompts combined with code review and automated verification produce a more predictable result than relying on a vague prompt alone.