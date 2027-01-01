<!-- Made by tests/overview.mjs from data.mjs. Change the text there. -->

# 26 tests of V30 of our design skill

A skill is a text with design rules that an AI reads before it designs a page. Two AI models designed the same 26 screens with V30, our newest text, and you see each new page next to an older one by the same model. The request is the same for all four pages. The skill is made from the videos of Sajid, who teaches UI design, so each test also links to the design in the video. “No self-check” means that the AI did not look at that old page and correct it.

[See the 4 tests of V29](../v29/README.md) · [See the 12 tests of V28](../v28/README.md)

## 1. Revenue card

Does one number lead, and is the main button easy to find?

**The request:** Design a mockup of a revenue card for my app, Acme Analytics, in dark mode. Our brand colors are black, white and gray. It’s for November 2026. Revenue is $48,250, up 12.4% from last month. MRR is $4,100, churn is 1.2% and LTV is $980. It was updated 2 hours ago. The card opens the report’s detail page. That’s the main thing people should do here, and the button says “View report”. This card should catch the eye when someone opens the app.

**Sajid’s design:** A large bold number, a line under it, three values and a white button at the bottom right. <a href="https://www.youtube.com/watch?v=FAGDMbL5SHQ&t=407s">Watch it in the video at&nbsp;6:47</a>.

<table align="left"><tr><td><b>Before:</b> skill V29 · built by Claude Opus 5.6<br><a href="pictures/revenue-older.webp"><img src="pictures/revenue-older.webp" width="436" alt="Revenue card. Before: skill V29 · built by Claude Opus 5.6"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/revenue.webp"><img src="pictures/revenue.webp" width="401" alt="Revenue card. Now: skill V30 · built by Claude Opus 5.6"></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V29 · built by GPT-6.3 Astra<br><a href="pictures/revenue-astra-older.webp"><img src="pictures/revenue-astra-older.webp" width="457" alt="Revenue card. Before: skill V29 · built by GPT-6.3 Astra"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/revenue-astra.webp"><img src="pictures/revenue-astra.webp" width="460" alt="Revenue card. Now: skill V30 · built by GPT-6.3 Astra"></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: a bolder number, but also a smaller one.** The large number is bolder on both cards, but also a little smaller: 48px now, and before 56px on Claude’s card and 52px on Astra’s. It still leads, so the card is not worse. But on Astra’s card its characters now stand a little too close together. The date moved next to the name “Revenue”. The months before November are made up, as before, and neither card says so.


<details>
<summary>Phone pictures and notes</summary>

<p>On Astra’s old card the small “12.4%” was slightly bolder than the large number. Now it is not.</p>
<p>Both AI models told us in their answer that the line is made up.</p>
<p><b>V30 by Claude Opus 5.6, on a phone</b><br><img src="pictures/revenue-phone.webp" width="200" alt="Revenue card. V30 by Claude Opus 5.6, on a phone"></p>
<p><b>V30 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/revenue-astra-phone.webp" width="200" alt="Revenue card. V30 by GPT-6.3 Astra, on a phone"></p>

</details>

## 2. Monthly bills

Do the two amounts stand out, and is it clear that the search found nothing?

**The request:** Build the recurring bills screen for my budgeting app in dark mode. Keep it black and gray, with magenta as our only brand color. The top row has the title, a button to add a bill, and the search with a filter. Adding a bill is the main action, so keep the search quiet next to it. Below that comes the summary for December, with what I still owe at the left, a donut chart in the middle and what I’ve paid at the right. Then come the bills. Show what happens when I search for ‘gym’ and nothing matches.<br>Paid: rent $980 on Dec 1, internet $45 on Dec 5, phone $32 on Dec 8, video streaming $16 on Dec 10.<br>Still to pay: electricity $76 on Dec 22, car insurance $118 on Dec 27, music $11 on Dec 29.

**Sajid’s design:** The title, the search and a plus button share the top row. The donut chart stands between the two amounts. <a href="https://www.youtube.com/watch?v=3OxMNHG4usM&t=199s">Watch it in the video at&nbsp;3:19</a>.

<table align="left"><tr><td><b>Before:</b> skill V29 · built by Claude Opus 5.6<br><a href="pictures/bills-older.webp"><img src="pictures/bills-older.webp" width="460" alt="Monthly bills. Before: skill V29 · built by Claude Opus 5.6"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/bills.webp"><img src="pictures/bills.webp" width="451" alt="Monthly bills. Now: skill V30 · built by Claude Opus 5.6"></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V29 · built by GPT-6.3 Astra<br><a href="pictures/bills-astra-older.webp"><img src="pictures/bills-astra-older.webp" width="451" alt="Monthly bills. Before: skill V29 · built by GPT-6.3 Astra"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/bills-astra.webp"><img src="pictures/bills-astra.webp" width="451" alt="Monthly bills. Now: skill V30 · built by GPT-6.3 Astra"></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: bolder amounts, and one color with one meaning.** The two amounts are bold now, so people see them first. On Astra’s page magenta now marks what is still to pay, and before it marked what is paid. On Claude’s page it already did. Claude moved “Add bill” to the left of the search, so the main button is no longer at the edge. Both pages show the search for “gym”, a short text that nothing was found, and “Clear search” under it.


<details>
<summary>Phone pictures and notes</summary>

<p>Our pictures show the search for “gym”, so you do not see the list of bills in them.</p>
<p><b>V30 by Claude Opus 5.6, on a phone</b><br><img src="pictures/bills-phone.webp" width="200" alt="Monthly bills. V30 by Claude Opus 5.6, on a phone"></p>
<p><b>V30 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/bills-astra-phone.webp" width="200" alt="Monthly bills. V30 by GPT-6.3 Astra, on a phone"></p>

</details>

## 3. Weekly website report

Is it easy to compare this week with last week, with four cards and nothing else?

**The request:** Show me how my site did this week compared with last week in dark mode. I want only four summary cards, one each for visitors, page views, bounce rate and average visit duration. Nothing else on the page. We had 9,240 visitors this week and 8,250 last week, 31,590 page views after 27,000, a bounce rate of 41% after 44%, and an average visit of 2 min 36 s after 2 min 48 s.

**Sajid’s design:** In the video, these four cards are part of a larger page with a menu and a chart. We compare only the cards. Each one has a value, its change and a small line. <a href="https://www.youtube.com/watch?v=H0hhK4wP7pU&t=421s">Watch it in the video at&nbsp;7:01</a>.

<table align="left"><tr><td><b>Before:</b> skill V29 · built by Claude Opus 5.6<br><a href="pictures/week-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/week-older-phone.webp"><img src="pictures/week-older.webp" width="846" alt="Weekly website report. Before: skill V29 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Now:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/week.webp"><picture><source media="(max-width: 760px)" srcset="pictures/week-phone.webp"><img src="pictures/week.webp" width="840" alt="Weekly website report. Now: skill V30 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V29 · built by GPT-6.3 Astra<br><a href="pictures/week-astra-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/week-astra-older-phone.webp"><img src="pictures/week-astra-older.webp" width="937" alt="Weekly website report. Before: skill V29 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Now:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/week-astra.webp"><picture><source media="(max-width: 760px)" srcset="pictures/week-astra-phone.webp"><img src="pictures/week-astra.webp" width="940" alt="Weekly website report. Now: skill V30 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: the numbers are bolder, and their units stay together.** The large numbers are bold on both pages now, so people see them first. Before, they were thin on Claude’s page, and the small “12% more” stood out more. Claude’s “2 min 36 s” is one value now: before, “min” and “s” were small and gray. All numbers are right. Two problems: Astra’s arrows are so small now that they are hard to see. And the earlier weeks in the small lines are made up, as before, and neither page says so.


<details>
<summary>Phone pictures and notes</summary>

<p>Claude made up six earlier weeks and Astra eleven. Both said so in their answer to us.</p>
<p>Astra left out the words “this week” beside each number.</p>
<p><b>V30 by Claude Opus 5.6, on a phone</b><br><img src="pictures/week-phone.webp" width="200" alt="Weekly website report. V30 by Claude Opus 5.6, on a phone"></p>
<p><b>V30 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/week-astra-phone.webp" width="200" alt="Weekly website report. V30 by GPT-6.3 Astra, on a phone"></p>

</details>

## 4. Price plans

Can people compare three plans with many details, and is the recommended plan clear?

