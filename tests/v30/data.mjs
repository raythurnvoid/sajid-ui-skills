// The texts of the V30 overview. tests/overview.mjs turns them into README.md and overview.html.
// Name, order, video link and request of each screen come from .agents/skills/ui-design-evals/references/screens.md.
const opus = "Claude Opus 5.6";

export default {
  version: "V30",
  model: opus,
  noLook: ["V20", "V21"], // these versions had no step where the AI looks at its own page
  title: "26 tests of V30 of our design skill",
  intro: "A skill is a text with design rules that an AI reads before it designs a page. Two AI models designed the same 26 screens with V30, our newest text, and you see each new page next to an older one by the same model. The request is the same for all four pages. The skill is made from the videos of Sajid, who teaches UI design, so each test also links to the design in the video. “No self-check” means that the AI did not look at that old page and correct it.",
  others: [{ version: "v29", text: "See the 4 tests of V29" }, { version: "v28", text: "See the 12 tests of V28" }],
  screens: [
    {
      id: "revenue", older: "V29", label: "a bolder number, but also a smaller one",
      checks: "Does one number lead, and is the main button easy to find?",
      sajid: "A large bold number, a line under it, three values and a white button at the bottom right.",
      result: "The large number is bolder on both cards, but also a little smaller: 48px now, and before 56px on Claude’s card and 52px on Astra’s. It still leads, so the card is not worse. But on Astra’s card its characters now stand a little too close together. The date moved next to the name “Revenue”. The months before November are made up, as before, and neither card says so.",
      notes: [
        "On Astra’s old card the small “12.4%” was slightly bolder than the large number. Now it is not.",
        "Both AI models told us in their answer that the line is made up.",
      ],
    },
    {
      id: "bills", older: "V29", label: "bolder amounts, and one color with one meaning",
      checks: "Do the two amounts stand out, and is it clear that the search found nothing?",
      sajid: "The title, the search and a plus button share the top row. The donut chart stands between the two amounts.",
      result: "The two amounts are bold now, so people see them first. On Astra’s page magenta now marks what is still to pay, and before it marked what is paid. On Claude’s page it already did. Claude moved “Add bill” to the left of the search, so the main button is no longer at the edge. Both pages show the search for “gym”, a short text that nothing was found, and “Clear search” under it.",
      notes: [
        "Our pictures show the search for “gym”, so you do not see the list of bills in them.",
      ],
    },
    {
      id: "week", older: "V29", wide: true, label: "the numbers are bolder, and their units stay together",
      checks: "Is it easy to compare this week with last week, with four cards and nothing else?",
      sajid: "In the video, these four cards are part of a larger page with a menu and a chart. We compare only the cards. Each one has a value, its change and a small line.",
      result: "The large numbers are bold on both pages now, so people see them first. Before, they were thin on Claude’s page, and the small “12% more” stood out more. Claude’s “2 min 36 s” is one value now: before, “min” and “s” were small and gray. All numbers are right. Two problems: Astra’s arrows are so small now that they are hard to see. And the earlier weeks in the small lines are made up, as before, and neither page says so.",
      notes: [
        "Claude made up six earlier weeks and Astra eleven. Both said so in their answer to us.",
        "Astra left out the words “this week” beside each number.",
      ],
    },
    {
      id: "plans", older: "V29", wide: true, label: "the prices are bolder, the rest is about the same",
      checks: "Can people compare three plans with many details, and is the recommended plan clear?",
      sajid: "Senior comes first, with a blue border and the only filled button. Each feature is on the same row in all three plans and ends with an arrow.",
      result: "The prices are bold now on both pages. Senior, the plan we recommend, still has the blue border and the only filled button, and its blue background is stronger on Claude’s page. All prices, limits and features are in view at once, and each feature is on the same row in all three plans. Claude still puts Senior last on a computer, and Sajid puts it first. Astra puts it first. Astra’s first list now has an icon on each line, and the numbers stand inside the text now, not in their own column at the right, so they are a little harder to compare.",
      notes: [
        "An arrow or a plus marks the features that have an explanation. The explanations are closed in our pictures.",
        "On a phone both pages show Senior first.",
      ],
    },
    {
      id: "dashboard", older: "V25", wide: true, label: "a bolder balance, and Astra’s layout is closer to Sajid’s",
      checks: "Does a page with a lot of data stay clear?",
      sajid: "One line chart is in the middle, and two limit cards are at the right. A wide table of transactions is below.",
      result: "The balance is bolder on Claude’s page. Astra moved the menu from the top to the left side and put the two limits at the right of the chart, where Sajid has them too. Both pages have one line chart and keep everything apart. Two weak points: Claude’s balance card is very wide and mostly empty, and its line is smooth now, so single days are harder to read. All transactions and daily numbers are made up, because the request has none, and neither page says so.",
      notes: [
        "The 143 used in three months is less than the 394 used in 28 days. That is from the request, and both pages show it as it is.",
      ],
    },
    {
      id: "shoes", older: "V27", wide: true, label: "clear buttons, but the photos look emptier",
      checks: "Are the shoe, its choices and the buy button easy to find?",
      sajid: "Four small photos are under the large one. The yellow “Buy now” is the brightest thing on the page.",
      result: "Both pages show one shoe, its colors and sizes and two buttons, and “Buy now” is the brightest thing on both. On Astra’s page the photos are now thin line drawings on dark gray. With V27 they were full drawings of the shoe on light gray, so this page lost the most. Claude’s photos are gray boxes, as before. Its price is bold now, but clearly smaller, and the product details moved into their own row below. No size is marked on the new pages. On Astra’s old page size 8 was.",
      notes: [
        "Claude wrote the product details itself. They describe what a plain toe Oxford is.",
      ],
    },
    {
      id: "blog", older: "V27", wide: true, label: "a button to start, but less color",
      checks: "Do people see where to start reading?",
      sajid: "Cards of different sizes. The newest article is the largest card.",
      result: "The newest article still leads on both pages, and now it has a real button: “Start reading” or “Read article”. But both pages lost color. On Claude’s old page the whole first box was orange, and now only the picture and the button are. Astra’s purple pictures are gray now, so its page catches the eye less. All three other articles have the same size on both pages, and Sajid uses cards of different sizes.",
      notes: [
        "The pictures are placeholders, as the request asks.",
      ],
    },
    {
      id: "credit", older: "V20", label: "about the same",
      checks: "Do people see at once how much money is left?",
      sajid: "The bar is at the top. The large amount stands under it, in the middle.",
      result: "All four cards show $3,847 as the largest text, and a bar that is filled for the part that is left. Claude moved the limit to the right end of the bar, where it belongs, but the words “Billing account” are gone from its card. Astra’s card is a little wider and has a small icon that says nothing new. Nothing got clearly better or worse.",
      notes: [
        "The bar is filled to 38.47% on both new cards, which is exactly $3,847 of $10,000.",
      ],
    },
    {
      id: "appointment", older: "V20", label: "the same layout in a new color",
      checks: "Are the doctor, the time and the place easy to find?",
      sajid: "The doctor and the time are in the two top corners. The note has a small icon.",
      result: "The doctor and the time are still in the two top corners, and the note has its own strip at the bottom, as in Sajid’s design. The neutral gray got a dark red color on both pages, and nobody asked for it. On Claude’s page the whole card is red, and that can look like a warning. On Astra’s page the card is still mostly gray, and the red is in the background, the signs and the note. Astra added a heart icon, which shows at once that it is about the heart, but it takes some attention from the time. Everything is easy to find on both cards.",
      notes: [
        "Both cards show everything from the request: the doctor, the department, the clinic, the room, the day, the time and the note about the ECG reports.",
      ],
    },
    {
      id: "package", older: "V25", label: "the time is the largest text now",
      checks: "Do people see at once where the package is?",
      sajid: "A short list from the warehouse to the home. “Out for delivery” is in a filled label.",
      result: "On both new cards the arrival time is the largest and boldest text, and “Out for delivery” stands in color above it. Before, the status was larger than the time on Claude’s card, and about the same size on Astra’s. The bike still shows that the package is between the warehouse and the home. Astra drew a small shoe, and its card is less tall. On Claude’s card the dashed road runs through the small house, which looks like a mistake.",
      notes: [
        "Nobody knows where the bike really is, so its place on the road is only a picture.",
        "On Astra’s old card we covered a brand logo with a gray box.",
      ],
    },
    {
      id: "boarding", older: "V20", label: "Claude’s card is closer to Sajid’s design, but its gate got smaller",
      checks: "Can people find the gate, the seat and the time in a few seconds?",
      sajid: "The two airports are the largest text, with a plane between them. Seat, booking code, boarding time and status are in one row below. “On time” is green.",
      result: "Claude’s card is wide and low now, with one row of details at the bottom, as in Sajid’s design. “On time” is green on all cards. Gray became blue-green on Claude’s page and dark blue on Astra’s. The two airports lead, but on a boarding pass people look for the gate and the time. Both new cards show the gate in small text under the airports. On Claude’s old card it was as large as the seat, and on Astra’s old card it was small too. Astra’s card now needs two rows for the seat and the time, and its bar code is gone. The request did not ask for one.",
      notes: [
        "The request names no flight number, gate, seat or time. Both AI models made them up and told us so in their answer.",
        "Claude made up an airline. Astra used the name of a real one. This is not a real flight.",
      ],
    },
    {
      id: "playlist", older: "V25", wide: true, label: "now you see how far the song has played",
      checks: "Is a list of songs easy to read, and is it easy to see how to play it?",
      sajid: "One list over the full width, with thin lines between the songs and a large title above it.",
      result: "Both new pages have a line that shows the position in the song. The older pages only had play buttons. Astra added a large record, a big play button and buttons for the song before and after, so its page says “music” at once. But the list takes less than half of the page now, and Sajid’s list goes over the full width. Claude marks the first song and puts the line inside that row. That makes the row a little crowded.",
      notes: [
        "All eight songs, people, styles and times are right. Both pages say 26 minutes and 53 seconds, which is the right sum.",
      ],
    },
    {
      id: "review", older: "V27", wide: true, label: "one page catches the eye more, the other one less",
      checks: "Does a short text catch the eye?",
      sajid: "The cat’s photo is at the left. At the right, a blue quotation mark stands above bold text.",
      result: "The blue quotation mark and the bold text stand out on both pages, and the review is word for word. Claude took away the box and made the place for the photo a very large cat head with a blue glow. It catches the eye more, but the shape is a little strange, and it pulls the eye away from the text. Astra’s page got smaller and grayer, so it stands out less than with V27, and the request asks for a review that stands out. Sajid puts the cat at the left, and both put it at the right.",
      notes: [
        "The request asks for a placeholder for the cat’s photo. Both pages draw the head of a cat there.",
      ],
    },
    {
      id: "travel", older: "V27", wide: true, label: "better pictures on one page, emptier ones on the other",
      checks: "Does the first view invite people to plan a trip?",
      sajid: "A large title and a green button at the left, the photo at the right. Below, four cards stand on a green background.",
      result: "On both pages the title and one filled button lead, and the four places stand on a strong color, as in Sajid’s design. Claude’s empty light green boxes became simple mountain shapes, so its page looks more like travel. Each place has its own “Plan this trip” link. On Astra’s page it went the other way: with V27 it had full drawings of landscapes and a hiker, and now it has only small icons in light blue boxes. The large blue area is strong, but the page shows less of a trip.",
      notes: [
        "The places and their texts are made up, because the request names none.",
      ],
    },
    {
      id: "flights", older: "V20", wide: true, label: "a stronger first row on Claude’s page, a calmer list on Astra’s",
      checks: "Does the cheapest flight stand out in a list of eight?",
      sajid: "One quiet list, in the order of time. Only the lowest price has a color: $179 is yellow.",
      result: "On all four pages $179 comes first, in color and with its own label. On Claude’s new page the prices are larger, the whole first row is blue, and a small switch for the order stands above the list. Astra’s page is calmer, all eight flights fit without scrolling, and the small logos of the airlines are gone (gray boxes in our picture). Sajid keeps the flights in the order of time and colors only the price.",
      notes: [
        "All times, airlines, durations and prices are right. Both pages mark the flight that lands on the next day.",
        "On Astra’s old page we covered the logos of the airlines with gray boxes.",
      ],
    },
    {
      id: "tasks", older: "V20", label: "easier to compare, above all on Astra’s page",
      checks: "Is a list of tasks easy to read?",
      sajid: "Sajid shows a beginner’s app after some corrections, not a finished design. The groups are at the left. Each task has its own card with a blue button.",
      result: "On both new pages the due dates and priorities stand under each other, so people can compare them from task to task. Before, the priorities started at a different place in each row, and on Astra’s page the dates did too. Astra’s page is a real table now, with a name above each column, and a small ring shows “2 of 8 completed”. Claude’s page gives each priority a small sign with bars, and finished tasks have a green check mark. Before, they only had a dark box. The title and the filter are in one row now, and that row is a little full. Both pages keep “Add task” as the only filled button. Claude’s list is long: eight open tasks do not fit in one view.",
      notes: [
        "All tasks are made up, because the request names none. Each one shows a description, a due date and a priority, as asked.",
      ],
    },
    {
      id: "model", older: "V21", label: "about the same, and Astra’s rows are closer to Sajid’s",
      checks: "Is it clear what is selected and what is connected?",
      sajid: "Three cards with large icons. The selected one is yellow, and so is the word “Connected”.",
      result: "The selected model is the only colored card on all four pages, and it also has a check mark. Claude’s page has one box around everything now, and a stronger border marks the selected card. The word “Connected” is gray there now, and only the small check mark is green. In Sajid’s design the word itself has the color. On Astra’s page “Connected” and a small arrow stand at the right of Drive and Email now, as in Sajid’s design. Its “Connect” button is dark gray, also like his. Before it was white, so the one thing that is still to do stood out more.",
      notes: [
        "Claude wrote the short texts under the three models itself.",
        "On the older pages we covered the logos of Drive and GitHub with gray boxes. The new pages use simple signs.",
      ],
    },
    {
      id: "tuning", older: "V24", label: "about the same, with a colored main button",
      checks: "Do many different settings fit into one small panel?",
      sajid: "One row for each setting: the name at the left and the control at the right. “Apply changes” is the only white button.",
      result: "All seven settings fit into one small panel, with the name at the left and the control at the right, as in Sajid’s design. “Apply changes” was white and is now blue on Claude’s page and purple on Astra’s. It is still the first button that people see, but the switch and the slider have the same color, so it is less special. Sajid uses only white and gray here. On Astra’s page the slider moved into the same row as its name, which saves space and is also how Sajid does it. But the slider is short on both pages now, because 0, 100 and 53 are in the same row.",
      notes: [
        "The request does not say if web access is on or off. All four pages show it on.",
      ],
    },
    {
      id: "account", older: "V20", label: "about the same",
      checks: "Is it clear which tab is open and how to save?",
      sajid: "Sajid shows this as an example of tabs. It is not his own design. The open tab is lighter, and the form is in its own box.",
      result: "On all four pages the open tab is lighter than the other one, and the save button is the brightest thing. “Save changes” was blue on Claude’s page and is white now, as in Sajid’s design. Both new pages put the title, the tabs and the form into one box, so they clearly belong together. Sajid puts the tabs above the box. The save button moved to the right edge on both pages, away from the fields, and Sajid has it at the left under the fields. Astra’s page lost the sentence “Your changes are saved in this browser”, which nobody needs here.",
      notes: [
        "Both pages show the Account tab, as asked. What stands behind Password is not in the picture.",
      ],
    },
    {
      id: "fontsize", older: "V20", wide: true, label: "bolder sizes, but a little smaller on Astra’s page",
      checks: "Can people compare four sizes and see which one is selected?",
      sajid: "Four cards in one row. The selected one has a blue check mark. The number is bold, and “pixels” is small.",
      result: "The four sizes are bold on both pages now, and “px” belongs to its number. On Claude’s old page the numbers were thin and “px” was small and gray, far from the number. On Astra’s page the numbers are bolder too, but a little smaller: 28px now, and 32px before. The selected card has more color than before, so people find it at once. On Astra’s page it has a check mark, as in Sajid’s design. Both pages now show a small phone, laptop or screen on each card. Claude put the cards into one box, and its page lost the line “Text will look like this”, which showed the chosen size. The request did not ask for that line.",
      notes: [
        "Claude writes “For laptops”, Astra only “Laptops”. Both are as in the request.",
      ],
    },
    {
      id: "payment", older: "V20", label: "a clearer warning on Claude’s page, about the same on Astra’s",
      checks: "Do people see that it is serious and what to do next?",
      sajid: "Sajid uses this message to explain colors. Its sizes and buttons are only a sketch. The title is red and “Try again” is yellow-green.",
      result: "The red title, the bold “48 hours” and one filled button are on all four pages, so people see what is wrong and what to do next. Claude’s title is bolder now and has a warning sign, and “Cancel” is quieter than before, so “Try again” leads more clearly. Astra added a picture of a bank card with a red cross. It explains the message before people read it, but the card is taller now and the picture takes some attention from the title. Its “Try again” button is light purple with a sign, and “Cancel” has a border now, so it looks like a button.",
      notes: [
        "Both AI models added that this happens only when the payment does not arrive. The request gives only the 48 hours.",
      ],
    },
    {
      id: "nav", older: "V20", label: "clear on all pages, but in new colors",
      checks: "Is it clear which link the mouse points at?",
      sajid: "The link under the mouse gets a lighter box and yellow text.",
      result: "In all four pictures the mouse points at “About”, and that is clear on each of them. On Claude’s old page “About” got a white box, which was much stronger than the line under “Home”. Now the box is green-gray, which is calmer and closer to Sajid’s design. Astra’s page has no box any more. “About” gets a blue line and a soft light behind it. That is easy to see, but it looks a lot like the mark for an open page, and “Home” has no mark now. Claude’s page turned from brown to dark green and Astra’s from gray to dark blue, and nobody asked for a color.",
      notes: [
        "On the older pages we put the mouse on “About” for the picture, and a screenshot does not show the arrow. On the new pages the AI drew the arrow itself.",
        "There is no mouse on a phone. Astra’s page still shows one there.",
      ],
    },
    {
      id: "ratio", older: "V20", wide: true, label: "the spaces are easier to see, but one page is too busy",
      checks: "Is it clear at once what the tool does?",
      sajid: "A large title and a blue button at the left. The tool itself is at the right, with one step in blue.",
      result: "On both new pages colored stripes mark the spaces in the sample plan, and most of them have their size next to them, so people see what the tool does. Before, Claude showed the sizes only at the side of the plan, and Astra marked two spaces without a size. Both pages still have a large title and one filled button at the left and the tool at the right, as in Sajid’s design. Astra’s page is the clearest: one color, one box, and the base step is highlighted in the list and in the plan. On Claude’s page the whole right side is pink. The stripes cover the sample plan, so it no longer looks like a real one, and there are many small numbers next to it.",
      notes: [
        "All sizes are right for their base: 24 pixels on Claude’s page and 8 on Astra’s.",
        "The plans, their names and their prices are made up.",
      ],
    },
    {
      id: "colors", older: "V21", wide: true, label: "the four colors are clear, but less lively on Claude’s page",
      checks: "Does the page use only the four colors that it explains?",
      sajid: "Title, text and slider are at the left, the code is at the right. The whole page is light green and changes with the slider.",
      result: "Both pages show the four colors as four large fields, and each one says what it is for. Almost everything else on the page uses only these colors, as in Sajid’s design. Claude’s page is shorter and calmer now: the slider is right above the colors that it changes. But “4 colors” in the title is no longer green, the four fields are mostly empty, and the three texts about how it works are gone. Only a link is left, and the request asks for no more. Astra wrote a short text into each field and made the signs larger, so the fields explain more. Its sentence under the title is gone. All parts of its page fit without scrolling.",
      notes: [
        "Both pages show the hue 141 and the code for light and dark mode.",
        "Claude’s extra color is purple, from the other side of the color circle. Astra’s is a light green.",
      ],
    },
    {
      id: "palette", older: "V21", wide: true, label: "more in one view, and closer to Sajid’s layout",
      checks: "Is it clear that two sliders set all colors, and what each color is for?",
      sajid: "The sliders and tips are at the left, all colors in groups at the right. The page itself uses the chosen colors.",
      result: "Both pages moved the two sliders to the left side and keep all 14 colors in groups next to them, as in Sajid’s design. The older pages had the sliders in a row at the top. Each slider has a name now, such as “Temperature”, and small sample alerts show what the alert colors are for. Claude’s page also shows the CSS code, so everything from the request is in view without scrolling. That is a lot for one page, and its four tips at the bottom got small. Its old tips showed a card with and without each effect, which taught more. Astra’s page is calmer and has more space around the colors. Its page stays white, and only Claude’s page uses the chosen colors for itself, as Sajid does.",
      notes: [
        "On both pages all colors have a name and a color value.",
        "On Astra’s page the CSS code is behind a button, so it is not in the picture.",
      ],
    },
    {
      id: "footer", older: "V21", wide: true, label: "Claude’s page asks more directly, Astra’s is about the same",
      checks: "Does the end of the page ask people to do something?",
      sajid: "A large friendly line with one button, and much empty space around it. The footer below has its own darker color.",
      result: "Both pages end with a large funny line, one button and a footer with all contact details. On Claude’s page the pink goes over the full width now, and the line says “Hire us” directly. Before, a yellow box ended before the edge of its frame, which could look like a mistake. Now a thin loading bar that is almost full makes the same joke more clearly. Pink is a strong color that nobody asked for, and the social links have only logos now, without names (gray boxes in our picture). Astra changed the eyes to a smiling flower. Its four social links have names now instead of logos, so they are easier to understand. In Sajid’s design the footer is darker than the part above it. On both new pages it is lighter. On Astra’s old page it was darker.",
      notes: [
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
        "“No self-check” stands at 14 screens. When we built the V20 and V21 pages, we did not ask the AI to look at its own page and correct it. A better page can also come from that step.",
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
