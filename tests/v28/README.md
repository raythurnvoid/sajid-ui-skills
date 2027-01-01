<!-- Made by tests/overview.mjs from data.mjs. Change the text there. -->

# 12 tests of our design skill: V28 and older versions

We tested V28, a version of our design skill, with only one AI model: Claude Opus 5.6 built all 12 screens, and next to each one is an older page for the same request. A skill is a text with design rules that the AI reads first, so V20 to V28 are versions of that text, not AI models. Claude Opus 5.6 also scored the pages: 1 is better, 9 are about the same, 2 are partly worse.

[This page shows only some screens. See the full test of V30 with all 26 screens](../v30/README.md) · [See the 4 tests of V29](../v29/README.md)

## 1. Revenue card

Does one number lead, and is the main button easy to find?

**The request:** Design a mockup of a revenue card for my app, Acme Analytics, in dark mode. Our brand colors are black, white and gray. It’s for November 2026. Revenue is $48,250, up 12.4% from last month. MRR is $4,100, churn is 1.2% and LTV is $980. It was updated 2 hours ago. The card opens the report’s detail page. That’s the main thing people should do here, and the button says “View report”. This card should catch the eye when someone opens the app.

<table align="left"><tr><td><b>Before:</b> skill V27 · built by Claude Opus 5.6<br><a href="pictures/revenue-older.webp"><img src="pictures/revenue-older.webp" width="425" alt="Revenue card. Before: skill V27 · built by Claude Opus 5.6"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V28 · built by Claude Opus 5.6<br><a href="pictures/revenue.webp"><img src="pictures/revenue.webp" width="460" alt="Revenue card. Now: skill V28 · built by Claude Opus 5.6"></a></td></tr></table>
<br clear="all">

**Result: better.** The number is much larger: 56px instead of 36px. A new line shows how the revenue developed. The button moved to the right and now opens a report; before, it opened an almost empty page.

**Sajid’s design:** Sajid makes the design videos that our text follows. His card has a large bold number, a line under it, three values and a white button at the bottom right. <a href="https://youtu.be/FAGDMbL5SHQ?t=407">Watch it in the video at&nbsp;6:47</a>.

<details>
<summary>Scores, phone picture and notes</summary>

<p>Points show the distance from Sajid’s design: 0 is best, 21 is worst. For checks, 9 of 9 is best.<br>V27, two pages: 9 and 9 points, 7 of 9 checks each<br>V28, two pages: 6 and 4 points, 9 of 9 checks each</p>
<p>The months before November are made-up data, and the AI said so.</p>
<p>Still different from Sajid’s card: it has no thin lines between the parts, and the three small numbers are smaller.</p>
<p><b>V28, second build</b><br><img src="pictures/revenue-build-2.webp" width="460" alt="Revenue card. V28, second build"></p>
<p><b>V28, first build, on a phone</b><br><img src="pictures/revenue-phone.webp" width="200" alt="Revenue card. V28, first build, on a phone"></p>

</details>

## 2. Monthly bills

Can people add, search and filter bills, and what do they see when nothing matches?

**The request:** Build the recurring bills screen for my budgeting app in dark mode. I need to add, search and filter bills and see a donut chart of what I’ve paid and what I still owe. Show what happens when I search for ‘gym’ and nothing matches.

<table align="left"><tr><td><b>Before:</b> skill V20 · built by Claude Opus 5.6<br><a href="pictures/bills-older.webp"><img src="pictures/bills-older.webp" width="460" alt="Monthly bills. Before: skill V20 · built by Claude Opus 5.6"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V28 · built by Claude Opus 5.6<br><a href="pictures/bills.webp"><img src="pictures/bills.webp" width="460" alt="Monthly bills. Now: skill V28 · built by Claude Opus 5.6"></a></td></tr></table>
<br clear="all">

The request gives no amounts, so the AI made them up.