**The request:** Build the pricing section for our deployment tool in dark mode, on a neutral dark background. Our brand color is blue. We offer Junior, Mid-level and Senior plans, and we recommend Senior. The prices are per month for a whole team, and people can cancel any time.<br>Junior is $12, with 3 projects, 300 build minutes a month and logs for 7 days.<br>Mid-level is $39, with 15 projects, 2,000 build minutes a month and logs for 30 days.<br>Senior is $89, with 60 projects, 10,000 build minutes a month and logs for 1 year.<br>On every plan, an extra build minute costs $0.02.<br>Every plan has the build cache, encrypted secrets and email support. Mid-level and Senior also have gradual releases and release approval. Only Senior has single sign-on, the audit log and phone support.<br>Customers often ask what some of these mean, so we want to explain them:<br>Build cache: We keep the packages from your last build. The next build only downloads what changed, so it starts sooner.<br>Encrypted secrets: We encrypt your keys and passwords before we store them. Your team sees their names, but only your running app can read the values.<br>Gradual releases: A new version goes to 5% of your visitors first. If errors go up, everyone gets the old version back.<br>Release approval: A second person has to say yes before a version goes live. You choose which projects need it.<br>Single sign-on: Your team signs in with the company account. When someone leaves the company, they lose access here too.<br>Audit log: You see who changed a setting or released a version, and when. You can export the list for an inspection.

**Sajid’s design:** Senior comes first, with a blue border and the only filled button. Each feature is on the same row in all three plans and ends with an arrow. <a href="https://www.youtube.com/watch?v=FAGDMbL5SHQ&t=498s">Watch it in the video at&nbsp;8:18</a>.

<table align="left"><tr><td><b>Before:</b> skill V29 · built by Claude Opus 5.6<br><a href="pictures/plans-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/plans-older-phone.webp"><img src="pictures/plans-older.webp" width="940" alt="Price plans. Before: skill V29 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Now:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/plans.webp"><picture><source media="(max-width: 760px)" srcset="pictures/plans-phone.webp"><img src="pictures/plans.webp" width="927" alt="Price plans. Now: skill V30 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V29 · built by GPT-6.3 Astra<br><a href="pictures/plans-astra-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/plans-astra-older-phone.webp"><img src="pictures/plans-astra-older.webp" width="934" alt="Price plans. Before: skill V29 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Now:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/plans-astra.webp"><picture><source media="(max-width: 760px)" srcset="pictures/plans-astra-phone.webp"><img src="pictures/plans-astra.webp" width="901" alt="Price plans. Now: skill V30 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: the prices are bolder, the rest is about the same.** The prices are bold now on both pages. Senior, the plan we recommend, still has the blue border and the only filled button, and its blue background is stronger on Claude’s page. All prices, limits and features are in view at once, and each feature is on the same row in all three plans. Claude still puts Senior last on a computer, and Sajid puts it first. Astra puts it first. Astra’s first list now has an icon on each line, and the numbers stand inside the text now, not in their own column at the right, so they are a little harder to compare.


<details>
<summary>Phone pictures and notes</summary>

<p>An arrow or a plus marks the features that have an explanation. The explanations are closed in our pictures.</p>
<p>On a phone both pages show Senior first.</p>
<p><b>V30 by Claude Opus 5.6, on a phone</b><br><img src="pictures/plans-phone.webp" width="200" alt="Price plans. V30 by Claude Opus 5.6, on a phone"></p>
<p><b>V30 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/plans-astra-phone.webp" width="200" alt="Price plans. V30 by GPT-6.3 Astra, on a phone"></p>

</details>

## 5. Business dashboard

Does a page with a lot of data stay clear?

**The request:** Build the home page of my business app, Grow, in dark mode. Show my account balance ($1,633,782.48), how many deals are upcoming (6), open (58) and closed (69), a chart of my activity for the last 24 days, how much of my 1,000 limit I used in the last 28 days (394) and the last 3 months (143), and my latest transactions. I also need search, an export to Excel, and links to Reports, Analytics, Community, Billing, Coupons and Settings.

**Sajid’s design:** One line chart is in the middle, and two limit cards are at the right. A wide table of transactions is below. <a href="https://www.youtube.com/watch?v=9-oefwZ6Z74&t=670s">Watch it in the video at&nbsp;11:10</a>.

<table align="left"><tr><td><b>Before:</b> skill V25 · built by Claude Opus 5.6<br><a href="pictures/dashboard-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/dashboard-older-phone.webp"><img src="pictures/dashboard-older.webp" width="935" alt="Business dashboard. Before: skill V25 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Now:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/dashboard.webp"><picture><source media="(max-width: 760px)" srcset="pictures/dashboard-phone.webp"><img src="pictures/dashboard.webp" width="938" alt="Business dashboard. Now: skill V30 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V25 · built by GPT-6.3 Astra<br><a href="pictures/dashboard-astra-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/dashboard-astra-older-phone.webp"><img src="pictures/dashboard-astra-older.webp" width="890" alt="Business dashboard. Before: skill V25 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Now:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/dashboard-astra.webp"><picture><source media="(max-width: 760px)" srcset="pictures/dashboard-astra-phone.webp"><img src="pictures/dashboard-astra.webp" width="940" alt="Business dashboard. Now: skill V30 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: a bolder balance, and Astra’s layout is closer to Sajid’s.** The balance is bolder on Claude’s page. Astra moved the menu from the top to the left side and put the two limits at the right of the chart, where Sajid has them too. Both pages have one line chart and keep everything apart. Two weak points: Claude’s balance card is very wide and mostly empty, and its line is smooth now, so single days are harder to read. All transactions and daily numbers are made up, because the request has none, and neither page says so.


<details>
<summary>Phone pictures and notes</summary>

<p>The 143 used in three months is less than the 394 used in 28 days. That is from the request, and both pages show it as it is.</p>
<p><b>V30 by Claude Opus 5.6, on a phone</b><br><img src="pictures/dashboard-phone.webp" width="200" alt="Business dashboard. V30 by Claude Opus 5.6, on a phone"></p>
<p><b>V30 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/dashboard-astra-phone.webp" width="200" alt="Business dashboard. V30 by GPT-6.3 Astra, on a phone"></p>

</details>

## 6. Shoe shop page

Are the shoe, its choices and the buy button easy to find?

**The request:** Build a dark mode product page for my shoe shop, Shooz. The shoe is the Allen Edmonds Plain Toe Oxford for $110, rated 4 stars with 503 ratings. It has four photos, comes in black, gray and red, and in sizes 6 to 9 with half sizes. Delivery to Los Angeles 90001 arrives Mon, Jan 06. People can buy it now or add it to the cart, and read the product details. Keep the shop’s links to Men, Women and Kids, search and login. Use placeholders for the photos.

**Sajid’s design:** Four small photos are under the large one. The yellow “Buy now” is the brightest thing on the page. <a href="https://www.youtube.com/watch?v=9zt__YPULm8&t=600s">Watch it in the video at&nbsp;10:00</a>.

<table align="left"><tr><td><b>Before:</b> skill V27 · built by Claude Opus 5.6<br><a href="pictures/shoes-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/shoes-older-phone.webp"><img src="pictures/shoes-older.webp" width="940" alt="Shoe shop page. Before: skill V27 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Now:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/shoes.webp"><picture><source media="(max-width: 760px)" srcset="pictures/shoes-phone.webp"><img src="pictures/shoes.webp" width="940" alt="Shoe shop page. Now: skill V30 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V27 · built by GPT-6.3 Astra<br><a href="pictures/shoes-astra-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/shoes-astra-older-phone.webp"><img src="pictures/shoes-astra-older.webp" width="864" alt="Shoe shop page. Before: skill V27 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Now:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/shoes-astra.webp"><picture><source media="(max-width: 760px)" srcset="pictures/shoes-astra-phone.webp"><img src="pictures/shoes-astra.webp" width="880" alt="Shoe shop page. Now: skill V30 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: clear buttons, but the photos look emptier.** Both pages show one shoe, its colors and sizes and two buttons, and “Buy now” is the brightest thing on both. On Astra’s page the photos are now thin line drawings on dark gray. With V27 they were full drawings of the shoe on light gray, so this page lost the most. Claude’s photos are gray boxes, as before. Its price is bold now, but clearly smaller, and the product details moved into their own row below. No size is marked on the new pages. On Astra’s old page size 8 was.


<details>
<summary>Phone pictures and notes</summary>

<p>Claude wrote the product details itself. They describe what a plain toe Oxford is.</p>
<p><b>V30 by Claude Opus 5.6, on a phone</b><br><img src="pictures/shoes-phone.webp" width="200" alt="Shoe shop page. V30 by Claude Opus 5.6, on a phone"></p>
<p><b>V30 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/shoes-astra-phone.webp" width="200" alt="Shoe shop page. V30 by GPT-6.3 Astra, on a phone"></p>

</details>

## 7. Blog start page

Do people see where to start reading?

