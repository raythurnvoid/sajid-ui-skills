<!-- Made by tests/overview.mjs from data.mjs. Change the text there. -->

# We changed our design text. Are the pages better?

**Some are. Two screens got better, and eleven stayed about the same. On two screens some new pages are worse than the older page. One screen has no older page.**

A skill is a text that tells an AI how to design. We gave an AI the same request with an older text and with our new text. Then we compared the pages.

The new text is V28. Sajid makes videos about UI design, and our text follows the tips in them. So we also check how close a page is to the design in the video.

- **Claude Opus 5.6:** The AI model that built every page here. It also gave the scores. It is made by Anthropic.
- **V20 to V28:** Versions of our text. They are not AI models. A higher number is newer.
- **GPT-6.3 Astra:** A different AI model, made by OpenAI. It did not build, test or score anything for V28. It built some pages in older tests that are not shown here.

## The clearest change: a revenue card

Same request, same AI. Only the text is different.

| Before: text V27 | After: text V28 |
|---|---|
| <img src="pictures/revenue-older.webp" width="400" alt="Before: text V27"> | <img src="pictures/revenue.webp" width="400" alt="After: text V28"> |

- A line shows how the revenue developed. Its data is made up, and the AI said so.
- The number is larger: 56px instead of 36px.
- “View report” opens a report page. Before, it opened an almost empty page.

We built this card twice with V28. The second card has all three changes too. <a href="https://youtu.be/FAGDMbL5SHQ?t=407">See Sajid’s own card in the video at 6:47</a>.

<details>
<summary>The request</summary>

> Design a mockup of a revenue card for my app, Acme Analytics, in dark mode. Our brand colors are black, white and gray. It’s for November 2026. Revenue is $48,250, up 12.4% from last month. MRR is $4,100, churn is 1.2% and LTV is $980. It was updated 2 hours ago. The card opens the report’s detail page. That’s the main thing people should do here, and the button says “View report”. This card should catch the eye when someone opens the app.

</details>

## New rules in the text

- Fill the main button with a strong color, so people see the next step.
- Give a button that only clears, cancels or goes back a plain style.
- Show the progress of an important number with a small line or bar.
- In a mockup (a page that only shows a design), let the main button open something, and say which data is made up.

## What is still weak

- **Monthly bills:** Two of three V28 pages are further from Sajid’s design than our old V20 page. V27 is about as far, so this problem is not new. We accepted V28 here only narrowly.
- **Weekly website report:** One of two V28 pages has a large chart that nobody asked for. The other one is as good as the older page.
- **Recycled bottle page:** This page is not shown here, because we did not build it with V28. With V27, a colored strip took the attention from the message.
- **Mostly one try:** For 13 of the 16 screens the AI made only one page with the final V28. One good page can be luck.
- **Not all screens:** Our main test set has 24 requests. We used 10 of them, and 6 others. So 14 are not tested with V28.

## The 16 screens

**2 better · 2 partly worse · 1 without an older page · 11 about the same**

A screen is one request. Each picture is the first page that the AI made for it with the final V28, and the sentence describes this page. Open a line under a picture to see the older page.

<table>
<tr>
<td width="50%" valign="top">

<img src="pictures/revenue.webp" width="400" alt="Revenue card, built with V28">

<b>Revenue card</b><br><i>Better.</i> A line, a larger number and a button that opens a report.

<details>
<summary>Older page, request, scores</summary>

<p><b>Text version V27, built by Claude Opus 5.6</b><br><img src="pictures/revenue-older.webp" width="400" alt="Revenue card. Text version V27, built by Claude Opus 5.6"></p>
<p><b>V28, second build</b><br><img src="pictures/revenue-build-2.webp" width="400" alt="Revenue card. V28, second build"></p>
<p><b>V28, first build, on a phone</b><br><img src="pictures/revenue-phone.webp" width="200" alt="Revenue card. V28, first build, on a phone"></p>
<p><b>Request</b><br>Design a mockup of a revenue card for my app, Acme Analytics, in dark mode. Our brand colors are black, white and gray. It’s for November 2026. Revenue is $48,250, up 12.4% from last month. MRR is $4,100, churn is 1.2% and LTV is $980. It was updated 2 hours ago. The card opens the report’s detail page. That’s the main thing people should do here, and the button says “View report”. This card should catch the eye when someone opens the app.</p>
<p><b>Scores</b><br>Points show the distance from Sajid’s design: 0 is best, 21 is worst. For checks, 9 of 9 is best.<br>V27, two pages: 9 and 9 points, 7 of 9 checks each<br>V28, two pages: 6 and 4 points, 9 of 9 checks each</p>
<p><b>Good to know</b><br>The months before November are made-up data, and the AI said so.<br>Still different from Sajid’s card: it has no thin lines between the parts, and the three small numbers are smaller.</p>
<p><a href="https://youtu.be/FAGDMbL5SHQ?t=407">Sajid’s design in the video at 6:47</a></p>