**Result: partly worse.** Before, the search was at the top, next to “Add bill”, as in Sajid’s design. Now it is under the card, with one more row of filters, so “No bills match” is further down. We built this page three times with V28: two are weaker than the older page, also the one shown here, and one is about the same.

**Sajid’s design:** The title, the search and a plus button share the top row. The donut chart stands between the two amounts. <a href="https://youtu.be/3OxMNHG4usM?t=199">Watch it in the video at&nbsp;3:19</a>.

<details>
<summary>Scores, phone picture and notes</summary>

<p>Points show the distance from Sajid’s design: 0 is best, 21 is worst.<br>V20: 4 points, then 7<br>V20, built again for this test: 6 points, then 9<br>V27, built for this test: 10 points, then 11<br>V28, first build: 7 points, then 11<br>V28, second build: 10 points, then 12<br>V28, third build: 9 points, scored once</p>
<p>We scored these pages two times. The first two V28 pages were more than 3 points further than the V20 page at least once. The third was built later and is 2 points further.</p>
<p>Before that, the V20 page also got 6 and 4 points.</p>
<p>A new button style works: “Clear search” is plain on all three V28 pages.</p>
<p>For the V20 page we did not ask the AI to look at its own page and fix it. So this comparison is not fully equal.</p>
<p><b>V28, second build</b><br><img src="pictures/bills-build-2.webp" width="460" alt="Monthly bills. V28, second build"></p>
<p><b>V28, third build</b><br><img src="pictures/bills-build-3.webp" width="460" alt="Monthly bills. V28, third build"></p>
<p><b>V28, first build, on a phone</b><br><img src="pictures/bills-phone.webp" width="200" alt="Monthly bills. V28, first build, on a phone"></p>

</details>

## 3. Weekly website report

Is it easy to compare this week with last week?

**The request:** Show me how my site did this week compared with last week. Visitors and page views went up, but bounce rate and average visit duration both went down. Use dark mode.

<table align="left"><tr><td><b>Before:</b> skill V24 · built by Claude Opus 5.6<br><a href="pictures/week-older.webp"><img src="pictures/week-older.webp" width="763" alt="Weekly website report. Before: skill V24 · built by Claude Opus 5.6"></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Now:</b> skill V28 · built by Claude Opus 5.6<br><a href="pictures/week.webp"><img src="pictures/week.webp" width="940" alt="Weekly website report. Now: skill V28 · built by Claude Opus 5.6"></a></td></tr></table>
<br clear="all">
<br clear="all">

The request gives no numbers, so the AI made them up.

**Result: partly worse.** Before, the page had four cards and nothing else. Now the same four cards are at the top, and under them is a large chart of the visitors per day that nobody asked for. It takes more space than the cards. We built this page twice with V28: the other one has no large chart and is about as good as the older page.

**Sajid’s design:** In the video, these four cards are part of a larger page with a menu and a chart. We compare only the cards. Each one has a value, its change and a small line. <a href="https://youtu.be/H0hhK4wP7pU?t=421">Watch it in the video at&nbsp;7:01</a>.

<details>
<summary>Scores, phone picture and notes</summary>

<p>Points show the distance from Sajid’s design: 0 is best, 21 is worst.<br>V24: 4 points<br>V28, two pages: 8 and 4 points</p>
<p><b>V28, second build</b><br><img src="pictures/week-build-2.webp" width="460" alt="Weekly website report. V28, second build"></p>
<p><b>V28, first build, on a phone</b><br><img src="pictures/week-phone.webp" width="200" alt="Weekly website report. V28, first build, on a phone"></p>

</details>

## 4. Price plans

Is it clear which plan we recommend?

**The request:** Build a pricing section for our deployment tool in dark mode. We offer Junior, Mid-level and Senior plans, and we recommend Senior.