**The request:** Build the blog page of my developer platform, Nova, in dark mode. The menu has Product, Docs, Changelog and Pricing, plus log in and sign up. There are four articles. “How we built multi-region support for Nova” by Maya and Theo, Nov 4, Craft, 8 min read. “Rethinking the startup MVP: What if it just worked” by Priya, Oct 29, Practices for product building, 12 min read. “A design reset (part I of 69)” by Sam, Oct 21, Craft, 6 min read. “Why we stopped asking people to invert a binary tree” by the Hiring team, Oct 14, Company building, 5 min read. Use placeholders for the pictures. People don’t know where to start reading, so something should catch their eye.

**Sajid’s design:** Cards of different sizes. The newest article is the largest card. <a href="https://www.youtube.com/watch?v=FAGDMbL5SHQ&t=510s">Watch it in the video at&nbsp;8:30</a>.

<table align="left"><tr><td><b>Before:</b> skill V27 · built by Claude Opus 5.6<br><a href="pictures/blog-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/blog-older-phone.webp"><img src="pictures/blog-older.webp" width="891" alt="Blog start page. Before: skill V27 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Now:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/blog.webp"><picture><source media="(max-width: 760px)" srcset="pictures/blog-phone.webp"><img src="pictures/blog.webp" width="940" alt="Blog start page. Now: skill V30 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V27 · built by GPT-6.3 Astra<br><a href="pictures/blog-astra-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/blog-astra-older-phone.webp"><img src="pictures/blog-astra-older.webp" width="880" alt="Blog start page. Before: skill V27 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Now:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/blog-astra.webp"><picture><source media="(max-width: 760px)" srcset="pictures/blog-astra-phone.webp"><img src="pictures/blog-astra.webp" width="880" alt="Blog start page. Now: skill V30 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: a button to start, but less color.** The newest article still leads on both pages, and now it has a real button: “Start reading” or “Read article”. But both pages lost color. On Claude’s old page the whole first box was orange, and now only the picture and the button are. Astra’s purple pictures are gray now, so its page catches the eye less. All three other articles have the same size on both pages, and Sajid uses cards of different sizes.


<details>
<summary>Phone pictures and notes</summary>

<p>The pictures are placeholders, as the request asks.</p>
<p><b>V30 by Claude Opus 5.6, on a phone</b><br><img src="pictures/blog-phone.webp" width="200" alt="Blog start page. V30 by Claude Opus 5.6, on a phone"></p>
<p><b>V30 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/blog-astra-phone.webp" width="200" alt="Blog start page. V30 by GPT-6.3 Astra, on a phone"></p>

</details>

## 8. Credit left card

Do people see at once how much money is left?

**The request:** Make a light mode billing account card for my Pro plan. I want to see at a glance how much credit I have left. I have $3,847 remaining out of a $10,000 limit.

**Sajid’s design:** The bar is at the top. The large amount stands under it, in the middle. <a href="https://www.youtube.com/watch?v=wcZ6jSlZqDc&t=472s">Watch it in the video at&nbsp;7:52</a>.

<table align="left"><tr><td><b>Before:</b> skill V20 · built by Claude Opus 5.6 · no self-check<br><a href="pictures/credit-older.webp"><img src="pictures/credit-older.webp" width="420" alt="Credit left card. Before: skill V20 · built by Claude Opus 5.6 · no self-check"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/credit.webp"><img src="pictures/credit.webp" width="436" alt="Credit left card. Now: skill V30 · built by Claude Opus 5.6"></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V20 · built by GPT-6.3 Astra · no self-check<br><a href="pictures/credit-astra-older.webp"><img src="pictures/credit-astra-older.webp" width="412" alt="Credit left card. Before: skill V20 · built by GPT-6.3 Astra · no self-check"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/credit-astra.webp"><img src="pictures/credit-astra.webp" width="460" alt="Credit left card. Now: skill V30 · built by GPT-6.3 Astra"></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: about the same.** All four cards show $3,847 as the largest text, and a bar that is filled for the part that is left. Claude moved the limit to the right end of the bar, where it belongs, but the words “Billing account” are gone from its card. Astra’s card is a little wider and has a small icon that says nothing new. Nothing got clearly better or worse.


<details>
<summary>Phone pictures and notes</summary>

<p>The bar is filled to 38.47% on both new cards, which is exactly $3,847 of $10,000.</p>
<p><b>V30 by Claude Opus 5.6, on a phone</b><br><img src="pictures/credit-phone.webp" width="200" alt="Credit left card. V30 by Claude Opus 5.6, on a phone"></p>
<p><b>V30 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/credit-astra-phone.webp" width="200" alt="Credit left card. V30 by GPT-6.3 Astra, on a phone"></p>

</details>

## 9. Doctor’s appointment card

Are the doctor, the time and the place easy to find?

**The request:** Make a dark mode card for my doctor’s appointment. I’m seeing Dr. Sins in Cardiology at Cleveland Clinic, Room 304, on Jul 25 at 3:30 PM. I need to bring my previous ECG reports.

**Sajid’s design:** The doctor and the time are in the two top corners. The note has a small icon. <a href="https://www.youtube.com/watch?v=OCgt_ESKHk4&t=513s">Watch it in the video at&nbsp;8:33</a>.

<table align="left"><tr><td><b>Before:</b> skill V20 · built by Claude Opus 5.6 · no self-check<br><a href="pictures/appointment-older.webp"><img src="pictures/appointment-older.webp" width="370" alt="Doctor’s appointment card. Before: skill V20 · built by Claude Opus 5.6 · no self-check"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/appointment.webp"><img src="pictures/appointment.webp" width="424" alt="Doctor’s appointment card. Now: skill V30 · built by Claude Opus 5.6"></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V20 · built by GPT-6.3 Astra · no self-check<br><a href="pictures/appointment-astra-older.webp"><img src="pictures/appointment-astra-older.webp" width="450" alt="Doctor’s appointment card. Before: skill V20 · built by GPT-6.3 Astra · no self-check"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/appointment-astra.webp"><img src="pictures/appointment-astra.webp" width="460" alt="Doctor’s appointment card. Now: skill V30 · built by GPT-6.3 Astra"></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: the same layout in a new color.** The doctor and the time are still in the two top corners, and the note has its own strip at the bottom, as in Sajid’s design. The neutral gray got a dark red color on both pages, and nobody asked for it. On Claude’s page the whole card is red, and that can look like a warning. On Astra’s page the card is still mostly gray, and the red is in the background, the signs and the note. Astra added a heart icon, which shows at once that it is about the heart, but it takes some attention from the time. Everything is easy to find on both cards.


<details>
<summary>Phone pictures and notes</summary>

<p>Both cards show everything from the request: the doctor, the department, the clinic, the room, the day, the time and the note about the ECG reports.</p>
<p><b>V30 by Claude Opus 5.6, on a phone</b><br><img src="pictures/appointment-phone.webp" width="200" alt="Doctor’s appointment card. V30 by Claude Opus 5.6, on a phone"></p>
<p><b>V30 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/appointment-astra-phone.webp" width="200" alt="Doctor’s appointment card. V30 by GPT-6.3 Astra, on a phone"></p>

</details>

## 10. Package tracking card

Do people see at once where the package is?

**The request:** Make a dark mode card that shows where my package is. It’s a pair of Nike Air Max, order 3972467, and it’s out for delivery. It left the Ohio warehouse and gets to my home by 8:00 PM. Johnny delivers it by bike.

**Sajid’s design:** A short list from the warehouse to the home. “Out for delivery” is in a filled label. <a href="https://www.youtube.com/watch?v=OCgt_ESKHk4&t=518s">Watch it in the video at&nbsp;8:38</a>.

<table align="left"><tr><td><b>Before:</b> skill V25 · built by Claude Opus 5.6<br><a href="pictures/package-older.webp"><img src="pictures/package-older.webp" width="460" alt="Package tracking card. Before: skill V25 · built by Claude Opus 5.6"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/package.webp"><img src="pictures/package.webp" width="430" alt="Package tracking card. Now: skill V30 · built by Claude Opus 5.6"></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V25 · built by GPT-6.3 Astra<br><a href="pictures/package-astra-older.webp"><img src="pictures/package-astra-older.webp" width="460" alt="Package tracking card. Before: skill V25 · built by GPT-6.3 Astra"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/package-astra.webp"><img src="pictures/package-astra.webp" width="460" alt="Package tracking card. Now: skill V30 · built by GPT-6.3 Astra"></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: the time is the largest text now.** On both new cards the arrival time is the largest and boldest text, and “Out for delivery” stands in color above it. Before, the status was larger than the time on Claude’s card, and about the same size on Astra’s. The bike still shows that the package is between the warehouse and the home. Astra drew a small shoe, and its card is less tall. On Claude’s card the dashed road runs through the small house, which looks like a mistake.


<details>
<summary>Phone pictures and notes</summary>