</details>

</td>
<td width="50%" valign="top">

<img src="pictures/energy.webp" width="400" alt="Home energy card, built with V28">

<b>Home energy card</b><br><i>Better.</i> A small line for eight weeks, and “See ideas” opens a page with ideas.

<details>
<summary>Older page, request, scores</summary>

<p><b>Text version V27, built by Claude Opus 5.6</b><br><img src="pictures/energy-older.webp" width="400" alt="Home energy card. Text version V27, built by Claude Opus 5.6"></p>
<p><b>V28 on a phone</b><br><img src="pictures/energy-phone.webp" width="200" alt="Home energy card. V28 on a phone"></p>
<p><b>Request</b><br>Design a mockup of a card for the start screen of my home energy app, Wattly, in light mode. Our brand color is green. It’s for the week of Dec 14 to 20. The home used 84 kWh, 9% less than the week before. That cost €25.20, it was 12 kWh a day on average, and the rooms were at 20.5 °C. The card leads to a page with ideas for using less. We want people to open it, and the button says “See ideas”.</p>
<p><b>Scores</b><br>For checks, 9 of 9 is best.<br>V27: 7 of 9 checks<br>V28: 9 of 9 checks</p>
<p><b>Good to know</b><br>The V27 card has no line, and its button opens an almost empty page.<br>The eight weeks are made-up data.</p>

</details>

</td>
</tr>
<tr>
<td width="50%" valign="top">

<img src="pictures/bills.webp" width="400" alt="Monthly bills, built with V28">

<b>Monthly bills</b><br><i>Partly worse.</i> The search is under the card. In Sajid’s design and on the older page it is at the top.

<details>
<summary>Older page, request, scores</summary>

<p><b>Text version V20, built by Claude Opus 5.6</b><br><img src="pictures/bills-older.webp" width="400" alt="Monthly bills. Text version V20, built by Claude Opus 5.6"></p>
<p><b>V28, second build</b><br><img src="pictures/bills-build-2.webp" width="400" alt="Monthly bills. V28, second build"></p>
<p><b>V28, third build</b><br><img src="pictures/bills-build-3.webp" width="400" alt="Monthly bills. V28, third build"></p>
<p><b>V28, first build, on a phone</b><br><img src="pictures/bills-phone.webp" width="200" alt="Monthly bills. V28, first build, on a phone"></p>
<p><b>Request</b><br>Build the recurring bills screen for my budgeting app in dark mode. I need to add, search and filter bills and see a donut chart of what I’ve paid and what I still owe. Show what happens when I search for ‘gym’ and nothing matches.</p>
<p><b>Scores</b><br>Points show the distance from Sajid’s design: 0 is best, 21 is worst.<br>V20: 4 points, then 7<br>V20, built again for this test: 6 points, then 9<br>V27, built for this test: 10 points, then 11<br>V28, first build: 7 points, then 11<br>V28, second build: 10 points, then 12<br>V28, third build: 9 points, scored once</p>
<p><b>Good to know</b><br>We scored these pages two times. The first two V28 pages were more than 3 points further than the V20 page at least once. The third was built later and is 2 points further.<br>Before that, the V20 page also got 6 and 4 points.<br>The amounts are made-up data.<br>A new button style works: “Clear search” is plain on all three V28 pages.<br>For the V20 page we did not ask the AI to look at its own page and fix it. So this comparison is not fully equal.</p>
<p><a href="https://youtu.be/3OxMNHG4usM?t=199">Sajid’s design in the video at 3:19</a></p>

