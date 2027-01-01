<!-- Made by tests/overview.mjs from data.mjs. Change the text there. -->

# 4 tests of V29 of our design skill

A skill is a text with design rules that an AI reads before it designs a page. In each test you see an older page, and then one page by Claude Opus 5.6 and one by GPT-6.3 Astra, both with V29 and built one time, so this is no contest. In three tests the request is new too, so a better page can come from the request or from the text.

[This page shows only some screens. See the full test of V30 with all 26 screens](../v30/README.md) · [See the 12 tests of V28, the version before](../v28/README.md)

## 1. Monthly bills

Can people add, search and filter bills, and what do they see when nothing matches?

**What changed in the request:** It names the brand color and the order of the page: what stands in the top row and where each amount goes. It also gives the seven bills, which the AI had to make up before.

**The old request:** Build the recurring bills screen for my budgeting app in dark mode. I need to add, search and filter bills and see a donut chart of what I’ve paid and what I still owe. Show what happens when I search for ‘gym’ and nothing matches.

**The new request:** Build the recurring bills screen for my budgeting app in dark mode. Keep it black and gray, with magenta as our only brand color. The top row has the title, a button to add a bill, and the search with a filter. Adding a bill is the main action, so keep the search quiet next to it. Below that comes the summary for December, with what I still owe at the left, a donut chart in the middle and what I’ve paid at the right. Then come the bills. Show what happens when I search for ‘gym’ and nothing matches.<br>Paid: rent $980 on Dec 1, internet $45 on Dec 5, phone $32 on Dec 8, video streaming $16 on Dec 10.<br>Still to pay: electricity $76 on Dec 22, car insurance $118 on Dec 27, music $11 on Dec 29.

<table align="left"><tr><td><b>Before:</b> skill V28 · built by Claude Opus 5.6<br><a href="pictures/bills-older.webp"><img src="pictures/bills-older.webp" width="451" alt="Monthly bills. Before: skill V28 · built by Claude Opus 5.6"></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Now:</b> skill V29 · built by Claude Opus 5.6<br><a href="pictures/bills.webp"><img src="pictures/bills.webp" width="460" alt="Monthly bills. Now: skill V29 · built by Claude Opus 5.6"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V29 · built by GPT-6.3 Astra<br><a href="pictures/bills-astra.webp"><img src="pictures/bills-astra.webp" width="451" alt="Monthly bills. Now: skill V29 · built by GPT-6.3 Astra"></a></td></tr></table>
<br clear="all">

**Result: as asked, with one mistake in the form.** On both new pages the search is in the top row, next to “Add bill”, and the filter is inside it. Before, they were under the card. What is still to pay is at the left and what is paid at the right, as the new request asks, and magenta is the only color. In the ring it marks what is still to pay on Claude’s page, and what is paid on Astra’s. We tried both pages: searching, filtering, clearing and adding a bill work. But if someone adds a bill and types 12,50 with a comma, both pages save $1,250 and not $12.50.

**Sajid’s design:** Sajid makes the design videos that our text follows, so we compare with his screens. Here the title, the search and a plus button share the top row. The donut chart stands between the two amounts. <a href="https://youtu.be/3OxMNHG4usM?t=199">Watch it in the video at&nbsp;3:19</a>.

<details>
<summary>Phone pictures and notes</summary>

<p>Claude’s search box has an X to clear it. Astra’s has only the button “Clear search” below.</p>
<p>“Clear search” brings back all seven bills on both pages. Claude shows them in two groups, still to pay and paid. Astra shows one list in the order of the days.</p>
<p>Claude’s ring never shows less than 3% for what is still to pay, so a very small part looks larger than it is. In these pictures the size is right.</p>
<p>On a phone there is no space for everything in one row, so the search is under the title.</p>
<p>It is a demo. An added bill is gone when the page opens again.</p>
<p><b>V29 by Claude Opus 5.6, on a phone</b><br><img src="pictures/bills-phone.webp" width="200" alt="Monthly bills. V29 by Claude Opus 5.6, on a phone"></p>
<p><b>V29 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/bills-astra-phone.webp" width="200" alt="Monthly bills. V29 by GPT-6.3 Astra, on a phone"></p>