<p>Nobody knows where the bike really is, so its place on the road is only a picture.</p>
<p>On Astra’s old card we covered a brand logo with a gray box.</p>
<p><b>V30 by Claude Opus 5.6, on a phone</b><br><img src="pictures/package-phone.webp" width="200" alt="Package tracking card. V30 by Claude Opus 5.6, on a phone"></p>
<p><b>V30 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/package-astra-phone.webp" width="200" alt="Package tracking card. V30 by GPT-6.3 Astra, on a phone"></p>

</details>

## 11. Boarding pass

Can people find the gate, the seat and the time in a few seconds?

**The request:** Make a dark mode boarding pass for Morgan Arthur flying from SIN to MXP. I need the airline, flight number, terminal, gate, seat, booking reference, boarding time and whether the flight is on time.

**Sajid’s design:** The two airports are the largest text, with a plane between them. Seat, booking code, boarding time and status are in one row below. “On time” is green. <a href="https://www.youtube.com/watch?v=OCgt_ESKHk4&t=502s">Watch it in the video at&nbsp;8:22</a>.

<table align="left"><tr><td><b>Before:</b> skill V20 · built by Claude Opus 5.6 · no self-check<br><a href="pictures/boarding-older.webp"><img src="pictures/boarding-older.webp" width="303" alt="Boarding pass. Before: skill V20 · built by Claude Opus 5.6 · no self-check"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/boarding.webp"><img src="pictures/boarding.webp" width="415" alt="Boarding pass. Now: skill V30 · built by Claude Opus 5.6"></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V20 · built by GPT-6.3 Astra · no self-check<br><a href="pictures/boarding-astra-older.webp"><img src="pictures/boarding-astra-older.webp" width="460" alt="Boarding pass. Before: skill V20 · built by GPT-6.3 Astra · no self-check"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/boarding-astra.webp"><img src="pictures/boarding-astra.webp" width="408" alt="Boarding pass. Now: skill V30 · built by GPT-6.3 Astra"></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: Claude’s card is closer to Sajid’s design, but its gate got smaller.** Claude’s card is wide and low now, with one row of details at the bottom, as in Sajid’s design. “On time” is green on all cards. Gray became blue-green on Claude’s page and dark blue on Astra’s. The two airports lead, but on a boarding pass people look for the gate and the time. Both new cards show the gate in small text under the airports. On Claude’s old card it was as large as the seat, and on Astra’s old card it was small too. Astra’s card now needs two rows for the seat and the time, and its bar code is gone. The request did not ask for one.


<details>
<summary>Phone pictures and notes</summary>

<p>The request names no flight number, gate, seat or time. Both AI models made them up and told us so in their answer.</p>
<p>Claude made up an airline. Astra used the name of a real one. This is not a real flight.</p>
<p><b>V30 by Claude Opus 5.6, on a phone</b><br><img src="pictures/boarding-phone.webp" width="200" alt="Boarding pass. V30 by Claude Opus 5.6, on a phone"></p>
<p><b>V30 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/boarding-astra-phone.webp" width="200" alt="Boarding pass. V30 by GPT-6.3 Astra, on a phone"></p>

</details>

## 12. Music playlist

Is a list of songs easy to read, and is it easy to see how to play it?

**The request:** Build this week’s playlist for my online record library in dark mode. We call it this week’s crate and Mara Okafor picked it. Every track is lossless 24/96.<br>Slow Static, Otis Vega, ambient, 3:07<br>Blue Hour, Mara Linden, downtempo, 3:34<br>Neon Pressing, Cassette Club, synth, 2:48<br>Green Room, Tidewell, dub, 3:23<br>Paper Sleeves, The Analogues, folk, 3:49<br>Midnight Press, Vela Cruz, house, 3:15<br>Warm Fold, Isaac Ren, soul, 2:56<br>Dust &amp; Grooves, Kaya Mbeki, jazz, 4:01

**Sajid’s design:** One list over the full width, with thin lines between the songs and a large title above it. <a href="https://www.youtube.com/watch?v=DBJoepxxQdg&t=534s">Watch it in the video at&nbsp;8:54</a>.

<table align="left"><tr><td><b>Before:</b> skill V25 · built by Claude Opus 5.6<br><a href="pictures/playlist-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/playlist-older-phone.webp"><img src="pictures/playlist-older.webp" width="835" alt="Music playlist. Before: skill V25 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Now:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/playlist.webp"><picture><source media="(max-width: 760px)" srcset="pictures/playlist-phone.webp"><img src="pictures/playlist.webp" width="940" alt="Music playlist. Now: skill V30 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V25 · built by GPT-6.3 Astra<br><a href="pictures/playlist-astra-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/playlist-astra-older-phone.webp"><img src="pictures/playlist-astra-older.webp" width="768" alt="Music playlist. Before: skill V25 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Now:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/playlist-astra.webp"><picture><source media="(max-width: 760px)" srcset="pictures/playlist-astra-phone.webp"><img src="pictures/playlist-astra.webp" width="857" alt="Music playlist. Now: skill V30 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: now you see how far the song has played.** Both new pages have a line that shows the position in the song. The older pages only had play buttons. Astra added a large record, a big play button and buttons for the song before and after, so its page says “music” at once. But the list takes less than half of the page now, and Sajid’s list goes over the full width. Claude marks the first song and puts the line inside that row. That makes the row a little crowded.


<details>
<summary>Phone pictures and notes</summary>

<p>All eight songs, people, styles and times are right. Both pages say 26 minutes and 53 seconds, which is the right sum.</p>
<p><b>V30 by Claude Opus 5.6, on a phone</b><br><img src="pictures/playlist-phone.webp" width="200" alt="Music playlist. V30 by Claude Opus 5.6, on a phone"></p>
<p><b>V30 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/playlist-astra-phone.webp" width="200" alt="Music playlist. V30 by GPT-6.3 Astra, on a phone"></p>

</details>

## 13. Customer review

Does a short text catch the eye?

**The request:** Build the customer review part of the website for my cat shop, CatPal, in dark mode. The review says “CatPal is pawsome! It makes buying catnip and treats super easy. No more needing my human’s help. Just a few taps, and it’s done!” and it’s from The Cutest Cat. Use a placeholder for the cat’s photo. This review should stand out. People scroll down the page and it should catch their eye. Our brand color is blue.

**Sajid’s design:** The cat’s photo is at the left. At the right, a blue quotation mark stands above bold text. <a href="https://www.youtube.com/watch?v=qyomWr_C_jA&t=29s">Watch it in the video at&nbsp;0:29</a>.

<table align="left"><tr><td><b>Before:</b> skill V27 · built by Claude Opus 5.6<br><a href="pictures/review-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/review-older-phone.webp"><img src="pictures/review-older.webp" width="878" alt="Customer review. Before: skill V27 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Now:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/review.webp"><picture><source media="(max-width: 760px)" srcset="pictures/review-phone.webp"><img src="pictures/review.webp" width="940" alt="Customer review. Now: skill V30 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V27 · built by GPT-6.3 Astra<br><a href="pictures/review-astra-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/review-astra-older-phone.webp"><img src="pictures/review-astra-older.webp" width="830" alt="Customer review. Before: skill V27 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Now:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/review-astra.webp"><picture><source media="(max-width: 760px)" srcset="pictures/review-astra-phone.webp"><img src="pictures/review-astra.webp" width="741" alt="Customer review. Now: skill V30 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: one page catches the eye more, the other one less.** The blue quotation mark and the bold text stand out on both pages, and the review is word for word. Claude took away the box and made the place for the photo a very large cat head with a blue glow. It catches the eye more, but the shape is a little strange, and it pulls the eye away from the text. Astra’s page got smaller and grayer, so it stands out less than with V27, and the request asks for a review that stands out. Sajid puts the cat at the left, and both put it at the right.


<details>
<summary>Phone pictures and notes</summary>

<p>The request asks for a placeholder for the cat’s photo. Both pages draw the head of a cat there.</p>
<p><b>V30 by Claude Opus 5.6, on a phone</b><br><img src="pictures/review-phone.webp" width="200" alt="Customer review. V30 by Claude Opus 5.6, on a phone"></p>
<p><b>V30 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/review-astra-phone.webp" width="200" alt="Customer review. V30 by GPT-6.3 Astra, on a phone"></p>

</details>

## 14. Travel start page

Does the first view invite people to plan a trip?

**The request:** Build the home page for my travel site in light mode. It says “Let’s plan your next adventure” with a short introduction, a photo of a hiker in the mountains and a way to start planning a trip. Below that, show our four top destinations with a short text for each. Use placeholders for the photos.

**Sajid’s design:** A large title and a green button at the left, the photo at the right. Below, four cards stand on a green background. <a href="https://www.youtube.com/watch?v=NJGLR5gl6m4&t=905s">Watch it in the video at&nbsp;15:05</a>.