</details>

</td>
<td width="50%" valign="top">

<img src="pictures/week.webp" width="400" alt="Weekly website report, built with V28">

<b>Weekly website report</b><br><i>Partly worse.</i> This page has a large chart that nobody asked for. The second page does not.

<details>
<summary>Older page, request, scores</summary>

<p><b>Text version V24, built by Claude Opus 5.6</b><br><img src="pictures/week-older.webp" width="400" alt="Weekly website report. Text version V24, built by Claude Opus 5.6"></p>
<p><b>V28, second build</b><br><img src="pictures/week-build-2.webp" width="400" alt="Weekly website report. V28, second build"></p>
<p><b>V28, first build, on a phone</b><br><img src="pictures/week-phone.webp" width="200" alt="Weekly website report. V28, first build, on a phone"></p>
<p><b>Request</b><br>Show me how my site did this week compared with last week. Visitors and page views went up, but bounce rate and average visit duration both went down. Use dark mode.</p>
<p><b>Scores</b><br>Points show the distance from Sajid’s design: 0 is best, 21 is worst.<br>V24: 4 points<br>V28, two pages: 8 and 4 points</p>
<p><b>Good to know</b><br>All numbers on the page are made-up data. The request gives none.</p>
<p><a href="https://youtu.be/H0hhK4wP7pU?t=421">Sajid’s design in the video at 7:01</a></p>

</details>

</td>
</tr>
<tr>
<td width="50%" valign="top">

<img src="pictures/first-screen.webp" width="400" alt="Empty first screen, built with V28">

<b>Empty first screen</b><br><i>No older page.</i> One clear button. It opens a form to add the first thing.

<details>
<summary>Request and scores</summary>

<p><b>V28 on a phone</b><br><img src="pictures/first-screen-phone.webp" width="200" alt="Empty first screen. V28 on a phone"></p>
<p><b>Request</b><br>Design a mockup of the start screen of my app Lendly, in light mode. People use it to remember what they lent to friends. Our brand color is purple. Someone opens the app for the first time, so there is nothing in it yet. They should add the first thing they lent, and the button says “Add a thing”. They can also look at an example list first.</p>
<p><b>Scores</b><br>For checks, 9 of 9 is best.<br>V28: 9 of 9 checks</p>

</details>

</td>
<td width="50%" valign="top">

<img src="pictures/rent.webp" width="400" alt="Rent payment card, built with V28">

<b>Rent payment card</b><br><i>About the same.</i> One button pays at once. The due date is far from the amount.

<details>
<summary>Older page, request, scores</summary>

<p><b>Text version V27, built by Claude Opus 5.6</b><br><img src="pictures/rent-older.webp" width="400" alt="Rent payment card. Text version V27, built by Claude Opus 5.6"></p>
<p><b>V28 on a phone</b><br><img src="pictures/rent-phone.webp" width="200" alt="Rent payment card. V28 on a phone"></p>
<p><b>Request</b><br>Design a mockup of a card for my app for tenants, Homely, in dark mode. Our brand color is orange. The rent for January is $1,240 and it’s due on Jan 3. It goes to Linden Property, from the checking account ending in 4471. The tenant pays it right from this card, and the button says “Pay rent”.</p>
<p><b>Scores</b><br>For checks, 9 of 9 is best.<br>V27: 9 of 9 checks<br>V28: 8 of 9 checks</p>
<p><b>Good to know</b><br>The missing check: the due date is not close to the amount.<br>The scorer first counted 7 checks for V28, because its test picture was taken too early and still said “Paying…”. After one second the card says “Payment sent”. So we count 8.</p>

</details>

</td>
</tr>
<tr>
<td width="50%" valign="top">

<img src="pictures/roof.webp" width="400" alt="Donation card, built with V28">

<b>Donation card</b><br><i>About the same.</i> The roof fills up to show the money so far, as on the older page.

<details>
<summary>Older page, request, scores</summary>

