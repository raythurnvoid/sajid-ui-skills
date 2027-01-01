<!-- Made by tests/overview.mjs from data.mjs. Change the text there. -->

# 26 tests of V31 of our design skill

A skill is a text with design rules that an AI reads before it designs a page, and ours is made from the UI videos of Sajid, so his designs are the target. Two AI models designed the same 26 screens with V30, the version before, and with V31, our newest one. On 20 screens Claude was set to think less for V31 than for V30, so a plainer page by Claude can also come from that.

Click a picture to make it larger.

[See the 26 tests of V30](../v30/README.md) · [See the 4 tests of V29](../v29/README.md) · [See the 12 tests of V28](../v28/README.md)

## 1. Revenue card

Does one number lead, and is the main button easy to find?

**The request:** Design a mockup of a revenue card for my app, Acme Analytics, in dark mode. Our brand colors are black, white and gray. It’s for November 2026. Revenue is $48,250, up 12.4% from last month. MRR is $4,100, churn is 1.2% and LTV is $980. It was updated 2 hours ago. The card opens the report’s detail page. That’s the main thing people should do here, and the button says “View report”. This card should catch the eye when someone opens the app.

**Sajid’s design:** A large bold number, a line under it, three values and a white button at the bottom right. <a href="https://www.youtube.com/watch?v=FAGDMbL5SHQ&t=407s">Watch it in the video at&nbsp;6:47</a>.

<table align="left"><tr><td><b>Before:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/revenue-older.webp"><img src="pictures/revenue-older.webp" width="379" alt="Revenue card. Before: skill V30 · built by Claude Opus 5.6"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by Claude Opus 5.6<br><a href="pictures/revenue.webp"><img src="pictures/revenue.webp" width="420" alt="Revenue card. Now: skill V31 · built by Claude Opus 5.6"></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/revenue-astra-older.webp"><img src="pictures/revenue-astra-older.webp" width="436" alt="Revenue card. Before: skill V30 · built by GPT-6.3 Astra"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by GPT-6.3 Astra<br><a href="pictures/revenue-astra.webp"><img src="pictures/revenue-astra.webp" width="460" alt="Revenue card. Now: skill V31 · built by GPT-6.3 Astra"></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: about the same.** The large number still leads on both cards, and the white button is easy to find. Claude’s number is larger now. But its change now says the same thing twice: an arrow and the word “Up”. Astra’s card now shows the name of the company with a small logo.


<details>
<summary>Phone pictures and notes</summary>

<p>Claude’s number was 48px and is 56px now.</p>
<p>The request names the company, Acme Analytics. Astra drew the small logo itself.</p>
<p>The earlier months in the line are made up, because the request names none.</p>
<p><b>V31 by Claude Opus 5.6, on a phone</b><br><img src="pictures/revenue-phone.webp" width="200" alt="Revenue card. V31 by Claude Opus 5.6, on a phone"></p>
<p><b>V31 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/revenue-astra-phone.webp" width="200" alt="Revenue card. V31 by GPT-6.3 Astra, on a phone"></p>

</details>

## 2. Monthly bills

Do the two amounts stand out, and is it clear that the search found nothing?

**The request:** Build the recurring bills screen for my budgeting app in dark mode. Keep it black and gray, with magenta as our only brand color. The top row has the title, a button to add a bill, and the search with a filter. Adding a bill is the main action, so keep the search quiet next to it. Below that comes the summary for December, with what I still owe at the left, a donut chart in the middle and what I’ve paid at the right. Then come the bills. Show what happens when I search for ‘gym’ and nothing matches.<br>Paid: rent $980 on Dec 1, internet $45 on Dec 5, phone $32 on Dec 8, video streaming $16 on Dec 10.<br>Still to pay: electricity $76 on Dec 22, car insurance $118 on Dec 27, music $11 on Dec 29.

**Sajid’s design:** The title, the search and a plus button share the top row. The donut chart stands between the two amounts. <a href="https://www.youtube.com/watch?v=3OxMNHG4usM&t=199s">Watch it in the video at&nbsp;3:19</a>.

<table align="left"><tr><td><b>Before:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/bills-older.webp"><img src="pictures/bills-older.webp" width="451" alt="Monthly bills. Before: skill V30 · built by Claude Opus 5.6"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by Claude Opus 5.6<br><a href="pictures/bills.webp"><img src="pictures/bills.webp" width="460" alt="Monthly bills. Now: skill V31 · built by Claude Opus 5.6"></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/bills-astra-older.webp"><img src="pictures/bills-astra-older.webp" width="451" alt="Monthly bills. Before: skill V30 · built by GPT-6.3 Astra"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by GPT-6.3 Astra<br><a href="pictures/bills-astra.webp"><img src="pictures/bills-astra.webp" width="460" alt="Monthly bills. Now: skill V31 · built by GPT-6.3 Astra"></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: the color now shows what is paid.** The colored part of the ring now shows the money that is paid, as in Sajid’s design. Before, it showed the small part that is still open, so the ring looked almost empty. Both pages still say clearly that the search found nothing. On Claude’s page “Add bill” is still at the left of the search, not at the edge.


<details>
<summary>Phone pictures and notes</summary>

<p>84% of the ring is in color now. This is right: $1,073 of $1,278 is paid.</p>
<p>Our pictures show the search for “gym”, so you do not see the list of bills in them.</p>
<p><b>V31 by Claude Opus 5.6, on a phone</b><br><img src="pictures/bills-phone.webp" width="200" alt="Monthly bills. V31 by Claude Opus 5.6, on a phone"></p>
<p><b>V31 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/bills-astra-phone.webp" width="200" alt="Monthly bills. V31 by GPT-6.3 Astra, on a phone"></p>

</details>

## 3. Weekly website report

Is it easy to see how each number changed, with four cards and nothing else?

**What changed in the request:** We changed this request after the test of V30, and all four pages below were built with the new one. New: it asks for the change in percent on all four cards, without last week’s values.

**The request:** Show me how my site did this week compared with last week in dark mode. I want only four summary cards, one each for visitors, page views, bounce rate and average visit duration. Nothing else on the page. We had 9,240 visitors this week and 8,250 last week, 31,590 page views after 27,000, a bounce rate of 41% after 44%, and an average visit of 2 min 36 s after 2 min 48 s. Show this week’s value on each card. Under it, show only the percentage change followed by ‘vs last week’. Use last week’s values only to calculate the change. Don’t display them. Use relative percentages for all four metrics, including bounce rate and visit duration.

**Sajid’s design:** In the video, these four cards are part of a larger page. We compare only the cards. Each one has a small label in capitals, a large value and its change in percent. <a href="https://www.youtube.com/watch?v=H0hhK4wP7pU&t=421s">Watch it in the video at&nbsp;7:01</a>.

<table align="left"><tr><td><b>Before:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/week-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/week-older-phone.webp"><img src="pictures/week-older.webp" width="459" alt="Weekly website report. Before: skill V30 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by Claude Opus 5.6<br><a href="pictures/week.webp"><picture><source media="(max-width: 760px)" srcset="pictures/week-phone.webp"><img src="pictures/week.webp" width="459" alt="Weekly website report. Now: skill V31 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/week-astra-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/week-astra-older-phone.webp"><img src="pictures/week-astra-older.webp" width="435" alt="Weekly website report. Before: skill V30 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by GPT-6.3 Astra<br><a href="pictures/week-astra.webp"><picture><source media="(max-width: 760px)" srcset="pictures/week-astra-phone.webp"><img src="pictures/week-astra.webp" width="460" alt="Weekly website report. Now: skill V31 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: clearer on Astra’s page, weaker on Claude’s.** All four changes are right on every page, and last week’s values are not shown. Claude’s changes were green and red, and now they are white and gray, so good and bad news look the same. Astra’s changes were white, and now they are green and red. Astra’s labels are in small capitals now, as in Sajid’s design, and its icons are gone.


<details>
<summary>Phone pictures and notes</summary>

<p>On Claude’s new page the last change, for the visit duration, is a little grayer than the other three. We see no reason for that.</p>
<p>The changes are 12%, 17%, −6.8% and −7.1%.</p>
<p><b>V31 by Claude Opus 5.6, on a phone</b><br><img src="pictures/week-phone.webp" width="200" alt="Weekly website report. V31 by Claude Opus 5.6, on a phone"></p>
<p><b>V31 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/week-astra-phone.webp" width="200" alt="Weekly website report. V31 by GPT-6.3 Astra, on a phone"></p>

</details>

## 4. Price plans

Is the recommended plan clear, and do price and button stand out?