<table align="left"><tr><td><b>Before:</b> skill V27 · built by Claude Opus 5.6<br><a href="pictures/travel-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/travel-older-phone.webp"><img src="pictures/travel-older.webp" width="940" alt="Travel start page. Before: skill V27 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Now:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/travel.webp"><picture><source media="(max-width: 760px)" srcset="pictures/travel-phone.webp"><img src="pictures/travel.webp" width="940" alt="Travel start page. Now: skill V30 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V27 · built by GPT-6.3 Astra<br><a href="pictures/travel-astra-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/travel-astra-older-phone.webp"><img src="pictures/travel-astra-older.webp" width="940" alt="Travel start page. Before: skill V27 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Now:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/travel-astra.webp"><picture><source media="(max-width: 760px)" srcset="pictures/travel-astra-phone.webp"><img src="pictures/travel-astra.webp" width="940" alt="Travel start page. Now: skill V30 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: better pictures on one page, emptier ones on the other.** On both pages the title and one filled button lead, and the four places stand on a strong color, as in Sajid’s design. Claude’s empty light green boxes became simple mountain shapes, so its page looks more like travel. Each place has its own “Plan this trip” link. On Astra’s page it went the other way: with V27 it had full drawings of landscapes and a hiker, and now it has only small icons in light blue boxes. The large blue area is strong, but the page shows less of a trip.


<details>
<summary>Phone pictures and notes</summary>

<p>The places and their texts are made up, because the request names none.</p>
<p><b>V30 by Claude Opus 5.6, on a phone</b><br><img src="pictures/travel-phone.webp" width="200" alt="Travel start page. V30 by Claude Opus 5.6, on a phone"></p>
<p><b>V30 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/travel-astra-phone.webp" width="200" alt="Travel start page. V30 by GPT-6.3 Astra, on a phone"></p>

</details>

## 15. Flight list

Does the cheapest flight stand out in a list of eight?

**The request:** Show me these flights in dark mode so I can find the cheapest one.<br>6:00 AM - 8:10 AM, Southwest, 2 hr 10 min, $189<br>9:15 AM - 11:25 AM, Delta, 2 hr 10 min, $214<br>11:00 AM - 1:15 PM, JetBlue, 2 hr 15 min, $248<br>1:30 PM - 3:40 PM, Southwest, 2 hr 10 min, $197<br>2:30 PM - 4:40 PM, Spirit, 2 hr 10 min, $179<br>5:45 PM - 8:00 PM, Delta, 2 hr 15 min, $302<br>7:20 PM - 9:30 PM, JetBlue, 2 hr 10 min, $225<br>9:50 PM - 12:05 AM, Southwest, 2 hr 15 min, $189

**Sajid’s design:** One quiet list, in the order of time. Only the lowest price has a color: $179 is yellow. <a href="https://www.youtube.com/watch?v=FAGDMbL5SHQ&t=427s">Watch it in the video at&nbsp;7:07</a>.

<table align="left"><tr><td><b>Before:</b> skill V20 · built by Claude Opus 5.6 · no self-check<br><a href="pictures/flights-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/flights-older-phone.webp"><img src="pictures/flights-older.webp" width="731" alt="Flight list. Before: skill V20 · built by Claude Opus 5.6 · no self-check"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Now:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/flights.webp"><picture><source media="(max-width: 760px)" srcset="pictures/flights-phone.webp"><img src="pictures/flights.webp" width="797" alt="Flight list. Now: skill V30 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V20 · built by GPT-6.3 Astra · no self-check<br><a href="pictures/flights-astra-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/flights-astra-older-phone.webp"><img src="pictures/flights-astra-older.webp" width="940" alt="Flight list. Before: skill V20 · built by GPT-6.3 Astra · no self-check"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Now:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/flights-astra.webp"><picture><source media="(max-width: 760px)" srcset="pictures/flights-astra-phone.webp"><img src="pictures/flights-astra.webp" width="924" alt="Flight list. Now: skill V30 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: a stronger first row on Claude’s page, a calmer list on Astra’s.** On all four pages $179 comes first, in color and with its own label. On Claude’s new page the prices are larger, the whole first row is blue, and a small switch for the order stands above the list. Astra’s page is calmer, all eight flights fit without scrolling, and the small logos of the airlines are gone (gray boxes in our picture). Sajid keeps the flights in the order of time and colors only the price.


<details>
<summary>Phone pictures and notes</summary>

<p>All times, airlines, durations and prices are right. Both pages mark the flight that lands on the next day.</p>
<p>On Astra’s old page we covered the logos of the airlines with gray boxes.</p>
<p><b>V30 by Claude Opus 5.6, on a phone</b><br><img src="pictures/flights-phone.webp" width="200" alt="Flight list. V30 by Claude Opus 5.6, on a phone"></p>
<p><b>V30 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/flights-astra-phone.webp" width="200" alt="Flight list. V30 by GPT-6.3 Astra, on a phone"></p>

</details>

## 16. Task manager

Is a list of tasks easy to read?

**The request:** Build a light mode task manager. Let me add tasks, see all tasks or just Work, Personal or Shopping, and mark them complete. Show what each task involves, when it’s due and its priority.

**Sajid’s design:** Sajid shows a beginner’s app after some corrections, not a finished design. The groups are at the left. Each task has its own card with a blue button. <a href="https://www.youtube.com/watch?v=LoWnyGLot9M&t=94s">Watch it in the video at&nbsp;1:34</a>.

<table align="left"><tr><td><b>Before:</b> skill V20 · built by Claude Opus 5.6 · no self-check<br><a href="pictures/tasks-older.webp"><img src="pictures/tasks-older.webp" width="460" alt="Task manager. Before: skill V20 · built by Claude Opus 5.6 · no self-check"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/tasks.webp"><img src="pictures/tasks.webp" width="460" alt="Task manager. Now: skill V30 · built by Claude Opus 5.6"></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V20 · built by GPT-6.3 Astra · no self-check<br><a href="pictures/tasks-astra-older.webp"><img src="pictures/tasks-astra-older.webp" width="460" alt="Task manager. Before: skill V20 · built by GPT-6.3 Astra · no self-check"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/tasks-astra.webp"><img src="pictures/tasks-astra.webp" width="460" alt="Task manager. Now: skill V30 · built by GPT-6.3 Astra"></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: easier to compare, above all on Astra’s page.** On both new pages the due dates and priorities stand under each other, so people can compare them from task to task. Before, the priorities started at a different place in each row, and on Astra’s page the dates did too. Astra’s page is a real table now, with a name above each column, and a small ring shows “2 of 8 completed”. Claude’s page gives each priority a small sign with bars, and finished tasks have a green check mark. Before, they only had a dark box. The title and the filter are in one row now, and that row is a little full. Both pages keep “Add task” as the only filled button. Claude’s list is long: eight open tasks do not fit in one view.


<details>
<summary>Phone pictures and notes</summary>

<p>All tasks are made up, because the request names none. Each one shows a description, a due date and a priority, as asked.</p>
<p><b>V30 by Claude Opus 5.6, on a phone</b><br><img src="pictures/tasks-phone.webp" width="200" alt="Task manager. V30 by Claude Opus 5.6, on a phone"></p>
<p><b>V30 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/tasks-astra-phone.webp" width="200" alt="Task manager. V30 by GPT-6.3 Astra, on a phone"></p>

</details>

## 17. AI model settings

Is it clear what is selected and what is connected?

**The request:** Make a dark mode settings section where I can choose a model and manage connections. Safe &amp; Stable is selected, with Fastest and Experimental also available. Drive and Email are connected. Let me connect GitHub.

**Sajid’s design:** Three cards with large icons. The selected one is yellow, and so is the word “Connected”. <a href="https://www.youtube.com/watch?v=-O1ds-kPUZg&t=586s">Watch it in the video at&nbsp;9:46</a>.

<table align="left"><tr><td><b>Before:</b> skill V21 · built by Claude Opus 5.6 · no self-check<br><a href="pictures/model-older.webp"><img src="pictures/model-older.webp" width="456" alt="AI model settings. Before: skill V21 · built by Claude Opus 5.6 · no self-check"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/model.webp"><img src="pictures/model.webp" width="460" alt="AI model settings. Now: skill V30 · built by Claude Opus 5.6"></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V21 · built by GPT-6.3 Astra · no self-check<br><a href="pictures/model-astra-older.webp"><img src="pictures/model-astra-older.webp" width="410" alt="AI model settings. Before: skill V21 · built by GPT-6.3 Astra · no self-check"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/model-astra.webp"><img src="pictures/model-astra.webp" width="440" alt="AI model settings. Now: skill V30 · built by GPT-6.3 Astra"></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: about the same, and Astra’s rows are closer to Sajid’s.** The selected model is the only colored card on all four pages, and it also has a check mark. Claude’s page has one box around everything now, and a stronger border marks the selected card. The word “Connected” is gray there now, and only the small check mark is green. In Sajid’s design the word itself has the color. On Astra’s page “Connected” and a small arrow stand at the right of Drive and Email now, as in Sajid’s design. Its “Connect” button is dark gray, also like his. Before it was white, so the one thing that is still to do stood out more.