<table align="left"><tr><td><b>Before:</b> skill V20 · built by Claude Opus 5.6<br><a href="pictures/plans-older.webp"><img src="pictures/plans-older.webp" width="429" alt="Price plans. Before: skill V20 · built by Claude Opus 5.6"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V28 · built by Claude Opus 5.6<br><a href="pictures/plans.webp"><img src="pictures/plans.webp" width="460" alt="Price plans. Now: skill V28 · built by Claude Opus 5.6"></a></td></tr></table>
<br clear="all">

The request gives no prices, so the AI made them up.

**Result: about the same.** Senior, the plan we recommend, moved from the last place to the first, as in Sajid’s design. But the colors moved away from his design: the page is now brown, with an orange glow.

**Sajid’s design:** Senior comes first, with a blue border and the only filled button. <a href="https://youtu.be/FAGDMbL5SHQ?t=498">Watch it in the video at&nbsp;8:18</a>.

<details>
<summary>Scores, phone picture and notes</summary>

<p>Points show the distance from Sajid’s design: 0 is best, 21 is worst.<br>V20: 6 points<br>V28: 8 points</p>
<p>For the V20 page we did not ask the AI to look at its own page and fix it. So this comparison is not fully equal.</p>
<p><b>V28 on a phone</b><br><img src="pictures/plans-phone.webp" width="200" alt="Price plans. V28 on a phone"></p>

</details>

## 5. Credit left card

Do people see at once how much money is left?

**The request:** Make a light mode billing account card for my Pro plan. I want to see at a glance how much credit I have left. I have $3,847 remaining out of a $10,000 limit.

<table align="left"><tr><td><b>Before:</b> skill V20 · built by Claude Opus 5.6<br><a href="pictures/credit-older.webp"><img src="pictures/credit-older.webp" width="403" alt="Credit left card. Before: skill V20 · built by Claude Opus 5.6"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V28 · built by Claude Opus 5.6<br><a href="pictures/credit.webp"><img src="pictures/credit.webp" width="460" alt="Credit left card. Now: skill V28 · built by Claude Opus 5.6"></a></td></tr></table>
<br clear="all">

**Result: about the same.** Both cards show $3,847 and a bar. Only small things moved: “Pro plan” is now the title, and the limit is at the far right.

**Sajid’s design:** The bar is at the top. The large amount stands under it, in the middle. <a href="https://youtu.be/wcZ6jSlZqDc?t=472">Watch it in the video at&nbsp;7:52</a>.

<details>
<summary>Scores, phone picture and notes</summary>

<p>Points show the distance from Sajid’s design: 0 is best, 21 is worst.<br>V20: 8 points<br>V28: 8 points</p>
<p>For the V20 page we did not ask the AI to look at its own page and fix it. So this comparison is not fully equal.</p>
<p><b>V28 on a phone</b><br><img src="pictures/credit-phone.webp" width="200" alt="Credit left card. V28 on a phone"></p>

</details>

## 6. Doctor’s appointment card

Are the doctor, the time and the place easy to find?

**The request:** Make a dark mode card for my doctor’s appointment. I’m seeing Dr. Sins in Cardiology at Cleveland Clinic, Room 304, on Jul 25 at 3:30 PM. I need to bring my previous ECG reports.

<table align="left"><tr><td><b>Before:</b> skill V20 · built by Claude Opus 5.6<br><a href="pictures/appointment-older.webp"><img src="pictures/appointment-older.webp" width="366" alt="Doctor’s appointment card. Before: skill V20 · built by Claude Opus 5.6"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V28 · built by Claude Opus 5.6<br><a href="pictures/appointment.webp"><img src="pictures/appointment.webp" width="460" alt="Doctor’s appointment card. Now: skill V28 · built by Claude Opus 5.6"></a></td></tr></table>
<br clear="all">

**Result: about the same.** The layout is the same: the doctor and the time at the top, the note in its own box. The color changed from dark gray to wine red.

**Sajid’s design:** The doctor and the time are in the two top corners. The note has a small icon. <a href="https://youtu.be/OCgt_ESKHk4?t=513">Watch it in the video at&nbsp;8:33</a>.