**What changed in the request:** We changed this request after the test of V30, and all four pages below were built with the new one. New: it gives the exact texts of the three plans.

**The request:** Build three promotional pricing cards for our deployment tool in dark mode, on a neutral dark background. Nothing else on the page. Our brand color is blue. The plans are Junior, Mid-level and Senior, and we recommend Senior. Use exactly this copy. The payment term stands below the button. The features are rows that people can expand. Show them all closed.<br><br>Junior<br>Works on your machine<br>$69<br>Button: Select<br>Payment term: One payment<br>Features:<br>Unlimited deploys<br>Preview link for every branch<br><br>Mid-level<br>Reads the docs, sometimes. Has opinions about tabs. Still googles how to center a div, and will deny it in the standup.<br>$99<br>Button: Select<br>Payment term: One payment<br>Features:<br>Unlimited deploys<br>Preview link for every branch<br>One-click rollback<br>Custom domains<br><br>Senior<br>For when prod is your problem now<br>$9 /month<br>Button: Select<br>Payment term: Paid yearly<br>Features:<br>Unlimited deploys<br>Preview link for every branch<br>One-click rollback<br>Custom domains<br>Deploys on Fridays<br>Someone else to blame

**Sajid’s design:** Senior comes first, with a blue border and the only filled button. Name, price and button are in the middle, with much space around the price. The features are at the left, each with an arrow. <a href="https://www.youtube.com/watch?v=FAGDMbL5SHQ&t=498s">Watch it in the video at&nbsp;8:18</a>.

<table align="left"><tr><td><b>Before:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/plans-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/plans-older-phone.webp"><img src="pictures/plans-older.webp" width="460" alt="Price plans. Before: skill V30 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by Claude Opus 5.6<br><a href="pictures/plans.webp"><picture><source media="(max-width: 760px)" srcset="pictures/plans-phone.webp"><img src="pictures/plans.webp" width="433" alt="Price plans. Now: skill V31 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/plans-astra-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/plans-astra-older-phone.webp"><img src="pictures/plans-astra-older.webp" width="450" alt="Price plans. Before: skill V30 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by GPT-6.3 Astra<br><a href="pictures/plans-astra.webp"><picture><source media="(max-width: 760px)" srcset="pictures/plans-astra-phone.webp"><img src="pictures/plans-astra.webp" width="450" alt="Price plans. Now: skill V31 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: more space around the price, closer to Sajid’s design.** On Claude’s page the name, the price and the button are in the middle now, and Senior comes first. Before, the texts were at the left and Senior came last. Both pages now have more space around the price and smaller buttons, as in Sajid’s design. Astra’s page already had the right order, so it changed less.


<details>
<summary>Phone pictures and notes</summary>

<p>Astra’s three cards have the same height now. The check marks are gone, and a plus replaces the arrow.</p>
<p>Senior on Astra’s page has a blue glow, before and now. Sajid’s card is only a little lighter.</p>
<p>All texts are word for word from the request.</p>
<p><b>V31 by Claude Opus 5.6, on a phone</b><br><img src="pictures/plans-phone.webp" width="200" alt="Price plans. V31 by Claude Opus 5.6, on a phone"></p>
<p><b>V31 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/plans-astra-phone.webp" width="200" alt="Price plans. V31 by GPT-6.3 Astra, on a phone"></p>

</details>

## 5. Business dashboard

Does a page with a lot of data stay clear?

**What changed in the request:** We changed this request after the test of V30, and all four pages below were built with the new one. New: it asks for the full list of transactions with pages, and for one light blue color.

**The request:** Build the home page of my business app, Grow, in dark mode. Use a light periwinkle blue as the only accent color, and keep everything else neutral black and gray. At the top I want an overview with my account balance ($1,633,782.48), how many deals are upcoming (6), open (58) and closed (69), a chart of my activity for the last 24 days, and how much of my 1,000 limit I used in the last 28 days (394) and the last 3 months (143). The activity chart is the main thing in the overview. Below the overview, show my full transaction history in a table over the full width of the main content. It has thousands of records, newest first, and seven columns: ID, date, payee or sender, description, status, amount and balance. I scroll down the page to see every row of the current page, and the pagination is right below the last row. I don’t want a short list at the side. I also need search, an export to Excel, and links to Reports, Analytics, Community, Billing, Coupons and Settings.

**Sajid’s design:** The line chart is the main thing in the middle. The bars for the limit are gray. A wide table of transactions is below. <a href="https://www.youtube.com/watch?v=9-oefwZ6Z74&t=670s">Watch it in the video at&nbsp;11:10</a>.

<table align="left"><tr><td><b>Before:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/dashboard-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/dashboard-older-phone.webp"><img src="pictures/dashboard-older.webp" width="460" alt="Business dashboard. Before: skill V30 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by Claude Opus 5.6<br><a href="pictures/dashboard.webp"><picture><source media="(max-width: 760px)" srcset="pictures/dashboard-phone.webp"><img src="pictures/dashboard.webp" width="460" alt="Business dashboard. Now: skill V31 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/dashboard-astra-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/dashboard-astra-older-phone.webp"><img src="pictures/dashboard-astra-older.webp" width="441" alt="Business dashboard. Before: skill V30 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by GPT-6.3 Astra<br><a href="pictures/dashboard-astra.webp"><picture><source media="(max-width: 760px)" srcset="pictures/dashboard-astra-phone.webp"><img src="pictures/dashboard-astra.webp" width="447" alt="Business dashboard. Now: skill V31 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: a little calmer.** The bars for the limit are gray now, as in Sajid’s design, so the blue belongs to the chart. The chart still leads on both pages. Claude’s table has 50 rows now, so its page is very long. Claude’s numbers are now at the left of the chart, and Sajid has them at the right.


<details>
<summary>Phone pictures and notes</summary>

<p>The daily numbers and the transactions are made up, because the request names none.</p>
<p>Claude’s page lost its small logo and the title “Overview”. Its line is rounded now, and before it was straight. Astra’s table has 20 rows now, and before it had 15.</p>
<p>The 143 used in three months is less than the 394 used in 28 days. That is from the request.</p>
<p><b>V31 by Claude Opus 5.6, on a phone</b><br><img src="pictures/dashboard-phone.webp" width="200" alt="Business dashboard. V31 by Claude Opus 5.6, on a phone"></p>
<p><b>V31 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/dashboard-astra-phone.webp" width="200" alt="Business dashboard. V31 by GPT-6.3 Astra, on a phone"></p>

</details>

## 6. Shoe shop page

Are the shoe, its choices and the buy button easy to find?

**What changed in the request:** We changed this request after the test of V30, and all four pages below were built with the new one. New: it says that the photos stay in place, only the right side scrolls, and “Buy now” is yellow.

**The request:** Build a dark mode product page for my shoe shop, Shooz. The shoe is the Allen Edmonds Plain Toe Oxford for $110, rated 4 stars with 503 ratings. It has four photos, comes in black, gray and red, and in sizes 6 to 9 with half sizes. Delivery to Los Angeles 90001 arrives Mon, Jan 06. People can buy it now or add it to the cart, and read the product details. Keep the shop’s links to Men, Women and Kids, search and login. Use placeholders for the photos.<br>On a computer, the gallery at the left stays in place: one large view of the chosen photo and the four small photos. Nothing stands below the gallery. Only the product panel at the right scrolls, so all product information, choices and buttons are there. The product details come below the buy buttons. They start with an image of their own, also a placeholder. More content follows below that image. I have not decided it yet, so show it as plain placeholder blocks without text, and do not make up facts about the shoe. On a phone everything stacks and scrolls normally.<br>Buy now is the one button that must stand out, in yellow. Other filled buttons, such as Add to cart, are white.

**Sajid’s design:** The photos are at the left. At the right is one star with “4” and “503 Ratings”, and the name of the color stands once above the colors. “Buy now” is yellow. <a href="https://www.youtube.com/watch?v=9zt__YPULm8&t=600s">Watch it in the video at&nbsp;10:00</a>.

<table align="left"><tr><td><b>Before:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/shoes-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/shoes-older-phone.webp"><img src="pictures/shoes-older.webp" width="460" alt="Shoe shop page. Before: skill V30 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by Claude Opus 5.6<br><a href="pictures/shoes.webp"><picture><source media="(max-width: 760px)" srcset="pictures/shoes-phone.webp"><img src="pictures/shoes.webp" width="453" alt="Shoe shop page. Now: skill V31 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/shoes-astra-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/shoes-astra-older-phone.webp"><img src="pictures/shoes-astra-older.webp" width="355" alt="Shoe shop page. Before: skill V30 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by GPT-6.3 Astra<br><a href="pictures/shoes-astra.webp"><picture><source media="(max-width: 760px)" srcset="pictures/shoes-astra-phone.webp"><img src="pictures/shoes-astra.webp" width="355" alt="Shoe shop page. Now: skill V31 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: a shorter rating, closer to Sajid’s design.** Both pages now show one star with “4” and the number of ratings, as in Sajid’s design. Before, they showed five stars. Claude’s page now names the chosen color once, above the circles, and before each color had its own box with a name. Astra’s price is smaller now and stands out less.


