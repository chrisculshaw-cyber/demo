# northantsbees.org.uk

Website for the Northamptonshire Beekeepers' Association (registered charity 295593).

Plain HTML and CSS, with no build step. Edit a page on GitHub, commit, and Cloudflare publishes it.

## Pages

| File | Page |
|---|---|
| `index.html` | Home: signposts to every section |
| `swarms.html` | Swarm help for the public |
| `learn.html` | Beginners' course, apiary visits, assessments |
| `whats-on.html` | Meetings, Winter Social, county shows |
| `book.html` | Paid bookings (course, events) |
| `membership.html` | Benefits, membership types, questions |
| `join.html` | Join or renew online |
| `bee-health.html` | Asian hornet, disease, spray liaison, poisoning |
| `honey.html` | Members' honey for sale, Honey Show |
| `about.html` | History, committee, governance, donations, contact |
| `members.html` | Members' sign-in |
| `privacy.html` | Privacy and data policy |

Shared files live in `assets/`: `css/site.css` (all styling), `js/site.js` (mobile menu and forms), `img/` and `docs/`.

## Editing content

- Text that still needs filling in is marked `<span class="placeholder">[…]</span>` and shows as a honey-highlighted label. Search the repo for `class="placeholder"` to find them all.
- Each page carries its own copy of the header and footer. **If you change the menu or footer, change it in every page.** Once the site settles, we should move to a small static site generator (such as Eleventy) so the header and footer live in one file and committee members can edit pages as Markdown.
- Event dates appear on `index.html` (Coming up) and `whats-on.html`. Update both.

## Files still to add

- `assets/docs/Membership_Application_Form_2027.pdf` (copy from the current site)
- `assets/docs/constitution.pdf`
- `assets/docs/safeguarding-policy.pdf`
- A transparent, single-colour SVG of the logo, plus a simplified mark for the favicon and social sharing
- Real photos to replace the labelled placeholders

## Forms and the Cloudflare Worker

Every form posts JSON to a path under `/api/`, handled by the Cloudflare Worker. A response of `{ "redirect": "https://…" }` sends the visitor on (for example, to the payment page). Any other 2xx response shows the form's success message.

| Endpoint | Used on | Fields | Worker should |
|---|---|---|---|
| `/api/subscribe` | Footer, What's on | `email`, `list` | Add the contact to the Resend audience/segment |
| `/api/interest` | Learn | `email`, `list` | Add to the beginners' course waiting list |
| `/api/contact` | About | `name`, `email`, `message` | Email the committee through Resend |
| `/api/checkout` | Join | `tier`, `colonies`, `name`, `email`, `phone`, `postcode`, `donation`, `giftAid`, `swarmCollector`, `newsletter` | Price the order, create a payment session, return `{ redirect }` |
| `/api/book` | Book | `item`, `name`, `email`, `phone`, `places`, `notes` | Create a payment session, return `{ redirect }` |
| `/api/auth/magic-link` | Members | `email` | Email a one-time sign-in link through Resend |

Prices must be set in the Worker, never trusted from the form.

## Before launch

- Confirm membership prices, the membership year, and how new members reach the BBKA register.
- Agree the Gift Aid declaration wording (donations only; membership fees that give benefits generally don't qualify).
- Set up redirects from the old WordPress URLs (for example `/swarm-retrieval/` → `/swarms.html`, `/join/` → `/join.html`, `/page-1-2/` → `/learn.html`) so search results and old links keep working.
