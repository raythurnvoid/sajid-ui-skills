// All texts of the V29 overview. tests/overview.mjs turns them into README.md and overview.html.
import v28 from "../v28/data.mjs";

const video = (id, t) => ({ url: `https://youtu.be/${id}?t=${t}`, at: `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}` });
const old = (id) => v28.screens.find((s) => s.id === id).request;
const opus = "Claude Opus 5.6", astra = "GPT-6.3 Astra";

export default {
  version: "V29",
  model: opus,
  title: "4 tests of V29 of our design skill",
  intro: "A skill is a text with design rules that an AI reads before it designs a page. V29 is our newest version: it has better advice for cards with a lot of data. We also wrote clearer requests for three tests, so a better page can come from the new request, from the new text, or from both. Claude Opus 5.6 built all four V29 screens and GPT-6.3 Astra also built the price plans, each one time.",
  other: { version: "v28", text: "See the 12 tests of V28, the version before" },
  screens: [
    {
      id: "bills", name: "Monthly bills", label: "Almost", video: video("3OxMNHG4usM", 199),
      checks: "Can people add, search and filter bills, and what do they see when nothing matches?",
      before: old("bills"),
      request: `Build the recurring bills screen for my budgeting app in dark mode. Keep it black and gray, with magenta as our only brand color. The top row has the title, a button to add a bill, and the search with a filter. Adding a bill is the main action, so keep the search quiet next to it. Below that comes the summary for December, with what I still owe at the left, a donut chart in the middle and what I’ve paid at the right. Then come the bills. Show what happens when I search for ‘gym’ and nothing matches.
Paid: rent $980 on Dec 1, internet $45 on Dec 5, phone $32 on Dec 8, video streaming $16 on Dec 10.
Still to pay: electricity $76 on Dec 22, car insurance $118 on Dec 27, music $11 on Dec 29.`,
      changed: "It names the brand color and the order of the page: what stands in the top row and where each amount goes. It also gives the seven bills, which the AI had to make up before.",
      older: "V28", by: opus,
      also: [["bills-list", "Now, after “Clear search”", opus]],
      phones: [["bills-phone", `V29 by ${opus}, on a phone`], ["bills-list-phone", "The same page after “Clear search”"]],
      result: "The search is now in the top row, next to “Add bill”, and the filter is inside it. Before, they were under the card. Searching, filtering and clearing work, and a new bill changes the right amount. What is still to pay is now at the left and what is paid at the right, as the new request asks. The only color is magenta. The one problem: if someone types 12,50 with a comma, the page saves $1,250 and not $12.50.",
      sajid: "Sajid makes the design videos that our text follows, so we compare with his screens. Here the title, the search and a plus button share the top row. The donut chart stands between the two amounts.",
      notes: ["The ring never shows less than 3% for what is still to pay, so a very small part looks larger than it is. In these pictures the size is right.", "On a phone there is no space for everything in one row, so the search is under the title.", "It is a demo. An added bill is gone when the page opens again."],
    },
    {
      id: "week", name: "Weekly website report", label: "Almost", video: video("H0hhK4wP7pU", 421),
      checks: "Is it easy to compare this week with last week, with four cards and nothing else?",
      before: old("week"),
      request: `Show me how my site did this week compared with last week in dark mode. I want only four summary cards, one each for visitors, page views, bounce rate and average visit duration. Nothing else on the page. We had 9,240 visitors this week and 8,250 last week, 31,590 page views after 27,000, a bounce rate of 41% after 44%, and an average visit of 2 min 36 s after 2 min 48 s.`,
      changed: "It asks for four cards and nothing else. It also gives the numbers, which the AI had to make up before.",
      older: "V28", wide: true, by: opus,
      phones: [["week-phone", `V29 by ${opus}, on a phone`]],
      result: "The large chart is gone: the page has only the four cards. We built this page twice with V28, and the other one had no large chart either. Each one shows this week, the change and last week, and all numbers are right. The one problem: each small line shows eight weeks, but the request gives only the last two. The AI made up the other six, and the page does not say so.",
      sajid: "In the video, these four cards are part of a larger page with a menu and a chart. We compare only the cards. Each one has a value, its change and a small line.",
      notes: ["The AI did say in its answer to us that it made up six weeks."],
    },
    {
      id: "plans", name: "Price plans", label: "Asked", video: video("FAGDMbL5SHQ", 498),
      checks: "Can people compare three plans with many details, and is the recommended plan clear?",
      before: old("plans"),
      request: `Build the pricing section for our deployment tool in dark mode, on a neutral dark background. Our brand color is blue. We offer Junior, Mid-level and Senior plans, and we recommend Senior. The prices are per month for a whole team, and people can cancel any time.
Junior is $12, with 3 projects, 300 build minutes a month and logs for 7 days.
Mid-level is $39, with 15 projects, 2,000 build minutes a month and logs for 30 days.
Senior is $89, with 60 projects, 10,000 build minutes a month and logs for 1 year.
On every plan, an extra build minute costs $0.02.
Every plan has the build cache, encrypted secrets and email support. Mid-level and Senior also have gradual releases and release approval. Only Senior has single sign-on, the audit log and phone support.
Customers often ask what some of these mean, so we want to explain them:
Build cache: We keep the packages from your last build. The next build only downloads what changed, so it starts sooner.
Encrypted secrets: We encrypt your keys and passwords before we store them. Your team sees their names, but only your running app can read the values.
Gradual releases: A new version goes to 5% of your visitors first. If errors go up, everyone gets the old version back.
Release approval: A second person has to say yes before a version goes live. You choose which projects need it.
Single sign-on: Your team signs in with the company account. When someone leaves the company, they lose access here too.
Audit log: You see who changed a setting or released a version, and when. You can export the list for an inspection.`,
      changed: "It names the brand color and the background. It also gives the prices, limits and features, which the AI had to make up before. New are also six explanations for customers.",
      older: "V28", wide: true, by: opus,
      also: [["plans-astra", "Now", astra]],
      parts: [["plans-open", "Now, one explanation open", opus], ["plans-astra-open", "Now, one explanation open", astra]],
      phones: [["plans-phone", `V29 by ${opus}, on a phone`], ["plans-astra-phone", `V29 by ${astra}, on a phone`]],
      result: "The brown color is gone: both new pages are dark gray with blue, and only Senior has a filled button. Each feature has the same row on all three cards. If a plan does not have it, the row stays there in gray. All prices, limits and features are in view at once. An arrow opens only the explanation, and the rows below still line up. Astra put Senior first, as Sajid does. On a computer, Claude put it last.",
      sajid: "Senior comes first, with a blue border and the only filled button. Each feature is on the same row in all three plans and ends with an arrow. He does not open one or say what the arrows do.",
      notes: ["Claude put Senior last on a computer and first on a phone. Astra put it first on both.", "It is a demo, and nothing is sold. Claude’s plan buttons open a small form for an email address. Astra’s open a summary of the plan."],
    },
    {
      id: "revenue", name: "Revenue card", label: "Same", video: video("FAGDMbL5SHQ", 407),
      checks: "We did not change this request. Does the new text make a card worse that was good before?",
      request: old("revenue"),
      older: "V28", by: opus,
      phones: [["revenue-phone", `V29 by ${opus}, on a phone`]],
      result: "The card is almost the same: one large number, a small line, three values and a white button. The names MRR, churn and LTV are now above their values. The months before November are made up, and the card does not say so. That was the same with V28.",
      sajid: "A large bold number, a line under it, three values and a white button at the bottom right.",
      notes: ["The report behind the button does say that the months before November are made up.", "The new advice is for options side by side. It added nothing to this card.", "A small flaw: when people change the size of the window, the line draws itself again."],
    },
  ],
  end: [
    {
      q: "What is new in V29",
      text: ["V29 has one new piece of advice, for options that stand side by side and have a long list each, such as plans or rooms. The rest of the text is the same as V28."],
      list: [
        "Give the same fact the same row on every card. If an option does not have it, keep the row and make its text quieter.",
        "Keep the price, every limit, fee and condition, and the button in view.",
        "Open only the explanation behind a fact, right under its own row. Leave a short list as it is.",
        "When one row opens, the rows below still line up on all cards.",
      ],
    },
    {
      q: "What do the arrows in Sajid’s plans do?",
      text: [
        "We do not know. In his price plans each feature ends with an arrow. He does not open one and says nothing about them.",
        "In another video he draws a list where one row opens under itself. In a third one he shows the part of HTML that opens and closes a row. Our advice puts these together. The rule that every price, limit and fee stays in view is our own, not his.",
      ],
    },
    {
      q: "Is a better page the work of the new request or of the new text?",
      text: ["We cannot say. For price plans, monthly bills and the weekly report both changed at the same time. We did not build the new requests with V28.", "The new advice is about options side by side, not about bills or weekly numbers. So for these two tests the new request is the more likely reason. That is a guess."],
    },
    {
      q: "Which AI model is better?",
      text: ["These tests do not answer that. Claude Opus 5.6 and GPT-6.3 Astra each built the price plans one time. Another try can look different. V28 was tested only with Claude Opus 5.6."],
    },
    {
      q: "What we did not test",
      facts: [
        ["One try for each page", "The AI built each page one time. One good page can be luck."],
        ["8 of the 12 tests of V28", "We did not build them again with V29: credit, doctor’s appointment, dashboard, shoe shop, playlist, package, review and blog. We do not know if they changed."],
        ["Which of them could change", "The skill has several files, and the AI reads only the ones it needs. For 7 of these 8 tests it had read a file that we now changed. Only the review did not use it."],
        ["Other long lists", "These tests show the new advice only on price plans."],
        ["Points", "We did not give points this time. We compared each page with its request."],
      ],
    },
    {
      q: "How we tested",
      text: [
        "The AI got only the request and the skill. It could look at its own page and correct it up to three times.",
        "Then we checked each page on a computer and a phone size: every fact of the request, the order and colors, and every button with mouse, keyboard and touch.",
      ],
    },
    {
      q: "Where do the pictures come from?",
      text: [
        "They are our own screenshots. The AI drew everything in them with code. We cut only empty space around some pages. Two pictures of the price plans show only the rows, with one explanation open. The whole pages stand above them.",
        "People, shops and numbers are test content.",
      ],
    },
  ],
  install: {
    title: "Use the skill",
    text: "You need only one folder: ui-design. Copy it into the skills folder of your AI agent. Our GitHub project also has 14 older skills. Do not install them together with this one.",
    zip: "https://github.com/raythurnvoid/sajid-ui-skills/releases/download/ui-design-v29/ui-design-v29.zip",
    how: "https://github.com/raythurnvoid/sajid-ui-skills#install",
    folder: "https://github.com/raythurnvoid/sajid-ui-skills/tree/main/skills/ui-design",
  },
};
