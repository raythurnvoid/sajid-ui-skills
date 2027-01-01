# Do the skills work?

> This page is about the 14 first skills. For the newest skill, `ui-design`, see [the V28 overview](v28/README.md). Claude Opus 5.6 and GPT 6.3 Astra built the pages here. They are two different AI models, and this test does not compare them.

This folder tests one question: can an AI agent with these skills build a UI like the ones in Sajid's videos, in one try?

There are two sets of tests:

1. **Whole requests.** 12 requests for components, dashboards and websites. 9 come from a video, 3 are invented. Three of them were also built without the skills.
2. **All designs.** The UI designs that Sajid builds, redesigns or shows as his own finished example in the 21 UI videos. That is 319 different designs, from a small button to a whole page. Each one has its own checks and its own score. We found three more designs later. [They have no test yet](DESIGNS.md#found-later-not-tested-yet).

An agent gets a normal product request. It never sees the version that Sajid made. After the build, three other agents compare the result with the frame of the video. The 3 invented requests have no frame. They get scores from 1 to 5.

## Results

First try, with the skills:

| | Tests | Pass | Close | Miss |
|---|---|---|---|---|
| Whole requests | 12 | 11 | 1 | 0 |
| Designs from the videos | 319 | 234 | 69 | 16 |

To look through all designs and filter them, download this repo and open [gallery.html](gallery.html) in a browser. Or read [the list with pictures](DESIGNS.md) here.

### How many builds are behind this

One build is one new agent that writes one page in one try. **The 319 designs come from 59 first builds**, because one page can hold many designs.

| Builds | How many | What they are for |
|---|---|---|
| Set 1, with the skills | 12 | the 12 whole requests. 9 of these pages also hold 52 designs of set 2 |
| Set 1, without the skills | 3 | the same request again, to compare |
| Set 2, first builds | 51 | 50 pages with 267 designs, and one page for a [room card that opens](examples/designs/rooms-open.html). This card is a variant and does not count as a design |
| Later builds | 4 | the same request with newer skills, for 26 designs. They are not in the totals |
| **All** | **70** | 63 different requests |

One more design has a second result: the shop header is also on the page [catalog](examples/designs/catalog.html). Its first result is the one on the shoe page.

### Set 1: whole requests

With the skills, first try: **11 pass, 1 close, 0 miss** (video cases: 8 pass, 1 close, 0 miss; invented cases: 3 pass, 0 close, 0 miss).

| Case | Kind | Model | Result | Score | Checks with less than full points |
|---|---|---|---|---|---|
| [Three info cards](examples/c1-info-cards.html) | component | GPT 6.3 Astra | Close | 6.5 of 10 (65%) | Each card has one clear title (doctor, item, class) that is bigger or bolder than the rest (0.5); Secondary facts (department and room, order number, teacher and studio) are small and muted, right under the title (0.5); The time of the appointment is strong and in the title row or another place that the eye finds first (0.5); The package status is a colored pill, apart from the title (0.5); The way of the package is shown as two points with a line, start muted and goal strong (0); The yoga spot or time gets a pill or another strong mark, and the cancel rule is one full sentence (0.5) |
| [Monthly revenue card](examples/c2-revenue-card.html) | component | Claude Opus 5.6 | Pass | 8 of 10 (80%) | 'Revenue' is a small muted label above the number (0.5); A thin line chart shows the trend. It is quiet, with no heavy axes or grid (0.5); The button is easy to see and is the only filled button (0.5); Groups are split by space or thin lines, not by boxes in boxes (0.5) |
| [PIN lock](examples/c3-pin-lock.html) | component | Claude Opus 5.6 | Pass | 9 of 10 (90%) | The surface behind is a bright gradient of two colors (0.5); The PIN row sits in the middle of a square card with a thin border (0.5) |
| [Upload box for tax documents](examples/c4-tax-upload.html) | component, invented | GPT 6.3 Astra | Pass | average 4.5 | - |
| [Analytics page](examples/d1-analytics.html) | dashboard | Claude Opus 5.6 | Pass | 10.5 of 12 (88%) | The four numbers are four equal cards in a row at the top, with a small label, a big number and the change (0.5); The tabs are text with a line under the active one, not filled boxes (0) |
| [Settings page](examples/d2-account-settings.html) | dashboard | GPT 6.3 Astra | Pass | 10 of 11 (91%) | The two models are two equal cards side by side with an icon, and the picked one is clear (0.5); One strong button in each part, 'Reset defaults' is quiet (0.5) |
| [Finance dashboard](examples/d3-finance-dashboard.html) | dashboard | Claude Opus 5.6 | Pass | 9 of 11 (82%) | In a narrow window the search field and the Magic button become icons (0.5); Almost no color: gray line, gray bars, white text. Accent only for a few things (0); The Magic button is the strongest button (0.5) |
| [Cold storage warehouse](examples/d4-cold-storage.html) | dashboard, invented | GPT 6.3 Astra | Pass | average 4.17 | use (3) |
| [Landing page of a design tool](examples/w1-ratio-landing.html) | website | GPT 6.3 Astra | Pass | 10 of 10 (100%) | - |
| [Product page of a shoe shop](examples/w2-shoe-page.html) | website | Claude Opus 5.6 | Pass | 10.5 of 11 (95%) | Product details come after the buy buttons (0.5) |
| [Complete site of a travel app](examples/w3-travel-site.html) | website | GPT 6.3 Astra | Pass | 10 of 12 (83%) | White page, near black text, orange only for actions and small marks (0.5); One font family. Size and weight make the order (0.5); In the plans, included things are marked and missing things are pale (0.5); The download part is a band with its own background (0.5) |
| [Website of a piano tuner](examples/w4-piano-tuner.html) | website, invented | Claude Opus 5.6 | Pass | average 4.67 | - |

The three builds without skills:

| Case | Kind | Model | Result | Score | Checks with less than full points |
|---|---|---|---|---|---|
| [Monthly revenue card](examples/c2-revenue-card-no-skills.html) | component | Claude Opus 5.6 | Pass | 9 of 10 (90%) | 'Revenue' is a small muted label above the number (0.5); A thin line chart shows the trend. It is quiet, with no heavy axes or grid (0.5) |
| [Settings page](examples/d2-account-settings-no-skills.html) | dashboard | GPT 6.3 Astra | Close | 8.5 of 11 (77%) | At least three layers of the same color: page darkest, sections lighter, controls lightest (in light mode) (0.5); Controls have no hard outline. They stand out by color and a small shadow (0.5); The progress bar looks sunk in: darker track with an inner shadow, raised bar (0); The two models are two equal cards side by side with an icon, and the picked one is clear (0.5) |
| [Product page of a shoe shop](examples/w2-shoe-page-no-skills.html) | website | Claude Opus 5.6 | Pass | 10.5 of 11 (95%) | The content has a limited width in the middle of the wide screen (0.5) |

All scores per check and grader are in [results.json](results.json).

### With or without the skills: which page is better?

Three requests were built twice, with and without the skills. The three graders also said which of the two pages is better for the user. They saw the pages as X and Y, and nobody told them which one had the skills.

| Request | Score with skills | Score without | Better with skills | Better without | The same |
|---|---|---|---|---|---|
| Monthly revenue card | 8 of 10 (80%) | 9 of 10 (90%) | 0 | 3 | 0 |
| Settings page | 10 of 11 (91%) | 8.5 of 11 (77%) | 1 | 2 | 0 |
| Product page of a shoe shop | 10.5 of 11 (95%) | 10.5 of 11 (95%) | 2 | 0 | 1 |
| **All votes** | | | **3** | **5** | **1** |

**So the skills did not win here.** More votes went to the pages without the skills. These are only three pairs, with one build for each page. This is too few to say that the skills help, or that they do harm.

What the graders wrote. Only the names X and Y are replaced:

**Monthly revenue card**

- Claude Opus 5.6 likes the page without skills better. "The main number is much stronger, the chart is quiet, the button is clear and there is no box in a box. The page with skills is better in one thing: its chart has axis values and works with the keyboard."
- Claude Opus 5.6 likes the page without skills better. "The number is bigger, the button is clear, the chart is calmer, and there is no box in a box. The page with skills is better in one thing: its chart has an axis and works with the arrow keys."
- GPT 6.3 Astra likes the page without skills better. "The page without skills makes the monthly total and change easiest to read together. The page with skills is better for checking a past week by keyboard, but its blue bars compete with the total."

**Settings page**

- Claude Opus 5.6 likes the page without skills better. "A small lead. The parts are easier to tell apart, both main buttons are clear, and reset works. The page with skills is nearer to the reference and has the better depth, and its billing bar fits its text, but its slider is wrong after a reset and "Submit" is weak."
- Claude Opus 5.6 likes the page without skills better. "Close. In the page without skills each part is found faster, Submit is clear, and Reset works. The page with skills has the better system of layers, a better sunk bar, and is nearer to the reference, but its slider is wrong after a reset."
- GPT 6.3 Astra likes the page with skills better. "The page with skills makes the remaining credit clear and separates controls from sections in both themes. The page without skills has clearer action buttons but shows credit used above a caption for credit left."

**Product page of a shoe shop**

- Claude Opus 5.6 says they are equally good. "The same points and the same functions, all work. The page without skills is tidier, has bigger pictures and size boxes and a clearer sold-out mark. The page with skills shows the shoe in each color, keeps the decision in one panel and gives the feedback next to the button."
- Claude Opus 5.6 likes the page with skills better. "Close. The page with skills puts the whole decision in one card, shows each color on the shoe, and separates choices from buttons better. The page without skills has cleaner edges, writes 'Sold out' in the box itself, and is nearer to the reference."
- GPT 6.3 Astra likes the page with skills better. "The page with skills shows the shoe in each color and keeps the review, date and Change it button together. The page without skills has a clearer sold-out label inside the size grid and shows delivery again in the cart."

After the scores, each grader guessed which page had the skills. 7 of 9 guesses were right. So we cannot say that the graders were fully blind for these pairs.

All of this is in [results-pairs.json](results-pairs.json).

### Set 2: all designs

| Kind | Designs | Pass | Close | Miss |
|---|---|---|---|---|
| Single components | 140 | 103 | 31 | 6 |
| Parts of apps and dashboards | 65 | 53 | 11 | 1 |
| Parts of websites | 91 | 60 | 22 | 9 |
| Whole app pages | 9 | 9 | 0 | 0 |
| Whole website pages | 14 | 9 | 5 | 0 |
| **All** | **319** | 234 | 69 | 16 |

- Checks written before the build: 267 designs, 192 pass, 59 close, 16 miss. Checks written after the build: 52 designs, 42 pass, 10 close, 0 miss.
- The designs hold 246 smaller parts and variants. 225 of them have their own mark: 134 yes, 82 partly, 9 no. One has [its own request](examples/designs/rooms-open.html). The other 20 have no mark, and 9 of these are simply not tested. [PARTS.md](PARTS.md) says which ones and why.
- Later results are not in these numbers. 27 designs have a second one: 26 were built again with better skills (see below), and the shop header is also part of another request. The pages of the videos show both results.

**[See all designs with pictures, scores and differences](DESIGNS.md)**. The scores per check and grader are in [results-designs.json](results-designs.json).

### Built again with better skills

Some first results were a miss or only close. The skills then got more detail from the same videos, and a new agent got the same request. The first results stay as they are, and these builds are not in the totals.

Together, these 26 designs had 10 pass, 11 close, 5 miss in the first build and 20 pass, 4 close, 2 miss in the second.

**[Wax, second build](examples/designs/wax-again.html)** ([first build](examples/designs/wax.html)), skills `fac6cf7` and then `e1d99ec`. New in the skills: `landing-page-design` got a table with the parts of this finished music page, a rule for sections with only text, and the tip to take away what adds no value. `ui-design-process` also says what to leave out at the end.

| Design | First build | Second build |
|---|---|---|
| Dark music site in one mood | Pass, 5.5 of 6 | Pass, 6 of 6 |
| Dark record shop header | Close, 3.5 of 5 | Pass, 5 of 5 |
| Hero with a record that slides out of its cover | Pass, 5.5 of 6 | Pass, 5.5 of 6 |
| Pill player with moving bars | Close, 4.5 of 6 | Pass, 6 of 6 |
| Sound wave across the page | Pass, 4 of 5 | Pass, 5 of 5 |
| Record picker that changes the page color | Pass, 6 of 6 | Pass, 6 of 6 |
| One box with three short facts | Miss, 2.5 of 5 | Pass, 4.5 of 5 |
| Three feature cards under a heading | Miss, 2.5 of 5 | Close, 3 of 5 |
| Wall of covers with one big cover | Close, 3 of 5 | Pass, 5 of 5 |
| Track list with thin lines | Pass, 4 of 5 | Pass, 4 of 5 |
| Large quotes one under the other | Miss, 1.5 of 5 | Pass, 4 of 5 |
| One price next to its benefits | Close, 3.5 of 5 | Pass, 5 of 5 |
| Running line of titles | Pass, 6 of 6 | Pass, 6 of 6 |
| Closing section with big text and a play button | Pass, 4 of 5 | Pass, 4 of 5 |
| One line footer | Pass, 4.5 of 5 | Pass, 4 of 5 |

**[Portfolio, second build](examples/designs/portfolio-again.html)** ([first build](examples/designs/portfolio.html)), skills `fac6cf7` and then `7599a09`. New in the skills: `landing-page-design` got the same changes as for Wax, and the rule that the accent color covers about 5 or 10 percent of the page. Sajid does not explain his portfolio page, so the skills still have no rules for its parts.

| Design | First build | Second build |
|---|---|---|
| Portfolio site | Close, 4 of 6 | Close, 4 of 6 |
| Portfolio header with a light switch | Pass, 5.5 of 6 | Pass, 6 of 6 |
| Big gradient title | Miss, 2 of 5 | Miss, 2 of 5 |
| Services grid around one big icon | Close, 3.5 of 5 | Pass, 4 of 5 |
| Project picture with text and two links | Close, 3 of 5 | Close, 3 of 5 |
| Footer with big outline icons that fill | Miss, 1.5 of 6 | Miss, 2.5 of 6 |
| Round button back to the top | Pass, 4 of 5 | Close, 3.5 of 5 |

**[Number card, second build](examples/designs/number-card-again.html)** ([first build](examples/c2-revenue-card.html)), skills `24a8193` and then `7599a09`. New in the skills: Many small changes in all skills. The one for this card: rule 10 of `ui-cards`. Before, it was two sentences. Since `fac6cf7` it describes this finished card part by part: a small gray label, one big number with the change beside it, a thin gray line with a dot at the end, the other numbers in columns, and one filled button. The agent of the second build wrote that it used this rule the most.

| Design | First build | Second build |
|---|---|---|
| Revenue card with a small line | Close, 3.5 of 5 | Pass, 5 of 5 |

**[Info cards, second build](examples/designs/info-cards-again.html)** ([first build](examples/c1-info-cards.html)), skills `24a8193` and then `e1d99ec`. New in the skills: Many small changes in all skills. The one for these cards: `ui-hierarchy` got a table with the parts of the doctor, package and yoga cards, and the rule that each card stays in one color family without a picture.

| Design | First build | Second build |
|---|---|---|
| Doctor visit card | Close, 3.5 of 5 | Pass, 5 of 5 |
| Package card with a route | Close, 3 of 5 | Pass, 5 of 5 |
| Yoga class card | Close, 3 of 5 | Pass, 5 of 5 |

## The first tries

The pages are in [examples](examples). Download a file and open it in a browser. They are the first version that the agent wrote. Nobody gave feedback, and nobody fixed them. Only this is changed: in six pages, drawn company logos became plain letters, and links to made-up profiles on real sites go to example.com.

Set 1:

| | | |
|---|---|---|
| [<img src="examples/pictures/c1-info-cards.jpg" width="270" alt="Three info cards">](examples/c1-info-cards.html)<br>Three info cards | [<img src="examples/pictures/c2-revenue-card.jpg" width="270" alt="Monthly revenue card">](examples/c2-revenue-card.html)<br>Monthly revenue card | [<img src="examples/pictures/c3-pin-lock.jpg" width="270" alt="PIN lock">](examples/c3-pin-lock.html)<br>PIN lock |
| [<img src="examples/pictures/c4-tax-upload.jpg" width="270" alt="Upload box for tax documents">](examples/c4-tax-upload.html)<br>Upload box for tax documents | [<img src="examples/pictures/d1-analytics.jpg" width="270" alt="Analytics page">](examples/d1-analytics.html)<br>Analytics page | [<img src="examples/pictures/d2-account-settings.jpg" width="270" alt="Settings page">](examples/d2-account-settings.html)<br>Settings page |
| [<img src="examples/pictures/d3-finance-dashboard.jpg" width="270" alt="Finance dashboard">](examples/d3-finance-dashboard.html)<br>Finance dashboard | [<img src="examples/pictures/d4-cold-storage.jpg" width="270" alt="Cold storage warehouse">](examples/d4-cold-storage.html)<br>Cold storage warehouse | [<img src="examples/pictures/w1-ratio-landing.jpg" width="270" alt="Landing page of a design tool">](examples/w1-ratio-landing.html)<br>Landing page of a design tool |
| [<img src="examples/pictures/w2-shoe-page.jpg" width="270" alt="Product page of a shoe shop">](examples/w2-shoe-page.html)<br>Product page of a shoe shop | [<img src="examples/pictures/w3-travel-site.jpg" width="270" alt="Complete site of a travel app">](examples/w3-travel-site.html)<br>Complete site of a travel app | [<img src="examples/pictures/w4-piano-tuner.jpg" width="270" alt="Website of a piano tuner">](examples/w4-piano-tuner.html)<br>Website of a piano tuner |

The three builds without skills:

| | | |
|---|---|---|
| [<img src="examples/pictures/c2-revenue-card-no-skills.jpg" width="270" alt="Monthly revenue card, built without the skills">](examples/c2-revenue-card-no-skills.html)<br>Monthly revenue card, no skills | [<img src="examples/pictures/d2-account-settings-no-skills.jpg" width="270" alt="Settings page, built without the skills">](examples/d2-account-settings-no-skills.html)<br>Settings page, no skills | [<img src="examples/pictures/w2-shoe-page-no-skills.jpg" width="270" alt="Product page of a shoe shop, built without the skills">](examples/w2-shoe-page-no-skills.html)<br>Product page of a shoe shop, no skills |

Set 2. One page can hold several designs of the list:

| | | | |
|---|---|---|---|
| [<img src="examples/pictures/requests/motion.jpg" width="200" alt="Page motion">](examples/designs/motion.html)<br>motion, 4 designs | [<img src="examples/pictures/requests/menus.jpg" width="200" alt="Page menus">](examples/designs/menus.html)<br>menus, 4 designs | [<img src="examples/pictures/requests/play.jpg" width="200" alt="Page play">](examples/designs/play.html)<br>play, 4 designs | [<img src="examples/pictures/requests/effects.jpg" width="200" alt="Page effects">](examples/designs/effects.html)<br>effects, 5 designs |
| [<img src="examples/pictures/requests/catmart.jpg" width="200" alt="Page catmart">](examples/designs/catmart.html)<br>catmart, 3 designs | [<img src="examples/pictures/requests/lines.jpg" width="200" alt="Page lines">](examples/designs/lines.html)<br>lines, 6 designs | [<img src="examples/pictures/requests/sections.jpg" width="200" alt="Page sections">](examples/designs/sections.html)<br>sections, 7 designs | [<img src="examples/pictures/requests/media-cards.jpg" width="200" alt="Page media-cards">](examples/designs/media-cards.html)<br>media-cards, 8 designs |
| [<img src="examples/pictures/requests/wax.jpg" width="200" alt="Page wax">](examples/designs/wax.html)<br>wax, 15 designs | [<img src="examples/pictures/requests/html-text.jpg" width="200" alt="Page html-text">](examples/designs/html-text.html)<br>html-text, 7 designs | [<img src="examples/pictures/requests/portfolio.jpg" width="200" alt="Page portfolio">](examples/designs/portfolio.html)<br>portfolio, 7 designs | [<img src="examples/pictures/requests/html-forms.jpg" width="200" alt="Page html-forms">](examples/designs/html-forms.html)<br>html-forms, 5 designs |
| [<img src="examples/pictures/requests/html-help.jpg" width="200" alt="Page html-help">](examples/designs/html-help.html)<br>html-help, 5 designs | [<img src="examples/pictures/requests/css-page.jpg" width="200" alt="Page css-page">](examples/designs/css-page.html)<br>css-page, 6 designs | [<img src="examples/pictures/requests/css-buttons.jpg" width="200" alt="Page css-buttons">](examples/designs/css-buttons.html)<br>css-buttons, 5 designs | [<img src="examples/pictures/requests/css-motion.jpg" width="200" alt="Page css-motion">](examples/designs/css-motion.html)<br>css-motion, 7 designs |
| [<img src="examples/pictures/requests/rooms.jpg" width="200" alt="Page rooms">](examples/designs/rooms.html)<br>rooms, 6 designs | [<img src="examples/pictures/requests/browse.jpg" width="200" alt="Page browse">](examples/designs/browse.html)<br>browse, 6 designs | [<img src="examples/pictures/requests/room-page.jpg" width="200" alt="Page room-page">](examples/designs/room-page.html)<br>room-page, 7 designs | [<img src="examples/pictures/requests/prices.jpg" width="200" alt="Page prices">](examples/designs/prices.html)<br>prices, 3 designs |
| [<img src="examples/pictures/requests/nova.jpg" width="200" alt="Page nova">](examples/designs/nova.html)<br>nova, 6 designs | [<img src="examples/pictures/requests/info-cards-2.jpg" width="200" alt="Page info-cards-2">](examples/designs/info-cards-2.html)<br>info-cards-2, 4 designs | [<img src="examples/pictures/requests/states.jpg" width="200" alt="Page states">](examples/designs/states.html)<br>states, 5 designs | [<img src="examples/pictures/requests/depth.jpg" width="200" alt="Page depth">](examples/designs/depth.html)<br>depth, 4 designs |
| [<img src="examples/pictures/requests/choices.jpg" width="200" alt="Page choices">](examples/designs/choices.html)<br>choices, 4 designs | [<img src="examples/pictures/requests/light-dash.jpg" width="200" alt="Page light-dash">](examples/designs/light-dash.html)<br>light-dash, 2 designs | [<img src="examples/pictures/requests/messages.jpg" width="200" alt="Page messages">](examples/designs/messages.html)<br>messages, 4 designs | [<img src="examples/pictures/requests/color-tool.jpg" width="200" alt="Page color-tool">](examples/designs/color-tool.html)<br>color-tool, 6 designs |
| [<img src="examples/pictures/requests/spacing.jpg" width="200" alt="Page spacing">](examples/designs/spacing.html)<br>spacing, 4 designs | [<img src="examples/pictures/requests/almost.jpg" width="200" alt="Page almost">](examples/designs/almost.html)<br>almost, 8 designs | [<img src="examples/pictures/requests/products.jpg" width="200" alt="Page products">](examples/designs/products.html)<br>products, 3 designs | [<img src="examples/pictures/requests/video-home.jpg" width="200" alt="Page video-home">](examples/designs/video-home.html)<br>video-home, 4 designs |
| [<img src="examples/pictures/requests/grow.jpg" width="200" alt="Page grow">](examples/designs/grow.html)<br>grow, 7 designs | [<img src="examples/pictures/requests/four-colors.jpg" width="200" alt="Page four-colors">](examples/designs/four-colors.html)<br>four-colors, 3 designs | [<img src="examples/pictures/requests/flow.jpg" width="200" alt="Page flow">](examples/designs/flow.html)<br>flow, 5 designs | [<img src="examples/pictures/requests/simple.jpg" width="200" alt="Page simple">](examples/designs/simple.html)<br>simple, 7 designs |
| [<img src="examples/pictures/requests/catalog.jpg" width="200" alt="Page catalog">](examples/designs/catalog.html)<br>catalog, 4 designs | [<img src="examples/pictures/requests/topspot.jpg" width="200" alt="Page topspot">](examples/designs/topspot.html)<br>topspot, 5 designs | [<img src="examples/pictures/requests/bills-main.jpg" width="200" alt="Page bills-main">](examples/designs/bills-main.html)<br>bills-main, 6 designs | [<img src="examples/pictures/requests/bills-detail.jpg" width="200" alt="Page bills-detail">](examples/designs/bills-detail.html)<br>bills-detail, 7 designs |
| [<img src="examples/pictures/requests/bills-wait.jpg" width="200" alt="Page bills-wait">](examples/designs/bills-wait.html)<br>bills-wait, 6 designs | [<img src="examples/pictures/requests/bills-empty.jpg" width="200" alt="Page bills-empty">](examples/designs/bills-empty.html)<br>bills-empty, 6 designs | [<img src="examples/pictures/requests/bills-form.jpg" width="200" alt="Page bills-form">](examples/designs/bills-form.html)<br>bills-form, 4 designs | [<img src="examples/pictures/requests/landing-parts.jpg" width="200" alt="Page landing-parts">](examples/designs/landing-parts.html)<br>landing-parts, 5 designs |
| [<img src="examples/pictures/requests/style-sheet.jpg" width="200" alt="Page style-sheet">](examples/designs/style-sheet.html)<br>style-sheet, 6 designs | [<img src="examples/pictures/requests/value-cards.jpg" width="200" alt="Page value-cards">](examples/designs/value-cards.html)<br>value-cards, 7 designs | [<img src="examples/pictures/requests/rooms-open.jpg" width="200" alt="Page rooms-open">](examples/designs/rooms-open.html)<br>rooms-open, 1 variant | [<img src="examples/pictures/requests/small-parts.jpg" width="200" alt="Page small-parts">](examples/designs/small-parts.html)<br>small-parts, 5 designs |
| [<img src="examples/pictures/requests/trip-site.jpg" width="200" alt="Page trip-site">](examples/designs/trip-site.html)<br>trip-site, 4 designs | [<img src="examples/pictures/requests/ai-settings.jpg" width="200" alt="Page ai-settings">](examples/designs/ai-settings.html)<br>ai-settings, 4 designs | [<img src="examples/pictures/requests/travo-app.jpg" width="200" alt="Page travo-app">](examples/designs/travo-app.html)<br>travo-app, 2 designs |  |

## How the test works

1. **The checks came first.** For the 9 whole requests from a video, 10 to 12 checks were written from the reference frames before the first build ([cases.mjs](cases.mjs)). A check marked `must` is a main idea of the design. With 0 points on it, the result cannot pass. The 3 invented requests have no frame. They get six scores from 1 to 5: hierarchy, spacing, readability, color, use and fit. For the designs of set 2, the main lesson and the states were written before the build ([designs.mjs](designs.mjs)). There is one exception: 52 designs are parts of the pages of set 1. Their checks were written after those pages were built. Every design in the results says which one it is.
2. **A new agent for each build.** It got one folder with a request (see [prompts](prompts)), a "before" picture if the task is a redesign, and a copy of the skills. It did not get the checks, the reference, or the name of the video. The rules are the same for all: one HTML file, no libraries, no browser, no second try.
3. **Builds without skills.** One case of each group in set 1 was built a second time by another new agent, with the same brief and the same model, but with no skills. Set 2 has no builds without skills.
4. **Blind grading.** Three other agents graded every result. They saw the request, the frames of the video (if there is one) and the result, and they used the page. They did not get the name of the builder, the skill version or earlier scores. There were leaks: for example, many pictures had the title "First build". See [below](#the-blind-grading).
5. **The score.** Each check gets 1 (yes), 0.5 (partly) or 0 (no). The middle value of the three graders counts. Only the checks of a design decide its result. Smaller parts and variants inside a design have their own mark, and this mark does not change the result.
6. **Clicks.** Three pages also have a test that clicks, types and swipes: the rooms (`rooms-open`), the AI settings (`ai-settings`) and the travel app (`travo-app`). The scripts are in [clicks](clicks), and every step with yes or no is in [results-clicks.json](results-clicks.json). The first run of the travel app measured one swipe too early and said no. This run is in the file too.

The checks of set 2 are the same for every design:

| | Check |
|---|---|
| 1 | All parts that the request names are there |
| 2 | They stand as in the video |
| 3 | The eye goes to the same things first |
| 4 | Depth, edges, corners, color and space have the same character |
| 5 | The lesson that Sajid teaches with this design (`must`) |
| 6 | The states: hover, click, open, error (only if the design has some) |

| | Designs and video cases | Invented cases (six scores from 1 to 5) |
|---|---|---|
| Pass | 80% or more, and no `must` check is 0 | average 4 or more, and no score under 3 |
| Close | 60% or more | average 3 or more |
| Miss | the rest | the rest |

The builders were Claude Opus 5.6 and GPT 6.3 Astra, both with the reasoning effort `xhigh`. The graders of each result were two Claude Opus 5.6 and one GPT 6.3 Astra. The pages of set 1 used the skills at revision `24a8193`. The pages of set 2 used `fac6cf7`, a later revision with more detail. So the 52 designs of set 2 that are parts of the pages of set 1 also used the older revision `24a8193`. Every design in the results names its revision.

## What the test does not show

### The numbers

- **They do not prove that the skills are the reason for a good result.** In set 1, the three builds without skills were also good: two passed and one was close. The graders even liked them better more often than the builds with skills (5 votes to 3, one the same). Set 2 has no builds without skills.
- **There is one build for each request.** A second build of the same request can be better or worse.
- **The request names the parts and the text.** The test shows if the agent finds a layout, an order and a look like Sajid's. It does not show if the agent would choose the same content.
- **Designs on the same page depend on each other.** They come from one build, so one bad idea can lower several scores.
- **Some checks came later.** 52 designs are parts of the pages of set 1. Their checks were written after those pages were built, by an agent that knew these pages. So the checks can be easier than they should be. 81% of these designs pass and none is a miss. Of the designs with checks from before the build, 72% pass. The results mark them, and the table above counts them apart.
- **The middle score can hide a doubt.** One of three graders can see a difference, and the check still has full points. Example: on the [finance dashboard](examples/d3-finance-dashboard.html) of set 1, "Overview" and "Predictions" stand above the chart. In the video they are below it. Two graders gave 1 point, one gave 0.5.
- **Three designs and nine smaller parts are not tested.** The three designs were left out by mistake: the first screen of a personal website, six text panels in three layouts, and a row of three boxes that share the free width 1 to 2 to 3. [DESIGNS.md](DESIGNS.md#found-later-not-tested-yet) has their place in the videos. The nine parts are in the videos too, but our requests did not ask for them. [PARTS.md](PARTS.md) names them.
- **Some frames show a step on the way.** For example, Sajid first shows three equal feature cards and later replaces them with tiles. A build that looks like his last version loses points against the earlier frame. The list says so at these designs.
- **Some designs have no rule in the skills.** Sajid shows them, but he never explains how he made them. An example is his own portfolio page. The skills only have what he explains, so the agent had to guess the look of these designs.
- **A retest shows less than a first test.** After the first results, the skills got more detail from the same videos. For the number card, the info cards and the music page, the new text describes the same finished design that the test compares with. So a better second result can come from this text. It can also be chance, because there is only one build each time. It does not show that agents get better with every request. First results and retests are never mixed in the numbers.
- **No build has tested the newest text of the skills.** After the last build (revision `7599a09`), the skills got more details from the videos, for example how an empty screen, a list of bills and a warning look. These details come from the weak results of this test.

### Another agent can give another score

An example is [the three plans on the travel site](examples/w3-travel-site.html#plans). The three graders gave 5, 5 and 3.5 of 5. The score takes the middle mark of each check, so it is 5 of 5. Later, three new agents reviewed the skills and the tests, and each of them scored this design again. They gave 4, 4 and 3.5.

| Check | Three graders | Three later reviewers | The differences that the reviewers saw |
|---|---|---|---|
| 1 Parts | 1, 1, 1 | 1, 1, 1 | |
| 2 Layout | 1, 1, 0.5 | 0.5, 0.5, 0.5 | The name stands above the price. In the video the price comes first, with a short text below the name. |
| 3 What the eye sees first | 1, 1, 1 | 1, 1, 1 | |
| 4 Look | 1, 1, 0.5 | 0.5, 0.5, 0.5 | Cream background, orange edge and round buttons. In the video: white background, only a shadow, and buttons with small corners. |
| 5 The lesson: the same order of rows, and one plan in front | 1, 1, 0.5 | 1, 1, 0.5 | One reviewer: the lists have two, three and four rows, so a benefit does not have the same row in each card. |
| **Sum** | **5, 5, 3.5** | **4, 4, 3.5** | |

With the middle marks of the reviewers it would be 4 of 5, which is also a pass. One reviewer alone gives 70%, which is only close. The first score stays in all numbers, as for every other design.

### The blind grading

The instructions of the graders did not have the build number, the model, the skill version, earlier scores or the word "retest". They were told to open only their own folder. The saved sessions show that they did so. But some hints were there, and **we cannot rule out that they changed a score**:

- **The graders are AI agents.** Two of the three are the same model as some of the builders. When they did not agree, the middle score counts. [results-designs.json](results-designs.json) has every single score.
- **The label "First build".** Many comparison pictures of the first 127 designs had this title. All six graders of these designs could see it, and two of them wrote that they did. All results in these groups were first builds. The pictures of all later groups say "The result".
- **Titles of commits.** The tool that starts the agents shows the titles of the last five commits of this repo to each Claude agent. The GPT agents did not get them. So the Claude builders and the Claude graders could read titles like "Fix the skills after the first judge round" or "Describe the finished stat card in full". The Claude builders without skills could read that skills exist. The graders of the last group, which mixes first builds and retests, could read "Show how calm Sajid's finished sections and cards are". No title says which page is a retest. One grader of set 1 wrote that the tool also showed the names of changed files, for example `ui-depth`.
- **One wrong picture.** The shop header has a second result from the page [catalog](examples/designs/catalog.html). One of its three graders first opened a comparison picture that showed the header of another page. It saw the mistake, opened the real page and then gave its scores. The two other graders only got the corrected picture. In four of the five checks the score of the first grader is the middle one, so it decides the result (3.5 of 5). This second result is not part of the 319 first results.
- **The graders could guess which page had the skills.** For the three pairs of set 1, 7 of 9 guesses were right. They were written after the scores. But one grader wrote that the first idea came before all scores were written, from reading the code.
- **Messages about the job.** Before the work, each builder checks who started it. In 37 of the 70 builds this check also showed a message with the goal: turn Sajid's tips into skills for agents. 12 builders saw words about the test, like "graders", "retests" and "blind scores". Four of these 12 could also read one or two sentences about designs on the page of another request. We searched the saved sessions of all 70 builds, up to the moment when the page was written. Seven of them had a redesign as the task and got one or two pictures of the old version from the video. No builder saw our checks for its own page, a picture of Sajid's finished design or the page of another builder.
- **Names.** The folder and the job have the word "sajid" in their name, so all agents could see it.
- **Folders were not locked.** Other folders were on the same computer. The agents had the rule not to open them, but nothing blocked it.

### The use of the pages

- **Movement was compared with picture strips**, not with a running video next to a running page.
- **The pages were only used in Edge without a window**, with a mouse and a keyboard. There was no real phone and no screen reader. The small help texts that the browser itself draws (`title`) are not visible there, so their look is "not verified".
- **Swipes were made by a script, not by a finger.** On the travel app page, the card waits about two seconds on its way and then moves to its place. We do not know if a real phone does the same. [results-clicks.json](results-clicks.json) has all positions.
- **Not every click was tested on every part.** On the rooms page, the mouse opened all three rooms. The bookmark and the keyboard were only tested on the first room.
- **Photos are missing.** The builders could only draw. Where Sajid uses a photo, the result has a drawing. The graders were told that another picture is fine.

## Run a test yourself

You need Node 22 or newer, and Edge or Chrome for the pictures. There is nothing to install.

**New tests are visual only.** The page is a picture of a UI, and its controls are only drawn. Do not build or test working features. The click tests in [clicks](clicks) are a record of the old tests. Do not run them for a new page.

```sh
# 1. Make a folder for the builder, outside of this repo. "c2" is a case of set 1, "menus" is a request of set 2.
#    Add --no-skills for a build without skills.
node tests/new-trial.mjs menus ../trial-menus

# 2. If the script names a "before" picture, take a screenshot of the video at that second
#    and save it in the new folder. The frames are not in this repo.

# 3. Start a new session of your agent and give it the task that the script printed. Add this line:
#    "Draw the UI only. Buttons, inputs, menus and links do nothing. Write no app logic."

# 4. Take pictures of the result. The sizes are in tests/cases.mjs and tests/designs.mjs.
node tests/shots.mjs ../trial-menus/index.html ../trial-menus/shots 1280x720,375x812 --dark "--part=#p1,#p2,#p3,#p4"
```

Then open the video at the second in the list, put it next to your pictures, and go through the checks. Leave out check 6, the states that need a click. To use the same skills as in the results above, add `--commit 24a8193` for a case of set 1 (`c1` to `w4`, also for the 52 designs on these pages) or `--commit fac6cf7` for a request of set 2 (like `menus`). Without `--commit`, the builder gets the newest skills.

Give the grading to a person or to an agent that did not build the page.
