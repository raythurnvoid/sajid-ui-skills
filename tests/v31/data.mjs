// The texts of the V31 overview. tests/overview.mjs turns them into README.md and overview.html.
// Name, order, video link and request of each screen come from .agents/skills/ui-design-evals/references/screens.md.
const opus = "Claude Opus 5.6";

export default {
  version: "V31",
  model: opus,
  title: "26 tests of V31 of our design skill",
  intro: "A skill is a text with design rules that an AI reads before it designs a page, and ours is made from the UI videos of Sajid, so his designs are the target. Two AI models designed the same 26 screens with V30, the version before, and with V31, our newest one. On 20 screens Claude was set to think less for V31 than for V30, so a plainer page by Claude can also come from that.",
  others: [{ version: "v30", text: "See the 26 tests of V30" }, { version: "v29", text: "See the 4 tests of V29" }, { version: "v28", text: "See the 12 tests of V28" }],
  screens: [
    {
      id: "revenue", older: "V30", label: "about the same",
      checks: "Does one number lead, and is the main button easy to find?",
      sajid: "A large bold number, a line under it, three values and a white button at the bottom right.",
      result: "The large number still leads on both cards, and the white button is easy to find. Claude’s number is larger now. But its change now says the same thing twice: an arrow and the word “Up”. Astra’s card now shows the name of the company with a small logo.",
      notes: [
        "Claude’s number was 48px and is 56px now.",
        "The request names the company, Acme Analytics. Astra drew the small logo itself.",
        "The earlier months in the line are made up, because the request names none.",
      ],
    },
    {
      id: "bills", older: "V30", label: "the color now shows what is paid",
      checks: "Do the two amounts stand out, and is it clear that the search found nothing?",
      sajid: "The title, the search and a plus button share the top row. The donut chart stands between the two amounts.",
      result: "The colored part of the ring now shows the money that is paid, as in Sajid’s design. Before, it showed the small part that is still open, so the ring looked almost empty. Both pages still say clearly that the search found nothing. On Claude’s page “Add bill” is still at the left of the search, not at the edge.",
      notes: [
        "84% of the ring is in color now. This is right: $1,073 of $1,278 is paid.",
        "Our pictures show the search for “gym”, so you do not see the list of bills in them.",
      ],
    },
    {
      id: "week", older: "V30", wide: true, label: "clearer on Astra’s page, weaker on Claude’s",
      checks: "Is it easy to see how each number changed, with four cards and nothing else?",
      changed: "We changed this request after the test of V30, and all four pages below were built with the new one. New: it asks for the change in percent on all four cards, without last week’s values.",
      sajid: "In the video, these four cards are part of a larger page. We compare only the cards. Each one has a small label in capitals, a large value and its change in percent.",
      result: "All four changes are right on every page, and last week’s values are not shown. Claude’s changes were green and red, and now they are white and gray, so good and bad news look the same. Astra’s changes were white, and now they are green and red. Astra’s labels are in small capitals now, as in Sajid’s design, and its icons are gone.",
      notes: [
        "On Claude’s new page the last change, for the visit duration, is a little grayer than the other three. We see no reason for that.",
        "The changes are 12%, 17%, −6.8% and −7.1%.",
      ],
    },
    {
      id: "plans", older: "V30", wide: true, label: "more space around the price, closer to Sajid’s design",
      checks: "Is the recommended plan clear, and do price and button stand out?",
      changed: "We changed this request after the test of V30, and all four pages below were built with the new one. New: it gives the exact texts of the three plans.",
      sajid: "Senior comes first, with a blue border and the only filled button. Name, price and button are in the middle, with much space around the price. The features are at the left, each with an arrow.",
      result: "On Claude’s page the name, the price and the button are in the middle now, and Senior comes first. Before, the texts were at the left and Senior came last. Both pages now have more space around the price and smaller buttons, as in Sajid’s design. Astra’s page already had the right order, so it changed less.",
      notes: [
        "Astra’s three cards have the same height now. The check marks are gone, and a plus replaces the arrow.",
        "Senior on Astra’s page has a blue glow, before and now. Sajid’s card is only a little lighter.",
        "All texts are word for word from the request.",
      ],
    },
    {
      id: "dashboard", older: "V30", wide: true, label: "a little calmer",
      checks: "Does a page with a lot of data stay clear?",
      changed: "We changed this request after the test of V30, and all four pages below were built with the new one. New: it asks for the full list of transactions with pages, and for one light blue color.",
      sajid: "The line chart is the main thing in the middle. The bars for the limit are gray. A wide table of transactions is below.",
      result: "The bars for the limit are gray now, as in Sajid’s design, so the blue belongs to the chart. The chart still leads on both pages. Claude’s table has 50 rows now, so its page is very long. Claude’s numbers are now at the left of the chart, and Sajid has them at the right.",
      notes: [
        "The daily numbers and the transactions are made up, because the request names none.",
        "Claude’s page lost its small logo and the title “Overview”. Its line is rounded now, and before it was straight. Astra’s table has 20 rows now, and before it had 15.",
        "The 143 used in three months is less than the 394 used in 28 days. That is from the request.",
      ],
    },
    {
      id: "shoes", older: "V30", wide: true, label: "a shorter rating, closer to Sajid’s design",
      checks: "Are the shoe, its choices and the buy button easy to find?",
      changed: "We changed this request after the test of V30, and all four pages below were built with the new one. New: it says that the photos stay in place, only the right side scrolls, and “Buy now” is yellow.",
      sajid: "The photos are at the left. At the right is one star with “4” and “503 Ratings”, and the name of the color stands once above the colors. “Buy now” is yellow.",
      result: "Both pages now show one star with “4” and the number of ratings, as in Sajid’s design. Before, they showed five stars. Claude’s page now names the chosen color once, above the circles, and before each color had its own box with a name. Astra’s price is smaller now and stands out less.",
      notes: [
        "On all four pages the photos stay in place, and only the right side scrolls.",
        "On Astra’s pages the right side scrolls by itself, so the picture ends in the middle of the product details.",
        "The boxes for the photos are gray with a small icon on all four pages, as the request asks for placeholders.",
      ],
    },
    {
      id: "blog", older: "V30", wide: true, label: "a livelier page by Astra, about the same by Claude",
      checks: "Do four articles fit together well in a grid of different card sizes?",
      changed: "We changed this request after the test of V30, and all four pages below were built with the new one. New: it describes the grid. The old one asked for something that catches the eye.",
      sajid: "One tall card at the left, two cards at the top right and one wide card below them, with line drawings.",
      result: "All four pages have the grid from the request, and it is the same as Sajid’s. Astra’s boxes for the pictures were almost empty, and now they have purple drawings, so the page looks more like a portfolio. Claude’s page changed from brown to blue-green. Its two top pictures have the same height now, so the row is calmer.",
      notes: [
        "The request names no color, so each AI model chose one.",
        "Claude’s boxes for the pictures still have only a small icon.",
      ],
    },
    {
      id: "credit", older: "V30", label: "much closer to Sajid’s design",
      checks: "Do people see at once how much money is left?",
      changed: "We changed this request after the test of V30, and all four pages below were built with the new one. New: it gives the title, the limit, the “PRO” label and the logo.",
      sajid: "The bar is at the top. The large, thin amount stands under it, in the middle. “PRO” is next to the limit.",
      result: "The bar comes first now, and the large, thin amount stands under it in the middle, as in Sajid’s design. Before, the amount was at the left, above a yellow bar, and the yellow caught the eye more. Astra’s white part on a gray bar can look like the empty part, and Sajid’s bar has the same problem.",
      notes: [
        "“PRO” moved from the title to the credit limit.",
        "The bar is filled to 38.47% on all four cards, which is exactly $3,847 of $10,000.",
      ],
    },
    {
      id: "appointment", older: "V30", label: "about the same",
      checks: "Are the doctor, the time and the place easy to find?",
      sajid: "The doctor and the time are in the two top corners. The note has a small icon.",
      result: "The doctor, the time and the place are easy to find on all four cards. Claude’s card is a calmer red now. Astra’s card changed from red to green, and all its texts start at the same place at the left. But its note about the reports has no box of its own now, so people can miss it more easily.",
      notes: [
        "The request names no color. Sajid’s card is blue-green.",
        "All four cards show everything from the request.",
      ],
    },
    {
      id: "package", older: "V30", label: "clear, and plainer on Claude’s card",
      checks: "Do people see at once where the package is?",
      sajid: "A short list from the warehouse to the home. “Out for delivery” is in a filled label.",
      result: "On Claude’s card the name of the driver now stands right under the bike, on the way to the home. The drawings of the warehouse and the house are gone, so the card is plainer. Astra’s card now starts with the arrival time in large text and shows a small map. Its shoe drawing became a simple box.",
      notes: [
        "In Sajid’s design “Out for delivery” is in a filled label. Here it is colored text, before and now.",
        "The map is only a picture. Nobody knows where the bike really is.",
        "On Astra’s new card only a small icon shows that the package comes by bike.",
      ],
    },
    {
      id: "boarding", older: "V30", label: "a little easier to read",
      checks: "Can people find the gate, the seat and the time in a few seconds?",
      sajid: "The two airports are the largest text, with a plane between them. Seat, booking code, boarding time and status are in one row below. “On time” is green.",
      result: "Claude’s seat and time are larger now, and “On time” has a check mark. A dashed line now divides its card, as on a paper ticket. Astra puts three values in one row now, as in Sajid’s design, so people find them faster. Astra also added a bar code, and the request did not ask for one.",
      notes: [
        "The request names no flight number, gate, seat or time, so these are made up. Astra used the name of a real airline, but this is not a real flight.",
        "All four cards have everything that the request asks for.",
      ],
    },
    {
      id: "playlist", older: "V30", wide: true, label: "a little better on Astra’s page, plainer on Claude’s",
      checks: "Is a list of songs easy to read, and is it easy to see how to play it?",
      sajid: "One list over the full width, with thin lines between the songs and a large title above it.",
      result: "Astra’s page is calmer now: the player is gone, and there is one “Play all” button and a drawing of a record cover. All songs have a number now, as in Sajid’s design. Claude’s first song was highlighted with a small record, and now all songs look the same. So its page is less lively, and unlike Sajid’s list it has no lines between the songs.",
      notes: [
        "We built the older pages before we had the rule that these tests are only about how a page looks. So they had a player.",
        "All eight songs, people, styles and times are right. The total time is gone on both pages, and the request did not ask for it.",
      ],
    },
    {
      id: "review", older: "V30", wide: true, label: "a large cat on Astra’s page, plainer on Claude’s",
      checks: "Does a short text catch the eye?",
      sajid: "The cat’s photo is at the left. At the right, a blue quotation mark stands above bold text.",
      result: "Astra drew a large friendly cat, and before there was only a small icon in an empty box. So its page catches the eye much more. Claude’s text is larger now and stands in a blue card. But its large cat head became a plain box with a small icon, so the page is less funny.",
      notes: [
        "The request asks for a placeholder for the cat’s photo.",
        "Sajid puts the cat at the left. All four pages put it at the right.",
      ],
    },
    {
      id: "travel", older: "V30", wide: true, label: "much better on Astra’s page, plainer on Claude’s",
      checks: "Does the first view invite people to plan a trip?",
      sajid: "A large title and a green button at the left, the photo at the right. Below, four cards stand on a green background.",
      result: "Astra drew mountains with a hiker and a landscape for each place, so its page looks like travel at once. Claude’s mountains are gone, and now there are only empty boxes, so its page invites people less. Claude added a field that asks “Where do you want to go?”, which is a clear start. Both pages lost the strong color behind the four places, and Sajid’s design has it.",
      notes: [
        "The request asks for placeholders for the photos, so empty boxes are allowed.",
        "The places and their texts are made up, because the request names none.",
      ],
    },
    {
      id: "flights", older: "V30", wide: true, label: "about the same",
      checks: "Does the cheapest flight stand out in a list of eight?",
      sajid: "One quiet list, in the order of time. Only the lowest price has a color: $179 is yellow.",
      result: "On all four pages $179 comes first, in color and marked as the cheapest. Claude’s page has less blue now, and the word “Cheapest” stands next to the price, so the list is a little calmer. Astra’s page lost its title and repeats a small plane in every row. Sajid keeps the flights in the order of time and colors only the price.",
      notes: [
        "Both pages lost the control for the order. The request did not ask for one. On a phone, Astra’s page does not say that the cheapest flight comes first.",
        "All eight flights are right on all four pages.",
      ],
    },
    {
      id: "tasks", older: "V30", label: "about the same",
      checks: "Is a list of tasks easy to read?",
      sajid: "Sajid shows a beginner’s app after some corrections, not a finished design. The groups are at the left. Each task has its own card with a blue button.",
      result: "Claude’s page now shows the whole form for a new task, and before there was only a button. So people see at once what they can enter, but the list starts lower now, above all on a phone. Astra’s rows all have the same height now and are easier to scan. But “Today” has no color any more, so the most urgent task stands out less.",
      notes: [
        "Both pages have square check boxes now, and before they were round.",
        "Astra’s page shows a larger ring for the finished tasks.",
        "All tasks are made up, because the request names none.",
      ],
    },
    {
      id: "model", older: "V30", label: "about the same",
      checks: "Is it clear what is selected and what is connected?",
      sajid: "Three cards with large icons. The selected one is yellow, and so is the word “Connected”.",
      result: "The selected model is clear on all four pages, and so is what is connected. Astra’s “Connect” button is white now, so the one thing that is still to do stands out more. Claude’s page lost the large box around everything and is closer to Sajid’s design. Its “Connect” button is blue now.",
      notes: [
        "On Claude’s page “Disconnect” became “Manage”.",
        "The request names no color. Sajid uses yellow.",
      ],
    },
    {
      id: "tuning", older: "V30", label: "about the same",
      checks: "Do many different settings fit into one small panel?",
      sajid: "One row for each setting: the name at the left and the control at the right. “Apply changes” is the only white button.",
      result: "All seven settings still fit into one small panel, and the main button is clear. The slider is longer on both pages now, so it is easier to set a value. Claude’s page does not show the ends 0 and 100 any more, so people cannot see the range. Sajid’s button is white, and both pages use a color.",
      notes: [
        "Astra’s number field now has small arrows.",
        "Claude’s labels are smaller and its rows have the same height.",
      ],
    },
    {
      id: "account", older: "V30", label: "about the same, and Claude’s page is plainer",
      checks: "Is it clear which tab is open and how to save?",
      sajid: "Sajid shows this as an example of tabs. It is not his own design. The open tab is lighter, and the form is in its own box.",
      result: "The open tab and the save button are clear on all four pages. The large title “Settings” is gone on both new pages, and the request did not ask for one. Claude’s tabs stand above the box now and its save button is at the left, both as in Sajid’s design. Claude’s page also lost its small icons, and Astra’s page kept them.",
      notes: [
        "Sajid’s design has no icons and no title here.",
      ],
    },
    {
      id: "fontsize", older: "V30", wide: true, label: "about the same, and Claude’s page is plainer",
      checks: "Can people compare four sizes and see which one is selected?",
      sajid: "Four cards in one row. The selected one has a blue check mark. The number is bold, and “pixels” is small.",
      result: "The four sizes are easy to compare, and the selected one is clear on all four pages. Claude’s page lost the small pictures of a phone, a laptop and a screen, so it is plainer. Each card still names its device. Astra’s page kept these pictures and has a box around everything now.",
      notes: [
        "Sajid’s cards have no such pictures.",
      ],
    },
    {
      id: "payment", older: "V30", label: "shorter, but also a little harder",
      checks: "Do people see that it is serious and what to do next?",
      sajid: "Sajid uses this message to explain colors. Its sizes and buttons are only a sketch. The title is red and “Try again” is yellow-green.",
      result: "The red title, “48 hours” and “Try again” are clear on all four pages. Both texts are shorter now and no longer say that the account is safe when the payment arrives. Claude’s warning sign is gone too, so its card is plainer. Astra’s “Try again” is white now and not light purple, so it stands out more.",
      notes: [
        "The new texts say only what the request says, and Sajid’s message is the same. People must understand from “Try again” what helps.",
        "Astra’s card still has the drawing of a bank card.",
      ],
    },
    {
      id: "nav", older: "V30", label: "clearer on Astra’s page, about the same on Claude’s",
      checks: "Is it clear which link the mouse points at?",
      sajid: "The link under the mouse gets a lighter box and yellow text.",
      result: "In all four pictures the mouse points at “About”. On Astra’s old page the line under “About” looked like the mark for the open page, and “Home” had no mark. Now “Home” has the line and “About” has a lighter box, as in Sajid’s design. Claude’s “About” is a bright green box now, which is much stronger than the light box in Sajid’s design.",
      notes: [
        "The AI drew the arrow of the mouse on the older pages. The new pages have none. On Astra’s new page we put the mouse on “About” for the picture, and a screenshot does not show it.",
        "There is no mouse on a phone.",
      ],
    },
    {
      id: "ratio", older: "V30", wide: true, label: "about the same on Astra’s page, mixed on Claude’s",
      checks: "Is it clear at once what the tool does?",
      sajid: "A large title and a blue button at the left. The tool itself is at the right, with one step in blue.",
      result: "Claude’s page is much calmer now, and its list of sizes has bars, as in Sajid’s design. But it shows only one base number. Before, two columns next to the plan compared the spaces for 16 and 24 pixels, and that explained the tool better. On Astra’s page the sizes stand inside the colored stripes now, and its sample plan is a little crowded.",
      notes: [
        "All sizes are right for their base: 16 pixels on Claude’s page and 8 on Astra’s.",
        "Claude’s logo and the name at the top are gone. The name Ratio is still in the text.",
        "The plans, their names and their prices are made up.",
      ],
    },
    {
      id: "colors", older: "V30", wide: true, label: "a little better, but Claude’s page is much longer",
      checks: "Does the page use only the four colors that it explains?",
      sajid: "Title, text and slider are at the left, the code is at the right. The whole page is light green and changes with the slider.",
      result: "Claude’s four colors stand at the right now, next to the title and the slider. A large green part now holds the code, and three sample cards explain how it works. But the page is much longer, people must scroll to see the code, and the small color dots in the code are gone. On Astra’s page these dots moved next to the names, and the copy buttons are green now.",
      notes: [
        "Both pages show the hue 141 and the code for light and dark mode.",
        "Claude’s sample cards show a concert that is made up.",
      ],
    },
    {
      id: "palette", older: "V30", wide: true, label: "larger colors on both pages",
      checks: "Is it clear that two sliders set all colors, and what each color is for?",
      sajid: "The sliders and tips are at the left, all colors in groups at the right. The page itself uses the chosen colors.",
      result: "The fields with the colors are larger on both pages. On Astra’s page the name and the value now stand inside each field, so they clearly belong to it. Claude’s sliders moved to the top, over the full width, and Sajid has them at the left. Claude’s page is also taller now, so the alerts and the tips are further down.",
      notes: [
        "Both pages show the right number of colors: 3, 2, 3, 2 and 4.",
        "Claude’s page shows the code. On Astra’s page it is behind a button.",
        "Claude’s page uses the chosen colors for itself, as Sajid’s does. Astra’s page stays almost white.",
      ],
    },
    {
      id: "footer", older: "V30", wide: true, label: "more character on Astra’s page, mixed on Claude’s",
      checks: "Does the end of the page ask people to do something?",
      sajid: "A large friendly line with one button, and much empty space around it. The footer below has its own darker color.",
      result: "Astra drew two eyes that look over the edge of the footer, and the footer has its own stronger color, as in Sajid’s design. Claude’s large box looks like a loading bar that almost ends, which fits the name “Almost…”. But Claude’s footer has the same color as the page now, its text is small, and there is empty space below it. Both pages still have one clear button.",
      notes: [
        "Claude’s page now names the four social sites in words. Before, it showed their logos, and we covered these with gray boxes.",
        "Astra’s smiling flower is gone.",
        "The strong color does not go over the full width of Claude’s page any more.",
        "Both AI models wrote the funny lines themselves. The address, phone and email are from the request.",
      ],
    },
  ],
  end: [
    {
      q: "How we tested",
      text: [
        "Each AI model built each page one time. It got only the request and the skill. It could look at pictures of its own page and correct it up to three times.",
        "We looked at pictures of every page on a computer and on a phone. Are all facts of the request there? Is anything cut off? Do the layout, the sizes, the spacing and the colors work?",
        "These tests are only about how a page looks. The buttons, menus and players do not have to work.",
      ],
      list: [
        "Six requests are new: the week, the plans, the dashboard, the shoe shop, the blog and the billing card. For these we built the V30 pages again, so both sides have the same request. A difference between left and right does not come from the new request. The other 20 screens show the V30 pages from our last test.",
        "On the 20 older pages Claude was set to think more (effort “high”). On all new pages, and on the six V30 pages that we built again, it was set to “medium”. So a plainer page by Claude can come from this setting, from the new text or from luck. We do not know which.",
        "Ten screens have older pages from before we told the AI models that the tests are only about how a page looks: revenue, bills, appointment, package, boarding pass, playlist, review, travel, flights and Claude’s task manager. So some of them have working parts. We did not judge that.",
      ],
    },
    {
      q: "What is new in V31",
      text: ["V31 corrects places where our pages did not look like Sajid’s designs."],
      list: [
        "Progress: the color shows the part that is done or paid. The part that is still open is gray.",
        "A limit: the bar is quiet and gray. On a card that shows only how much is left, the bar comes first and the large, thin amount stands under it.",
        "A rating: one star, the score and the number of ratings. Not five stars.",
        "Plans: the name, the price and the button are in the middle, with much space around the price. The list shows only what the plan includes.",
        "Colors of a product: the name of the chosen color stands once, above the colors.",
        "Less text: the AI takes out titles, labels and sentences that nobody needs.",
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
        "People, shops, flights and numbers are test content. On Claude’s older page with the footer, gray boxes cover the logos of other companies. That page showed the real logos.",
      ],
    },
  ],
  install: {
    title: "Use the skill",
    text: "You need only one folder: ui-design. Copy it into the skills folder of your AI agent. Our GitHub project also has 14 older skills. Do not install them together with this one.",
    zip: "https://github.com/raythurnvoid/sajid-ui-skills/releases/download/ui-design-v31/ui-design-v31.zip",
    how: "https://github.com/raythurnvoid/sajid-ui-skills#install",
    folder: "https://github.com/raythurnvoid/sajid-ui-skills/tree/main/skills/ui-design",
  },
};