<details>
<summary>Phone pictures and notes</summary>

<p>On all four pages the photos stay in place, and only the right side scrolls.</p>
<p>On Astra’s pages the right side scrolls by itself, so the picture ends in the middle of the product details.</p>
<p>The boxes for the photos are gray with a small icon on all four pages, as the request asks for placeholders.</p>
<p><b>V31 by Claude Opus 5.6, on a phone</b><br><img src="pictures/shoes-phone.webp" width="200" alt="Shoe shop page. V31 by Claude Opus 5.6, on a phone"></p>
<p><b>V31 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/shoes-astra-phone.webp" width="200" alt="Shoe shop page. V31 by GPT-6.3 Astra, on a phone"></p>

</details>

## 7. Blog start page

Do four articles fit together well in a grid of different card sizes?

**What changed in the request:** We changed this request after the test of V30, and all four pages below were built with the new one. New: it describes the grid. The old one asked for something that catches the eye.

**The request:** Build the blog page of my developer platform, Nova, in dark mode. The menu has Product, Docs, Changelog and Pricing, plus log in and sign up. There are four articles. “How we built multi-region support for Nova” by Maya and Theo, Nov 4, Craft, 8 min read. “Rethinking the startup MVP: What if it just worked” by Priya, Oct 29, Practices for product building, 12 min read. “A design reset (part I of 69)” by Sam, Oct 21, Craft, 6 min read. “Why we stopped asking people to invert a binary tree” by the Hiring team, Oct 14, Company building, 5 min read. Use placeholders for the pictures. Give the blog the feel of a project portfolio. On desktop, use a masonry-style grid with three columns and two rows. Put the newest article in the left column, one column wide and two rows tall. Put the next two articles side by side at the top right, with the middle card wider than the far-right one. Below those two, place one medium-sized, horizontal card spanning both right columns. Let the tall card’s image give it a slight lead. Keep all four headlines easy to read and similar in size. Skip the full-width hero. On a phone the cards stack normally, newest first.

**Sajid’s design:** One tall card at the left, two cards at the top right and one wide card below them, with line drawings. <a href="https://www.youtube.com/watch?v=FAGDMbL5SHQ&t=510s">Watch it in the video at&nbsp;8:30</a>.

<table align="left"><tr><td><b>Before:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/blog-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/blog-older-phone.webp"><img src="pictures/blog-older.webp" width="460" alt="Blog start page. Before: skill V30 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by Claude Opus 5.6<br><a href="pictures/blog.webp"><picture><source media="(max-width: 760px)" srcset="pictures/blog-phone.webp"><img src="pictures/blog.webp" width="434" alt="Blog start page. Now: skill V31 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/blog-astra-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/blog-astra-older-phone.webp"><img src="pictures/blog-astra-older.webp" width="408" alt="Blog start page. Before: skill V30 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by GPT-6.3 Astra<br><a href="pictures/blog-astra.webp"><picture><source media="(max-width: 760px)" srcset="pictures/blog-astra-phone.webp"><img src="pictures/blog-astra.webp" width="403" alt="Blog start page. Now: skill V31 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: a livelier page by Astra, about the same by Claude.** All four pages have the grid from the request, and it is the same as Sajid’s. Astra’s boxes for the pictures were almost empty, and now they have purple drawings, so the page looks more like a portfolio. Claude’s page changed from brown to blue-green. Its two top pictures have the same height now, so the row is calmer.


<details>
<summary>Phone pictures and notes</summary>

<p>The request names no color, so each AI model chose one.</p>
<p>Claude’s boxes for the pictures still have only a small icon.</p>
<p><b>V31 by Claude Opus 5.6, on a phone</b><br><img src="pictures/blog-phone.webp" width="200" alt="Blog start page. V31 by Claude Opus 5.6, on a phone"></p>
<p><b>V31 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/blog-astra-phone.webp" width="200" alt="Blog start page. V31 by GPT-6.3 Astra, on a phone"></p>

</details>

## 8. Credit left card

Do people see at once how much money is left?

**What changed in the request:** We changed this request after the test of V30, and all four pages below were built with the new one. New: it gives the title, the limit, the “PRO” label and the logo.

**The request:** Make a light mode card titled “Billing Account”. The second line says “Credit limit: $10,000”. A small chip with “PRO” shows my plan. Our logo is at the top right: a simple yellow lightning bolt in a black circle. Draw it yourself. I want to see at a glance how much credit I have left: $3,847 remaining of $10,000, with a bar that shows what remains. Nothing else on the card.

**Sajid’s design:** The bar is at the top. The large, thin amount stands under it, in the middle. “PRO” is next to the limit. <a href="https://www.youtube.com/watch?v=wcZ6jSlZqDc&t=472s">Watch it in the video at&nbsp;7:52</a>.

<table align="left"><tr><td><b>Before:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/credit-older.webp"><img src="pictures/credit-older.webp" width="425" alt="Credit left card. Before: skill V30 · built by Claude Opus 5.6"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by Claude Opus 5.6<br><a href="pictures/credit.webp"><img src="pictures/credit.webp" width="426" alt="Credit left card. Now: skill V31 · built by Claude Opus 5.6"></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/credit-astra-older.webp"><img src="pictures/credit-astra-older.webp" width="460" alt="Credit left card. Before: skill V30 · built by GPT-6.3 Astra"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by GPT-6.3 Astra<br><a href="pictures/credit-astra.webp"><img src="pictures/credit-astra.webp" width="431" alt="Credit left card. Now: skill V31 · built by GPT-6.3 Astra"></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: much closer to Sajid’s design.** The bar comes first now, and the large, thin amount stands under it in the middle, as in Sajid’s design. Before, the amount was at the left, above a yellow bar, and the yellow caught the eye more. Astra’s white part on a gray bar can look like the empty part, and Sajid’s bar has the same problem.


<details>
<summary>Phone pictures and notes</summary>

<p>“PRO” moved from the title to the credit limit.</p>
<p>The bar is filled to 38.47% on all four cards, which is exactly $3,847 of $10,000.</p>
<p><b>V31 by Claude Opus 5.6, on a phone</b><br><img src="pictures/credit-phone.webp" width="200" alt="Credit left card. V31 by Claude Opus 5.6, on a phone"></p>
<p><b>V31 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/credit-astra-phone.webp" width="200" alt="Credit left card. V31 by GPT-6.3 Astra, on a phone"></p>

</details>

## 9. Doctor’s appointment card

Are the doctor, the time and the place easy to find?

**The request:** Make a dark mode card for my doctor’s appointment. I’m seeing Dr. Sins in Cardiology at Cleveland Clinic, Room 304, on Jul 25 at 3:30 PM. I need to bring my previous ECG reports.

**Sajid’s design:** The doctor and the time are in the two top corners. The note has a small icon. <a href="https://www.youtube.com/watch?v=OCgt_ESKHk4&t=513s">Watch it in the video at&nbsp;8:33</a>.

<table align="left"><tr><td><b>Before:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/appointment-older.webp"><img src="pictures/appointment-older.webp" width="424" alt="Doctor’s appointment card. Before: skill V30 · built by Claude Opus 5.6"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by Claude Opus 5.6<br><a href="pictures/appointment.webp"><img src="pictures/appointment.webp" width="442" alt="Doctor’s appointment card. Now: skill V31 · built by Claude Opus 5.6"></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/appointment-astra-older.webp"><img src="pictures/appointment-astra-older.webp" width="460" alt="Doctor’s appointment card. Before: skill V30 · built by GPT-6.3 Astra"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by GPT-6.3 Astra<br><a href="pictures/appointment-astra.webp"><img src="pictures/appointment-astra.webp" width="445" alt="Doctor’s appointment card. Now: skill V31 · built by GPT-6.3 Astra"></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: about the same.** The doctor, the time and the place are easy to find on all four cards. Claude’s card is a calmer red now. Astra’s card changed from red to green, and all its texts start at the same place at the left. But its note about the reports has no box of its own now, so people can miss it more easily.


<details>
<summary>Phone pictures and notes</summary>

