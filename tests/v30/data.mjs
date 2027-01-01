// The texts of the V30 overview. tests/overview.mjs turns them into README.md and overview.html.
// Name, order, video link and request of each screen come from .agents/skills/ui-design-evals/references/screens.md.
const opus = "Claude Opus 5.6";

export default {
  version: "V30",
  model: opus,
  noLook: ["V20", "V21"], // these versions had no step where the AI looks at its own page
  title: "26 tests of V30 of our design skill",
  intro: "A skill is a text with design rules that an AI reads before it designs a page, and ours is made from the UI videos of Sajid. Two AI models designed the same 26 screens with an older version and with V30, our newest one.",
  others: [{ version: "v31", text: "There is a newer version. See the 26 tests of V31" }, { version: "v29", text: "See the 4 tests of V29" }, { version: "v28", text: "See the 12 tests of V28" }],
  screens: [
    {
      id: "revenue", older: "V29", label: "a bolder number, but also a smaller one",
      checks: "Does one number lead, and is the main button easy to find?",
      sajid: "A large bold number, a line under it, three values and a white button at the bottom right.",
      result: "The large number is bolder on both cards, but also a little smaller. It still leads, and the white button is as clear as before. On Astra’s card its characters stand a little too close together. The earlier months in the line are made up, and neither card says so.",
      notes: [
        "The number is 48px now. Before, it was 56px on Claude’s card and 52px on Astra’s.",
        "The date moved next to the name “Revenue”.",
        "On Astra’s old card the small “12.4%” was slightly bolder than the large number. Now it is not.",
        "Both AI models told us in their answer that the line is made up.",
      ],
    },
    {
      id: "bills", older: "V29", label: "bolder amounts, and one color with one meaning",
      checks: "Do the two amounts stand out, and is it clear that the search found nothing?",
      sajid: "The title, the search and a plus button share the top row. The donut chart stands between the two amounts.",
      result: "The two amounts are bold now, so people see them first. Magenta now marks what is still to pay on both pages, and on Astra’s old page it marked what is paid. Claude moved “Add bill” to the left of the search, so the main button is no longer at the edge. Both pages say clearly that the search for “gym” found nothing.",
      notes: [
        "Our pictures show the search for “gym”, so you do not see the list of bills in them.",
      ],
    },
    {
      id: "week", older: "V29", wide: true, label: "the numbers are bolder, and their units stay together",
      checks: "Is it easy to compare this week with last week, with four cards and nothing else?",
      sajid: "In the video, these four cards are part of a larger page with a menu and a chart. We compare only the cards. Each one has a value, its change and a small line.",
      result: "The large numbers are bold on both pages now, so people see them first. “2 min 36 s” is one value on Claude’s page now, and before, “min” and “s” were small and gray. Astra’s arrows are so small now that they are hard to see. The earlier weeks in the small lines are made up, and neither page says so.",
      notes: [
        "On Claude’s old page the numbers were thin, and the small “12% more” stood out more.",
        "Claude made up six earlier weeks and Astra eleven. Both said so in their answer to us.",
        "Astra left out the words “this week” beside each number.",
      ],
    },
    {
      id: "plans", older: "V29", wide: true, label: "the prices are bolder, the rest is about the same",
      checks: "Can people compare three plans with many details, and is the recommended plan clear?",
      sajid: "Senior comes first, with a blue border and the only filled button. Each feature is on the same row in all three plans and ends with an arrow.",
      result: "The prices are bold now on both pages. Senior, the plan we recommend, still has the blue border and the only filled button. Astra’s numbers stand inside the text now, not in their own column, so the plans are a little harder to compare. Claude puts Senior last, and Astra puts it first, as Sajid does.",
      notes: [
        "All prices, limits and features are in view at once, and each feature is on the same row in all three plans.",
        "An arrow or a plus marks the features that have an explanation. The explanations are closed in our pictures.",
        "On a phone both pages show Senior first.",
      ],
    },
    {
      id: "dashboard", older: "V25", wide: true, label: "a bolder balance, and Astra’s layout is closer to Sajid’s",
      checks: "Does a page with a lot of data stay clear?",
      sajid: "One line chart is in the middle, and two limit cards are at the right. A wide table of transactions is below.",
      result: "The balance is bolder on Claude’s page, but its card is very wide and mostly empty. Claude’s line is smooth now, so single days are harder to read. Astra moved the menu to the left side and the limits to the right of the chart, as in Sajid’s design. The transactions and the daily numbers are made up, and neither page says so.",
      notes: [
        "The request names no transactions and no daily numbers.",
        "The 143 used in three months is less than the 394 used in 28 days. That is from the request, and both pages show it as it is.",
      ],
    },
    {
      id: "shoes", older: "V27", wide: true, label: "clear buttons, but the photos look emptier",
      checks: "Are the shoe, its choices and the buy button easy to find?",
      sajid: "Four small photos are under the large one. The yellow “Buy now” is the brightest thing on the page.",
      result: "“Buy now” is the brightest thing on both pages. Astra’s photos are only thin line drawings now. With V27 they were full drawings of the shoe, so this page lost the most. Claude’s photos are gray boxes, as before, and its price is bold now, but clearly smaller.",
      notes: [
        "On Claude’s page the product details moved into their own row below. Claude wrote them itself. They describe what a plain toe Oxford is.",
        "No size is marked on the new pages. On Astra’s old page size 8 was.",
      ],
    },
    {
      id: "blog", older: "V27", wide: true, label: "a button to start, but less color",
      checks: "Do people see where to start reading?",
      sajid: "Cards of different sizes. The newest article is the largest card.",
      result: "The newest article still leads, and now it has a real button: “Start reading” or “Read article”. Both pages lost color: Claude’s first box was all orange, and Astra’s pictures were purple. So Astra’s page catches the eye less. The three other articles have the same size, and Sajid uses cards of different sizes.",
      notes: [
        "On Claude’s page only the large picture and the button are orange now. Astra’s pictures are gray.",
        "The pictures are placeholders, as the request asks.",
      ],
    },
    {
      id: "credit", older: "V20", label: "about the same",
      checks: "Do people see at once how much money is left?",
      sajid: "The bar is at the top. The large amount stands under it, in the middle.",
      result: "All four cards show $3,847 as the largest text, and a bar for the part that is left. Claude moved the limit to the right end of the bar, where it belongs, but the words “Billing account” are gone. Astra’s card has a small new icon that says nothing new. Nothing got clearly better or worse.",
      notes: [
        "The bar is filled to 38.47% on both new cards, which is exactly $3,847 of $10,000.",
      ],
    },
    {
      id: "appointment", older: "V20", label: "the same layout in a new color",
      checks: "Are the doctor, the time and the place easy to find?",
      sajid: "The doctor and the time are in the two top corners. The note has a small icon.",
      result: "The layout is the same, and as in Sajid’s design the doctor and the time are in the top corners. Both pages got a dark red color, and nobody asked for it. On Claude’s page the whole card is red, and that can look like a warning. Astra’s heart icon shows at once what it is about, but it takes some attention from the time.",
      notes: [
        "On Astra’s page the card is still mostly gray. The red is in the background, the signs and the note.",
        "Both cards show everything from the request: the doctor, the department, the clinic, the room, the day, the time and the note about the ECG reports.",
      ],
    },
    {
      id: "package", older: "V25", label: "the time is the largest text now",
      checks: "Do people see at once where the package is?",
      sajid: "A short list from the warehouse to the home. “Out for delivery” is in a filled label.",
      result: "On both new cards the arrival time is the largest text, with “Out for delivery” in color above it. The bike still shows that the package is between the warehouse and the home. Astra drew a small shoe, and its card is less tall. On Claude’s card the dashed road runs through the small house, which looks like a mistake.",
      notes: [
        "Before, the status was larger than the time on Claude’s card, and about the same size on Astra’s.",
        "Nobody knows where the bike really is, so its place on the road is only a picture.",
        "On Astra’s old card we covered a brand logo with a gray box.",
      ],
    },
    {
      id: "boarding", older: "V20", label: "Claude’s card is closer to Sajid’s design, but its gate got smaller",
      checks: "Can people find the gate, the seat and the time in a few seconds?",
      sajid: "The two airports are the largest text, with a plane between them. Seat, booking code, boarding time and status are in one row below. “On time” is green.",
      result: "Claude’s card is wide and low now, with one row of details at the bottom, as in Sajid’s design. But its gate is small text now, and before it was as large as the seat. Astra’s gate is small too, as before, and its seat and time stand in two rows now. Both pages got a color that nobody asked for: blue-green and dark blue.",
      notes: [
        "“On time” is green on all cards.",
        "The bar code of Astra’s old card is gone. The request did not ask for one.",
        "The request names no flight number, gate, seat or time. Both AI models made them up and told us so in their answer.",
        "Claude made up an airline. Astra used the name of a real one. This is not a real flight.",
      ],
    },
    {
      id: "playlist", older: "V25", wide: true, label: "now you see how far the song has played",
      checks: "Is a list of songs easy to read, and is it easy to see how to play it?",
      sajid: "One list over the full width, with thin lines between the songs and a large title above it.",
      result: "Both new pages show how far the song has played. Astra added a large record and a big play button, so its page says “music” at once. But its list takes less than half of the page now, and Sajid’s list goes over the full width. Claude puts the line inside the row of the first song, so that row is a little crowded.",
      notes: [
        "The older pages only had play buttons.",
        "All eight songs, people, styles and times are right. Both pages say 26 minutes and 53 seconds, which is the right sum.",
      ],
    },
    {
      id: "review", older: "V27", wide: true, label: "one page catches the eye more, the other one less",
      checks: "Does a short text catch the eye?",
      sajid: "The cat’s photo is at the left. At the right, a blue quotation mark stands above bold text.",
      result: "Claude took away the box and drew a very large cat head with a blue glow. It catches the eye more, but it also pulls the eye away from the text. Astra’s page got smaller and grayer, so it stands out less, and the request asks for a review that stands out. Sajid puts the cat at the left, and both pages put it at the right.",
      notes: [
        "The blue quotation mark and the bold text stand out on both pages, and the review is word for word.",
        "The request asks for a placeholder for the cat’s photo. Both pages draw the head of a cat there.",
      ],
    },
    {
      id: "travel", older: "V27", wide: true, label: "better pictures on one page, emptier ones on the other",
      checks: "Does the first view invite people to plan a trip?",
      sajid: "A large title and a green button at the left, the photo at the right. Below, four cards stand on a green background.",
      result: "The title and one filled button lead on both pages, and the four places stand on a strong color, as in Sajid’s design. Claude’s empty boxes became simple mountain shapes, so its page looks more like travel. Astra’s page had full drawings of landscapes and a hiker, and now it has only small icons. So it shows less of a trip than before.",
      notes: [
        "On Claude’s page each place has its own “Plan this trip” link.",
        "The places and their texts are made up, because the request names none.",
      ],
    },
    {
      id: "flights", older: "V20", wide: true, label: "a stronger first row on Claude’s page, a calmer list on Astra’s",
      checks: "Does the cheapest flight stand out in a list of eight?",
      sajid: "One quiet list, in the order of time. Only the lowest price has a color: $179 is yellow.",
      result: "On all four pages $179 comes first, in color and with its own label. Claude’s prices are larger now, and the whole first row is blue. Astra’s list is calmer, without the small logos of the airlines (gray boxes in our picture). Sajid keeps the flights in the order of time and colors only the price.",
      notes: [
        "Claude’s page has a small switch for the order above the list. On Astra’s page all eight flights fit without scrolling.",
        "All times, airlines, durations and prices are right. Both pages mark the flight that lands on the next day.",
      ],
    },
    {
      id: "tasks", older: "V20", label: "easier to compare, above all on Astra’s page",
      checks: "Is a list of tasks easy to read?",
      sajid: "Sajid shows a beginner’s app after some corrections, not a finished design. The groups are at the left. Each task has its own card with a blue button.",
      result: "On both new pages the dates and the priorities stand under each other, so the tasks are easier to compare. Astra’s page is a real table now, with a name above each column. Claude’s page shows each priority with small bars and each finished task with a green check mark. But Claude’s list is long: eight open tasks do not fit in one view.",
      notes: [
        "Before, the priorities started at a different place in each row, and on Astra’s page the dates did too.",
        "On Claude’s page the title, the filter and the button are in one row now, and that row is a little full. Astra’s page has a small ring that shows “2 of 8 completed”.",
        "All tasks are made up, because the request names none. Each one shows a description, a due date and a priority, as asked.",
      ],
    },
    {
      id: "model", older: "V21", label: "about the same, and Astra’s rows are closer to Sajid’s",
      checks: "Is it clear what is selected and what is connected?",
      sajid: "Three cards with large icons. The selected one is yellow, and so is the word “Connected”.",
      result: "The selected model is still the only colored card, and it has a check mark. On Claude’s page the word “Connected” is gray now, and in Sajid’s design the word itself has the color. On Astra’s page it stands at the right of the row now, as in Sajid’s design. Astra’s “Connect” button was white and is dark gray now, so the one thing that is still to do stands out less.",
      notes: [
        "Claude’s page has one box around everything now, and a stronger border marks the selected card.",
        "In Sajid’s design the “Connect” button is dark gray too.",
        "Claude wrote the short texts under the three models itself.",
        "On the older pages we covered the logos of Drive and GitHub with gray boxes. The new pages use simple signs.",
      ],
    },
    {
      id: "tuning", older: "V24", label: "about the same, with a colored main button",
      checks: "Do many different settings fit into one small panel?",
      sajid: "One row for each setting: the name at the left and the control at the right. “Apply changes” is the only white button.",
      result: "All seven settings still fit into one small panel, with the name at the left and the control at the right, as in Sajid’s design. “Apply changes” was white and is now blue on Claude’s page and purple on Astra’s. The switch and the slider have the same color, so the button is less special, and Sajid uses only white and gray. The slider is short on both pages now.",
      notes: [
        "The slider is short because 0, 100 and 53 stand in the same row. On Astra’s old page it had its own row.",
        "The request does not say if web access is on or off. All four pages show it on.",
      ],
    },
    {
      id: "account", older: "V20", label: "about the same",
      checks: "Is it clear which tab is open and how to save?",
      sajid: "Sajid shows this as an example of tabs. It is not his own design. The open tab is lighter, and the form is in its own box.",
      result: "On all four pages the open tab is lighter than the other one, and the save button is the brightest thing. Both new pages put the title, the tabs and the form into one box, so they clearly belong together. Claude’s save button was blue and is white now, as in Sajid’s design. But on both pages it moved to the right edge, and Sajid has it at the left, under the fields.",
      notes: [
        "Sajid puts the tabs above the box.",
        "Astra’s page lost the sentence “Your changes are saved in this browser”, which nobody needs here.",
        "Both pages show the Account tab, as asked. What stands behind Password is not in the picture.",
      ],
    },
    {
      id: "fontsize", older: "V20", wide: true, label: "bolder sizes, but a little smaller on Astra’s page",
      checks: "Can people compare four sizes and see which one is selected?",
      sajid: "Four cards in one row. The selected one has a blue check mark. The number is bold, and “pixels” is small.",
      result: "The four sizes are bold on both pages now, and “px” belongs to its number. But on Astra’s page the numbers are a little smaller than before. The selected card has more color, so people find it at once. Claude’s page lost the line “Text will look like this”, which showed the chosen size.",
      notes: [
        "On Claude’s old page the numbers were thin, and “px” was small and gray, far from the number. On Astra’s page the numbers are 28px now, and 32px before.",
        "On Astra’s page the selected card has a check mark, as in Sajid’s design. Both pages now show a small phone, laptop or screen on each card.",
        "The request did not ask for the line “Text will look like this”.",
      ],
    },
    {
      id: "payment", older: "V20", label: "a clearer warning on Claude’s page, about the same on Astra’s",
      checks: "Do people see that it is serious and what to do next?",
      sajid: "Sajid uses this message to explain colors. Its sizes and buttons are only a sketch. The title is red and “Try again” is yellow-green.",
      result: "The red title, the bold “48 hours” and one filled button are on all four pages. Claude’s title is bolder now and has a warning sign, and “Cancel” is quieter, so “Try again” leads more clearly. Astra added a picture of a bank card with a red cross, which explains the message before people read it. But the card is taller now, and the picture takes some attention from the title.",
      notes: [
        "Astra’s “Try again” button is light purple with a sign now, and “Cancel” has a border, so it looks like a button.",
        "Both AI models added that this happens only when the payment does not arrive. The request gives only the 48 hours.",
      ],
    },
    {
      id: "nav", older: "V20", label: "clear on all pages, but in new colors",
      checks: "Is it clear which link the mouse points at?",
      sajid: "The link under the mouse gets a lighter box and yellow text.",
      result: "In all four pictures the mouse points at “About”, and that is clear on each of them. Claude’s box is calmer now and closer to Sajid’s design. Astra’s blue line under “About” looks a lot like the mark for an open page, and “Home” has no mark now. Both pages got a color that nobody asked for: dark green and dark blue.",
      notes: [
        "On Claude’s old page “About” had a white box, which was much stronger than the line under “Home”.",
        "On the older pages we put the mouse on “About” for the picture, and a screenshot does not show the arrow. On the new pages the AI drew the arrow itself.",
        "There is no mouse on a phone. Astra’s page still shows one there.",
      ],
    },
    {
      id: "ratio", older: "V20", wide: true, label: "the spaces are easier to see, but one page is too busy",
      checks: "Is it clear at once what the tool does?",
      sajid: "A large title and a blue button at the left. The tool itself is at the right, with one step in blue.",
      result: "On both new pages colored stripes mark the spaces in the sample plan, so people see what the tool does. Astra’s page is the clearest: one color, one box, and the base step is highlighted in the list and in the plan. Claude’s page is too busy: the whole right side is pink, and the stripes cover the plan. Both pages have the title at the left and the tool at the right, as in Sajid’s design.",
      notes: [
        "Most stripes have their size next to them. Before, Claude showed the sizes only at the side of the plan, and Astra marked two spaces without a size.",
        "All sizes are right for their base: 24 pixels on Claude’s page and 8 on Astra’s.",
        "The plans, their names and their prices are made up.",
      ],
    },
    {
      id: "colors", older: "V21", wide: true, label: "the four colors are clear, but less lively on Claude’s page",
      checks: "Does the page use only the four colors that it explains?",
      sajid: "Title, text and slider are at the left, the code is at the right. The whole page is light green and changes with the slider.",
      result: "Both pages show the four colors as four large fields, and almost everything else uses only these colors, as in Sajid’s design. On Claude’s page the slider stands right above the colors that it changes. But “4 colors” in its title is no longer green, and its four fields are mostly empty. Astra wrote a short text into each field and made the signs larger, so the fields explain more.",
      notes: [
        "Claude’s three texts about how it works are gone. Only a link is left, and the request asks for no more.",
        "Astra’s sentence under the title is gone. Its whole page fits without scrolling.",
        "Both pages show the hue 141 and the code for light and dark mode.",
        "Claude’s extra color is purple, from the other side of the color circle. Astra’s is a light green.",
      ],
    },
    {
      id: "palette", older: "V21", wide: true, label: "more in one view, and closer to Sajid’s layout",
      checks: "Is it clear that two sliders set all colors, and what each color is for?",
      sajid: "The sliders and tips are at the left, all colors in groups at the right. The page itself uses the chosen colors.",
      result: "Both pages moved the two sliders to the left, with all colors in groups next to them, as in Sajid’s design. Small sample alerts now show what the alert colors are for. Claude’s page shows everything at once, also the CSS code, but that is a lot, and its four tips got small. Astra’s page is calmer, but it stays white, and Sajid’s page uses the chosen colors for itself.",
      notes: [
        "Claude’s page uses the chosen colors for itself too.",
        "Each slider has a name now, such as “Temperature”. Claude’s old tips showed a card with and without each effect, which taught more.",
        "On both pages all colors have a name and a color value.",
        "On Astra’s page the CSS code is behind a button, so it is not in the picture.",
      ],
    },
    {
      id: "footer", older: "V21", wide: true, label: "Claude’s page asks more directly, Astra’s is about the same",
      checks: "Does the end of the page ask people to do something?",
      sajid: "A large friendly line with one button, and much empty space around it. The footer below has its own darker color.",
      result: "Both pages end with a large funny line, one button and all contact details. Claude’s page says “Hire us” directly now, but nobody asked for such a strong pink. Claude’s social links lost their names, and Astra’s now have names instead of logos. In Sajid’s design the footer is darker than the part above it, and on both new pages it is lighter.",
      notes: [
        "On Claude’s old page a yellow box ended before the edge of its frame, which could look like a mistake. Now a thin loading bar that is almost full makes the same joke more clearly.",
        "Astra changed the eyes to a smiling flower. The footer of its old page was darker, as in Sajid’s design.",
        "Both AI models wrote the funny lines themselves. The address, phone and email are from the request.",
        "We covered the logos of GitHub, LinkedIn, X and YouTube with gray boxes.",
      ],
    },
  ],
  end: [
    {
      q: "How we tested",
      text: [
        "Each AI model built each page one time. It got only the request and the skill. It could look at pictures of its own page and correct it up to three times.",
        "We looked at pictures of every page on a computer and on a phone. Are all facts of the request there? Is anything cut off? Do the layout, the sizes, the spacing and the colors work?",
        "These tests are only about how a page looks. The buttons, menus and players do not have to work. The first 15 screens and Claude’s task manager were built before we had this rule, so some of these pages have working parts. Some older pages have them too. We did not judge that.",
      ],
      list: [
        "The older page comes from the last version before V30 with which both AI models built this request. So it is V29 in some tests and V20 in others.",
        "“The AI did not check this page” stands at 14 screens. When we built the V20 and V21 pages, we did not ask the AI to look at its own page and correct it. A better page can also come from that step.",
      ],
    },
    {
      q: "What is new in V30",
      text: ["V30 has two new pieces of advice, both for cards with a number. The rest of the text is the same as V29. For most screens the older page is from before V29, so the differences also come from the versions between."],
      list: [
        "The number is at least as bold as the boldest small text on its card. The name of the number, such as “Visitors”, is as small as the change, such as “12% more”.",
        "A number and its unit are one value. A value with two units, such as “3 h 20 min”, stays in one size and color and on one line.",
      ],
    },
    {
      q: "What we did not test",
      facts: [
        ["A second try", "We built each page one time. The same AI makes a different page each time, so one good or weak page can be luck."],
        ["Working pages", "We did not test if a button, a menu or a form does something."],
        ["Movement", "We looked at pictures, not at moving parts."],
        ["Points", "We did not give points. The results say what we see on the pages."],
        ["Which AI model is better", "These tests do not answer that. Compare the old and the new page of one AI model, not one AI model with the other."],
      ],
    },
    {
      q: "Where do the pictures come from?",
      text: [
        "They are our own screenshots. The AI drew everything in them with code. We cut only empty space around the pages. All pictures of one screen have the same scale, so you can compare the text sizes. On a phone you see the wide pages as they look on a phone. The results describe the pages on a computer.",
        "People, shops, flights and numbers are test content. On the pages with a package, flights, model settings and a footer, gray boxes cover the logos of other companies. These pages showed the real logos.",
      ],
    },
  ],
  install: {
    title: "Use the skill",
    text: "You need only one folder: ui-design. Copy it into the skills folder of your AI agent. Our GitHub project also has 14 older skills. Do not install them together with this one.",
    zip: "https://github.com/raythurnvoid/sajid-ui-skills/releases/download/ui-design-v30/ui-design-v30.zip",
    how: "https://github.com/raythurnvoid/sajid-ui-skills#install",
    folder: "https://github.com/raythurnvoid/sajid-ui-skills/tree/main/skills/ui-design",
  },
};
