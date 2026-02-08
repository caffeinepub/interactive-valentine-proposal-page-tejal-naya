# Specification

## Summary
**Goal:** Build a single-page, Valentine-themed interactive proposal page asking Tejal to be Naya’s Valentine, with playful “No” behavior and a celebratory “Yes” success view.

**Planned changes:**
- Create a responsive proposal view with romantic English copy addressed to Tejal and two prominent buttons: “Yes” and “No”.
- Implement repeatable, funny/playful interactions on “No” (e.g., cycling humorous messages and/or playful button reactions) while keeping “Yes” always available and accessible.
- Implement a “Yes” success view that displays a locally hosted cute GIF and the exact text: “I love you Tejal - yours Naya”.
- Apply a consistent Valentine visual theme (warm reds/pinks/creams, heart motifs) across all states, avoiding blue/purple as primary colors.
- Add required generated image assets under `frontend/public/assets/generated` and load them via frontend static paths.

**User-visible outcome:** Visitors see a Valentine proposal for Tejal with “Yes/No” buttons; clicking “No” triggers playful responses, and clicking “Yes” shows a cute GIF and the message “I love you Tejal - yours Naya”.