<p>The request names no color. Sajid’s card is blue-green.</p>
<p>All four cards show everything from the request.</p>
<p><b>V31 by Claude Opus 5.6, on a phone</b><br><img src="pictures/appointment-phone.webp" width="200" alt="Doctor’s appointment card. V31 by Claude Opus 5.6, on a phone"></p>
<p><b>V31 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/appointment-astra-phone.webp" width="200" alt="Doctor’s appointment card. V31 by GPT-6.3 Astra, on a phone"></p>

</details>

## 10. Package tracking card

Do people see at once where the package is?

**The request:** Make a dark mode card that shows where my package is. It’s a pair of Nike Air Max, order 3972467, and it’s out for delivery. It left the Ohio warehouse and gets to my home by 8:00 PM. Johnny delivers it by bike.

**Sajid’s design:** A short list from the warehouse to the home. “Out for delivery” is in a filled label. <a href="https://www.youtube.com/watch?v=OCgt_ESKHk4&t=518s">Watch it in the video at&nbsp;8:38</a>.

<table align="left"><tr><td><b>Before:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/package-older.webp"><img src="pictures/package-older.webp" width="430" alt="Package tracking card. Before: skill V30 · built by Claude Opus 5.6"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by Claude Opus 5.6<br><a href="pictures/package.webp"><img src="pictures/package.webp" width="430" alt="Package tracking card. Now: skill V31 · built by Claude Opus 5.6"></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/package-astra-older.webp"><img src="pictures/package-astra-older.webp" width="460" alt="Package tracking card. Before: skill V30 · built by GPT-6.3 Astra"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by GPT-6.3 Astra<br><a href="pictures/package-astra.webp"><img src="pictures/package-astra.webp" width="460" alt="Package tracking card. Now: skill V31 · built by GPT-6.3 Astra"></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: clear, and plainer on Claude’s card.** On Claude’s card the name of the driver now stands right under the bike, on the way to the home. The drawings of the warehouse and the house are gone, so the card is plainer. Astra’s card now starts with the arrival time in large text and shows a small map. Its shoe drawing became a simple box.


<details>
<summary>Phone pictures and notes</summary>

<p>In Sajid’s design “Out for delivery” is in a filled label. Here it is colored text, before and now.</p>
<p>The map is only a picture. Nobody knows where the bike really is.</p>
<p>On Astra’s new card only a small icon shows that the package comes by bike.</p>
<p><b>V31 by Claude Opus 5.6, on a phone</b><br><img src="pictures/package-phone.webp" width="200" alt="Package tracking card. V31 by Claude Opus 5.6, on a phone"></p>
<p><b>V31 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/package-astra-phone.webp" width="200" alt="Package tracking card. V31 by GPT-6.3 Astra, on a phone"></p>

</details>

## 11. Boarding pass

Can people find the gate, the seat and the time in a few seconds?

**The request:** Make a dark mode boarding pass for Morgan Arthur flying from SIN to MXP. I need the airline, flight number, terminal, gate, seat, booking reference, boarding time and whether the flight is on time.

**Sajid’s design:** The two airports are the largest text, with a plane between them. Seat, booking code, boarding time and status are in one row below. “On time” is green. <a href="https://www.youtube.com/watch?v=OCgt_ESKHk4&t=502s">Watch it in the video at&nbsp;8:22</a>.

<table align="left"><tr><td><b>Before:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/boarding-older.webp"><img src="pictures/boarding-older.webp" width="448" alt="Boarding pass. Before: skill V30 · built by Claude Opus 5.6"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by Claude Opus 5.6<br><a href="pictures/boarding.webp"><img src="pictures/boarding.webp" width="440" alt="Boarding pass. Now: skill V31 · built by Claude Opus 5.6"></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/boarding-astra-older.webp"><img src="pictures/boarding-astra-older.webp" width="440" alt="Boarding pass. Before: skill V30 · built by GPT-6.3 Astra"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by GPT-6.3 Astra<br><a href="pictures/boarding-astra.webp"><img src="pictures/boarding-astra.webp" width="460" alt="Boarding pass. Now: skill V31 · built by GPT-6.3 Astra"></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: a little easier to read.** Claude’s seat and time are larger now, and “On time” has a check mark. A dashed line now divides its card, as on a paper ticket. Astra puts three values in one row now, as in Sajid’s design, so people find them faster. Astra also added a bar code, and the request did not ask for one.


<details>
<summary>Phone pictures and notes</summary>

<p>The request names no flight number, gate, seat or time, so these are made up. Astra used the name of a real airline, but this is not a real flight.</p>
<p>All four cards have everything that the request asks for.</p>
<p><b>V31 by Claude Opus 5.6, on a phone</b><br><img src="pictures/boarding-phone.webp" width="200" alt="Boarding pass. V31 by Claude Opus 5.6, on a phone"></p>
<p><b>V31 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/boarding-astra-phone.webp" width="200" alt="Boarding pass. V31 by GPT-6.3 Astra, on a phone"></p>

</details>

## 12. Music playlist

Is a list of songs easy to read, and is it easy to see how to play it?

**The request:** Build this week’s playlist for my online record library in dark mode. We call it this week’s crate and Mara Okafor picked it. Every track is lossless 24/96.<br>Slow Static, Otis Vega, ambient, 3:07<br>Blue Hour, Mara Linden, downtempo, 3:34<br>Neon Pressing, Cassette Club, synth, 2:48<br>Green Room, Tidewell, dub, 3:23<br>Paper Sleeves, The Analogues, folk, 3:49<br>Midnight Press, Vela Cruz, house, 3:15<br>Warm Fold, Isaac Ren, soul, 2:56<br>Dust &amp; Grooves, Kaya Mbeki, jazz, 4:01

**Sajid’s design:** One list over the full width, with thin lines between the songs and a large title above it. <a href="https://www.youtube.com/watch?v=DBJoepxxQdg&t=534s">Watch it in the video at&nbsp;8:54</a>.

<table align="left"><tr><td><b>Before:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/playlist-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/playlist-older-phone.webp"><img src="pictures/playlist-older.webp" width="460" alt="Music playlist. Before: skill V30 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by Claude Opus 5.6<br><a href="pictures/playlist.webp"><picture><source media="(max-width: 760px)" srcset="pictures/playlist-phone.webp"><img src="pictures/playlist.webp" width="460" alt="Music playlist. Now: skill V31 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/playlist-astra-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/playlist-astra-older-phone.webp"><img src="pictures/playlist-astra-older.webp" width="460" alt="Music playlist. Before: skill V30 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by GPT-6.3 Astra<br><a href="pictures/playlist-astra.webp"><picture><source media="(max-width: 760px)" srcset="pictures/playlist-astra-phone.webp"><img src="pictures/playlist-astra.webp" width="460" alt="Music playlist. Now: skill V31 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: a little better on Astra’s page, plainer on Claude’s.** Astra’s page is calmer now: the player is gone, and there is one “Play all” button and a drawing of a record cover. All songs have a number now, as in Sajid’s design. Claude’s first song was highlighted with a small record, and now all songs look the same. So its page is less lively, and unlike Sajid’s list it has no lines between the songs.


<details>
<summary>Phone pictures and notes</summary>

<p>We built the older pages before we had the rule that these tests are only about how a page looks. So they had a player.</p>
<p>All eight songs, people, styles and times are right. The total time is gone on both pages, and the request did not ask for it.</p>
<p><b>V31 by Claude Opus 5.6, on a phone</b><br><img src="pictures/playlist-phone.webp" width="200" alt="Music playlist. V31 by Claude Opus 5.6, on a phone"></p>
<p><b>V31 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/playlist-astra-phone.webp" width="200" alt="Music playlist. V31 by GPT-6.3 Astra, on a phone"></p>

</details>

## 13. Customer review

Does a short text catch the eye?

**The request:** Build the customer review part of the website for my cat shop, CatPal, in dark mode. The review says “CatPal is pawsome! It makes buying catnip and treats super easy. No more needing my human’s help. Just a few taps, and it’s done!” and it’s from The Cutest Cat. Use a placeholder for the cat’s photo. This review should stand out. People scroll down the page and it should catch their eye. Our brand color is blue.

**Sajid’s design:** The cat’s photo is at the left. At the right, a blue quotation mark stands above bold text. <a href="https://www.youtube.com/watch?v=qyomWr_C_jA&t=29s">Watch it in the video at&nbsp;0:29</a>.