<p><b>Text version V27, built by Claude Opus 5.6</b><br><img src="pictures/roof-older.webp" width="400" alt="Donation card. Text version V27, built by Claude Opus 5.6"></p>
<p><b>V28 on a phone</b><br><img src="pictures/roof-phone.webp" width="200" alt="Donation card. V28 on a phone"></p>
<p><b>Request</b><br>Design a mockup of a card for our village’s website, in light mode. Our color is dark blue. We’re collecting €60,000 for a roof over the playground. So far 312 people gave €41,400, and there are 18 days left. People can give money right from this card, and the button says “Donate”.</p>
<p><b>Scores</b><br>For checks, 9 of 9 is best.<br>V27: 9 of 9 checks<br>V28: 9 of 9 checks</p>

</details>

</td>
<td width="50%" valign="top">

<img src="pictures/plans.webp" width="400" alt="Price plans, built with V28">

<b>Price plans</b><br><i>About the same.</i> The recommended plan is first. The orange glow is strong.

<details>
<summary>Older page, request, scores</summary>

<p><b>Text version V20, built by Claude Opus 5.6</b><br><img src="pictures/plans-older.webp" width="400" alt="Price plans. Text version V20, built by Claude Opus 5.6"></p>
<p><b>V28 on a phone</b><br><img src="pictures/plans-phone.webp" width="200" alt="Price plans. V28 on a phone"></p>
<p><b>Request</b><br>Build a pricing section for our deployment tool in dark mode. We offer Junior, Mid-level and Senior plans, and we recommend Senior.</p>
<p><b>Scores</b><br>Points show the distance from Sajid’s design: 0 is best, 21 is worst.<br>V20: 6 points<br>V28: 8 points</p>
<p><b>Good to know</b><br>The prices and the features are made-up data.<br>For the V20 page we did not ask the AI to look at its own page and fix it. So this comparison is not fully equal.</p>
<p><a href="https://youtu.be/FAGDMbL5SHQ?t=498">Sajid’s design in the video at 8:18</a></p>

</details>

</td>
</tr>
<tr>
<td width="50%" valign="top">

<img src="pictures/credit.webp" width="400" alt="Credit left card, built with V28">

<b>Credit left card</b><br><i>About the same.</i> The money left and a bar. Nothing extra.

<details>
<summary>Older page, request, scores</summary>

<p><b>Text version V20, built by Claude Opus 5.6</b><br><img src="pictures/credit-older.webp" width="400" alt="Credit left card. Text version V20, built by Claude Opus 5.6"></p>
<p><b>V28 on a phone</b><br><img src="pictures/credit-phone.webp" width="200" alt="Credit left card. V28 on a phone"></p>
<p><b>Request</b><br>Make a light mode billing account card for my Pro plan. I want to see at a glance how much credit I have left. I have $3,847 remaining out of a $10,000 limit.</p>
<p><b>Scores</b><br>Points show the distance from Sajid’s design: 0 is best, 21 is worst.<br>V20: 8 points<br>V28: 8 points</p>
<p><b>Good to know</b><br>For the V20 page we did not ask the AI to look at its own page and fix it. So this comparison is not fully equal.</p>
<p><a href="https://youtu.be/wcZ6jSlZqDc?t=472">Sajid’s design in the video at 7:52</a></p>

</details>

</td>
<td width="50%" valign="top">

<img src="pictures/appointment.webp" width="400" alt="Doctor’s appointment card, built with V28">

<b>Doctor’s appointment card</b><br><i>About the same.</i> The doctor and the time are at the top.

<details>
<summary>Older page, request, scores</summary>

<p><b>Text version V20, built by Claude Opus 5.6</b><br><img src="pictures/appointment-older.webp" width="400" alt="Doctor’s appointment card. Text version V20, built by Claude Opus 5.6"></p>
<p><b>V28 on a phone</b><br><img src="pictures/appointment-phone.webp" width="200" alt="Doctor’s appointment card. V28 on a phone"></p>
<p><b>Request</b><br>Make a dark mode card for my doctor’s appointment. I’m seeing Dr. Sins in Cardiology at Cleveland Clinic, Room 304, on Jul 25 at 3:30 PM. I need to bring my previous ECG reports.</p>
<p><b>Scores</b><br>Points show the distance from Sajid’s design: 0 is best, 21 is worst.<br>V20: 6 points<br>V28: 7 points</p>
<p><b>Good to know</b><br>For the V20 page we did not ask the AI to look at its own page and fix it. So this comparison is not fully equal.</p>
<p><a href="https://youtu.be/OCgt_ESKHk4?t=513">Sajid’s design in the video at 8:33</a></p>