<details>
<summary>Scores, phone picture and notes</summary>

<p>Points show the distance from Sajid’s design: 0 is best, 21 is worst.<br>V20: 6 points<br>V28: 7 points</p>
<p>For the V20 page we did not ask the AI to look at its own page and fix it. So this comparison is not fully equal.</p>
<p><b>V28 on a phone</b><br><img src="pictures/appointment-phone.webp" width="200" alt="Doctor’s appointment card. V28 on a phone"></p>

</details>

## 7. Business dashboard

Does a page with a lot of data stay clear?

**The request:** Build the home page of my business app, Grow, in dark mode. Show my account balance ($1,633,782.48), how many deals are upcoming (6), open (58) and closed (69), a chart of my activity for the last 24 days, how much of my 1,000 limit I used in the last 28 days (394) and the last 3 months (143), and my latest transactions. I also need search, an export to Excel, and links to Reports, Analytics, Community, Billing, Coupons and Settings.

<table align="left"><tr><td><b>Before:</b> skill V25 · built by Claude Opus 5.6<br><a href="pictures/dashboard-older.webp"><img src="pictures/dashboard-older.webp" width="940" alt="Business dashboard. Before: skill V25 · built by Claude Opus 5.6"></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Now:</b> skill V28 · built by Claude Opus 5.6<br><a href="pictures/dashboard.webp"><img src="pictures/dashboard.webp" width="940" alt="Business dashboard. Now: skill V28 · built by Claude Opus 5.6"></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: about the same.** Almost the same page: the balance and the deals at the top, one large chart below. The line in the chart is now smooth, so single days are harder to read. The card with the two limits is now narrower and stands at the right, above the transactions.

**Sajid’s design:** One line chart is in the middle, and two limit cards are at the right. A wide table of transactions is below. <a href="https://youtu.be/9-oefwZ6Z74?t=670">Watch it in the video at&nbsp;11:10</a>.

<details>
<summary>Scores, phone picture and notes</summary>

<p>Points show the distance from Sajid’s design: 0 is best, 21 is worst.<br>V23: 8 points<br>V25: 9 points<br>V27, built for this test: 8 points<br>V28: 9 points</p>
<p>The chart and the transactions are made-up data.</p>
<p>The V23 page had slightly older instructions for the test.</p>
<p><b>V28 on a phone</b><br><img src="pictures/dashboard-phone.webp" width="200" alt="Business dashboard. V28 on a phone"></p>

</details>

## 8. Shoe shop page

Can people choose a shoe and buy it?

**The request:** Build a dark mode product page for my shoe shop, Shooz. The shoe is the Allen Edmonds Plain Toe Oxford for $110, rated 4 stars with 503 ratings. It has four photos, comes in black, gray and red, and in sizes 6 to 9 with half sizes. Delivery to Los Angeles 90001 arrives Mon, Jan 06. People can buy it now or add it to the cart, and read the product details. Keep the shop’s links to Men, Women and Kids, search and login. Use placeholders for the photos.

<table align="left"><tr><td><b>Before:</b> skill V27 · built by Claude Opus 5.6<br><a href="pictures/shoes-older.webp"><img src="pictures/shoes-older.webp" width="460" alt="Shoe shop page. Before: skill V27 · built by Claude Opus 5.6"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V28 · built by Claude Opus 5.6<br><a href="pictures/shoes.webp"><img src="pictures/shoes.webp" width="460" alt="Shoe shop page. Now: skill V28 · built by Claude Opus 5.6"></a></td></tr></table>
<br clear="all">

**Result: about the same.** Before, the four small photos were under the large one, as in Sajid’s design. Now they are to the left of it, and the product text moved below. “Buy now” stands out on both pages.

**Sajid’s design:** Four small photos are under the large one. The yellow “Buy now” is the brightest thing on the page. <a href="https://youtu.be/9zt__YPULm8?t=600">Watch it in the video at&nbsp;10:00</a>.