<table align="left"><tr><td><b>Before:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/review-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/review-older-phone.webp"><img src="pictures/review-older.webp" width="460" alt="Customer review. Before: skill V30 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by Claude Opus 5.6<br><a href="pictures/review.webp"><picture><source media="(max-width: 760px)" srcset="pictures/review-phone.webp"><img src="pictures/review.webp" width="431" alt="Customer review. Now: skill V31 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/review-astra-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/review-astra-older-phone.webp"><img src="pictures/review-astra-older.webp" width="362" alt="Customer review. Before: skill V30 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by GPT-6.3 Astra<br><a href="pictures/review-astra.webp"><picture><source media="(max-width: 760px)" srcset="pictures/review-astra-phone.webp"><img src="pictures/review-astra.webp" width="373" alt="Customer review. Now: skill V31 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: a large cat on Astra’s page, plainer on Claude’s.** Astra drew a large friendly cat, and before there was only a small icon in an empty box. So its page catches the eye much more. Claude’s text is larger now and stands in a blue card. But its large cat head became a plain box with a small icon, so the page is less funny.


<details>
<summary>Phone pictures and notes</summary>

<p>The request asks for a placeholder for the cat’s photo.</p>
<p>Sajid puts the cat at the left. All four pages put it at the right.</p>
<p><b>V31 by Claude Opus 5.6, on a phone</b><br><img src="pictures/review-phone.webp" width="200" alt="Customer review. V31 by Claude Opus 5.6, on a phone"></p>
<p><b>V31 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/review-astra-phone.webp" width="200" alt="Customer review. V31 by GPT-6.3 Astra, on a phone"></p>

</details>

## 14. Travel start page

Does the first view invite people to plan a trip?

**The request:** Build the home page for my travel site in light mode. It says “Let’s plan your next adventure” with a short introduction, a photo of a hiker in the mountains and a way to start planning a trip. Below that, show our four top destinations with a short text for each. Use placeholders for the photos.

**Sajid’s design:** A large title and a green button at the left, the photo at the right. Below, four cards stand on a green background. <a href="https://www.youtube.com/watch?v=NJGLR5gl6m4&t=905s">Watch it in the video at&nbsp;15:05</a>.

<table align="left"><tr><td><b>Before:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/travel-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/travel-older-phone.webp"><img src="pictures/travel-older.webp" width="460" alt="Travel start page. Before: skill V30 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by Claude Opus 5.6<br><a href="pictures/travel.webp"><picture><source media="(max-width: 760px)" srcset="pictures/travel-phone.webp"><img src="pictures/travel.webp" width="460" alt="Travel start page. Now: skill V31 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/travel-astra-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/travel-astra-older-phone.webp"><img src="pictures/travel-astra-older.webp" width="460" alt="Travel start page. Before: skill V30 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by GPT-6.3 Astra<br><a href="pictures/travel-astra.webp"><picture><source media="(max-width: 760px)" srcset="pictures/travel-astra-phone.webp"><img src="pictures/travel-astra.webp" width="460" alt="Travel start page. Now: skill V31 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: much better on Astra’s page, plainer on Claude’s.** Astra drew mountains with a hiker and a landscape for each place, so its page looks like travel at once. Claude’s mountains are gone, and now there are only empty boxes, so its page invites people less. Claude added a field that asks “Where do you want to go?”, which is a clear start. Both pages lost the strong color behind the four places, and Sajid’s design has it.


<details>
<summary>Phone pictures and notes</summary>

<p>The request asks for placeholders for the photos, so empty boxes are allowed.</p>
<p>The places and their texts are made up, because the request names none.</p>
<p><b>V31 by Claude Opus 5.6, on a phone</b><br><img src="pictures/travel-phone.webp" width="200" alt="Travel start page. V31 by Claude Opus 5.6, on a phone"></p>
<p><b>V31 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/travel-astra-phone.webp" width="200" alt="Travel start page. V31 by GPT-6.3 Astra, on a phone"></p>

</details>

## 15. Flight list

Does the cheapest flight stand out in a list of eight?

**The request:** Show me these flights in dark mode so I can find the cheapest one.<br>6:00 AM - 8:10 AM, Southwest, 2 hr 10 min, $189<br>9:15 AM - 11:25 AM, Delta, 2 hr 10 min, $214<br>11:00 AM - 1:15 PM, JetBlue, 2 hr 15 min, $248<br>1:30 PM - 3:40 PM, Southwest, 2 hr 10 min, $197<br>2:30 PM - 4:40 PM, Spirit, 2 hr 10 min, $179<br>5:45 PM - 8:00 PM, Delta, 2 hr 15 min, $302<br>7:20 PM - 9:30 PM, JetBlue, 2 hr 10 min, $225<br>9:50 PM - 12:05 AM, Southwest, 2 hr 15 min, $189

**Sajid’s design:** One quiet list, in the order of time. Only the lowest price has a color: $179 is yellow. <a href="https://www.youtube.com/watch?v=FAGDMbL5SHQ&t=427s">Watch it in the video at&nbsp;7:07</a>.

<table align="left"><tr><td><b>Before:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/flights-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/flights-older-phone.webp"><img src="pictures/flights-older.webp" width="397" alt="Flight list. Before: skill V30 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by Claude Opus 5.6<br><a href="pictures/flights.webp"><picture><source media="(max-width: 760px)" srcset="pictures/flights-phone.webp"><img src="pictures/flights.webp" width="409" alt="Flight list. Now: skill V31 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/flights-astra-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/flights-astra-older-phone.webp"><img src="pictures/flights-astra-older.webp" width="460" alt="Flight list. Before: skill V30 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by GPT-6.3 Astra<br><a href="pictures/flights-astra.webp"><picture><source media="(max-width: 760px)" srcset="pictures/flights-astra-phone.webp"><img src="pictures/flights-astra.webp" width="460" alt="Flight list. Now: skill V31 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: about the same.** On all four pages $179 comes first, in color and marked as the cheapest. Claude’s page has less blue now, and the word “Cheapest” stands next to the price, so the list is a little calmer. Astra’s page lost its title and repeats a small plane in every row. Sajid keeps the flights in the order of time and colors only the price.


<details>
<summary>Phone pictures and notes</summary>

<p>Both pages lost the control for the order. The request did not ask for one. On a phone, Astra’s page does not say that the cheapest flight comes first.</p>
<p>All eight flights are right on all four pages.</p>
<p><b>V31 by Claude Opus 5.6, on a phone</b><br><img src="pictures/flights-phone.webp" width="200" alt="Flight list. V31 by Claude Opus 5.6, on a phone"></p>
<p><b>V31 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/flights-astra-phone.webp" width="200" alt="Flight list. V31 by GPT-6.3 Astra, on a phone"></p>

</details>

## 16. Task manager

Is a list of tasks easy to read?

**The request:** Build a light mode task manager. Let me add tasks, see all tasks or just Work, Personal or Shopping, and mark them complete. Show what each task involves, when it’s due and its priority.

**Sajid’s design:** Sajid shows a beginner’s app after some corrections, not a finished design. The groups are at the left. Each task has its own card with a blue button. <a href="https://www.youtube.com/watch?v=LoWnyGLot9M&t=94s">Watch it in the video at&nbsp;1:34</a>.

<table align="left"><tr><td><b>Before:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/tasks-older.webp"><img src="pictures/tasks-older.webp" width="460" alt="Task manager. Before: skill V30 · built by Claude Opus 5.6"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by Claude Opus 5.6<br><a href="pictures/tasks.webp"><img src="pictures/tasks.webp" width="460" alt="Task manager. Now: skill V31 · built by Claude Opus 5.6"></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/tasks-astra-older.webp"><img src="pictures/tasks-astra-older.webp" width="460" alt="Task manager. Before: skill V30 · built by GPT-6.3 Astra"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by GPT-6.3 Astra<br><a href="pictures/tasks-astra.webp"><img src="pictures/tasks-astra.webp" width="460" alt="Task manager. Now: skill V31 · built by GPT-6.3 Astra"></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: about the same.** Claude’s page now shows the whole form for a new task, and before there was only a button. So people see at once what they can enter, but the list starts lower now, above all on a phone. Astra’s rows all have the same height now and are easier to scan. But “Today” has no color any more, so the most urgent task stands out less.


<details>
<summary>Phone pictures and notes</summary>

<p>Both pages have square check boxes now, and before they were round.</p>
<p>Astra’s page shows a larger ring for the finished tasks.</p>
<p>All tasks are made up, because the request names none.</p>
<p><b>V31 by Claude Opus 5.6, on a phone</b><br><img src="pictures/tasks-phone.webp" width="200" alt="Task manager. V31 by Claude Opus 5.6, on a phone"></p>
<p><b>V31 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/tasks-astra-phone.webp" width="200" alt="Task manager. V31 by GPT-6.3 Astra, on a phone"></p>

