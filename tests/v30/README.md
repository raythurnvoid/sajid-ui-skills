<!-- Made by tests/overview.mjs from data.mjs. Change the text there. -->

# 2 tests of V30 of our design skill

A skill is a text with design rules that an AI reads before it designs a page. With V30, our newest version, the number on a card is bold and its unit stays with it. Two AI models built the same two screens again from the same requests, each one time, so this compares V29 with V30 and not the two models.

[See the 4 tests of V29](../v29/README.md) · [See the 12 tests of V28](../v28/README.md)

## 1. Weekly website report

Do the large number, its unit and the small texts work well together?

**The request:** Show me how my site did this week compared with last week in dark mode. I want only four summary cards, one each for visitors, page views, bounce rate and average visit duration. Nothing else on the page. We had 9,240 visitors this week and 8,250 last week, 31,590 page views after 27,000, a bounce rate of 41% after 44%, and an average visit of 2 min 36 s after 2 min 48 s.

<table align="left"><tr><td><b>Before:</b> skill V29 · built by Claude Opus 5.6<br><a href="pictures/week-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/week-older-phone.webp"><img src="pictures/week-older.webp" width="846" alt="Weekly website report. Before: skill V29 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Now:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/week.webp"><picture><source media="(max-width: 760px)" srcset="pictures/week-phone.webp"><img src="pictures/week.webp" width="840" alt="Weekly website report. Now: skill V30 · built by Claude Opus 5.6"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V29 · built by GPT-6.3 Astra<br><a href="pictures/week-astra-older.webp"><picture><source media="(max-width: 760px)" srcset="pictures/week-astra-older-phone.webp"><img src="pictures/week-astra-older.webp" width="937" alt="Weekly website report. Before: skill V29 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Now:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/week-astra.webp"><picture><source media="(max-width: 760px)" srcset="pictures/week-astra-phone.webp"><img src="pictures/week-astra.webp" width="940" alt="Weekly website report. Now: skill V30 · built by GPT-6.3 Astra"></picture></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: the numbers are bolder, and their units stay together.** With V30 the large numbers are bold on both pages, so people see them first. With V29 they were thin on Claude’s page, and the small “12% more” stood out more. On Astra’s page they were only as bold as the card names, which are smaller now. Claude’s “2 min 36 s” is now one value: before, “min” and “s” were small and gray. Astra’s already was one. All numbers are right. Two problems: Astra’s arrows are now so small that they are hard to see. And the earlier weeks in the small lines are made up, as before, and neither page says so.

**Sajid’s design:** Sajid makes the design videos that our text follows. In this video, the four cards are part of a larger page with a menu and a chart. We compare only the cards. Each one has a value, its change and a small line. <a href="https://youtu.be/H0hhK4wP7pU?t=421">Watch it in the video at&nbsp;7:01</a>.

<details>
<summary>Phone pictures and notes</summary>

<p>Claude made up six earlier weeks and Astra eleven. Both said so in their answer to us.</p>
<p>Claude’s “12% more” is now only “12%” with an arrow. Its “12 s shorter” is now “12 s, worse”. Astra says “lower” and “shorter” on both pages.</p>
<p>Astra left out the words “this week” beside each number.</p>
<p>There is nothing to press on these pages.</p>
<p><b>V30 by Claude Opus 5.6, on a phone</b><br><img src="pictures/week-phone.webp" width="200" alt="Weekly website report. V30 by Claude Opus 5.6, on a phone"></p>
<p><b>V30 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/week-astra-phone.webp" width="200" alt="Weekly website report. V30 by GPT-6.3 Astra, on a phone"></p>

</details>

## 2. Revenue card

Does the new text make a card worse that was good before?

**The request:** Design a mockup of a revenue card for my app, Acme Analytics, in dark mode. Our brand colors are black, white and gray. It’s for November 2026. Revenue is $48,250, up 12.4% from last month. MRR is $4,100, churn is 1.2% and LTV is $980. It was updated 2 hours ago. The card opens the report’s detail page. That’s the main thing people should do here, and the button says “View report”. This card should catch the eye when someone opens the app.

<table align="left"><tr><td><b>Before:</b> skill V29 · built by Claude Opus 5.6<br><a href="pictures/revenue-older.webp"><img src="pictures/revenue-older.webp" width="436" alt="Revenue card. Before: skill V29 · built by Claude Opus 5.6"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V30 · built by Claude Opus 5.6<br><a href="pictures/revenue.webp"><img src="pictures/revenue.webp" width="400" alt="Revenue card. Now: skill V30 · built by Claude Opus 5.6"></a></td></tr></table>
<br clear="all">
<table align="left"><tr><td><b>Before:</b> skill V29 · built by GPT-6.3 Astra<br><a href="pictures/revenue-astra-older.webp"><img src="pictures/revenue-astra-older.webp" width="456" alt="Revenue card. Before: skill V29 · built by GPT-6.3 Astra"></a></td></tr></table>
<table align="left"><tr><td><b>Now:</b> skill V30 · built by GPT-6.3 Astra<br><a href="pictures/revenue-astra.webp"><img src="pictures/revenue-astra.webp" width="460" alt="Revenue card. Now: skill V30 · built by GPT-6.3 Astra"></a></td></tr></table>
<br clear="all">
<br clear="all">