<details>
<summary>Scores, phone picture and notes</summary>

<p>Points show the distance from Sajid’s design: 0 is best, 21 is worst.<br>V23: 6 points<br>V27: 6 points<br>V28: 6 points</p>
<p>It is a demo. Nobody pays, and every login works.</p>
<p><b>V28 on a phone</b><br><img src="pictures/shoes-phone.webp" width="200" alt="Shoe shop page. V28 on a phone"></p>

</details>

## 9. Music playlist

Is a list of songs easy to read, and is it clear how to play it?

**The request:** Build this week’s playlist for my online record library in dark mode. We call it this week’s crate and Mara Okafor picked it. Every track is lossless 24/96.<br>Slow Static, Otis Vega, ambient, 3:07<br>Blue Hour, Mara Linden, downtempo, 3:34<br>Neon Pressing, Cassette Club, synth, 2:48<br>Green Room, Tidewell, dub, 3:23<br>Paper Sleeves, The Analogues, folk, 3:49<br>Midnight Press, Vela Cruz, house, 3:15<br>Warm Fold, Isaac Ren, soul, 2:56<br>Dust &amp; Grooves, Kaya Mbeki, jazz, 4:01

<table align="left"><tr><td><b>Before:</b> skill V25 · built by Claude Opus 5.6<br><a href="pictures/playlist-older.webp"><img src="pictures/playlist-older.webp" width="460" alt="Music playlist. Before: skill V25 · built by Claude Opus 5.6"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V28 · built by Claude Opus 5.6<br><a href="pictures/playlist.webp"><img src="pictures/playlist.webp" width="460" alt="Music playlist. Now: skill V28 · built by Claude Opus 5.6"></a></td></tr></table>
<br clear="all">

**Result: about the same.** The layout is the same: the title and the play button at the left, eight songs at the right. The background changed from blue-green to dark red.

**Sajid’s design:** One list over the full width, with thin lines between the songs and a large title above it. <a href="https://youtu.be/DBJoepxxQdg?t=534">Watch it in the video at&nbsp;8:54</a>.

<details>
<summary>Scores, phone picture and notes</summary>

<p>Points show the distance from Sajid’s design: 0 is best, 21 is worst.<br>V23: 11 points<br>V25: 10 points<br>V28: 10 points</p>
<p>There is no sound. A clock runs when a song “plays”.</p>
<p><b>V28 on a phone</b><br><img src="pictures/playlist-phone.webp" width="200" alt="Music playlist. V28 on a phone"></p>

</details>

## 10. Package tracking card

Do people see at once where the package is?

**The request:** Make a dark mode card that shows where my package is. It’s a pair of Nike Air Max, order 3972467, and it’s out for delivery. It left the Ohio warehouse and gets to my home by 8:00 PM. Johnny delivers it by bike.

<table align="left"><tr><td><b>Before:</b> skill V25 · built by Claude Opus 5.6<br><a href="pictures/package-older.webp"><img src="pictures/package-older.webp" width="460" alt="Package tracking card. Before: skill V25 · built by Claude Opus 5.6"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V28 · built by Claude Opus 5.6<br><a href="pictures/package.webp"><img src="pictures/package.webp" width="459" alt="Package tracking card. Now: skill V28 · built by Claude Opus 5.6"></a></td></tr></table>
<br clear="all">

**Result: about the same.** Before, “Out for delivery” was the largest text. Now the shoe and “By 8:00 PM” are the largest, and the status is small and orange. Both cards show a bike between the warehouse and the home.

**Sajid’s design:** A short list from the warehouse to the home. “Out for delivery” is in a filled label. <a href="https://youtu.be/OCgt_ESKHk4?t=518">Watch it in the video at&nbsp;8:38</a>.

<details>
<summary>Scores, phone picture and notes</summary>

