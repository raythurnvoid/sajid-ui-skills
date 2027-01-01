# The screens of a full test

26 screens. `tests/overview.mjs` reads this file: the number, the name, the id, the video link and the request. So the page and this list cannot differ. Do not change a request without the user. See [SKILL.md](../SKILL.md).

The id is the name of the pictures. The window is the size in CSS pixels for the picture on a computer. Every page also gets a check at 390 px.

Each builder gets the request and then these two lines:

```text
Build only the requested UI as one standalone offline HTML file with inline CSS. Inline SVG and JavaScript are allowed. Use sample data if needed. No surrounding site or external resources.
Read and use ui-design/SKILL.md in your folder and its relevant local references.
```

## 1. Revenue card

- Id: `revenue`
- Sajid’s design: [6:47](https://www.youtube.com/watch?v=FAGDMbL5SHQ&t=407s)
- Window: 1200 × 675, dark mode

```text
Design a mockup of a revenue card for my app, Acme Analytics, in dark mode. Our brand colors are black, white and gray. It’s for November 2026. Revenue is $48,250, up 12.4% from last month. MRR is $4,100, churn is 1.2% and LTV is $980. It was updated 2 hours ago. The card opens the report’s detail page. That’s the main thing people should do here, and the button says “View report”. This card should catch the eye when someone opens the app.
```

## 2. Monthly bills

- Id: `bills`
- Sajid’s design: [3:19](https://www.youtube.com/watch?v=3OxMNHG4usM&t=199s)
- Window: 800 × 960, dark mode

```text
Build the recurring bills screen for my budgeting app in dark mode. Keep it black and gray, with magenta as our only brand color. The top row has the title, a button to add a bill, and the search with a filter. Adding a bill is the main action, so keep the search quiet next to it. Below that comes the summary for December, with what I still owe at the left, a donut chart in the middle and what I’ve paid at the right. Then come the bills. Show what happens when I search for ‘gym’ and nothing matches.
Paid: rent $980 on Dec 1, internet $45 on Dec 5, phone $32 on Dec 8, video streaming $16 on Dec 10.
Still to pay: electricity $76 on Dec 22, car insurance $118 on Dec 27, music $11 on Dec 29.
```

## 3. Weekly website report

- Id: `week`
- Sajid’s design: [7:01](https://www.youtube.com/watch?v=H0hhK4wP7pU&t=421s)
- Window: 1440 × 810, dark mode

```text
Show me how my site did this week compared with last week in dark mode. I want only four summary cards, one each for visitors, page views, bounce rate and average visit duration. Nothing else on the page. We had 9,240 visitors this week and 8,250 last week, 31,590 page views after 27,000, a bounce rate of 41% after 44%, and an average visit of 2 min 36 s after 2 min 48 s. Show this week’s value on each card. Under it, show only the percentage change followed by ‘vs last week’. Use last week’s values only to calculate the change. Don’t display them. Use relative percentages for all four metrics, including bounce rate and visit duration.
```

## 4. Price plans

- Id: `plans`
- Sajid’s design: [8:18](https://www.youtube.com/watch?v=FAGDMbL5SHQ&t=498s)
- Window: 1280 × 900, dark mode

```text
Build three promotional pricing cards for our deployment tool in dark mode, on a neutral dark background. Nothing else on the page. Our brand color is blue. The plans are Junior, Mid-level and Senior, and we recommend Senior. Use exactly this copy. The payment term stands below the button. The features are rows that people can expand. Show them all closed.

Junior
Works on your machine
$69
Button: Select
Payment term: One payment
Features:
Unlimited deploys
Preview link for every branch

Mid-level
Reads the docs, sometimes. Has opinions about tabs. Still googles how to center a div, and will deny it in the standup.
$99
Button: Select
Payment term: One payment
Features:
Unlimited deploys
Preview link for every branch
One-click rollback
Custom domains

Senior
For when prod is your problem now
$9 /month
Button: Select
Payment term: Paid yearly
Features:
Unlimited deploys
Preview link for every branch
One-click rollback
Custom domains
Deploys on Fridays
Someone else to blame
```

## 5. Business dashboard

- Id: `dashboard`
- Sajid’s design: [11:10](https://www.youtube.com/watch?v=9-oefwZ6Z74&t=670s)
- Window: 1600 × 900, dark mode

```text
Build the home page of my business app, Grow, in dark mode. Use a light periwinkle blue as the only accent color, and keep everything else neutral black and gray. At the top I want an overview with my account balance ($1,633,782.48), how many deals are upcoming (6), open (58) and closed (69), a chart of my activity for the last 24 days, and how much of my 1,000 limit I used in the last 28 days (394) and the last 3 months (143). The activity chart is the main thing in the overview. Below the overview, show my full transaction history in a table over the full width of the main content. It has thousands of records, newest first, and seven columns: ID, date, payee or sender, description, status, amount and balance. I scroll down the page to see every row of the current page, and the pagination is right below the last row. I don’t want a short list at the side. I also need search, an export to Excel, and links to Reports, Analytics, Community, Billing, Coupons and Settings.
```

## 6. Shoe shop page

- Id: `shoes`
- Sajid’s design: [10:00](https://www.youtube.com/watch?v=9zt__YPULm8&t=600s)
- Window: 1920 × 1080, dark mode

```text
Build a dark mode product page for my shoe shop, Shooz. The shoe is the Allen Edmonds Plain Toe Oxford for $110, rated 4 stars with 503 ratings. It has four photos, comes in black, gray and red, and in sizes 6 to 9 with half sizes. Delivery to Los Angeles 90001 arrives Mon, Jan 06. People can buy it now or add it to the cart, and read the product details. Keep the shop’s links to Men, Women and Kids, search and login. Use placeholders for the photos.
On a computer, the gallery at the left stays in place: one large view of the chosen photo and the four small photos. Nothing stands below the gallery. Only the product panel at the right scrolls, so all product information, choices and buttons are there. The product details come below the buy buttons. They start with an image of their own, also a placeholder. More content follows below that image. I have not decided it yet, so show it as plain placeholder blocks without text, and do not make up facts about the shoe. On a phone everything stacks and scrolls normally.
Buy now is the one button that must stand out, in yellow. Other filled buttons, such as Add to cart, are white.
```

## 7. Blog start page

- Id: `blog`
- Sajid’s design: [8:30](https://www.youtube.com/watch?v=FAGDMbL5SHQ&t=510s)
- Window: 1600 × 900, dark mode

```text
Build the blog page of my developer platform, Nova, in dark mode. The menu has Product, Docs, Changelog and Pricing, plus log in and sign up. There are four articles. “How we built multi-region support for Nova” by Maya and Theo, Nov 4, Craft, 8 min read. “Rethinking the startup MVP: What if it just worked” by Priya, Oct 29, Practices for product building, 12 min read. “A design reset (part I of 69)” by Sam, Oct 21, Craft, 6 min read. “Why we stopped asking people to invert a binary tree” by the Hiring team, Oct 14, Company building, 5 min read. Use placeholders for the pictures. Give the blog the feel of a project portfolio. On desktop, use a masonry-style grid with three columns and two rows. Put the newest article in the left column, one column wide and two rows tall. Put the next two articles side by side at the top right, with the middle card wider than the far-right one. Below those two, place one medium-sized, horizontal card spanning both right columns. Let the tall card’s image give it a slight lead. Keep all four headlines easy to read and similar in size. Skip the full-width hero. On a phone the cards stack normally, newest first.
```

## 8. Credit left card

- Id: `credit`
- Sajid’s design: [7:52](https://www.youtube.com/watch?v=wcZ6jSlZqDc&t=472s)
- Window: 478 × 480, light mode

```text
Make a light mode card titled “Billing Account”. The second line says “Credit limit: $10,000”. A small chip with “PRO” shows my plan. Our logo is at the top right: a simple yellow lightning bolt in a black circle. Draw it yourself. I want to see at a glance how much credit I have left: $3,847 remaining of $10,000, with a bar that shows what remains. Nothing else on the card.
```

## 9. Doctor’s appointment card

- Id: `appointment`
- Sajid’s design: [8:33](https://www.youtube.com/watch?v=OCgt_ESKHk4&t=513s)
- Window: 458 × 420, dark mode

```text
Make a dark mode card for my doctor’s appointment. I’m seeing Dr. Sins in Cardiology at Cleveland Clinic, Room 304, on Jul 25 at 3:30 PM. I need to bring my previous ECG reports.
```

## 10. Package tracking card

- Id: `package`
- Sajid’s design: [8:38](https://www.youtube.com/watch?v=OCgt_ESKHk4&t=518s)
- Window: 497 × 420, dark mode

```text
Make a dark mode card that shows where my package is. It’s a pair of Nike Air Max, order 3972467, and it’s out for delivery. It left the Ohio warehouse and gets to my home by 8:00 PM. Johnny delivers it by bike.
```

## 11. Boarding pass

- Id: `boarding`
- Sajid’s design: [8:22](https://www.youtube.com/watch?v=OCgt_ESKHk4&t=502s)
- Window: 549 × 660, dark mode

```text
Make a dark mode boarding pass for Morgan Arthur flying from SIN to MXP. I need the airline, flight number, terminal, gate, seat, booking reference, boarding time and whether the flight is on time.
```

## 12. Music playlist

- Id: `playlist`
- Sajid’s design: [8:54](https://www.youtube.com/watch?v=DBJoepxxQdg&t=534s)
- Window: 1371 × 771, dark mode

```text
Build this week’s playlist for my online record library in dark mode. We call it this week’s crate and Mara Okafor picked it. Every track is lossless 24/96.
Slow Static, Otis Vega, ambient, 3:07
Blue Hour, Mara Linden, downtempo, 3:34
Neon Pressing, Cassette Club, synth, 2:48
Green Room, Tidewell, dub, 3:23
Paper Sleeves, The Analogues, folk, 3:49
Midnight Press, Vela Cruz, house, 3:15
Warm Fold, Isaac Ren, soul, 2:56
Dust & Grooves, Kaya Mbeki, jazz, 4:01
```

## 13. Customer review

- Id: `review`
- Sajid’s design: [0:29](https://www.youtube.com/watch?v=qyomWr_C_jA&t=29s)
- Window: 1280 × 720, dark mode

```text
Build the customer review part of the website for my cat shop, CatPal, in dark mode. The review says “CatPal is pawsome! It makes buying catnip and treats super easy. No more needing my human’s help. Just a few taps, and it’s done!” and it’s from The Cutest Cat. Use a placeholder for the cat’s photo. This review should stand out. People scroll down the page and it should catch their eye. Our brand color is blue.
```

## 14. Travel start page

- Id: `travel`
- Sajid’s design: [15:05](https://www.youtube.com/watch?v=NJGLR5gl6m4&t=905s)
- Window: 1396 × 785, light mode

```text
Build the home page for my travel site in light mode. It says “Let’s plan your next adventure” with a short introduction, a photo of a hiker in the mountains and a way to start planning a trip. Below that, show our four top destinations with a short text for each. Use placeholders for the photos.
```

## 15. Flight list

- Id: `flights`
- Sajid’s design: [7:07](https://www.youtube.com/watch?v=FAGDMbL5SHQ&t=427s)
- Window: 925 × 560, dark mode

```text
Show me these flights in dark mode so I can find the cheapest one.
6:00 AM - 8:10 AM, Southwest, 2 hr 10 min, $189
9:15 AM - 11:25 AM, Delta, 2 hr 10 min, $214
11:00 AM - 1:15 PM, JetBlue, 2 hr 15 min, $248
1:30 PM - 3:40 PM, Southwest, 2 hr 10 min, $197
2:30 PM - 4:40 PM, Spirit, 2 hr 10 min, $179
5:45 PM - 8:00 PM, Delta, 2 hr 15 min, $302
7:20 PM - 9:30 PM, JetBlue, 2 hr 10 min, $225
9:50 PM - 12:05 AM, Southwest, 2 hr 15 min, $189
```

## 16. Task manager

- Id: `tasks`
- Sajid’s design: [1:34](https://www.youtube.com/watch?v=LoWnyGLot9M&t=94s). Sajid shows it as a beginner’s app after some corrections, not as a finished design.
- Window: 637 × 692, light mode

```text
Build a light mode task manager. Let me add tasks, see all tasks or just Work, Personal or Shopping, and mark them complete. Show what each task involves, when it’s due and its priority.
```

## 17. AI model settings

- Id: `model`
- Sajid’s design: [9:46](https://www.youtube.com/watch?v=-O1ds-kPUZg&t=586s)
- Window: 736 × 760, dark mode

```text
Make a dark mode settings section where I can choose a model and manage connections. Safe & Stable is selected, with Fastest and Experimental also available. Drive and Email are connected. Let me connect GitHub.
```

## 18. AI fine-tuning panel

- Id: `tuning`
- Sajid’s design: [8:46](https://www.youtube.com/watch?v=-O1ds-kPUZg&t=526s)
- Window: 395 × 560, dark mode

```text
Build a dark mode panel for fine-tuning my AI model. I can choose the training data (All), the number of examples (67), the content filter (Strict), whether to save chats (Yes) and the voice (Casual), turn web access on or off, and set creativity from 0 to 100, now at 53. I also need to reset the defaults or apply my changes.
```

## 19. Account settings

- Id: `account`
- Sajid’s design: [7:04](https://www.youtube.com/watch?v=41IMbwQR-dc&t=424s). Sajid shows it as an example of tabs. It is not his own design.
- Window: 465 × 660, dark mode

```text
Build a dark mode settings form where I can switch between Account and Password. Start on Account and let me edit my name (Pedro Duarte) and username (@peduarte) and save changes.
```

## 20. Font size setting

- Id: `fontsize`
- Sajid’s design: [8:39](https://www.youtube.com/watch?v=qyomWr_C_jA&t=519s)
- Window: 811 × 420, dark mode

```text
Build a dark mode setting where I can pick a font size. Small is 16 pixels for smartphones, Medium is 18 for laptops, Large is 20 for desktops and Extreme is 24 for 4K screens. Medium is selected. Add a link to learn more.
```

## 21. Payment failed message

- Id: `payment`
- Sajid’s design: [0:31](https://www.youtube.com/watch?v=vvPklRN0Tco&t=31s). Sajid shows it to explain colors. Its sizes and buttons are only a sketch.
- Window: 560 × 420, dark mode

```text
Build the message people see when their payment fails, in dark mode. Their account will be terminated within 48 hours. They can try again or cancel.
```

## 22. Website menu

- Id: `nav`
- Sajid’s design: [4:00](https://www.youtube.com/watch?v=hZh-CiPt91w&t=240s)
- Window: 817 × 200, dark mode

```text
Build just the navigation for my website in dark mode. It has Home, About and Services. As I move the mouse across it, make it clear which link I’m pointing at.
```

## 23. Top of a website

- Id: `ratio`
- Sajid’s design: [5:44](https://www.youtube.com/watch?v=DBJoepxxQdg&t=344s)
- Window: 1360 × 771, light mode

```text
Build the opening section for Ratio in light mode. It generates a spacing scale from one base size. Let visitors change the base, see the steps and how the spacing changes in a sample plan, start free or read the docs.
```

## 24. Four colors website

- Id: `colors`
- Sajid’s design: [0:58](https://www.youtube.com/watch?v=AmY3db_Qs94&t=58s)
- Window: 1280 × 720, light mode

```text
Build my one-page website “You need 4 colors” in light mode. It explains the idea: two colors for text and background, one accent for important things and an optional extra color. People can try other colors on the page with a hue slider or by typing a number, now 141. Show the CSS for light and dark mode and let them copy it. Add a link to how it works and a switch to dark mode.
```

## 25. Color tool

- Id: `palette`
- Sajid’s design: [7:28](https://www.youtube.com/watch?v=vvPklRN0Tco&t=448s)
- Window: 1312 × 745, light mode

```text
Build UI Colors, my tool for picking the colors of an app, in light mode. One slider goes from neutral to vivid and one from warmer to cooler, and the colors change as I move them. Show 3 colors for backgrounds, 2 for text, 3 for borders, 2 for actions and 4 for alerts. Give four short tips: contrast, gradients, highlights and shadows. I also need to see the code, preview the alerts and switch to dark mode.
```

## 26. Last part of a website

- Id: `footer`
- Sajid’s design: [11:12](https://www.youtube.com/watch?v=-uyI0TjhXdk&t=672s)
- Window: 1500 × 850, light mode

```text
Build the last part of the home page for my web agency, Almost…, in light mode. We don’t take ourselves too seriously. Ask people to hire us, then end with the footer. It says we build websites that load in under a minute, links to our GitHub, LinkedIn, X and YouTube, and gives our address (3 Way, 69th Street, Somewhere), phone (123-456-7890) and email (bye@almost.dev).
```

## Older requests

The user changed these six requests for V31. Use them only to read old results. `tests/overview.mjs` takes the request from here for the overview of V30. When a request changes again, put its old text at the top of this list, with the last version that used it.

### `week`, until V30

```text
Show me how my site did this week compared with last week in dark mode. I want only four summary cards, one each for visitors, page views, bounce rate and average visit duration. Nothing else on the page. We had 9,240 visitors this week and 8,250 last week, 31,590 page views after 27,000, a bounce rate of 41% after 44%, and an average visit of 2 min 36 s after 2 min 48 s.
```

### `plans`, until V30

```text
Build the pricing section for our deployment tool in dark mode, on a neutral dark background. Our brand color is blue. We offer Junior, Mid-level and Senior plans, and we recommend Senior. The prices are per month for a whole team, and people can cancel any time.
Junior is $12, with 3 projects, 300 build minutes a month and logs for 7 days.
Mid-level is $39, with 15 projects, 2,000 build minutes a month and logs for 30 days.
Senior is $89, with 60 projects, 10,000 build minutes a month and logs for 1 year.
On every plan, an extra build minute costs $0.02.
Every plan has the build cache, encrypted secrets and email support. Mid-level and Senior also have gradual releases and release approval. Only Senior has single sign-on, the audit log and phone support.
Customers often ask what some of these mean, so we want to explain them:
Build cache: We keep the packages from your last build. The next build only downloads what changed, so it starts sooner.
Encrypted secrets: We encrypt your keys and passwords before we store them. Your team sees their names, but only your running app can read the values.
Gradual releases: A new version goes to 5% of your visitors first. If errors go up, everyone gets the old version back.
Release approval: A second person has to say yes before a version goes live. You choose which projects need it.
Single sign-on: Your team signs in with the company account. When someone leaves the company, they lose access here too.
Audit log: You see who changed a setting or released a version, and when. You can export the list for an inspection.
```

### `dashboard`, until V30

```text
Build the home page of my business app, Grow, in dark mode. Show my account balance ($1,633,782.48), how many deals are upcoming (6), open (58) and closed (69), a chart of my activity for the last 24 days, how much of my 1,000 limit I used in the last 28 days (394) and the last 3 months (143), and my latest transactions. I also need search, an export to Excel, and links to Reports, Analytics, Community, Billing, Coupons and Settings.
```

### `shoes`, until V30

```text
Build a dark mode product page for my shoe shop, Shooz. The shoe is the Allen Edmonds Plain Toe Oxford for $110, rated 4 stars with 503 ratings. It has four photos, comes in black, gray and red, and in sizes 6 to 9 with half sizes. Delivery to Los Angeles 90001 arrives Mon, Jan 06. People can buy it now or add it to the cart, and read the product details. Keep the shop’s links to Men, Women and Kids, search and login. Use placeholders for the photos.
```

### `blog`, until V30

```text
Build the blog page of my developer platform, Nova, in dark mode. The menu has Product, Docs, Changelog and Pricing, plus log in and sign up. There are four articles. “How we built multi-region support for Nova” by Maya and Theo, Nov 4, Craft, 8 min read. “Rethinking the startup MVP: What if it just worked” by Priya, Oct 29, Practices for product building, 12 min read. “A design reset (part I of 69)” by Sam, Oct 21, Craft, 6 min read. “Why we stopped asking people to invert a binary tree” by the Hiring team, Oct 14, Company building, 5 min read. Use placeholders for the pictures. People don’t know where to start reading, so something should catch their eye.
```

### `credit`, until V30

```text
Make a light mode billing account card for my Pro plan. I want to see at a glance how much credit I have left. I have $3,847 remaining out of a $10,000 limit.
```

## Screens that are out

- Two slides, "How the work is split" and "A rule from a lesson": they are not user interfaces.
- Stop button of a 3D printer, bottles from used plastic, home energy, rent, playground roof, empty first screen and rental cars: we invented them. Sajid shows no such screen.
- Requests from before V30 for the revenue card, bills, weekly report, plans and customer review: later requests replaced them.
