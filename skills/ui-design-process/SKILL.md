---
name: ui-design-process
description: Plan and run UI work from the first question to the last check. Use at the start of a new page, app, screen, redesign or user flow, when a request is vague like "make it look better", when a UI feels confusing or crowded and you do not know why, or when you must decide which design skill to use next. Gives the order of work, user flow steps, common patterns, a review and a map of the other skills.
---

# UI design process

Good design is as little design as possible. Pick the important features and make them really useful. Use fewer colors, fewer words and less clutter ([0:31](https://youtu.be/qyomWr_C_jA?t=31)). The rules come from Sajid's videos. Each link opens the video at the right second.

## Order of work

1. **Who is it for, and which problem does it solve for them?** Then headings, pictures and structure are much easier to find ([1:42](https://youtu.be/OjEg0IBR_ak?t=102)).
2. **Name the main task.** Do not start with the header and go down. Do not start with the style of the buttons. Ask: what is the key function? Often it is one heading, one field and one button ([1:05](https://youtu.be/qyomWr_C_jA?t=65)). Build that first. Maybe it is all you need ([1:19](https://youtu.be/qyomWr_C_jA?t=79)).
3. **Website or app?** Some sites are both, like a library of photos or music ([0:22](https://youtu.be/Kkjpvfwhv-c?t=22)).
   - A website for marketing lives from words and images, and has room for a more creative look ([2:13](https://youtu.be/Kkjpvfwhv-c?t=133)). First look at the audience, the competition and the words people search for ([1:27](https://youtu.be/Kkjpvfwhv-c?t=87)).
   - An app must be simple, fast and easy to use ([2:03](https://youtu.be/Kkjpvfwhv-c?t=123)). Also check that people really want it, because it is much more work ([1:36](https://youtu.be/Kkjpvfwhv-c?t=96)).
4. **Draw the user flow** (below).
5. **Look at real products and at the competition.** The competition also gives you ideas for the content ([2:07](https://youtu.be/PgxT1wItu8M?t=127)). Search for the exact part you need ([9:01](https://youtu.be/qyomWr_C_jA?t=541)), like "selected card" ([4:49](https://youtu.be/-O1ds-kPUZg?t=289)). In a library of real apps, search by part (a table), by section (a hero, the prices) or by flow, screen by screen (a checkout) ([3:34](https://youtu.be/H0hhK4wP7pU?t=214)). He uses Mobbin, which is also his sponsor. Semrush has lists of the most visited sites for a country and a kind of business, like banking ([9:01](https://youtu.be/qyomWr_C_jA?t=541), [1:34](https://youtu.be/NJGLR5gl6m4?t=94)). Save the designs you like in one place ([9:34](https://youtu.be/qyomWr_C_jA?t=574)). Look at a design like a user, and write down what you like and what you do not like ([10:02](https://youtu.be/qyomWr_C_jA?t=602)). Be careful with designs from Figma, Behance and Dribbble. They give ideas, but many have big problems. Look for one that is good to look at, easy to use and easy to build ([2:55](https://youtu.be/xyA-1YBXNB4?t=175), [3:05](https://youtu.be/xyA-1YBXNB4?t=185)).
6. **Design first, with the real content. Code later** ([1:38](https://youtu.be/OjEg0IBR_ak?t=98), [8:54](https://youtu.be/OjEg0IBR_ak?t=534)). A rough sketch for each screen width is enough ([7:11](https://youtu.be/l04dDYW-QaI?t=431)). In an app, the content comes from a database. There he designs with gray boxes and sample text ([5:22](https://youtu.be/Kkjpvfwhv-c?t=322)). Then test it with long and missing values (`ui-states`). A part looks difficult? It is only small elements in rows and columns. Take it apart and design the small elements first ([4:57](https://youtu.be/PgxT1wItu8M?t=297)).
7. **Fix one problem at a time,** and start with the one that hurts the user most ([0:12](https://youtu.be/H0hhK4wP7pU?t=12)). First the place of things, then their look ([0:50](https://youtu.be/H0hhK4wP7pU?t=50)).
8. **Test it, then change it** (below).

**What do people come for?** Web design is about two things: the content, and what people can do with it ([2:19](https://youtu.be/PgxT1wItu8M?t=139)). Ask this as a visitor, before you choose a layout ([2:40](https://youtu.be/NJGLR5gl6m4?t=160)). Useful is the goal, not beautiful ([1:58](https://youtu.be/NJGLR5gl6m4?t=118)). People come and stay for the content, even when the design is weak ([16:04](https://youtu.be/NJGLR5gl6m4?t=964)). Only an artist or a design award needs another goal ([17:43](https://youtu.be/NJGLR5gl6m4?t=1063)).

| Site | People want to | So show |
|---|---|---|
| Courses | pick the right course | filters beside the course list ([0:50](https://youtu.be/NJGLR5gl6m4?t=50)) |
| Blog | read, then find the next text | the next stories with a preview and the reading time ([0:53](https://youtu.be/NJGLR5gl6m4?t=53)) |
| Shop | find, compare, order | suggestions while typing, then photos, prices and ratings ([4:01](https://youtu.be/NJGLR5gl6m4?t=241)). A click on the number of ratings jumps to the reviews ([4:12](https://youtu.be/NJGLR5gl6m4?t=252)) |
| Videos | see something they like | videos that fit the user, with the actions next to the video ([2:52](https://youtu.be/NJGLR5gl6m4?t=172)) |
| Search | get an answer fast | results in a simple layout, or the answer itself ([3:14](https://youtu.be/NJGLR5gl6m4?t=194)) |

## User flow

He plans a shoe shop with one made up customer: David, 24, needs black Oxford shoes for a job interview ([6:18](https://youtu.be/9zt__YPULm8?t=378)).

1. **Invent one user with one clear goal.** Write down every click and every choice on the way to it.
2. **Find the step where people think the most,** here the catalog. Help there: a big image, clear text, filters and sorting ([7:49](https://youtu.be/9zt__YPULm8?t=469)). Show the detail that decides, here the price ([8:09](https://youtu.be/9zt__YPULm8?t=489)). The filters are on the left of the list. The number of items is next to the title, and the sorting is at the right of the same line ([8:18](https://youtu.be/9zt__YPULm8?t=498)). All filters are closed: short names with a plus sign, no boxes ([8:24](https://youtu.be/9zt__YPULm8?t=504)). On each shoe, a heart and a small label "4 ★ | 503" stand on the picture. Below it: the brand in bold, the style in gray, the price in bold ([8:07](https://youtu.be/9zt__YPULm8?t=487)).
3. **Remove steps.** First the menu shows only the categories: Men, then Formal, then Oxford. He puts the styles into the same menu, below their category. Now it is Men, then Oxford: two clicks to the catalog ([7:34](https://youtu.be/9zt__YPULm8?t=454), [7:44](https://youtu.be/9zt__YPULm8?t=464)). Search takes people there directly ([7:06](https://youtu.be/9zt__YPULm8?t=426)). Do not force a login before the purchase, and let people choose how to pay ([6:53](https://youtu.be/9zt__YPULm8?t=413)). The header follows from the flow: logo at the top left, the main links, search, and a login for people who come back ([7:18](https://youtu.be/9zt__YPULm8?t=438)).
4. **On the page where people decide, show all that they expect.** For a product: photos, reviews, colors, sizes, delivery time, details ([8:42](https://youtu.be/9zt__YPULm8?t=522)). One big photo with small ones below saves scrolling. The current one is marked ([8:53](https://youtu.be/9zt__YPULm8?t=533)). All sizes are in one row, with a link to the size chart ([9:13](https://youtu.be/9zt__YPULm8?t=553)). Fill in what you already know: take the zip code by itself and show the delivery date ([9:15](https://youtu.be/9zt__YPULm8?t=555)). Delivery and "Buy now" belong together ([9:29](https://youtu.be/9zt__YPULm8?t=569)). The long product details stand below the buttons, so they do not distract ([9:45](https://youtu.be/9zt__YPULm8?t=585)).
5. **More clicks are okay if each one is obvious** ([6:59](https://youtu.be/9zt__YPULm8?t=419)).

## Do not make people think

The rules for one screen are in `ui-hierarchy`: known patterns, clear buttons, what to remove and what must stay. For the plan, keep these two in mind:

1. **Being useful is more important than being original** ([1:06](https://youtu.be/41IMbwQR-dc?t=66)). Keep the known design and put your own style in color, font and small animations ([1:11](https://youtu.be/41IMbwQR-dc?t=71)). Take an existing idea and make it better ([2:00](https://youtu.be/41IMbwQR-dc?t=120)). New things come from old ones: copy, change, combine ([7:42](https://youtu.be/41IMbwQR-dc?t=462)).
2. **When you are in doubt, make it simpler.** Would a new user know what to do next? ([3:27](https://youtu.be/9zt__YPULm8?t=207)) It is easier to add extra things than to make something clean and clear ([3:50](https://youtu.be/9zt__YPULm8?t=230)). So at the end, look for what you can leave out: a box, a drawing, a third button, a second color. Leave out only what users do not need ([4:15](https://youtu.be/9zt__YPULm8?t=255) to [4:22](https://youtu.be/9zt__YPULm8?t=262)).

## Which skill comes next

| Problem or part | Skill |
|---|---|
| Things repeat, or you start a project | `design-system` |
| The user does not see what is important | `ui-hierarchy` |
| The screen is crowded, uneven or random | `ui-spacing` |
| Text sizes, fonts, line height | `ui-typography` |
| Colors, dark and light mode | `ui-color` |
| The design is clean but flat and boring | `ui-depth` |
| Cards, or a choice between cards and rows | `ui-cards` |
| Loading, empty, error, saving, long text | `ui-states` |
| Phone, tablet, wide screen | `responsive-layout` |
| Numbers, charts, filters, tables | `dashboard-design` |
| Marketing page, hero, copy | `landing-page-design` |
| Popup, FAQ, suggestions, mobile keyboard | `native-html-features` |
| Hover and motion | `web-animation` |

A good order for one screen: hierarchy, spacing, typography, gray layers, one color, depth, states, widths, motion. Color comes after gray ([2:04](https://youtu.be/H0hhK4wP7pU?t=124)), and depth is an easy way to turn an average design into a good one ([8:21](https://youtu.be/wcZ6jSlZqDc?t=501)). The complete order is a summary for this repo, not one rule from a video.

## Test

1. **Show it to other people first,** then to real users. Do not fall in love with your design ([11:09](https://youtu.be/qyomWr_C_jA?t=669)). Ask friends or colleagues, or a group for designers on Reddit ([11:15](https://youtu.be/qyomWr_C_jA?t=675)).
2. **Usability test:** a person from the target group uses the app for the first time and gets one clear task ([10:22](https://youtu.be/9zt__YPULm8?t=622)). Then the same task in the product of the competition ([10:42](https://youtu.be/9zt__YPULm8?t=642)). Then in your new version ([10:58](https://youtu.be/9zt__YPULm8?t=658)). This also convinces a boss or client.
3. **Compare with the start.** Show two screenshots and ask which one is easier to read ([7:51](https://youtu.be/OCgt_ESKHk4?t=471)).
4. **Stop at good.** From average to good is little work. From good to perfect is a lot of work that few people see ([8:25](https://youtu.be/wcZ6jSlZqDc?t=505)). Do not spend time on small details when the result is not worth it ([7:13](https://youtu.be/wcZ6jSlZqDc?t=433)).
5. **Stuck?** Collect ideas, then do something else. New ideas come when you return ([10:30](https://youtu.be/qyomWr_C_jA?t=630)). Then finish something, good or bad ([11:35](https://youtu.be/qyomWr_C_jA?t=695)). You may need three weak designs to find one good price section ([11:27](https://youtu.be/qyomWr_C_jA?t=687)).
6. **Publish when it is good enough.** Version one is never perfect ([17:20](https://youtu.be/NJGLR5gl6m4?t=1040)). Then collect feedback and data, and change it ([17:15](https://youtu.be/NJGLR5gl6m4?t=1035)).
7. **Do a real task on a phone too,** for example track an order ([4:17](https://youtu.be/NJGLR5gl6m4?t=257)).

## Before and after

**Vague request:** "Make our booking page look better."

- Before: new colors, bigger radius, a shadow on every card.
- After:
  1. Main task: a guest books a table for tonight.
  2. Flow today: choose place, read opening times, log in, choose date, time and guests, send. The login comes too early, and the time is the hardest choice.
  3. New first screen: date, guests and free times for tonight, one button "Book a table". Login is optional at the end.
  4. Only then hierarchy, spacing and color.

This example is written for this skill. It uses the steps from above on another product.

## Check before you finish

- You can say the main task in one sentence, and the screen starts with it.
- A new user knows what to do next on each screen.
- Nothing is left that only distracts, and nothing that users need is missing.
- The design has real content, not lorem ipsum.
- Somebody other than the designer tried it with one task.