</details>

</td>
</tr>
<tr>
<td width="50%" valign="top">

<img src="pictures/dashboard.webp" width="400" alt="Business dashboard, built with V28">

<b>Business dashboard</b><br><i>About the same.</i> One large chart. Search, links and the Excel export work.

<details>
<summary>Older page, request, scores</summary>

<p><b>Text version V25, built by Claude Opus 5.6</b><br><img src="pictures/dashboard-older.webp" width="400" alt="Business dashboard. Text version V25, built by Claude Opus 5.6"></p>
<p><b>V28 on a phone</b><br><img src="pictures/dashboard-phone.webp" width="200" alt="Business dashboard. V28 on a phone"></p>
<p><b>Request</b><br>Build the home page of my business app, Grow, in dark mode. Show my account balance ($1,633,782.48), how many deals are upcoming (6), open (58) and closed (69), a chart of my activity for the last 24 days, how much of my 1,000 limit I used in the last 28 days (394) and the last 3 months (143), and my latest transactions. I also need search, an export to Excel, and links to Reports, Analytics, Community, Billing, Coupons and Settings.</p>
<p><b>Scores</b><br>Points show the distance from Sajid’s design: 0 is best, 21 is worst.<br>V23: 8 points<br>V25: 9 points<br>V27, built for this test: 8 points<br>V28: 9 points</p>
<p><b>Good to know</b><br>The chart and the transactions are made-up data.<br>The V23 page had slightly older instructions for the test.</p>
<p><a href="https://youtu.be/9-oefwZ6Z74?t=670">Sajid’s design in the video at 11:10</a></p>

</details>

</td>
<td width="50%" valign="top">

<img src="pictures/shoes.webp" width="400" alt="Shoe shop page, built with V28">

<b>Shoe shop page</b><br><i>About the same.</i> Login, cart and buying work.

<details>
<summary>Older page, request, scores</summary>

<p><b>Text version V27, built by Claude Opus 5.6</b><br><img src="pictures/shoes-older.webp" width="400" alt="Shoe shop page. Text version V27, built by Claude Opus 5.6"></p>
<p><b>V28 on a phone</b><br><img src="pictures/shoes-phone.webp" width="200" alt="Shoe shop page. V28 on a phone"></p>
<p><b>Request</b><br>Build a dark mode product page for my shoe shop, Shooz. The shoe is the Allen Edmonds Plain Toe Oxford for $110, rated 4 stars with 503 ratings. It has four photos, comes in black, gray and red, and in sizes 6 to 9 with half sizes. Delivery to Los Angeles 90001 arrives Mon, Jan 06. People can buy it now or add it to the cart, and read the product details. Keep the shop’s links to Men, Women and Kids, search and login. Use placeholders for the photos.</p>
<p><b>Scores</b><br>Points show the distance from Sajid’s design: 0 is best, 21 is worst.<br>V23: 6 points<br>V27: 6 points<br>V28: 6 points</p>
<p><b>Good to know</b><br>It is a demo. Nobody pays, and every login works.</p>
<p><a href="https://youtu.be/9zt__YPULm8?t=600">Sajid’s design in the video at 10:00</a></p>

</details>

</td>
</tr>
<tr>
<td width="50%" valign="top">

<img src="pictures/playlist.webp" width="400" alt="Music playlist, built with V28">

<b>Music playlist</b><br><i>About the same.</i> Eight songs and one clear play button.

<details>
<summary>Older page, request, scores</summary>