**Result: a bolder number, but one step back.** The large number is bolder on both cards, but also a little smaller: 48px now, and before 56px on Claude’s card and 52px on Astra’s. It still leads, so the card is not worse. But on Astra’s card its characters now stand a little too close together. The date moved next to the name “Revenue”. The months before November are made up, as before, and neither card says so. The step back: Claude’s old report said that these months are made up, and its new report does not.

**Sajid’s design:** A large bold number, a line under it, three values and a white button at the bottom right. <a href="https://youtu.be/FAGDMbL5SHQ?t=407">Watch it in the video at&nbsp;6:47</a>.

<details>
<summary>Phone pictures and notes</summary>

<p>The button opens a report on both pages. It works with the mouse, the keyboard and by touch, and so does the way back.</p>
<p>Astra’s two reports show only October and November. The October amount is worked out from the 12.4%. Both AI models told us in their answer that the line is made up.</p>
<p>On Astra’s old card the small “12.4%” was slightly bolder than the large number. Now it is not.</p>
<p>On Claude’s old card the line draws itself again when people change the size of the window. On the new one it does not move.</p>
<p><b>V30 by Claude Opus 5.6, on a phone</b><br><img src="pictures/revenue-phone.webp" width="200" alt="Revenue card. V30 by Claude Opus 5.6, on a phone"></p>
<p><b>V30 by GPT-6.3 Astra, on a phone</b><br><img src="pictures/revenue-astra-phone.webp" width="200" alt="Revenue card. V30 by GPT-6.3 Astra, on a phone"></p>

</details>

## More about the tests

<details>
<summary>What is new in V30</summary>

V30 has two new pieces of advice, both for cards with a number. The rest of the text is the same as V29.

- The number is at least as bold as the boldest small text on its card. The name of the number is as small as the change.
- A number and its unit are one value. A value with two units, such as “3 h 20 min”, stays in one size and color and on one line.

</details>

<details>
<summary>Why did V29 make thin numbers?</summary>

Our text said that a large number reads well in a regular weight. In the video, Sajid says this about one account balance, with only a quiet name above it. We had made a rule for all large numbers out of it. Now the text says when it fits.

On his cards with a change below the number, the number is bold. We measured this in the video. In such a picture a measurement can be wrong by about one pixel.

- **Large number, V29:** Claude 400, Astra 500. The small change had 600 on both pages.
- **Large number, V30:** 700 on both pages. The small change has 600 on Claude’s page and 700 on Astra’s.
- **What these numbers mean:** They say how bold a text is. 400 is normal and 700 is bold. These are from the weekly report.

</details>

<details>
<summary>Which AI model is better?</summary>

These tests do not answer that. Each AI built each page one time. Another try can look different.

</details>

<details>
<summary>What we did not test</summary>

- **One try for each page:** The AI built each page one time. Both AI models changed in the same way, but one good page can still be luck.
- **The other screens:** We did not build monthly bills, price plans and the 8 other screens of V28 again. Most of them have numbers too, so they could change.
- **Points:** We did not give points. We looked at the pages and measured the text.

</details>

<details>
<summary>How we tested</summary>

Both AI models got only the request and the skill. Nobody told them what we wanted to test. Each one could look at its own page and correct it up to three times.

Then we checked each page on a computer and a phone size: every number of the request, every button, and the size, weight and color of every text.

At the end, GPT-6.3 Astra looked at each pair in a new chat, without knowing which page was which. It chose the V30 page in all four pairs. It had also built half of these pages, so this is only one more opinion. A second reader, Claude Opus 5.6, knew the versions. It found both weekly reports better and the revenue cards only different.

</details>

<details>
<summary>Where do the pictures come from?</summary>

They are our own screenshots. The AI drew everything in them with code. We cut only empty space around the pages. All pictures of one test have the same scale, so you can compare the text sizes. On a phone you see the wide pages as they look on a phone.

People, shops and numbers are test content.

</details>

## Use the skill

You need only one folder: ui-design. Copy it into the skills folder of your AI agent. Our GitHub project also has 14 older skills. Do not install them together with this one.

[Open the folder](../../skills/ui-design) · [How to install](../../README.md#install) · [Download it as a ZIP](https://github.com/raythurnvoid/sajid-ui-skills/releases/download/ui-design-v30/ui-design-v30.zip)

This page also works offline: download [overview.html](overview.html) and open it in a browser.