<p>Points show the distance from Sajid’s design: 0 is best, 21 is worst.<br>V23: 10 points<br>V25: 11 points<br>V28: 10 points</p>
<p><b>V28 on a phone</b><br><img src="pictures/package-phone.webp" width="200" alt="Package tracking card. V28 on a phone"></p>

</details>

## 11. Customer review

Does a short text catch the eye?

**The request:** Build the customer review part of the website for my cat shop, CatPal, in dark mode. The review says “CatPal is pawsome! It makes buying catnip and treats super easy. No more needing my human’s help. Just a few taps, and it’s done!” and it’s from The Cutest Cat. Use a placeholder for the cat’s photo. This review should stand out. People scroll down the page and it should catch their eye. Our brand color is blue.

<table align="left"><tr><td><b>Before:</b> skill V27 · built by Claude Opus 5.6<br><a href="pictures/review-older.webp"><img src="pictures/review-older.webp" width="460" alt="Customer review. Before: skill V27 · built by Claude Opus 5.6"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V28 · built by Claude Opus 5.6<br><a href="pictures/review.webp"><img src="pictures/review.webp" width="460" alt="Customer review. Now: skill V28 · built by Claude Opus 5.6"></a></td></tr></table>
<br clear="all">

**Result: about the same.** Before, the review stood directly on the page. Now it is in a large box, with more space for the cat’s photo. The blue quotation mark stands out on both pages.

**Sajid’s design:** The cat’s photo is at the left. At the right, a blue quotation mark stands above bold text. <a href="https://youtu.be/qyomWr_C_jA?t=29">Watch it in the video at&nbsp;0:29</a>.

<details>
<summary>Scores, phone picture and notes</summary>

<p>Points show the distance from Sajid’s design: 0 is best, 21 is worst.<br>V27: 6 points<br>V28: 8 points</p>
<p><b>V28 on a phone</b><br><img src="pictures/review-phone.webp" width="200" alt="Customer review. V28 on a phone"></p>

</details>

## 12. Blog start page

Do people see where to start reading?

**The request:** Build the blog page of my developer platform, Nova, in dark mode. The menu has Product, Docs, Changelog and Pricing, plus log in and sign up. There are four articles. “How we built multi-region support for Nova” by Maya and Theo, Nov 4, Craft, 8 min read. “Rethinking the startup MVP: What if it just worked” by Priya, Oct 29, Practices for product building, 12 min read. “A design reset (part I of 69)” by Sam, Oct 21, Craft, 6 min read. “Why we stopped asking people to invert a binary tree” by the Hiring team, Oct 14, Company building, 5 min read. Use placeholders for the pictures. People don’t know where to start reading, so something should catch their eye.

<table align="left"><tr><td><b>Before:</b> skill V27 · built by Claude Opus 5.6<br><a href="pictures/blog-older.webp"><img src="pictures/blog-older.webp" width="460" alt="Blog start page. Before: skill V27 · built by Claude Opus 5.6"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V28 · built by Claude Opus 5.6<br><a href="pictures/blog.webp"><img src="pictures/blog.webp" width="460" alt="Blog start page. Now: skill V28 · built by Claude Opus 5.6"></a></td></tr></table>
<br clear="all">

**Result: about the same.** The newest article is the largest on both pages. Before, it was in a bright orange box. Now it has no box, but a larger picture and an orange “Read article” button.

**Sajid’s design:** Cards of different sizes. The newest article is the largest card. <a href="https://youtu.be/FAGDMbL5SHQ?t=510">Watch it in the video at&nbsp;8:30</a>.

<details>
<summary>Scores, phone picture and notes</summary>

<p>Points show the distance from Sajid’s design: 0 is best, 21 is worst.<br>V27: 14 points<br>V27, built again for this test: 14 points<br>V28: 11 points</p>
<p>The difference is 3 points. That is inside our normal variation, so we do not call it better.</p>
<p><b>V28 on a phone</b><br><img src="pictures/blog-phone.webp" width="200" alt="Blog start page. V28 on a phone"></p>