<p><b>Text version V25, built by Claude Opus 5.6</b><br><img src="pictures/playlist-older.webp" width="400" alt="Music playlist. Text version V25, built by Claude Opus 5.6"></p>
<p><b>V28 on a phone</b><br><img src="pictures/playlist-phone.webp" width="200" alt="Music playlist. V28 on a phone"></p>
<p><b>Request</b><br>Build this week’s playlist for my online record library in dark mode. We call it this week’s crate and Mara Okafor picked it. Every track is lossless 24/96.<br>Slow Static, Otis Vega, ambient, 3:07<br>Blue Hour, Mara Linden, downtempo, 3:34<br>Neon Pressing, Cassette Club, synth, 2:48<br>Green Room, Tidewell, dub, 3:23<br>Paper Sleeves, The Analogues, folk, 3:49<br>Midnight Press, Vela Cruz, house, 3:15<br>Warm Fold, Isaac Ren, soul, 2:56<br>Dust &amp; Grooves, Kaya Mbeki, jazz, 4:01</p>
<p><b>Scores</b><br>Points show the distance from Sajid’s design: 0 is best, 21 is worst.<br>V23: 11 points<br>V25: 10 points<br>V28: 10 points</p>
<p><b>Good to know</b><br>There is no sound. A clock runs when a song “plays”.</p>
<p><a href="https://youtu.be/DBJoepxxQdg?t=534">Sajid’s design in the video at 8:54</a></p>

</details>

</td>
<td width="50%" valign="top">

<img src="pictures/package.webp" width="400" alt="Package tracking card, built with V28">

<b>Package tracking card</b><br><i>About the same.</i> A bike shows that the package is on its way.

<details>
<summary>Older page, request, scores</summary>

<p><b>Text version V25, built by Claude Opus 5.6</b><br><img src="pictures/package-older.webp" width="400" alt="Package tracking card. Text version V25, built by Claude Opus 5.6"></p>
<p><b>V28 on a phone</b><br><img src="pictures/package-phone.webp" width="200" alt="Package tracking card. V28 on a phone"></p>
<p><b>Request</b><br>Make a dark mode card that shows where my package is. It’s a pair of Nike Air Max, order 3972467, and it’s out for delivery. It left the Ohio warehouse and gets to my home by 8:00 PM. Johnny delivers it by bike.</p>
<p><b>Scores</b><br>Points show the distance from Sajid’s design: 0 is best, 21 is worst.<br>V23: 10 points<br>V25: 11 points<br>V28: 10 points</p>
<p><a href="https://youtu.be/OCgt_ESKHk4?t=518">Sajid’s design in the video at 8:38</a></p>

</details>

</td>
</tr>
<tr>
<td width="50%" valign="top">

<img src="pictures/review.webp" width="400" alt="Customer review, built with V28">

<b>Customer review</b><br><i>About the same.</i> The large quotation mark catches the eye.

<details>
<summary>Older page, request, scores</summary>

<p><b>Text version V27, built by Claude Opus 5.6</b><br><img src="pictures/review-older.webp" width="400" alt="Customer review. Text version V27, built by Claude Opus 5.6"></p>
<p><b>V28 on a phone</b><br><img src="pictures/review-phone.webp" width="200" alt="Customer review. V28 on a phone"></p>
<p><b>Request</b><br>Build the customer review part of the website for my cat shop, CatPal, in dark mode. The review says “CatPal is pawsome! It makes buying catnip and treats super easy. No more needing my human’s help. Just a few taps, and it’s done!” and it’s from The Cutest Cat. Use a placeholder for the cat’s photo. This review should stand out. People scroll down the page and it should catch their eye. Our brand color is blue.</p>
<p><b>Scores</b><br>Points show the distance from Sajid’s design: 0 is best, 21 is worst.<br>V27: 6 points<br>V28: 8 points</p>
<p><a href="https://youtu.be/qyomWr_C_jA?t=29">Sajid’s design in the video at 0:29</a></p>

</details>

</td>
<td width="50%" valign="top">

<img src="pictures/blog.webp" width="400" alt="Blog start page, built with V28">

<b>Blog start page</b><br><i>About the same.</i> The newest article is the largest one.

<details>
<summary>Older page, request, scores</summary>

