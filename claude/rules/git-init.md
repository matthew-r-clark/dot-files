# Ask about git before starting a new project

When creating a new project, or starting work in an existing one that has no
git repo, ask before writing any code:

- whether to run `git init` (with a suitable `.gitignore`), and
- whether to commit each logical change as it's finished.

Ask both in one question, up front. Don't skip it, and don't leave it until
after work has been done: changes made before the repo exists can't be tracked
or rolled back individually.

If the user agrees to commits as you go, that covers new commits in that
project only. Amending and pushing still need an explicit ask each time (see
`git-amend.md` and `git-push.md`).