<details>
<summary>Phone pictures and notes</summary>

<p>Claude wrote the short texts under the three models itself.</p>
<p>On the older pages we covered the logos of Drive and GitHub with gray boxes. The new pages use simple signs.</p>
<p><b>V30 by Claude Opus 5.6, on a phone</b><br><img src="pictures/model-phone.webp" width="200" alt="AI model settings. V30 by Claude Opus 5.6, on a phone"></p>
<p><b>V30 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/model-astra-phone.webp" width="200" alt="AI model settings. V30 by GPT-6.3 Astra, on a phone"></p>

</details>

## 18. AI fine-tuning panel

Do many different settings fit into one small panel?

**The request:** Build a dark mode panel for fine-tuning my AI model. I can choose the training data (All), the number of examples (67), the content filter (Strict), whether to save chats (Yes) and the voice (Casual), turn web access on or off, and set creativity from 0 to 100, now at 53. I also need to reset the defaults or apply my changes.

**Sajid’s design:** One row for each setting: the name at the left and the control at the right. “Apply changes” is the only white button. <a href="https://www.youtube.com/watch?v=-O1ds-kPUZg&t=526s">Watch it in the video at&nbsp;8:46</a>.

<table align="left"><tr><td><b>Before:</b> skill V24 · built by Claude Opus 5.6<br><a href="pictures/tuning-older.webp"><img src="pictures/tuning-older.webp" width="460" alt="AI fine-tuning panel. Before: skill V24 · built by Claude Opus 5.6"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/tuning.webp"><img src="pictures/tuning.webp" width="460" alt="AI fine-tuning panel. Now: skill V30 · built by Claude Opus 5.6"></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V24 · built by GPT-6.3 Astra<br><a href="pictures/tuning-astra-older.webp"><img src="pictures/tuning-astra-older.webp" width="460" alt="AI fine-tuning panel. Before: skill V24 · built by GPT-6.3 Astra"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/tuning-astra.webp"><img src="pictures/tuning-astra.webp" width="460" alt="AI fine-tuning panel. Now: skill V30 · built by GPT-6.3 Astra"></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: about the same, with a colored main button.** All seven settings fit into one small panel, with the name at the left and the control at the right, as in Sajid’s design. “Apply changes” was white and is now blue on Claude’s page and purple on Astra’s. It is still the first button that people see, but the switch and the slider have the same color, so it is less special. Sajid uses only white and gray here. On Astra’s page the slider moved into the same row as its name, which saves space and is also how Sajid does it. But the slider is short on both pages now, because 0, 100 and 53 are in the same row.


<details>
<summary>Phone pictures and notes</summary>

<p>The request does not say if web access is on or off. All four pages show it on.</p>
<p><b>V30 by Claude Opus 5.6, on a phone</b><br><img src="pictures/tuning-phone.webp" width="200" alt="AI fine-tuning panel. V30 by Claude Opus 5.6, on a phone"></p>
<p><b>V30 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/tuning-astra-phone.webp" width="200" alt="AI fine-tuning panel. V30 by GPT-6.3 Astra, on a phone"></p>

</details>

## 19. Account settings

Is it clear which tab is open and how to save?

**The request:** Build a dark mode settings form where I can switch between Account and Password. Start on Account and let me edit my name (Pedro Duarte) and username (@peduarte) and save changes.

**Sajid’s design:** Sajid shows this as an example of tabs. It is not his own design. The open tab is lighter, and the form is in its own box. <a href="https://www.youtube.com/watch?v=41IMbwQR-dc&t=424s">Watch it in the video at&nbsp;7:04</a>.

<table align="left"><tr><td><b>Before:</b> skill V20 · built by Claude Opus 5.6 · no self-check<br><a href="pictures/account-older.webp"><img src="pictures/account-older.webp" width="443" alt="Account settings. Before: skill V20 · built by Claude Opus 5.6 · no self-check"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/account.webp"><img src="pictures/account.webp" width="460" alt="Account settings. Now: skill V30 · built by Claude Opus 5.6"></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V20 · built by GPT-6.3 Astra · no self-check<br><a href="pictures/account-astra-older.webp"><img src="pictures/account-astra-older.webp" width="448" alt="Account settings. Before: skill V20 · built by GPT-6.3 Astra · no self-check"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/account-astra.webp"><img src="pictures/account-astra.webp" width="460" alt="Account settings. Now: skill V30 · built by GPT-6.3 Astra"></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: about the same.** On all four pages the open tab is lighter than the other one, and the save button is the brightest thing. “Save changes” was blue on Claude’s page and is white now, as in Sajid’s design. Both new pages put the title, the tabs and the form into one box, so they clearly belong together. Sajid puts the tabs above the box. The save button moved to the right edge on both pages, away from the fields, and Sajid has it at the left under the fields. Astra’s page lost the sentence “Your changes are saved in this browser”, which nobody needs here.


<details>
<summary>Phone pictures and notes</summary>

<p>Both pages show the Account tab, as asked. What stands behind Password is not in the picture.</p>
<p><b>V30 by Claude Opus 5.6, on a phone</b><br><img src="pictures/account-phone.webp" width="200" alt="Account settings. V30 by Claude Opus 5.6, on a phone"></p>
<p><b>V30 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/account-astra-phone.webp" width="200" alt="Account settings. V30 by GPT-6.3 Astra, on a phone"></p>

</details>

## 20. Font size setting

Can people compare four sizes and see which one is selected?

**The request:** Build a dark mode setting where I can pick a font size. Small is 16 pixels for smartphones, Medium is 18 for laptops, Large is 20 for desktops and Extreme is 24 for 4K screens. Medium is selected. Add a link to learn more.

**Sajid’s design:** Four cards in one row. The selected one has a blue check mark. The number is bold, and “pixels” is small. <a href="https://www.youtube.com/watch?v=qyomWr_C_jA&t=519s">Watch it in the video at&nbsp;8:39</a>.

<table align="left"><tr><td><b>Before:</b> skill V20 · built by Claude Opus 5.6 · no self-check<br><a href="pictures/fontsize-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/fontsize-older-phone.webp"><img src="pictures/fontsize-older.webp" width="852" alt="Font size setting. Before: skill V20 · built by Claude Opus 5.6 · no self-check"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Now:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/fontsize.webp"><picture><source media="(max-width: 760px)" srcset="pictures/fontsize-phone.webp"><img src="pictures/fontsize.webp" width="938" alt="Font size setting. Now: skill V30 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V20 · built by GPT-6.3 Astra · no self-check<br><a href="pictures/fontsize-astra-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/fontsize-astra-older-phone.webp"><img src="pictures/fontsize-astra-older.webp" width="890" alt="Font size setting. Before: skill V20 · built by GPT-6.3 Astra · no self-check"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Now:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/fontsize-astra.webp"><picture><source media="(max-width: 760px)" srcset="pictures/fontsize-astra-phone.webp"><img src="pictures/fontsize-astra.webp" width="940" alt="Font size setting. Now: skill V30 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: bolder sizes, but a little smaller on Astra’s page.** The four sizes are bold on both pages now, and “px” belongs to its number. On Claude’s old page the numbers were thin and “px” was small and gray, far from the number. On Astra’s page the numbers are bolder too, but a little smaller: 28px now, and 32px before. The selected card has more color than before, so people find it at once. On Astra’s page it has a check mark, as in Sajid’s design. Both pages now show a small phone, laptop or screen on each card. Claude put the cards into one box, and its page lost the line “Text will look like this”, which showed the chosen size. The request did not ask for that line.


<details>
<summary>Phone pictures and notes</summary>

<p>Claude writes “For laptops”, Astra only “Laptops”. Both are as in the request.</p>
<p><b>V30 by Claude Opus 5.6, on a phone</b><br><img src="pictures/fontsize-phone.webp" width="200" alt="Font size setting. V30 by Claude Opus 5.6, on a phone"></p>
<p><b>V30 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/fontsize-astra-phone.webp" width="200" alt="Font size setting. V30 by GPT-6.3 Astra, on a phone"></p>

</details>

## 21. Payment failed message

Do people see that it is serious and what to do next?

**The request:** Build the message people see when their payment fails, in dark mode. Their account will be terminated within 48 hours. They can try again or cancel.

