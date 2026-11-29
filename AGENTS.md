# Academic English App

## Design and game interactions

Use the latest approved version of each screen or game as the reference for new subjects, local previews and the live site.

- Reuse the existing game renderer, components and styles wherever possible. Changes to topic selection, difficulty or scoring should preserve the layout, controls, input placement, feedback and keyboard and touch interactions. For example, Open cloze keeps every authored gap editable in the paragraph when launched from the Main Game.
- Get the user's agreement before changing an established design. If a requested change would also affect another screen or game, explain what students would see there and check with the user before making that change.
- Once a design change is approved for rollout, update the shared implementation and apply it everywhere that pattern appears across the site. Approval to try a design in a local preview covers the preview only.
- Compare the affected screens with the approved reference on desktop and mobile, including what happens when a student answers and moves on.

## Local previews

Reuse the running preview server and its URL. When a change is ready, tell the user they can refresh their existing browser tab. If the server needs to start or restart, run it in the background on the same port. Open a visible Terminal window or a new browser tab only when the user asks.