<p><b>Text version V27, built by Claude Opus 5.6</b><br><img src="pictures/blog-older.webp" width="400" alt="Blog start page. Text version V27, built by Claude Opus 5.6"></p>
<p><b>V28 on a phone</b><br><img src="pictures/blog-phone.webp" width="200" alt="Blog start page. V28 on a phone"></p>
<p><b>Request</b><br>Build the blog page of my developer platform, Nova, in dark mode. The menu has Product, Docs, Changelog and Pricing, plus log in and sign up. There are four articles. “How we built multi-region support for Nova” by Maya and Theo, Nov 4, Craft, 8 min read. “Rethinking the startup MVP: What if it just worked” by Priya, Oct 29, Practices for product building, 12 min read. “A design reset (part I of 69)” by Sam, Oct 21, Craft, 6 min read. “Why we stopped asking people to invert a binary tree” by the Hiring team, Oct 14, Company building, 5 min read. Use placeholders for the pictures. People don’t know where to start reading, so something should catch their eye.</p>
<p><b>Scores</b><br>Points show the distance from Sajid’s design: 0 is best, 21 is worst.<br>V27: 14 points<br>V27, built again for this test: 14 points<br>V28: 11 points</p>
<p><b>Good to know</b><br>The difference is 3 points. That is inside our normal variation, so we do not call it better.</p>
<p><a href="https://youtu.be/FAGDMbL5SHQ?t=510">Sajid’s design in the video at 8:30</a></p>

</details>

</td>
</tr>
</table>

## Questions

<details>
<summary>Why are there pages from older texts?</summary>

They are there to check that the new text made nothing worse. For most screens we took the newest page that we already had. That is why it can come from V20, V24, V25 or V27. For four new requests we had no page, so we built one with V27. Some scores also show V23.

For the four screens with a V20 page, the comparison is not fully equal. For V20 we did not ask the AI to look at its own page and fix it. Later we did.

Claude Opus 5.6 built all of these older pages too.

</details>

<details>
<summary>Why were some tests repeated?</summary>

There are five different reasons. One build means that the AI makes one page, one time. We started 60 builds in total.

- **Building a screen again:** The same AI makes a different page each time. So we built three screens more than once with the final V28: the revenue card 2 times, the weekly report 2 times and the bills 3 times.
- **Scoring the same page again:** The scorer also varies. During this test, our old V20 bills page got 6, 4, 4 and 7 points. In total 74 pages got 105 scores: 58 built for this test and 16 from before. 27 of them have more than one score.
- **Two earlier drafts of V28:** 29 pages come from drafts that we then changed. They are not shown here, because nobody should use these drafts.
- **Building with an older text again:** We built 9 pages with V20 or V27 in the same test, so that the older and the new pages had the same conditions.
- **Two stopped builds:** The internet went down on our computer. We built these two pages again from the start.

| Builds | |
|---|---|
| Final V28: 16 screens, and 4 repeats | 20 |
| Drafts of V28 | 29 |
| Older texts, built for this test | 9 |
| Stopped | 2 |
| All builds | 60 |

</details>

<details>
<summary>What do the points and checks mean?</summary>

Points show the distance from Sajid’s design. 12 screens have such a design in the videos. Claude Opus 5.6 compared each page with it and gave 0 to 21 points. 0 is best. It did not know which text was used.

Checks are nine yes or no questions, for example if the main button works. We wrote them before the builds, for the revenue card and the four screens without a video. 9 of 9 is best.

Both better screens got the same two extra checks: a small line, and a main button that opens something useful. These are also new rules in V28. So better means here that the AI followed the new rules.

Two pages from the same text are often up to 3 points apart. So we ignore a difference of up to 3 points, and of 1 check.

Better means at least 2 more checks, or more than 3 points closer. Partly worse means that at least one V28 page was more than 3 points further than the older page. All others are about the same.

</details>

<details>
<summary>Where do the pictures come from?</summary>

They are our own screenshots of the pages. The AI drew everything in them with code. There are no photos and no logos of real companies. Gray or colored boxes stand in for photos.

People, shops and numbers are test content. Real brand names appear only as words, in the requests and in the pictures. These companies have nothing to do with this test.

We cut empty space around some small cards. Sajid’s own designs are not shown here. The links open the videos at the right second.

</details>

## Use the skill

You need only one folder: ui-design. It is V28, in nine text files. Copy it into the skills folder of your AI agent. Do not also install the 14 older skills from our GitHub project.

[Open the folder](../../skills/ui-design) · [How to install](../../README.md#install) · [Download it as a ZIP](https://github.com/raythurnvoid/sajid-ui-skills/releases/download/ui-design-v28/ui-design-v28.zip)

This overview also works offline: download [overview.html](overview.html) and open it in a browser.
