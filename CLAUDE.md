@AGENTS.md

# D & D Seamless Gutters

Started from Kindling's skeleton. The parts in `components/` and `lib/` are the only ones of their kind: use them, and
extend them there.

## The skeleton is not a design

The header, the phone menu and the footer are arranged the same on every site (`app/frame.css`): keep that, and give
them this business's look.

Nothing else was decided, not how it looks and not where it stands. What the browser shows before the design is only the
order the code happens to be in. **Never take a look, a layout, an order or a size from it.** Design from the business,
as if the skeleton weren't there, then change the parts' markup to fit the design.

Keep what a part does: its names for screen readers, the keyboard, its states, its checks and its saving.

## Decided for this site

- **It's a demo.** (Chris, 2026-12-30)
- **Their brand stays:** the red roofline logo, its colors and its lettering. No new logo. The favicon is made from it.
  (Chris, 2026-12-30)
- **The content is theirs, word for word, on every page.** We rebuild the pages of https://danddseamlessgutters.com with
  their exact sentences, in our own design. Never reword, shorten, join or add to them. Before a page is called done, its
  text is compared line by line with theirs. (Chris, 2026-12-30, twice)
  - **The one exception is the seasons in the hero:** their lines are ours to write, because they're a brand choice. They
    still only say what D & D's own pages say is true. (Chris, 2026-12-30)
- **Colors: navy.** Measured from the logos Chris sent: red `#B5121B`, navy `#062940`, trim grey `#6D6E71`, shaded red
  `#570C11`. Page `#E9EFF2`, walls `#F8FAFA`, secondary text `#46596A`, lines `#CFD9DF`. (Chris, 2026-12-30)
- **Type: "Renovations".** Adamina for display (the closest match to "Renovations, LLC" in their logo), Barlow Semi
  Condensed for headings and buttons, Shadows Into Light Two by hand, Nunito Sans for body. (Chris, 2026-12-30)
- **The unique element is a mix of two.** The hero is the four seasons, and it follows the current season by itself, on
  Michigan's date. **The seasons are never something to pick:** no season buttons or tabs, the hero only shows the real
  one. Everything below the hero is the seamless gutter: one unbroken run through every section, ending at
  the splash block in the footer. (Chris, 2026-12-30)
- **One contact form, with their town as a dropdown, and every town keeps its own address.** Picking a town changes the
  address and the page's copy to that town's version, without a reload, and what's typed in the form stays. Each
  address also opens by itself, already made on the server, with its own title, description and place in the sitemap, so
  the search benefits are kept. (Chris, 2026-12-30)
  - The addresses are the ones on their site: `/locations/seamless-gutters-in-<town>-mi/` for Alpena, Gaylord, Grayling,
    Harrisville, Hubbard Lake, Lewiston, Oscoda and West Branch, and `/locations/seamless-gutters-in-tawas-city-east-tawas/`.
    Mio has none.
  - Google doesn't use a dropdown, so the footer's service areas are real links to them.
- **The blog is a mock.** A few posts show that it works; their own posts aren't copied over. They use only facts from
  the service pages, and never Antonio's name. (Chris, 2026-12-30)
- **All nine town pages** are built, with their full copy. (Chris, 2026-12-30)
- **The demo is hidden from Google, and `isDemo` alone decides it.** Setting it to `false` at launch opens the site to
  search. Never hide it any other way, so nothing is left to troubleshoot after launch. (Chris, 2026-12-30)
- **Their photos are used as they are,** the snowy cabin too, since they come from their site. (Chris, 2026-12-30)
- **The footer wears the "Seamless Gutters" logo with white lettering,** made from theirs. (Chris, 2026-12-30)
- **Gaps on their site get filled where it shows ours is better.** (Chris, 2026-12-30) Their words stay as they are; what we
  add is function: links where a sentence only mentions a page, and choosers or drawings made from their own sentences.
  - The five mock posts in `data/posts.ts` are the five their service pages send people to, and each of those sentences
    links to its post (`PostLink`). The titles are theirs, the days are ours.
- **The town pages' words are data,** one file a town in `data/town-pages/`, made from their pages by a script and never
  retyped. A phrase with a `post` names one of their blog posts, and becomes a link by itself once a post with that
  address is on the site. `{license}`, `{street}` and `{zip}` in them stand for the facts file's.
- **Pages don't set their own spacing.** `globals.css` has it once: `--under` and `--between` for what stands in a section,
  and `stack` and `beside` for what stands together.
- **We don't correct their professional wording, or question it.** What they say about their products, warranties and work
  stands as they wrote it. Never check it against other sources, and never list it as a mismatch. (Chris, 2026-12-30)
- **The guard makers' PDFs aren't ours to fix.** They're offered as the makers made them, and an accessibility finding about
  them isn't raised again. (Chris, 2026-12-30)
- Clear typos in their copy are fixed and nothing else is. T-Rex's years are left off, because their page says both 25
  and 20. Facebook's "Save 10%" is left off. (Chris, 2026-12-30)

## Before this site launches

1. `isDemo: false` in `lib/d-d-seamless-gutters.ts`, with their real phone, email and address on the web. This also turns
   on Google, the robot check and the emails. Kindling's credit already shows in the footer. (Chris, 2026-12-30)
2. The settings in `.env.example`, in Vercel.
3. A privacy policy page. They have one.
4. Ask them how many years the T-Rex guard is covered.
5. Ask them how rows change the price of snow bars. The estimator multiplies their "$6 a foot" by feet and by rows.
6. Their real posts in place of the five mock ones. On their site a post's address has no `/blog-seamless-gutter-tips/`
   before it, so the old addresses need to lead to the new ones, or they lose what those earned in Google.