</details>

## More about the tests

<details>
<summary>The new rules in V28</summary>

- Fill the main button with a strong color, so people see the next step.
- Give a button that only clears, cancels or goes back a plain style.
- Show the progress of an important number with a small line or bar.
- In a mockup (a page that only shows a design), let the main button open something, and say which data is made up.

</details>

<details>
<summary>What is still weak</summary>

- **Monthly bills:** Two of three V28 pages are further from Sajid’s design than our old V20 page. V27 is about as far, so this problem is not new. We accepted V28 here only narrowly.
- **Weekly website report:** One of two V28 pages has a large chart that nobody asked for.
- **Mostly one try:** For 9 of the 12 tests the AI made only one page with the final V28. One good page can be luck.

</details>

<details>
<summary>Why do V20, V24, V25 and V27 appear?</summary>

They are older versions of our text. For most tests we took the newest page that we already had. For the revenue card we had none, because its request was new, so we built one with V27. Some scores also show V23. Claude Opus 5.6 built all of these pages too.

The four tests with a V20 page are not fully equal. For V20 we did not ask the AI to look at its own page and fix it. Later we did.

</details>

<details>
<summary>Why were some tests repeated?</summary>

One build means that the AI makes one page, one time. The same AI makes a different page each time. So we built three tests again, to see if a good or a weak page was only luck: the revenue card 2 times, the weekly report 2 times and the bills 3 times.

- **Scoring again:** The scores also vary. During this test, our old V20 bills page got 6, 4, 4 and 7 points.
- **Older pages, built again:** For the revenue card, the bills, the dashboard and the blog we built a page with V20 or V27 in this test too, so that both pages had the same conditions.
- **Two drafts:** Before the final V28 we built pages with two drafts of it. They are not shown here.

| Builds | |
|---|---|
| One page for each of the 12 tests | 12 |
| One more revenue card, one more weekly report and two more bills pages | 4 |
| All final V28 pages of these 12 tests | 16 |

</details>

<details>
<summary>What do the points and checks mean?</summary>

Points show the distance from Sajid’s design. 0 is best, 21 is worst. Claude Opus 5.6 gave the points too. It did not know which text was used.

Checks are nine yes or no questions, for example if the main button works. We wrote them before the builds, and only for the revenue card. 9 of 9 is best.

Two pages from the same text are often up to 3 points apart. So we ignore a difference of up to 3 points, and of 1 check.

Better means at least 2 more checks, or more than 3 points closer. Partly worse means that at least one V28 page was more than 3 points further than the older page. All others are about the same.

The revenue card passed two more checks: a small line, and a main button that opens something useful. These are also new rules in V28. So better means here that the AI followed the new rules.

</details>

<details>
<summary>What about GPT-6.3 Astra?</summary>

It is a different AI model, made by OpenAI. We did not test V28 with it: it did not build, test or score anything for V28. It built some pages in older tests that are not shown here.

</details>

<details>
<summary>Where do the pictures come from?</summary>

They are our own screenshots. The AI drew everything in them with code. We cut only empty space around some pages. The pictures of one test have the same scale. The phone pictures show only the first screen, without scrolling.

People, shops and numbers are test content. Real brand names appear only as words. These companies have nothing to do with this test.

</details>

## Use the skill

You need only one folder: ui-design. On GitHub it now has the newest version, V30. The ZIP here has V28, the version of these tests. Copy the folder into the skills folder of your AI agent. Our GitHub project also has 14 older skills. Do not install them together with this one.

[Open the folder](../../skills/ui-design) · [How to install](../../README.md#install) · [Download it as a ZIP](https://github.com/raythurnvoid/sajid-ui-skills/releases/download/ui-design-v28/ui-design-v28.zip)

This page also works offline: download [overview.html](overview.html) and open it in a browser.