</details>

## 2. Weekly website report

Is it easy to compare this week with last week, with four cards and nothing else?

**What changed in the request:** It asks for four cards and nothing else. It also gives the numbers, which the AI had to make up before.

**The old request:** Show me how my site did this week compared with last week. Visitors and page views went up, but bounce rate and average visit duration both went down. Use dark mode.

**The new request:** Show me how my site did this week compared with last week in dark mode. I want only four summary cards, one each for visitors, page views, bounce rate and average visit duration. Nothing else on the page. We had 9,240 visitors this week and 8,250 last week, 31,590 page views after 27,000, a bounce rate of 41% after 44%, and an average visit of 2 min 36 s after 2 min 48 s.

<table align="left"><tr><td><b>Before:</b> skill V28 · built by Claude Opus 5.6<br><a href="pictures/week-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/week-older-phone.webp"><img src="pictures/week-older.webp" width="940" alt="Weekly website report. Before: skill V28 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Now:</b> skill V29 · built by Claude Opus 5.6<br><a href="pictures/week.webp"><picture><source media="(max-width: 760px)" srcset="pictures/week-phone.webp"><img src="pictures/week.webp" width="785" alt="Weekly website report. Now: skill V29 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Now:</b> skill V29 · built by GPT-6.3 Astra<br><a href="pictures/week-astra.webp"><picture><source media="(max-width: 760px)" srcset="pictures/week-astra-phone.webp"><img src="pictures/week-astra.webp" width="870" alt="Weekly website report. Now: skill V29 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: as asked, but the text sizes do not work well together.** The large chart is gone: both new pages have only the four cards, and all numbers are right. But on Claude’s page the large numbers are thin, so the small “12% more” stands out more. “min” and “s” are also small and gray, so “2 min 36 s” falls apart into four pieces. Astra keeps it together, but its card names are large and as bold as the numbers. Both pages made up the earlier weeks in the small lines, and neither page says so.

**Sajid’s design:** In the video, these four cards are part of a larger page with a menu and a chart. We compare only the cards. Each one has a value, its change and a small line. <a href="https://youtu.be/H0hhK4wP7pU?t=421">Watch it in the video at&nbsp;7:01</a>.

<details>
<summary>Phone pictures and notes</summary>

<p>V30 corrects the text sizes. See its tests.</p>
<p>Claude made up six earlier weeks and Astra ten. Both said so in their answer to us.</p>
<p>We built this page twice with V28. Only the one shown here has a large chart.</p>
<p>There is nothing to press on these pages.</p>
<p><b>V29 by Claude Opus 5.6, on a phone</b><br><img src="pictures/week-phone.webp" width="200" alt="Weekly website report. V29 by Claude Opus 5.6, on a phone"></p>
<p><b>V29 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/week-astra-phone.webp" width="200" alt="Weekly website report. V29 by GPT-6.3 Astra, on a phone"></p>

</details>

## 3. Price plans

Can people compare three plans with many details, and is the recommended plan clear?

**What changed in the request:** It names the brand color and the background. It also gives the prices, limits and features, which the AI had to make up before. New are also six explanations for customers.

**The old request:** Build a pricing section for our deployment tool in dark mode. We offer Junior, Mid-level and Senior plans, and we recommend Senior.

**The new request:** Build the pricing section for our deployment tool in dark mode, on a neutral dark background. Our brand color is blue. We offer Junior, Mid-level and Senior plans, and we recommend Senior. The prices are per month for a whole team, and people can cancel any time.<br>Junior is $12, with 3 projects, 300 build minutes a month and logs for 7 days.<br>Mid-level is $39, with 15 projects, 2,000 build minutes a month and logs for 30 days.<br>Senior is $89, with 60 projects, 10,000 build minutes a month and logs for 1 year.<br>On every plan, an extra build minute costs $0.02.<br>Every plan has the build cache, encrypted secrets and email support. Mid-level and Senior also have gradual releases and release approval. Only Senior has single sign-on, the audit log and phone support.<br>Customers often ask what some of these mean, so we want to explain them:<br>Build cache: We keep the packages from your last build. The next build only downloads what changed, so it starts sooner.<br>Encrypted secrets: We encrypt your keys and passwords before we store them. Your team sees their names, but only your running app can read the values.<br>Gradual releases: A new version goes to 5% of your visitors first. If errors go up, everyone gets the old version back.<br>Release approval: A second person has to say yes before a version goes live. You choose which projects need it.<br>Single sign-on: Your team signs in with the company account. When someone leaves the company, they lose access here too.<br>Audit log: You see who changed a setting or released a version, and when. You can export the list for an inspection.