**Sajid’s design:** Sajid uses this message to explain colors. Its sizes and buttons are only a sketch. The title is red and “Try again” is yellow-green. <a href="https://www.youtube.com/watch?v=vvPklRN0Tco&t=31s">Watch it in the video at&nbsp;0:31</a>.

<table align="left"><tr><td><b>Before:</b> skill V20 · built by Claude Opus 5.6 · no self-check<br><a href="pictures/payment-older.webp"><img src="pictures/payment-older.webp" width="410" alt="Payment failed message. Before: skill V20 · built by Claude Opus 5.6 · no self-check"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/payment.webp"><img src="pictures/payment.webp" width="453" alt="Payment failed message. Now: skill V30 · built by Claude Opus 5.6"></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V20 · built by GPT-6.3 Astra · no self-check<br><a href="pictures/payment-astra-older.webp"><img src="pictures/payment-astra-older.webp" width="460" alt="Payment failed message. Before: skill V20 · built by GPT-6.3 Astra · no self-check"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/payment-astra.webp"><img src="pictures/payment-astra.webp" width="451" alt="Payment failed message. Now: skill V30 · built by GPT-6.3 Astra"></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: a clearer warning on Claude’s page, about the same on Astra’s.** The red title, the bold “48 hours” and one filled button are on all four pages, so people see what is wrong and what to do next. Claude’s title is bolder now and has a warning sign, and “Cancel” is quieter than before, so “Try again” leads more clearly. Astra added a picture of a bank card with a red cross. It explains the message before people read it, but the card is taller now and the picture takes some attention from the title. Its “Try again” button is light purple with a sign, and “Cancel” has a border now, so it looks like a button.


<details>
<summary>Phone pictures and notes</summary>

<p>Both AI models added that this happens only when the payment does not arrive. The request gives only the 48 hours.</p>
<p><b>V30 by Claude Opus 5.6, on a phone</b><br><img src="pictures/payment-phone.webp" width="200" alt="Payment failed message. V30 by Claude Opus 5.6, on a phone"></p>
<p><b>V30 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/payment-astra-phone.webp" width="200" alt="Payment failed message. V30 by GPT-6.3 Astra, on a phone"></p>

</details>

## 22. Website menu

Is it clear which link the mouse points at?

**The request:** Build just the navigation for my website in dark mode. It has Home, About and Services. As I move the mouse across it, make it clear which link I’m pointing at.

**Sajid’s design:** The link under the mouse gets a lighter box and yellow text. <a href="https://www.youtube.com/watch?v=hZh-CiPt91w&t=240s">Watch it in the video at&nbsp;4:00</a>.

<table align="left"><tr><td><b>Before:</b> skill V20 · built by Claude Opus 5.6 · no self-check<br><a href="pictures/nav-older.webp"><img src="pictures/nav-older.webp" width="298" alt="Website menu. Before: skill V20 · built by Claude Opus 5.6 · no self-check"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/nav.webp"><img src="pictures/nav.webp" width="305" alt="Website menu. Now: skill V30 · built by Claude Opus 5.6"></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V20 · built by GPT-6.3 Astra · no self-check<br><a href="pictures/nav-astra-older.webp"><img src="pictures/nav-astra-older.webp" width="337" alt="Website menu. Before: skill V20 · built by GPT-6.3 Astra · no self-check"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/nav-astra.webp"><img src="pictures/nav-astra.webp" width="460" alt="Website menu. Now: skill V30 · built by GPT-6.3 Astra"></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: clear on all pages, but in new colors.** In all four pictures the mouse points at “About”, and that is clear on each of them. On Claude’s old page “About” got a white box, which was much stronger than the line under “Home”. Now the box is green-gray, which is calmer and closer to Sajid’s design. Astra’s page has no box any more. “About” gets a blue line and a soft light behind it. That is easy to see, but it looks a lot like the mark for an open page, and “Home” has no mark now. Claude’s page turned from brown to dark green and Astra’s from gray to dark blue, and nobody asked for a color.


<details>
<summary>Phone pictures and notes</summary>

<p>On the older pages we put the mouse on “About” for the picture, and a screenshot does not show the arrow. On the new pages the AI drew the arrow itself.</p>
<p>There is no mouse on a phone. Astra’s page still shows one there.</p>
<p><b>V30 by Claude Opus 5.6, on a phone</b><br><img src="pictures/nav-phone.webp" width="200" alt="Website menu. V30 by Claude Opus 5.6, on a phone"></p>
<p><b>V30 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/nav-astra-phone.webp" width="200" alt="Website menu. V30 by GPT-6.3 Astra, on a phone"></p>

</details>

## 23. Top of a website

Is it clear at once what the tool does?

**The request:** Build the opening section for Ratio in light mode. It generates a spacing scale from one base size. Let visitors change the base, see the steps and how the spacing changes in a sample plan, start free or read the docs.

**Sajid’s design:** A large title and a blue button at the left. The tool itself is at the right, with one step in blue. <a href="https://www.youtube.com/watch?v=DBJoepxxQdg&t=344s">Watch it in the video at&nbsp;5:44</a>.

<table align="left"><tr><td><b>Before:</b> skill V20 · built by Claude Opus 5.6 · no self-check<br><a href="pictures/ratio-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/ratio-older-phone.webp"><img src="pictures/ratio-older.webp" width="891" alt="Top of a website. Before: skill V20 · built by Claude Opus 5.6 · no self-check"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Now:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/ratio.webp"><picture><source media="(max-width: 760px)" srcset="pictures/ratio-phone.webp"><img src="pictures/ratio.webp" width="940" alt="Top of a website. Now: skill V30 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V20 · built by GPT-6.3 Astra · no self-check<br><a href="pictures/ratio-astra-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/ratio-astra-older-phone.webp"><img src="pictures/ratio-astra-older.webp" width="859" alt="Top of a website. Before: skill V20 · built by GPT-6.3 Astra · no self-check"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Now:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/ratio-astra.webp"><picture><source media="(max-width: 760px)" srcset="pictures/ratio-astra-phone.webp"><img src="pictures/ratio-astra.webp" width="930" alt="Top of a website. Now: skill V30 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: the spaces are easier to see, but one page is too busy.** On both new pages colored stripes mark the spaces in the sample plan, and most of them have their size next to them, so people see what the tool does. Before, Claude showed the sizes only at the side of the plan, and Astra marked two spaces without a size. Both pages still have a large title and one filled button at the left and the tool at the right, as in Sajid’s design. Astra’s page is the clearest: one color, one box, and the base step is highlighted in the list and in the plan. On Claude’s page the whole right side is pink. The stripes cover the sample plan, so it no longer looks like a real one, and there are many small numbers next to it.


<details>
<summary>Phone pictures and notes</summary>

<p>All sizes are right for their base: 24 pixels on Claude’s page and 8 on Astra’s.</p>
<p>The plans, their names and their prices are made up.</p>
<p><b>V30 by Claude Opus 5.6, on a phone</b><br><img src="pictures/ratio-phone.webp" width="200" alt="Top of a website. V30 by Claude Opus 5.6, on a phone"></p>
<p><b>V30 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/ratio-astra-phone.webp" width="200" alt="Top of a website. V30 by GPT-6.3 Astra, on a phone"></p>

</details>

## 24. Four colors website

Does the page use only the four colors that it explains?

**The request:** Build my one-page website “You need 4 colors” in light mode. It explains the idea: two colors for text and background, one accent for important things and an optional extra color. People can try other colors on the page with a hue slider or by typing a number, now 141. Show the CSS for light and dark mode and let them copy it. Add a link to how it works and a switch to dark mode.

**Sajid’s design:** Title, text and slider are at the left, the code is at the right. The whole page is light green and changes with the slider. <a href="https://www.youtube.com/watch?v=AmY3db_Qs94&t=58s">Watch it in the video at&nbsp;0:58</a>.

<table align="left"><tr><td><b>Before:</b> skill V21 · built by Claude Opus 5.6 · no self-check<br><a href="pictures/colors-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/colors-older-phone.webp"><img src="pictures/colors-older.webp" width="937" alt="Four colors website. Before: skill V21 · built by Claude Opus 5.6 · no self-check"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Now:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/colors.webp"><picture><source media="(max-width: 760px)" srcset="pictures/colors-phone.webp"><img src="pictures/colors.webp" width="940" alt="Four colors website. Now: skill V30 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V21 · built by GPT-6.3 Astra · no self-check<br><a href="pictures/colors-astra-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/colors-astra-older-phone.webp"><img src="pictures/colors-astra-older.webp" width="723" alt="Four colors website. Before: skill V21 · built by GPT-6.3 Astra · no self-check"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Now:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/colors-astra.webp"><picture><source media="(max-width: 760px)" srcset="pictures/colors-astra-phone.webp"><img src="pictures/colors-astra.webp" width="830" alt="Four colors website. Now: skill V30 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: the four colors are clear, but less lively on Claude’s page.** Both pages show the four colors as four large fields, and each one says what it is for. Almost everything else on the page uses only these colors, as in Sajid’s design. Claude’s page is shorter and calmer now: the slider is right above the colors that it changes. But “4 colors” in the title is no longer green, the four fields are mostly empty, and the three texts about how it works are gone. Only a link is left, and the request asks for no more. Astra wrote a short text into each field and made the signs larger, so the fields explain more. Its sentence under the title is gone. All parts of its page fit without scrolling.


