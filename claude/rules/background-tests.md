# Run tests in the background, without disturbing the desktop

The user is usually working on the same computer. Tests, benchmarks, and other
verification must not interrupt them.

- Run every test command as a background task (`run_in_background: true` on the
  Bash tool), not in the foreground.
- Never let a test take over the desktop: no opening apps, windows, or browser
  tabs, no stealing focus, no simulated input, no system dialogs. Prefer
  headless modes, dry runs, stubs, and unit tests.
- If something can only be verified by a test that would be visible on screen,
  don't run it. Say what is unverified, and ask first, naming what will appear
  and for roughly how long. Approval covers that run only.
