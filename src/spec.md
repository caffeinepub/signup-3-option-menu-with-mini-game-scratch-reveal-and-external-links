# Specification

## Summary
**Goal:** Fix the Today Special scratch card so scratching doesn’t move the page and update the scratch overlay color/appearance, then ensure the app builds and deploys successfully.

**Planned changes:**
- Prevent scrolling/jumping/overscroll (including pull-to-refresh) originating from the ScratchCard scratch surface during mouse/touch drag interactions.
- Change the scratch cover overlay from solid pink (#f43f5e) to a light/white or subtle multi-color fully opaque cover while retaining a light texture effect.
- Retry build/deployment and resolve any blocking build errors related to these changes.

**User-visible outcome:** Users can scratch the Today Special card smoothly on desktop and mobile without the page moving, and the scratch overlay appears in the updated (non-pink) color/texture while revealing content as before.