</details>

## 17. AI model settings

Is it clear what is selected and what is connected?

**The request:** Make a dark mode settings section where I can choose a model and manage connections. Safe &amp; Stable is selected, with Fastest and Experimental also available. Drive and Email are connected. Let me connect GitHub.

**Sajid’s design:** Three cards with large icons. The selected one is yellow, and so is the word “Connected”. <a href="https://www.youtube.com/watch?v=-O1ds-kPUZg&t=586s">Watch it in the video at&nbsp;9:46</a>.

<table align="left"><tr><td><b>Before:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/model-older.webp"><img src="pictures/model-older.webp" width="460" alt="AI model settings. Before: skill V30 · built by Claude Opus 5.6"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by Claude Opus 5.6<br><a href="pictures/model.webp"><img src="pictures/model.webp" width="440" alt="AI model settings. Now: skill V31 · built by Claude Opus 5.6"></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/model-astra-older.webp"><img src="pictures/model-astra-older.webp" width="440" alt="AI model settings. Before: skill V30 · built by GPT-6.3 Astra"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by GPT-6.3 Astra<br><a href="pictures/model-astra.webp"><img src="pictures/model-astra.webp" width="435" alt="AI model settings. Now: skill V31 · built by GPT-6.3 Astra"></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: about the same.** The selected model is clear on all four pages, and so is what is connected. Astra’s “Connect” button is white now, so the one thing that is still to do stands out more. Claude’s page lost the large box around everything and is closer to Sajid’s design. Its “Connect” button is blue now.


<details>
<summary>Phone pictures and notes</summary>

<p>On Claude’s page “Disconnect” became “Manage”.</p>
<p>The request names no color. Sajid uses yellow.</p>
<p><b>V31 by Claude Opus 5.6, on a phone</b><br><img src="pictures/model-phone.webp" width="200" alt="AI model settings. V31 by Claude Opus 5.6, on a phone"></p>
<p><b>V31 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/model-astra-phone.webp" width="200" alt="AI model settings. V31 by GPT-6.3 Astra, on a phone"></p>

</details>

## 18. AI fine-tuning panel

Do many different settings fit into one small panel?

**The request:** Build a dark mode panel for fine-tuning my AI model. I can choose the training data (All), the number of examples (67), the content filter (Strict), whether to save chats (Yes) and the voice (Casual), turn web access on or off, and set creativity from 0 to 100, now at 53. I also need to reset the defaults or apply my changes.

**Sajid’s design:** One row for each setting: the name at the left and the control at the right. “Apply changes” is the only white button. <a href="https://www.youtube.com/watch?v=-O1ds-kPUZg&t=526s">Watch it in the video at&nbsp;8:46</a>.

<table align="left"><tr><td><b>Before:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/tuning-older.webp"><img src="pictures/tuning-older.webp" width="460" alt="AI fine-tuning panel. Before: skill V30 · built by Claude Opus 5.6"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by Claude Opus 5.6<br><a href="pictures/tuning.webp"><img src="pictures/tuning.webp" width="460" alt="AI fine-tuning panel. Now: skill V31 · built by Claude Opus 5.6"></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/tuning-astra-older.webp"><img src="pictures/tuning-astra-older.webp" width="460" alt="AI fine-tuning panel. Before: skill V30 · built by GPT-6.3 Astra"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by GPT-6.3 Astra<br><a href="pictures/tuning-astra.webp"><img src="pictures/tuning-astra.webp" width="460" alt="AI fine-tuning panel. Now: skill V31 · built by GPT-6.3 Astra"></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: about the same.** All seven settings still fit into one small panel, and the main button is clear. The slider is longer on both pages now, so it is easier to set a value. Claude’s page does not show the ends 0 and 100 any more, so people cannot see the range. Sajid’s button is white, and both pages use a color.


<details>
<summary>Phone pictures and notes</summary>

<p>Astra’s number field now has small arrows.</p>
<p>Claude’s labels are smaller and its rows have the same height.</p>
<p><b>V31 by Claude Opus 5.6, on a phone</b><br><img src="pictures/tuning-phone.webp" width="200" alt="AI fine-tuning panel. V31 by Claude Opus 5.6, on a phone"></p>
<p><b>V31 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/tuning-astra-phone.webp" width="200" alt="AI fine-tuning panel. V31 by GPT-6.3 Astra, on a phone"></p>

</details>

## 19. Account settings

Is it clear which tab is open and how to save?

**The request:** Build a dark mode settings form where I can switch between Account and Password. Start on Account and let me edit my name (Pedro Duarte) and username (@peduarte) and save changes.

**Sajid’s design:** Sajid shows this as an example of tabs. It is not his own design. The open tab is lighter, and the form is in its own box. <a href="https://www.youtube.com/watch?v=41IMbwQR-dc&t=424s">Watch it in the video at&nbsp;7:04</a>.

<table align="left"><tr><td><b>Before:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/account-older.webp"><img src="pictures/account-older.webp" width="460" alt="Account settings. Before: skill V30 · built by Claude Opus 5.6"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by Claude Opus 5.6<br><a href="pictures/account.webp"><img src="pictures/account.webp" width="427" alt="Account settings. Now: skill V31 · built by Claude Opus 5.6"></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/account-astra-older.webp"><img src="pictures/account-astra-older.webp" width="460" alt="Account settings. Before: skill V30 · built by GPT-6.3 Astra"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by GPT-6.3 Astra<br><a href="pictures/account-astra.webp"><img src="pictures/account-astra.webp" width="460" alt="Account settings. Now: skill V31 · built by GPT-6.3 Astra"></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: about the same, and Claude’s page is plainer.** The open tab and the save button are clear on all four pages. The large title “Settings” is gone on both new pages, and the request did not ask for one. Claude’s tabs stand above the box now and its save button is at the left, both as in Sajid’s design. Claude’s page also lost its small icons, and Astra’s page kept them.


<details>
<summary>Phone pictures and notes</summary>

<p>Sajid’s design has no icons and no title here.</p>
<p><b>V31 by Claude Opus 5.6, on a phone</b><br><img src="pictures/account-phone.webp" width="200" alt="Account settings. V31 by Claude Opus 5.6, on a phone"></p>
<p><b>V31 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/account-astra-phone.webp" width="200" alt="Account settings. V31 by GPT-6.3 Astra, on a phone"></p>

</details>

## 20. Font size setting

Can people compare four sizes and see which one is selected?

**The request:** Build a dark mode setting where I can pick a font size. Small is 16 pixels for smartphones, Medium is 18 for laptops, Large is 20 for desktops and Extreme is 24 for 4K screens. Medium is selected. Add a link to learn more.

**Sajid’s design:** Four cards in one row. The selected one has a blue check mark. The number is bold, and “pixels” is small. <a href="https://www.youtube.com/watch?v=qyomWr_C_jA&t=519s">Watch it in the video at&nbsp;8:39</a>.

<table align="left"><tr><td><b>Before:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/fontsize-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/fontsize-older-phone.webp"><img src="pictures/fontsize-older.webp" width="459" alt="Font size setting. Before: skill V30 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by Claude Opus 5.6<br><a href="pictures/fontsize.webp"><picture><source media="(max-width: 760px)" srcset="pictures/fontsize-phone.webp"><img src="pictures/fontsize.webp" width="451" alt="Font size setting. Now: skill V31 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/fontsize-astra-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/fontsize-astra-older-phone.webp"><img src="pictures/fontsize-astra-older.webp" width="460" alt="Font size setting. Before: skill V30 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by GPT-6.3 Astra<br><a href="pictures/fontsize-astra.webp"><picture><source media="(max-width: 760px)" srcset="pictures/fontsize-astra-phone.webp"><img src="pictures/fontsize-astra.webp" width="460" alt="Font size setting. Now: skill V31 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: about the same, and Claude’s page is plainer.** The four sizes are easy to compare, and the selected one is clear on all four pages. Claude’s page lost the small pictures of a phone, a laptop and a screen, so it is plainer. Each card still names its device. Astra’s page kept these pictures and has a box around everything now.


<details>
<summary>Phone pictures and notes</summary>

<p>Sajid’s cards have no such pictures.</p>
<p><b>V31 by Claude Opus 5.6, on a phone</b><br><img src="pictures/fontsize-phone.webp" width="200" alt="Font size setting. V31 by Claude Opus 5.6, on a phone"></p>
<p><b>V31 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/fontsize-astra-phone.webp" width="200" alt="Font size setting. V31 by GPT-6.3 Astra, on a phone"></p>

