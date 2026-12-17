# DPF AI Theory Task Force website

Live site: **https://dpf-ai-theory.github.io/**

Any task force member can edit the site from a web browser. No software to install.

## How to make a change

1. Sign in to GitHub. You need to be a member of the
   [dpf-ai-theory](https://github.com/dpf-ai-theory) organization; ask an organizer to invite you.
2. Open the file you want to change (see the table below) and click the **pencil icon** (top right of the file).
3. Make your edit, then click **Commit changes**.
4. The live site updates about a minute later. You can watch progress in the
   [Actions tab](https://github.com/dpf-ai-theory/dpf-ai-theory.github.io/actions):
   a green check means the update is live.

| To change...                                              | Edit this file          |
|-----------------------------------------------------------|-------------------------|
| Our charge                                                | `index.md`              |
| Members, affiliations, chair/co-chair labels              | `_data/members.yml`     |
| Meetings and town halls                                   | `_data/meetings.yml`    |
| Surveys                                                   | `_data/surveys.yml`     |
| Related efforts (hidden for now: set `show_related_efforts: true` in `_config.yml` to show) | `_data/links.yml` |
| Site title, tagline, contact email, announcement list     | `_config.yml`           |
| Colors and layout (rarely needed)                         | `assets/css/style.css`  |

Each file starts with comments (lines beginning with `#` or `<!--`) explaining
its fields. The comments are not shown on the site.

## Rules for the `.yml` files

These files are simple lists. Every entry starts with `- ` and the lines under
it are indented by **two spaces**.

- Easiest way to add an entry: copy an existing one and change the text.
- Use spaces, never tabs.
- Put text in "double quotes" (this matters if the text contains a colon).
- Dates are written `2027-02-15` (year-month-day).
- To leave out an optional field, delete its whole line.

## Things that happen by themselves

- Meetings are sorted by date, and once a meeting's date has passed it moves to
  "Past meetings". No need to move it yourself.
- A survey with a `deadline` shows as closed after that date, and its
  "Take the survey" button disappears.
- A survey with no `url` yet shows "Coming soon".

## If the site stops updating

A formatting mistake (usually indentation in a `.yml` file) stops the site from
rebuilding; the old version stays up. The [Actions tab](https://github.com/dpf-ai-theory/dpf-ai-theory.github.io/actions)
will show a red X. Click it to see the error, which names the file and line.
Fix the line, or undo your change from the file's **History** button.

## For organizers: one-time setup

- **Give members edit access:** organization page, then *People*, then *Invite member*.
  Then either set the organization's base permission to *Write*
  (*Settings*, then *Member privileges*), or create a team (for example `task-force`)
  and give it *Write* access to this repository.
- **Optional review step:** if you want changes reviewed before they go live,
  turn on branch protection for `main` and require a pull request with one approval.
  Leaving it off is simpler: edits go live directly.
- **Optional custom web address:** *Settings*, then *Pages*, then *Custom domain*.
