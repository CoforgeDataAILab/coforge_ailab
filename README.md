# Coforge Data & AI Lab · IIT (BHU) Varanasi: website

Plain static site (HTML, CSS, JS). No build step. Open `index.html` in a browser to preview.

## Folder layout

```
index.html                 Home
events/index.html          Events hub: all events, all posts, milestones
events/<event-id>/         One page per event (content comes from data/events.js)
projects.html  courses.html  facilities.html  team.html  contact.html
data/events.js             ← EDIT THIS to add events and posts
assets/js/site.js          ← Header, footer, menu, announcement bar (edit once, all pages update)
assets/js/events.js        Renders event pages (no need to edit)
assets/css/style.css       Theme (colours at the top in :root)
assets/img/                Images (events/, logos/)
```

## Add a post to an event

Open `data/events.js`, find the event, and add a block to its `posts` list:

```js
{
  id: "results",                 // short, unique within the event (used in the link)
  date: "2026-12-15",
  tag: "Results",                // Announcement, Results, Media, Photos ...
  title: "Shortlisted abstracts announced",
  body: "<p>Congratulations to the 10 teams ...</p>",
  image: "assets/img/events/od-shortlist.jpg",          // optional
  link: { label: "See the list", href: "https://..." }  // optional
}
```

Posts appear on the event page, on the Events hub and (latest 3) on the home page. Each post has its own shareable link.

## Add a new event

1. In `data/events.js`, copy an existing event block and give it a new `id` (e.g. `workshop-genai-2027`).
2. Copy the folder `events/hackathon-2027/` to `events/workshop-genai-2027/`.
3. In the new `index.html`, change the `data-event="..."` value and the `<title>` / description to match.

Optional sections appear only if you fill them: `programme`, `competition`, `steps`, `faq`, `gallery`, `register`.
Leave `start: ""` while the date is unknown; the page then shows "Coming soon".
After the event, add photos to `gallery: [{ src: "assets/img/events/x.jpg", caption: "..." }]`.
To turn a gallery card into an album, add a `photos` list. The card shows `src` as its cover with a photo count, and clicking it opens a full-screen viewer for every photo:

```js
{ src: "events/my-event/cover.jpg", caption: "Prize distribution",
  photos: ["events/my-event/prize/01.jpg", "events/my-event/prize/02.jpg"] }
```

## Things to swap in

- **Coforge logo:** put the official file in `assets/img/logos/` and set `coforgeLogo` in `assets/js/site.js`.
- **Team photos:** currently loaded from iitbhu.ac.in. For reliability, download them into `assets/img/team/` and update `team.html`.
- **Announcement bar:** edit or set to `null` in `assets/js/site.js` (it hides itself after 25 Dec 2026).

## Publish on GitHub Pages

1. On github.com, create a new **public** repository, e.g. `coforge-ailab`. Do not add a README.
2. Upload the *contents* of this folder (so `index.html` is at the top level of the repo):
   - Easiest: on the empty repo page click **uploading an existing file**, drag in everything inside `coforge_ailab/` (including the `.nojekyll` file; press Cmd+Shift+. in Finder to show hidden files), then **Commit changes**.
   - Or from Terminal:
     ```bash
     cd ~/"Desktop/IIT BHU/19_Coforge Lab/coforge_ailab"
     git init && git add . && git commit -m "First version of lab website"
     git branch -M main
     git remote add origin https://github.com/<your-username>/coforge-ailab.git
     git push -u origin main
     ```
3. In the repo: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
4. After a minute the site is live at `https://<your-username>.github.io/coforge-ailab/`.
5. Optional custom domain (e.g. `ailab.aparajitakhan.in`): add it under Settings → Pages → Custom domain, then add a CNAME record at your DNS provider pointing to `<your-username>.github.io`. Tick **Enforce HTTPS** once it is available.

To update later: edit files and upload/commit again; GitHub Pages republishes automatically.