</details>

## 21. Payment failed message

Do people see that it is serious and what to do next?

**The request:** Build the message people see when their payment fails, in dark mode. Their account will be terminated within 48 hours. They can try again or cancel.

**Sajid’s design:** Sajid uses this message to explain colors. Its sizes and buttons are only a sketch. The title is red and “Try again” is yellow-green. <a href="https://www.youtube.com/watch?v=vvPklRN0Tco&t=31s">Watch it in the video at&nbsp;0:31</a>.

<table align="left"><tr><td><b>Before:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/payment-older.webp"><img src="pictures/payment-older.webp" width="460" alt="Payment failed message. Before: skill V30 · built by Claude Opus 5.6"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by Claude Opus 5.6<br><a href="pictures/payment.webp"><img src="pictures/payment.webp" width="445" alt="Payment failed message. Now: skill V31 · built by Claude Opus 5.6"></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/payment-astra-older.webp"><img src="pictures/payment-astra-older.webp" width="457" alt="Payment failed message. Before: skill V30 · built by GPT-6.3 Astra"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by GPT-6.3 Astra<br><a href="pictures/payment-astra.webp"><img src="pictures/payment-astra.webp" width="413" alt="Payment failed message. Now: skill V31 · built by GPT-6.3 Astra"></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: shorter, but also a little harder.** The red title, “48 hours” and “Try again” are clear on all four pages. Both texts are shorter now and no longer say that the account is safe when the payment arrives. Claude’s warning sign is gone too, so its card is plainer. Astra’s “Try again” is white now and not light purple, so it stands out more.


<details>
<summary>Phone pictures and notes</summary>

<p>The new texts say only what the request says, and Sajid’s message is the same. People must understand from “Try again” what helps.</p>
<p>Astra’s card still has the drawing of a bank card.</p>
<p><b>V31 by Claude Opus 5.6, on a phone</b><br><img src="pictures/payment-phone.webp" width="200" alt="Payment failed message. V31 by Claude Opus 5.6, on a phone"></p>
<p><b>V31 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/payment-astra-phone.webp" width="200" alt="Payment failed message. V31 by GPT-6.3 Astra, on a phone"></p>

</details>

## 22. Website menu

Is it clear which link the mouse points at?

**The request:** Build just the navigation for my website in dark mode. It has Home, About and Services. As I move the mouse across it, make it clear which link I’m pointing at.

**Sajid’s design:** The link under the mouse gets a lighter box and yellow text. <a href="https://www.youtube.com/watch?v=hZh-CiPt91w&t=240s">Watch it in the video at&nbsp;4:00</a>.

<table align="left"><tr><td><b>Before:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/nav-older.webp"><img src="pictures/nav-older.webp" width="411" alt="Website menu. Before: skill V30 · built by Claude Opus 5.6"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by Claude Opus 5.6<br><a href="pictures/nav.webp"><img src="pictures/nav.webp" width="402" alt="Website menu. Now: skill V31 · built by Claude Opus 5.6"></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/nav-astra-older.webp"><img src="pictures/nav-astra-older.webp" width="460" alt="Website menu. Before: skill V30 · built by GPT-6.3 Astra"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by GPT-6.3 Astra<br><a href="pictures/nav-astra.webp"><img src="pictures/nav-astra.webp" width="429" alt="Website menu. Now: skill V31 · built by GPT-6.3 Astra"></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: clearer on Astra’s page, about the same on Claude’s.** In all four pictures the mouse points at “About”. On Astra’s old page the line under “About” looked like the mark for the open page, and “Home” had no mark. Now “Home” has the line and “About” has a lighter box, as in Sajid’s design. Claude’s “About” is a bright green box now, which is much stronger than the light box in Sajid’s design.


<details>
<summary>Phone pictures and notes</summary>

<p>The AI drew the arrow of the mouse on the older pages. The new pages have none. On Astra’s new page we put the mouse on “About” for the picture, and a screenshot does not show it.</p>
<p>There is no mouse on a phone.</p>
<p><b>V31 by Claude Opus 5.6, on a phone</b><br><img src="pictures/nav-phone.webp" width="200" alt="Website menu. V31 by Claude Opus 5.6, on a phone"></p>
<p><b>V31 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/nav-astra-phone.webp" width="200" alt="Website menu. V31 by GPT-6.3 Astra, on a phone"></p>

</details>

## 23. Top of a website

Is it clear at once what the tool does?

**The request:** Build the opening section for Ratio in light mode. It generates a spacing scale from one base size. Let visitors change the base, see the steps and how the spacing changes in a sample plan, start free or read the docs.

**Sajid’s design:** A large title and a blue button at the left. The tool itself is at the right, with one step in blue. <a href="https://www.youtube.com/watch?v=DBJoepxxQdg&t=344s">Watch it in the video at&nbsp;5:44</a>.

<table align="left"><tr><td><b>Before:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/ratio-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/ratio-older-phone.webp"><img src="pictures/ratio-older.webp" width="460" alt="Top of a website. Before: skill V30 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by Claude Opus 5.6<br><a href="pictures/ratio.webp"><picture><source media="(max-width: 760px)" srcset="pictures/ratio-phone.webp"><img src="pictures/ratio.webp" width="460" alt="Top of a website. Now: skill V31 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/ratio-astra-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/ratio-astra-older-phone.webp"><img src="pictures/ratio-astra-older.webp" width="460" alt="Top of a website. Before: skill V30 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by GPT-6.3 Astra<br><a href="pictures/ratio-astra.webp"><picture><source media="(max-width: 760px)" srcset="pictures/ratio-astra-phone.webp"><img src="pictures/ratio-astra.webp" width="460" alt="Top of a website. Now: skill V31 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: about the same on Astra’s page, mixed on Claude’s.** Claude’s page is much calmer now, and its list of sizes has bars, as in Sajid’s design. But it shows only one base number. Before, two columns next to the plan compared the spaces for 16 and 24 pixels, and that explained the tool better. On Astra’s page the sizes stand inside the colored stripes now, and its sample plan is a little crowded.


<details>
<summary>Phone pictures and notes</summary>

<p>All sizes are right for their base: 16 pixels on Claude’s page and 8 on Astra’s.</p>
<p>Claude’s logo and the name at the top are gone. The name Ratio is still in the text.</p>
<p>The plans, their names and their prices are made up.</p>
<p><b>V31 by Claude Opus 5.6, on a phone</b><br><img src="pictures/ratio-phone.webp" width="200" alt="Top of a website. V31 by Claude Opus 5.6, on a phone"></p>
<p><b>V31 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/ratio-astra-phone.webp" width="200" alt="Top of a website. V31 by GPT-6.3 Astra, on a phone"></p>

</details>

## 24. Four colors website

Does the page use only the four colors that it explains?

**The request:** Build my one-page website “You need 4 colors” in light mode. It explains the idea: two colors for text and background, one accent for important things and an optional extra color. People can try other colors on the page with a hue slider or by typing a number, now 141. Show the CSS for light and dark mode and let them copy it. Add a link to how it works and a switch to dark mode.

**Sajid’s design:** Title, text and slider are at the left, the code is at the right. The whole page is light green and changes with the slider. <a href="https://www.youtube.com/watch?v=AmY3db_Qs94&t=58s">Watch it in the video at&nbsp;0:58</a>.

<table align="left"><tr><td><b>Before:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/colors-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/colors-older-phone.webp"><img src="pictures/colors-older.webp" width="427" alt="Four colors website. Before: skill V30 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by Claude Opus 5.6<br><a href="pictures/colors.webp"><picture><source media="(max-width: 760px)" srcset="pictures/colors-phone.webp"><img src="pictures/colors.webp" width="460" alt="Four colors website. Now: skill V31 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/colors-astra-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/colors-astra-older-phone.webp"><img src="pictures/colors-astra-older.webp" width="377" alt="Four colors website. Before: skill V30 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by GPT-6.3 Astra<br><a href="pictures/colors-astra.webp"><picture><source media="(max-width: 760px)" srcset="pictures/colors-astra-phone.webp"><img src="pictures/colors-astra.webp" width="355" alt="Four colors website. Now: skill V31 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: a little better, but Claude’s page is much longer.** Claude’s four colors stand at the right now, next to the title and the slider. A large green part now holds the code, and three sample cards explain how it works. But the page is much longer, people must scroll to see the code, and the small color dots in the code are gone. On Astra’s page these dots moved next to the names, and the copy buttons are green now.


<details>
<summary>Phone pictures and notes</summary>

