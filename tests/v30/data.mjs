// All texts of the V30 overview. tests/overview.mjs turns them into README.md and overview.html.
import v29 from "../v29/data.mjs";

const from = (id) => { const { request, video, sajid } = v29.screens.find((s) => s.id === id); return { request, video, sajid }; };
const opus = "Claude Opus 5.6", astra = "GPT-6.3 Astra";

export default {
  version: "V30",
  model: opus,
  title: "2 tests of V30 of our design skill",
  intro: "A skill is a text with design rules that an AI reads before it designs a page. With V30, our newest version, the number on a card is bold and its unit stays with it. Two AI models built the same two screens again from the same requests, each one time, so this compares V29 with V30 and not the two models.",
  others: [{ version: "v29", text: "See the 4 tests of V29" }, { version: "v28", text: "See the 12 tests of V28" }],
  screens: [
    {
      id: "week", name: "Weekly website report", label: "the numbers are bolder, and their units stay together", ...from("week"),
      sajid: "Sajid makes the design videos that our text follows. In this video, the four cards are part of a larger page with a menu and a chart. We compare only the cards. Each one has a value, its change and a small line.",
      checks: "Do the large number, its unit and the small texts work well together?",
      older: "V29", wide: true, each: true, by: opus, also: [["week-astra", "Now", astra]],
      result: "With V30 the large numbers are bold on both pages, so people see them first. With V29 they were thin on Claude’s page, and the small “12% more” stood out more. On Astra’s page they were only as bold as the card names, which are smaller now. Claude’s “2 min 36 s” is now one value: before, “min” and “s” were small and gray. Astra’s already was one. All numbers are right. Two problems: Astra’s arrows are now so small that they are hard to see. And the earlier weeks in the small lines are made up, as before, and neither page says so.",
      notes: ["Claude made up six earlier weeks and Astra eleven. Both said so in their answer to us.", "Claude’s “12% more” is now only “12%” with an arrow. Its “12 s shorter” is now “12 s, worse”. Astra says “lower” and “shorter” on both pages.", "Astra left out the words “this week” beside each number.", "There is nothing to press on these pages."],
    },
    {
      id: "revenue", name: "Revenue card", label: "a bolder number, but one step back", ...from("revenue"),
      sajid: "A large bold number, a line under it, three values and a white button at the bottom right.",
      checks: "Does the new text make a card worse that was good before?",
      older: "V29", each: true, by: opus, also: [["revenue-astra", "Now", astra]],
      result: "The large number is bolder on both cards, but also a little smaller: 48px now, and before 56px on Claude’s card and 52px on Astra’s. It still leads, so the card is not worse. But on Astra’s card its characters now stand a little too close together. The date moved next to the name “Revenue”. The months before November are made up, as before, and neither card says so. The step back: Claude’s old report said that these months are made up, and its new report does not.",
      notes: ["The button opens a report on both pages. It works with the mouse, the keyboard and by touch, and so does the way back.", "Astra’s two reports show only October and November. The October amount is worked out from the 12.4%. Both AI models told us in their answer that the line is made up.", "On Astra’s old card the small “12.4%” was slightly bolder than the large number. Now it is not.", "On Claude’s old card the line draws itself again when people change the size of the window. On the new one it does not move."],
    },
  ],
  end: [
    {
      q: "What is new in V30",
      text: ["V30 has two new pieces of advice, both for cards with a number. The rest of the text is the same as V29."],
      list: [
        "The number is at least as bold as the boldest small text on its card. The name of the number is as small as the change.",
        "A number and its unit are one value. A value with two units, such as “3 h 20 min”, stays in one size and color and on one line.",
      ],
    },
    {
      q: "Why did V29 make thin numbers?",
      text: [
        "Our text said that a large number reads well in a regular weight. In the video, Sajid says this about one account balance, with only a quiet name above it. We had made a rule for all large numbers out of it. Now the text says when it fits.",
        "On his cards with a change below the number, the number is bold. We measured this in the video. In such a picture a measurement can be wrong by about one pixel.",
      ],
      facts: [
        ["Large number, V29", "Claude 400, Astra 500. The small change had 600 on both pages."],
        ["Large number, V30", "700 on both pages. The small change has 600 on Claude’s page and 700 on Astra’s."],
        ["What these numbers mean", "They say how bold a text is. 400 is normal and 700 is bold. These are from the weekly report."],
      ],
    },
    {
      q: "Which AI model is better?",
      text: ["These tests do not answer that. Each AI built each page one time. Another try can look different."],
    },
    {
      q: "What we did not test",
      facts: [
        ["One try for each page", "The AI built each page one time. Both AI models changed in the same way, but one good page can still be luck."],
        ["The other screens", "We did not build monthly bills, price plans and the 8 other screens of V28 again. Most of them have numbers too, so they could change."],
        ["Points", "We did not give points. We looked at the pages and measured the text."],
      ],
    },
    {
      q: "How we tested",
      text: [
        "Both AI models got only the request and the skill. Nobody told them what we wanted to test. Each one could look at its own page and correct it up to three times.",
        "Then we checked each page on a computer and a phone size: every number of the request, every button, and the size, weight and color of every text.",
        "At the end, GPT-6.3 Astra looked at each pair in a new chat, without knowing which page was which. It chose the V30 page in all four pairs. It had also built half of these pages, so this is only one more opinion. A second reader, Claude Opus 5.6, knew the versions. It found both weekly reports better and the revenue cards only different.",
      ],
    },
    {
      q: "Where do the pictures come from?",
      text: [
        "They are our own screenshots. The AI drew everything in them with code. We cut only empty space around the pages. All pictures of one test have the same scale, so you can compare the text sizes. On a phone you see the wide pages as they look on a phone.",
        "People, shops and numbers are test content.",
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