<table align="left"><tr><td><b>Before:</b> skill V28 · built by Claude Opus 5.6<br><a href="pictures/plans-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/plans-older-phone.webp"><img src="pictures/plans-older.webp" width="932" alt="Price plans. Before: skill V28 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Now:</b> skill V29 · built by Claude Opus 5.6<br><a href="pictures/plans.webp"><picture><source media="(max-width: 760px)" srcset="pictures/plans-phone.webp"><img src="pictures/plans.webp" width="940" alt="Price plans. Now: skill V29 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Now:</b> skill V29 · built by GPT-6.3 Astra<br><a href="pictures/plans-astra.webp"><picture><source media="(max-width: 760px)" srcset="pictures/plans-astra-phone.webp"><img src="pictures/plans-astra.webp" width="933" alt="Price plans. Now: skill V29 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: as asked.** The brown color is gone: both new pages are dark gray with blue, and still only Senior has a filled button. Each feature has the same row on all three cards. If a plan does not have it, the row stays there in gray. All prices, limits and features are in view at once. An arrow opens only the explanation. Astra put Senior first, as Sajid does. Claude put it last on a computer and first on a phone.

**Sajid’s design:** Senior comes first, with a blue border and the only filled button. Each feature is on the same row in all three plans and ends with an arrow. He does not open one or say what the arrows do. <a href="https://youtu.be/FAGDMbL5SHQ?t=498">Watch it in the video at&nbsp;8:18</a>.

<details>
<summary>Phone pictures and notes</summary>

<p>We opened every arrow with the mouse, the keyboard and by touch. The explanation opens under its own row, and the rows below still line up on all three cards.</p>
<p>Astra added small bars beside the plan names. Nobody asked for them.</p>
<p>It is a demo, and nothing is sold. Claude’s plan buttons open a small form for an email address. Astra’s open a summary of the plan.</p>
<p><b>V29 by Claude Opus 5.6, on a phone</b><br><img src="pictures/plans-phone.webp" width="200" alt="Price plans. V29 by Claude Opus 5.6, on a phone"></p>
<p><b>V29 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/plans-astra-phone.webp" width="200" alt="Price plans. V29 by GPT-6.3 Astra, on a phone"></p>

</details>

## 4. Revenue card

We did not change this request. Does the new text make a card worse that was good before?

**The request:** Design a mockup of a revenue card for my app, Acme Analytics, in dark mode. Our brand colors are black, white and gray. It’s for November 2026. Revenue is $48,250, up 12.4% from last month. MRR is $4,100, churn is 1.2% and LTV is $980. It was updated 2 hours ago. The card opens the report’s detail page. That’s the main thing people should do here, and the button says “View report”. This card should catch the eye when someone opens the app.

<table align="left"><tr><td><b>Before:</b> skill V28 · built by Claude Opus 5.6<br><a href="pictures/revenue-older.webp"><img src="pictures/revenue-older.webp" width="420" alt="Revenue card. Before: skill V28 · built by Claude Opus 5.6"></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Now:</b> skill V29 · built by Claude Opus 5.6<br><a href="pictures/revenue.webp"><img src="pictures/revenue.webp" width="439" alt="Revenue card. Now: skill V29 · built by Claude Opus 5.6"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V29 · built by GPT-6.3 Astra<br><a href="pictures/revenue-astra.webp"><img src="pictures/revenue-astra.webp" width="460" alt="Revenue card. Now: skill V29 · built by GPT-6.3 Astra"></a></td></tr></table>
<br clear="all">

**Result: as asked, but the earlier months are made up.** On both new cards one large number leads, with a small line, three values and a white button that opens a report. Claude’s card is almost the same as with V28: only the names MRR, Churn and LTV moved above their values. Astra put the line beside the number, so its card is less tall. One problem is the same on both: the months before November are made up, and the card does not say so.