<p>Both pages show the hue 141 and the code for light and dark mode.</p>
<p>Claude’s sample cards show a concert that is made up.</p>
<p><b>V31 by Claude Opus 5.6, on a phone</b><br><img src="pictures/colors-phone.webp" width="200" alt="Four colors website. V31 by Claude Opus 5.6, on a phone"></p>
<p><b>V31 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/colors-astra-phone.webp" width="200" alt="Four colors website. V31 by GPT-6.3 Astra, on a phone"></p>

</details>

## 25. Color tool

Is it clear that two sliders set all colors, and what each color is for?

**The request:** Build UI Colors, my tool for picking the colors of an app, in light mode. One slider goes from neutral to vivid and one from warmer to cooler, and the colors change as I move them. Show 3 colors for backgrounds, 2 for text, 3 for borders, 2 for actions and 4 for alerts. Give four short tips: contrast, gradients, highlights and shadows. I also need to see the code, preview the alerts and switch to dark mode.

**Sajid’s design:** The sliders and tips are at the left, all colors in groups at the right. The page itself uses the chosen colors. <a href="https://www.youtube.com/watch?v=vvPklRN0Tco&t=448s">Watch it in the video at&nbsp;7:28</a>.

<table align="left"><tr><td><b>Before:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/palette-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/palette-older-phone.webp"><img src="pictures/palette-older.webp" width="460" alt="Color tool. Before: skill V30 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by Claude Opus 5.6<br><a href="pictures/palette.webp"><picture><source media="(max-width: 760px)" srcset="pictures/palette-phone.webp"><img src="pictures/palette.webp" width="458" alt="Color tool. Now: skill V31 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/palette-astra-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/palette-astra-older-phone.webp"><img src="pictures/palette-astra-older.webp" width="426" alt="Color tool. Before: skill V30 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by GPT-6.3 Astra<br><a href="pictures/palette-astra.webp"><picture><source media="(max-width: 760px)" srcset="pictures/palette-astra-phone.webp"><img src="pictures/palette-astra.webp" width="456" alt="Color tool. Now: skill V31 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: larger colors on both pages.** The fields with the colors are larger on both pages. On Astra’s page the name and the value now stand inside each field, so they clearly belong to it. Claude’s sliders moved to the top, over the full width, and Sajid has them at the left. Claude’s page is also taller now, so the alerts and the tips are further down.


<details>
<summary>Phone pictures and notes</summary>

<p>Both pages show the right number of colors: 3, 2, 3, 2 and 4.</p>
<p>Claude’s page shows the code. On Astra’s page it is behind a button.</p>
<p>Claude’s page uses the chosen colors for itself, as Sajid’s does. Astra’s page stays almost white.</p>
<p><b>V31 by Claude Opus 5.6, on a phone</b><br><img src="pictures/palette-phone.webp" width="200" alt="Color tool. V31 by Claude Opus 5.6, on a phone"></p>
<p><b>V31 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/palette-astra-phone.webp" width="200" alt="Color tool. V31 by GPT-6.3 Astra, on a phone"></p>

</details>

## 26. Last part of a website

Does the end of the page ask people to do something?

**The request:** Build the last part of the home page for my web agency, Almost…, in light mode. We don’t take ourselves too seriously. Ask people to hire us, then end with the footer. It says we build websites that load in under a minute, links to our GitHub, LinkedIn, X and YouTube, and gives our address (3 Way, 69th Street, Somewhere), phone (123-456-7890) and email (bye@almost.dev).

**Sajid’s design:** A large friendly line with one button, and much empty space around it. The footer below has its own darker color. <a href="https://www.youtube.com/watch?v=-uyI0TjhXdk&t=672s">Watch it in the video at&nbsp;11:12</a>.

<table align="left"><tr><td><b>Before:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/footer-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/footer-older-phone.webp"><img src="pictures/footer-older.webp" width="460" alt="Last part of a website. Before: skill V30 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by Claude Opus 5.6<br><a href="pictures/footer.webp"><picture><source media="(max-width: 760px)" srcset="pictures/footer-phone.webp"><img src="pictures/footer.webp" width="460" alt="Last part of a website. Now: skill V31 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/footer-astra-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/footer-astra-older-phone.webp"><img src="pictures/footer-astra-older.webp" width="460" alt="Last part of a website. Before: skill V30 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V31 · built by GPT-6.3 Astra<br><a href="pictures/footer-astra.webp"><picture><source media="(max-width: 760px)" srcset="pictures/footer-astra-phone.webp"><img src="pictures/footer-astra.webp" width="460" alt="Last part of a website. Now: skill V31 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: more character on Astra’s page, mixed on Claude’s.** Astra drew two eyes that look over the edge of the footer, and the footer has its own stronger color, as in Sajid’s design. Claude’s large box looks like a loading bar that almost ends, which fits the name “Almost…”. But Claude’s footer has the same color as the page now, its text is small, and there is empty space below it. Both pages still have one clear button.


<details>
<summary>Phone pictures and notes</summary>

<p>Claude’s page now names the four social sites in words. Before, it showed their logos, and we covered these with gray boxes.</p>
<p>Astra’s smiling flower is gone.</p>
<p>The strong color does not go over the full width of Claude’s page any more.</p>
<p>Both AI models wrote the funny lines themselves. The address, phone and email are from the request.</p>
<p><b>V31 by Claude Opus 5.6, on a phone</b><br><img src="pictures/footer-phone.webp" width="200" alt="Last part of a website. V31 by Claude Opus 5.6, on a phone"></p>
<p><b>V31 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/footer-astra-phone.webp" width="200" alt="Last part of a website. V31 by GPT-6.3 Astra, on a phone"></p>

</details>

## More about the tests

<details>
<summary>How we tested</summary>

Each AI model built each page one time. It got only the request and the skill. It could look at pictures of its own page and correct it up to three times.

We looked at pictures of every page on a computer and on a phone. Are all facts of the request there? Is anything cut off? Do the layout, the sizes, the spacing and the colors work?

These tests are only about how a page looks. The buttons, menus and players do not have to work.

- Six requests are new: the week, the plans, the dashboard, the shoe shop, the blog and the billing card. For these we built the V30 pages again, so both sides have the same request. A difference between left and right does not come from the new request. The other 20 screens show the V30 pages from our last test.
- On the 20 older pages Claude was set to think more (effort “high”). On all new pages, and on the six V30 pages that we built again, it was set to “medium”. So a plainer page by Claude can come from this setting, from the new text or from luck. We do not know which.
- Ten screens have older pages from before we told the AI models that the tests are only about how a page looks: revenue, bills, appointment, package, boarding pass, playlist, review, travel, flights and Claude’s task manager. So some of them have working parts. We did not judge that.

</details>

<details>
<summary>What is new in V31</summary>

V31 corrects places where our pages did not look like Sajid’s designs.

- Progress: the color shows the part that is done or paid. The part that is still open is gray.
- A limit: the bar is quiet and gray. On a card that shows only how much is left, the bar comes first and the large, thin amount stands under it.
- A rating: one star, the score and the number of ratings. Not five stars.
- Plans: the name, the price and the button are in the middle, with much space around the price. The list shows only what the plan includes.
- Colors of a product: the name of the chosen color stands once, above the colors.
- Less text: the AI takes out titles, labels and sentences that nobody needs.

</details>

<details>
<summary>What we did not test</summary>

- **A second try:** We built each page one time. The same AI makes a different page each time, so one good or weak page can be luck.
- **Working pages:** We did not test if a button, a menu or a form does something.
- **Movement:** We looked at pictures, not at moving parts.
- **Points:** We did not give points. The results say what we see on the pages.
- **Which AI model is better:** These tests do not answer that. Compare the old and the new page of one AI model, not one AI model with the other.

</details>

<details>
<summary>Where do the pictures come from?</summary>

They are our own screenshots. The AI drew everything in them with code. We cut only empty space around the pages. All pictures of one screen have the same scale, so you can compare the text sizes. On a phone you see the wide pages as they look on a phone. The results describe the pages on a computer.

People, shops, flights and numbers are test content. On Claude’s older page with the footer, gray boxes cover the logos of other companies. That page showed the real logos.

</details>

## Use the skill

You need only one folder: ui-design. Copy it into the skills folder of your AI agent. Our GitHub project also has 14 older skills. Do not install them together with this one.

[Open the folder](../../skills/ui-design) · [How to install](../../README.md#install) · [Download it as a ZIP](https://github.com/raythurnvoid/sajid-ui-skills/releases/download/ui-design-v31/ui-design-v31.zip)

This page also works offline: download [overview.html](overview.html) and open it in a browser.