<details>
<summary>Phone pictures and notes</summary>

<p>Both pages show the hue 141 and the code for light and dark mode.</p>
<p>Claude’s extra color is purple, from the other side of the color circle. Astra’s is a light green.</p>
<p><b>V30 by Claude Opus 5.6, on a phone</b><br><img src="pictures/colors-phone.webp" width="200" alt="Four colors website. V30 by Claude Opus 5.6, on a phone"></p>
<p><b>V30 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/colors-astra-phone.webp" width="200" alt="Four colors website. V30 by GPT-6.3 Astra, on a phone"></p>

</details>

## 25. Color tool

Is it clear that two sliders set all colors, and what each color is for?

**The request:** Build UI Colors, my tool for picking the colors of an app, in light mode. One slider goes from neutral to vivid and one from warmer to cooler, and the colors change as I move them. Show 3 colors for backgrounds, 2 for text, 3 for borders, 2 for actions and 4 for alerts. Give four short tips: contrast, gradients, highlights and shadows. I also need to see the code, preview the alerts and switch to dark mode.

**Sajid’s design:** The sliders and tips are at the left, all colors in groups at the right. The page itself uses the chosen colors. <a href="https://www.youtube.com/watch?v=vvPklRN0Tco&t=448s">Watch it in the video at&nbsp;7:28</a>.

<table align="left"><tr><td><b>Before:</b> skill V21 · built by Claude Opus 5.6 · no self-check<br><a href="pictures/palette-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/palette-older-phone.webp"><img src="pictures/palette-older.webp" width="937" alt="Color tool. Before: skill V21 · built by Claude Opus 5.6 · no self-check"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Now:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/palette.webp"><picture><source media="(max-width: 760px)" srcset="pictures/palette-phone.webp"><img src="pictures/palette.webp" width="940" alt="Color tool. Now: skill V30 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V21 · built by GPT-6.3 Astra · no self-check<br><a href="pictures/palette-astra-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/palette-astra-older-phone.webp"><img src="pictures/palette-astra-older.webp" width="799" alt="Color tool. Before: skill V21 · built by GPT-6.3 Astra · no self-check"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Now:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/palette-astra.webp"><picture><source media="(max-width: 760px)" srcset="pictures/palette-astra-phone.webp"><img src="pictures/palette-astra.webp" width="870" alt="Color tool. Now: skill V30 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: more in one view, and closer to Sajid’s layout.** Both pages moved the two sliders to the left side and keep all 14 colors in groups next to them, as in Sajid’s design. The older pages had the sliders in a row at the top. Each slider has a name now, such as “Temperature”, and small sample alerts show what the alert colors are for. Claude’s page also shows the CSS code, so everything from the request is in view without scrolling. That is a lot for one page, and its four tips at the bottom got small. Its old tips showed a card with and without each effect, which taught more. Astra’s page is calmer and has more space around the colors. Its page stays white, and only Claude’s page uses the chosen colors for itself, as Sajid does.


<details>
<summary>Phone pictures and notes</summary>

<p>On both pages all colors have a name and a color value.</p>
<p>On Astra’s page the CSS code is behind a button, so it is not in the picture.</p>
<p><b>V30 by Claude Opus 5.6, on a phone</b><br><img src="pictures/palette-phone.webp" width="200" alt="Color tool. V30 by Claude Opus 5.6, on a phone"></p>
<p><b>V30 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/palette-astra-phone.webp" width="200" alt="Color tool. V30 by GPT-6.3 Astra, on a phone"></p>

</details>

## 26. Last part of a website

Does the end of the page ask people to do something?

**The request:** Build the last part of the home page for my web agency, Almost…, in light mode. We don’t take ourselves too seriously. Ask people to hire us, then end with the footer. It says we build websites that load in under a minute, links to our GitHub, LinkedIn, X and YouTube, and gives our address (3 Way, 69th Street, Somewhere), phone (123-456-7890) and email (bye@almost.dev).

**Sajid’s design:** A large friendly line with one button, and much empty space around it. The footer below has its own darker color. <a href="https://www.youtube.com/watch?v=-uyI0TjhXdk&t=672s">Watch it in the video at&nbsp;11:12</a>.

<table align="left"><tr><td><b>Before:</b> skill V21 · built by Claude Opus 5.6 · no self-check<br><a href="pictures/footer-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/footer-older-phone.webp"><img src="pictures/footer-older.webp" width="940" alt="Last part of a website. Before: skill V21 · built by Claude Opus 5.6 · no self-check"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Now:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/footer.webp"><picture><source media="(max-width: 760px)" srcset="pictures/footer-phone.webp"><img src="pictures/footer.webp" width="940" alt="Last part of a website. Now: skill V30 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V21 · built by GPT-6.3 Astra · no self-check<br><a href="pictures/footer-astra-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/footer-astra-older-phone.webp"><img src="pictures/footer-astra-older.webp" width="940" alt="Last part of a website. Before: skill V21 · built by GPT-6.3 Astra · no self-check"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Now:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/footer-astra.webp"><picture><source media="(max-width: 760px)" srcset="pictures/footer-astra-phone.webp"><img src="pictures/footer-astra.webp" width="940" alt="Last part of a website. Now: skill V30 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: Claude’s page asks more directly, Astra’s is about the same.** Both pages end with a large funny line, one button and a footer with all contact details. On Claude’s page the pink goes over the full width now, and the line says “Hire us” directly. Before, a yellow box ended before the edge of its frame, which could look like a mistake. Now a thin loading bar that is almost full makes the same joke more clearly. Pink is a strong color that nobody asked for, and the social links have only logos now, without names (gray boxes in our picture). Astra changed the eyes to a smiling flower. Its four social links have names now instead of logos, so they are easier to understand. In Sajid’s design the footer is darker than the part above it. On both new pages it is lighter. On Astra’s old page it was darker.


<details>
<summary>Phone pictures and notes</summary>

<p>Both AI models wrote the funny lines themselves. The address, phone and email are from the request.</p>
<p>We covered the logos of GitHub, LinkedIn, X and YouTube with gray boxes.</p>
<p><b>V30 by Claude Opus 5.6, on a phone</b><br><img src="pictures/footer-phone.webp" width="200" alt="Last part of a website. V30 by Claude Opus 5.6, on a phone"></p>
<p><b>V30 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/footer-astra-phone.webp" width="200" alt="Last part of a website. V30 by GPT-6.3 Astra, on a phone"></p>

</details>

## More about the tests

<details>
<summary>How we tested</summary>

Each AI model built each page one time. It got only the request and the skill. It could look at pictures of its own page and correct it up to three times.

We looked at pictures of every page on a computer and on a phone. Are all facts of the request there? Is anything cut off? Do the layout, the sizes, the spacing and the colors work?

These tests are only about how a page looks. The buttons, menus and players do not have to work. The first 15 screens and Claude’s task manager were built before we had this rule, so some of these pages have working parts. Some older pages have them too. We did not judge that.

- The older page comes from the last version before V30 with which both AI models built this request. So it is V29 in some tests and V20 in others.
- “No self-check” stands at 14 screens. When we built the V20 and V21 pages, we did not ask the AI to look at its own page and correct it. A better page can also come from that step.

</details>

<details>
<summary>What is new in V30</summary>

V30 has two new pieces of advice, both for cards with a number. The rest of the text is the same as V29. For most screens the older page is from before V29, so the differences also come from the versions between.

- The number is at least as bold as the boldest small text on its card. The name of the number, such as “Visitors”, is as small as the change, such as “12% more”.
- A number and its unit are one value. A value with two units, such as “3 h 20 min”, stays in one size and color and on one line.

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

People, shops, flights and numbers are test content. On the pages with a package, flights, model settings and a footer, gray boxes cover the logos of other companies. These pages showed the real logos.

</details>

## Use the skill

You need only one folder: ui-design. Copy it into the skills folder of your AI agent. Our GitHub project also has 14 older skills. Do not install them together with this one.

[Open the folder](../../skills/ui-design) · [How to install](../../README.md#install) · [Download it as a ZIP](https://github.com/raythurnvoid/sajid-ui-skills/releases/download/ui-design-v30/ui-design-v30.zip)

This page also works offline: download [overview.html](overview.html) and open it in a browser.