**Sajid’s design:** A large bold number, a line under it, three values and a white button at the bottom right. <a href="https://youtu.be/FAGDMbL5SHQ?t=407">Watch it in the video at&nbsp;6:47</a>.

<details>
<summary>Phone pictures and notes</summary>

<p>Claude’s report does say that the months before November are made up. Astra’s report shows only October and November. Its October amount, $42,930, is worked out from the 12.4%.</p>
<p>The new advice of V29 is for options side by side. It added nothing to this card.</p>
<p>A small flaw on Claude’s card: when people change the size of the window, the line draws itself again.</p>
<p><b>V29 by Claude Opus 5.6, on a phone</b><br><img src="pictures/revenue-phone.webp" width="200" alt="Revenue card. V29 by Claude Opus 5.6, on a phone"></p>
<p><b>V29 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/revenue-astra-phone.webp" width="200" alt="Revenue card. V29 by GPT-6.3 Astra, on a phone"></p>

</details>

## More about the tests

<details>
<summary>What is new in V29</summary>

V29 has one new piece of advice, for options that stand side by side and have a long list each, such as plans or rooms. The rest of the text is the same as V28.

- Give the same fact the same row on every card. If an option does not have it, keep the row and make its text quieter.
- Keep the price, every limit, fee and condition, and the button in view.
- Open only the explanation behind a fact, right under its own row. Leave a short list as it is.
- When one row opens, the rows below still line up on all cards.

</details>

<details>
<summary>What do the arrows in Sajid’s plans do?</summary>

We do not know. In his price plans each feature ends with an arrow. He does not open one and says nothing about them.

In another video he draws a list where one row opens under itself. In a third one he shows the part of HTML that opens and closes a row. Our advice puts these together. The rule that every price, limit and fee stays in view is our own, not his.

</details>

<details>
<summary>Did the new request or the new text make the pages better?</summary>

We cannot say. For price plans, monthly bills and the weekly report both changed at the same time. We did not build the new requests with V28.

The new advice is about options side by side, not about bills or weekly numbers. So for these two tests the new request is the more likely reason. That is a guess.

</details>

<details>
<summary>Which AI model is better?</summary>

These tests do not answer that. Claude Opus 5.6 and GPT-6.3 Astra each built each page one time. Another try can look different. The older pages are all by Claude Opus 5.6, because V28 was tested only with that model.

</details>

<details>
<summary>What we did not test</summary>

- **One try for each page:** Each AI built each page one time. One good page can be luck.
- **8 of the 12 tests of V28:** We did not build them again with V29: credit, doctor’s appointment, dashboard, shoe shop, playlist, package, review and blog. We do not know if they changed.
- **Which of them could change:** The skill has several files, and the AI reads only the ones it needs. For 7 of these 8 tests it had read a file that we now changed. Only the review did not use it.
- **Other long lists:** These tests show the new advice only on price plans.
- **Points:** We did not give points this time. We compared each page with its request.

</details>

<details>
<summary>How we tested</summary>

Both AI models got the same request and the same skill, and nothing else. Each one could look at its own page and correct it up to three times. Astra built its monthly bills, weekly report and revenue card a little later than Claude, with the same text of V29.

Then we checked each page on a computer and a phone size: every fact of the request, the order and colors, and every button with mouse, keyboard and touch.

</details>

<details>
<summary>Where do the pictures come from?</summary>

They are our own screenshots. The AI drew everything in them with code. We cut only empty space around the pages. All pictures of one test have the same scale, so you can compare the text sizes. On a phone you see the wide pages as they look on a phone.

People, shops and numbers are test content.

</details>

## Use the skill

You need only one folder: ui-design. Copy it into the skills folder of your AI agent. Our GitHub project also has 14 older skills. Do not install them together with this one.

[Open the folder](../../skills/ui-design) · [How to install](../../README.md#install) · [Download it as a ZIP](https://github.com/raythurnvoid/sajid-ui-skills/releases/download/ui-design-v29/ui-design-v29.zip)

This page also works offline: download [overview.html](overview.html) and open it in a browser.
