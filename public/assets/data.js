/*
  Harbour Lights brief: all content for the site lives in this one file.

  TEACHERS: to release a test event, find it in EVENTS at the bottom of this
  file and change  released: false  to  released: true , then save and push.
  The Test events page and the matching problem page update on the next load.
*/

// Block helpers. Every page is a list of blocks so the same data can be shown
// as HTML, copied as Markdown, or downloaded as JSON.
const p = (text, label) => ({ type: "p", text, label });
const h = (text) => ({ type: "h", text });
const h3 = (text) => ({ type: "h3", text });
const t = (id, head, rows, caption) => ({ type: "table", id, head, rows, caption });
const ul = (items) => ({ type: "ul", items });
const ol = (items) => ({ type: "ol", items });
const note = (text) => ({ type: "note", text });

const BRIEF = {
  title: "Harbour Lights: build a change app",
  issued: "Issued 7 December 2026",
  intro:
    "Sandpiper Bay has bought a second hotel and has 13 weeks to bring it into the group. Your team will pick ONE of the four problems below and build an app in ChatGPT that solves it properly, using the tools from the StayDesk project. Everything you need is in this brief. If a figure isn't here, you don't need it.",
};

const SITUATION = [
  p("It is June 2027. The StayDesk fix at Sandpiper Bay mostly worked. In the last 12 weeks there were 2 double bookings, check-in takes 5 minutes and the review score is back up to 4.3. The paper diary has gone."),
  p("Helen Marsh has now bought the Harbour Lights Hotel, a family-run hotel six miles along the coast. The sale completes on 1 July. The owners, Margaret and Den Pryce, are retiring after 31 years but have agreed to stay for a 13-week handover."),
  p("Helen wants Harbour Lights running as part of the Sandpiper Bay group by 1 October. That is when the Coastways autumn season starts, and Coastways has said it will book coach groups into both hotels if they share one booking system. Helen has borrowed £40,000 for the change."),
  p("Sam Cole, deputy manager at Sandpiper Bay, has been made general manager of Harbour Lights. He led the diary removal last time and knows how badly a rushed change can go. He has asked for a tool to help him plan and lead this one."),
];

const HOTELS = [
  p("Harbour Lights is smaller, older and still runs on paper. Its staff are loyal, but its income has fallen every year for three years."),
  t("hotels", ["Measure", "Harbour Lights", "Sandpiper Bay"], [
    ["Rooms", "28", "52"],
    ["Staff", "19 (11 full-time, 8 part-time)", "38 (24 full-time, 14 part-time)"],
    ["Front-of-house staff", "6", "14"],
    ["Booking system", "Paper diary and a spreadsheet", "StayDesk"],
    ["Bookings made online", "8%", "41%"],
    ["Average occupancy, last 12 months", "58%", "76%"],
    ["Average room rate per night", "£84", "£118"],
    ["Average check-in time", "6 minutes", "5 minutes"],
    ["Double bookings, last 12 weeks", "4", "2"],
    ["Online review score", "4.1, falling", "4.3, rising"],
    ["Guests who have stayed before", "38%", "19%"],
    ["Average length of staff service", "11 years", "4 years"],
    ["Restaurant", "Breakfast for residents only", "Breakfast and dinner, open to the public"],
    ["Income 2024/25", "£612,000", "£2,050,000"],
    ["Income 2025/26", "£571,000", "£1,980,000"],
    ["Income 2026/27", "£528,000", "£2,110,000"],
  ]),
  p("The hotels are 6 miles apart: 15 minutes by car, or 25 minutes on the hourly bus. Helen has split the £40,000 change budget across the four problems (see below). Financial years run April to March."),
];

const HOW = [
  p("Sam has four changes to lead in the same 13 weeks. Your team picks one and solves it properly. A narrow app that really works beats a big one that does a bit of everything."),
  t("problems", ["Problem", "Deadline", "Budget"], [
    ["1. Moving Harbour Lights onto StayDesk", "1 October (week 13)", "£15,000"],
    ["2. Bringing the two teams together", "1 October (week 13)", "£8,000"],
    ["3. Opening the restaurant to the public", "Friday 22 October, before half term (week 16)", "£12,000"],
    ["4. Keeping the customers and choosing the brand", "1 October (week 13)", "£5,000"],
  ]),
  p("Everyone reads The situation, The two hotels at a glance and the Stakeholder cards. Then read only your own problem pack. Week 1 starts on Monday 5 July 2027."),
];

const PROBLEMS = [
  {
    n: 1,
    title: "Moving Harbour Lights onto StayDesk",
    deadline: "Friday 1 October 2027 (week 13)",
    budget: "£15,000",
    blocks: [
      p("Harbour Lights must be live on StayDesk by Friday 1 October so Coastways can book coach groups across both hotels. At Sandpiper the system was rushed in over one weekend and it nearly cost the hotel its staff and its biggest customer. Sam must not repeat that.", "The problem"),
      p("£15,000. Deadline: Friday 1 October 2027 (end of week 13).", "Budget"),
      p("live on StayDesk by 1 October, the Coastways 40-person test booking passes, zero double bookings in the first four weeks live, and average check-in at 5 minutes or less.", "Helen's targets"),
      h("Where Harbour Lights is now (last 12 weeks)"),
      t("baseline", ["Measure", "Figure"], [
        ["Double bookings", "4"],
        ["Average check-in time", "6 minutes"],
        ["Phone calls missed per week when reception is busy", "31"],
        ["Bookings made online", "8%"],
        ["Future bookings in the paper diary (up to December 2028)", "1,140"],
        ["Reception computers", "2, both 9 years old"],
        ["How housekeeping learns a room is ready", "Walkie-talkie and a whiteboard"],
      ]),
      h("The tasks"),
      p("A task can't start until every task in its Needs column has finished."),
      t("tasks", ["ID", "Task", "Weeks", "Needs", "Cost"], [
        ["A", "Consult Harbour Lights staff", "2", "none", "£0"],
        ["B", "Replace both reception computers and fix the back-office Wi-Fi", "2", "none", "£2,750"],
        ["C", "Choose and brief two champions (bonus £500 each)", "1", "A", "£1,000"],
        ["D", "Check and tidy the 1,140 future bookings in the diary", "2", "none", "£0"],
        ["E", "StayDesk second-site set-up by Dan Mercer", "3", "B", "£4,500"],
        ["F", "Enter future bookings into StayDesk", "2", "D, E", "£0"],
        ["G", "Priya trains the champions (2 days a week)", "2", "C, E", "£720"],
        ["H", "Champions train every shift, including nights and housekeeping", "3", "G", "£0"],
        ["I", "Run the diary and StayDesk side by side", "2", "F, H", "£1,100 overtime"],
        ["J", "Coastways 40-person test booking", "1", "I", "£0"],
        ["K", "Remove the diary and go live on StayDesk", "1", "J", "£0"],
      ]),
      p("Total for the tasks as listed: £10,070."),
      h("Options Sam can buy"),
      t("options", ["Option", "Effect", "Extra cost"], [
        ["StayDesk express set-up", "Task E takes 2 weeks instead of 3", "£1,500"],
        ["Priya 4 days a week instead of 2", "Task G takes 1 week instead of 2", "£720"],
        ["Temporary data-entry worker", "Task F takes 1 week instead of 2", "£900"],
        ["Temporary receptionist, 13 weeks at £450 a week", "Frees staff time for training, so Task H takes 2 weeks instead of 3", "£5,850"],
        ["Cut side-by-side running to 1 week", "Task I takes 1 week instead of 2", "£0, but Margaret (H3) and Kemi (H10) warn against it"],
      ]),
      h("Front-of-house staff"),
      t("staff", ["Name", "Role", "Years", "Hours", "Shifts", "Computer confidence (1 to 5)", "View of StayDesk"], [
        ["Linda Carr", "Head receptionist", "18", "Full-time", "Days", "2", "Worried"],
        ["Kofi Mensah", "Receptionist", "2", "Full-time", "Days", "5", "Keen"],
        ["Sue Barnard", "Receptionist", "14", "Part-time", "Thu to Sun", "1", "Against"],
        ["Gemma Price", "Receptionist", "6", "Part-time", "Weekends", "3", "Unsure"],
        ["Pete Rowe", "Night porter", "9", "Full-time", "Nights", "2", "Thinks it won't affect him"],
        ["Ray Ellis", "Relief night porter", "3", "Part-time", "Nights", "3", "Neutral"],
      ]),
      p("Jan Hollis (H5) runs a housekeeping team of 5. They will need to update room status on StayDesk too."),
    ],
  },
  {
    n: 2,
    title: "Bringing the two teams together",
    deadline: "Friday 1 October 2027 (week 13)",
    budget: "£8,000",
    blocks: [
      p("Helen wants one rota across both hotels, so staff can cover each other's busy weekends. Harbour Lights staff see Sandpiper as the company that bought them. Some are paid more than Sandpiper staff doing the same job, and Sandpiper staff have noticed.", "The problem"),
      p("£8,000 for these 13 weeks. Any pay rise is paid from normal wages after that, but Helen needs to know what it costs per year. Deadline: Friday 1 October 2027.", "Budget"),
      p("a shared weekend rota working by 1 October, no staff leaving because of the merger, and at least half the staff at each hotel willing to work a shift at the other one.", "Helen's targets"),
      p("Harbour Lights staff keep their pay and terms. Sandpiper can't make them worse because of the takeover. Their contracts name Harbour Lights as their place of work, so shifts at Sandpiper must be voluntary unless each person agrees to a change in writing.", "The law in this scenario (TUPE)"),
      h("Pay by role (per hour)"),
      t("pay", ["Role", "Harbour Lights", "Sandpiper Bay", "Sandpiper staff in this role", "Average hours a week"], [
        ["Head receptionist", "£15.20", "£15.00", "1", "37.5"],
        ["Receptionist", "£13.60", "£13.10", "10", "30"],
        ["Night porter", "£13.90", "£13.40", "3", "36"],
        ["Head housekeeper", "£14.80", "£14.80", "1", "37.5"],
        ["Housekeeper", "£13.20", "£12.95", "9", "25"],
      ]),
      h("Harbour Lights staff"),
      t("staff", ["Name", "Role", "Years", "Hours", "Drives"], [
        ["Linda Carr", "Head receptionist", "18", "Full-time", "Yes"],
        ["Kofi Mensah", "Receptionist", "2", "Full-time", "No"],
        ["Sue Barnard", "Receptionist", "14", "Part-time", "Yes"],
        ["Gemma Price", "Receptionist", "6", "Part-time", "Yes"],
        ["Pete Rowe", "Night porter", "9", "Full-time", "Yes"],
        ["Ray Ellis", "Relief night porter", "3", "Part-time", "No"],
        ["Jan Hollis", "Head housekeeper", "22", "Full-time", "No"],
        ["Carol Dunn", "Housekeeper", "15", "Part-time", "Yes"],
        ["Marta Nowak", "Housekeeper", "7", "Full-time", "No"],
        ["Bev Taylor", "Housekeeper", "12", "Part-time", "Yes"],
        ["Agnes Reid", "Housekeeper", "19", "Part-time", "No"],
        ["Leah Ford", "Housekeeper", "1", "Part-time", "Yes"],
        ["Graham Pryce", "Breakfast cook (Den's nephew)", "16", "Full-time", "Yes"],
        ["Ollie Grant", "Kitchen assistant", "2", "Part-time", "No"],
        ["Nina Shaw", "Kitchen assistant", "4", "Part-time", "Yes"],
        ["Tony Webb", "Maintenance", "25", "Full-time", "Yes"],
        ["Rosie Lane", "Dining room", "3", "Part-time", "No"],
        ["Dev Patel", "Dining room", "1", "Part-time", "Yes"],
        ["Ann Clarke", "Office and accounts", "20", "Full-time", "Yes"],
      ]),
      h("Staff survey, June 2027 (average score out of 5)"),
      t("survey", ["Statement", "Harbour Lights", "Sandpiper Bay"], [
        ["I feel part of one team with the other hotel", "1.8", "2.9"],
        ["I would work a shift at the other hotel", "1.4 (2 of 19 said yes)", "2.6 (11 of 38 said yes)"],
        ["I trust management to treat me fairly", "2.2", "3.4"],
      ]),
      h("When each hotel needs extra help"),
      t("demand", ["", "Harbour Lights", "Sandpiper Bay"], [
        ["Weekday occupancy", "47%", "70%"],
        ["Weekend occupancy", "81%", "94%"],
        ["Staff gap", "About 40 spare staff hours a week on weekdays", "Needs 2 extra receptionists and 2 extra housekeepers every Saturday"],
      ]),
      p("12 miles there and back. Mileage is paid at 45p a mile. The bus is £4.80 return and runs hourly. A taxi is £22 each way.", "Travel between the hotels"),
      h("Options Sam can choose from"),
      t("options", ["Option", "Cost"], [
        ["Joint team day for all staff from both hotels, paid, with lunch", "£2,600"],
        ["Raise Sandpiper pay to match Harbour Lights for the same role", "Work it out from the pay table (per year)"],
        ["One-off £150 thank-you payment to each Sandpiper member of staff", "£5,700"],
        ["New group uniform for all 57 staff", "£2,565"],
        ["Paid shadow shift at the other hotel, including travel", "£100 per person"],
        ["Buddy scheme pairing each Harbour Lights person with a Sandpiper person", "£0"],
        ["Pay travel for every cross-site shift", "Work it out from the travel figures"],
      ]),
    ],
  },
  {
    n: 3,
    title: "Opening the restaurant to the public",
    deadline: "Friday 22 October 2027 (week 16)",
    budget: "£12,000",
    blocks: [
      p("Helen wants the Harbour Lights dining room open to the public for evening meals Thursday to Saturday and Sunday lunch. The kitchen needs new equipment, the hotel needs a new licence to sell alcohol to non-residents, and the neighbours are already complaining about parking. Luca has to split his week between two kitchens.", "The problem"),
      p("£12,000 to set up. Weekly running costs come from restaurant takings. Deadline: open by Friday 22 October 2027 (end of week 16).", "Budget"),
      p("open on time, licence granted, running costs covered by takings by the end of December, and no complaints from neighbours upheld by the council.", "Helen's targets"),
      h("The dining room and parking"),
      t("dining", ["Item", "Figure"], [
        ["Seats in the dining room", "36"],
        ["Hotel car park spaces", "14 (guests use about 10 a night)"],
        ["Public car park", "400 metres away, 60 spaces, £3 for an evening"],
        ["Houses on Harbour Lane", "11"],
      ]),
      h("Set-up costs"),
      t("setup", ["Item", "Cost", "Essential?"], [
        ["New kitchen equipment", "£9,000", "Yes"],
        ["Licence change application", "£315", "Yes"],
        ["Food hygiene training for 2 kitchen staff", "£240", "Yes"],
        ["New tables and chairs", "£2,800", "No"],
        ["Outside sign", "£600", "No"],
        ["Launch evening for neighbours and local press", "£900", "No"],
        ["Menu printing", "£150", "No"],
        ["Paying for diners' public car park tickets, first 8 weeks", "£1,400", "No"],
      ]),
      h("Weekly running costs once open"),
      t("running", ["Item", "Cost per week"], [
        ["Sous chef (new hire, works alongside Luca and covers his days off)", "£560"],
        ["Two servers, 4 services of 5 hours each, at £12.80 an hour", "£512"],
        ["Extra gas, electricity and water", "£140"],
        ["Extra cleaning", "£80"],
        ["Online table booking add-on for StayDesk", "£8"],
      ]),
      h("Takings"),
      t("takings", ["Service", "Average spend per diner", "Forecast diners at full demand"], [
        ["Thursday evening", "£32", "14"],
        ["Friday evening", "£32", "26"],
        ["Saturday evening", "£32", "32"],
        ["Sunday lunch", "£24", "30"],
      ]),
      p("Food and drink cost 32% of what diners pay. Expect 70% of full demand in the first four weeks, 85% in weeks 5 to 8, and 100% after that."),
      h("The tasks"),
      t("tasks", ["ID", "Task", "Weeks", "Needs", "Who"], [
        ["A", "Apply for the licence change (28-day consultation)", "4", "none", "Sam"],
        ["B", "Licence hearing (fixed: Tuesday 7 September, week 10)", "1", "A", "Sam, Helen"],
        ["C", "Order kitchen equipment (4-week delivery)", "4", "none", "Luca"],
        ["D", "Install kitchen equipment", "1", "C", "Tony (maintenance)"],
        ["E", "Recruit a sous chef", "4", "none", "Kemi"],
        ["F", "Design and test the menu", "3", "E", "Luca"],
        ["G", "Food hygiene inspection of the new kitchen", "1", "D", "Council"],
        ["H", "Train servers", "2", "F", "Luca, Rosie"],
        ["I", "Practice nights for hotel guests only", "1", "B, G, H", "Everyone"],
        ["J", "Open to the public", "1", "I", "Everyone"],
      ]),
      p("Monday to Wednesday at Sandpiper, Thursday to Sunday at Harbour Lights. Sandpiper's own sous chef covers him there.", "Luca's week"),
      p("a licence is likely if the hotel agrees to close the dining room by 22:30, keep diners off the terrace after 21:00, and show a parking plan.", "What the council's licensing officer has said"),
    ],
  },
  {
    n: 4,
    title: "Keeping the customers and choosing the brand",
    deadline: "Brand decision Friday 13 August (week 6), everything in place Friday 1 October 2027 (week 13)",
    budget: "£5,000",
    blocks: [
      p("Harbour Lights has hundreds of regulars who like it as it is. It also needs new, younger guests who book online, or income will keep falling. From October, Coastways coach groups of 40 will start arriving. Helen has to decide whether to keep the Harbour Lights name.", "The problem"),
      p("£5,000. Deadline: brand decision by Friday 13 August (end of week 6), and everything in place by Friday 1 October 2027.", "Budget"),
      p("lose no more than 10% of regular guests, online bookings at Harbour Lights up from 8% to 20% by the end of December, and the review score at 4.2 or higher.", "Helen's targets"),
      h("The regulars"),
      t("regulars", ["Measure", "Figure"], [
        ["Regular guests (stayed 3 or more times)", "412"],
        ["Average age of regulars", "67"],
        ["Regulars with an email address on file", "152"],
        ["Regulars with a postal address only", "260"],
        ["Regulars who book by phone", "71%"],
        ["Average stays per regular per year", "2.4"],
        ["Average spend per stay (room, breakfast, bar)", "£196"],
      ]),
      h("How Harbour Lights bookings were made (last 12 months)"),
      t("channels", ["Channel", "Share", "Cost to the hotel"], [
        ["Phone", "64%", "Staff time"],
        ["Email", "22%", "Staff time"],
        ["Booking.com", "8%", "15% commission"],
        ["Walk-in", "6%", "None"],
      ]),
      h("Online reviews (last 12 months: 186 reviews, average 4.1)"),
      t("reviews", ["Mentioned in reviews", "Share of reviews", "Good or bad"], [
        ["Friendly staff", "58%", "Good"],
        ["Breakfast", "34%", "Good"],
        ["Sea view", "29%", "Good"],
        ["Dated rooms", "31%", "Bad"],
        ["Poor Wi-Fi", "22%", "Bad"],
        ["Hard to book or no online booking", "18%", "Bad"],
      ]),
      h("Guest survey, June 2027 (120 guests: 60 regulars, 60 first-time guests)"),
      t("survey", ["Question", "Regulars said yes", "First-time guests said yes"], [
        ["Keep the Harbour Lights name?", "82%", "45%"],
        ["Would you book online if you could?", "22%", "91%"],
        ["Would a coach group in the dining room put you off?", "64%", "23%"],
        ["Would you come back if prices rose by £10 a night?", "41%", "58%"],
      ]),
      h("Brand options"),
      t("brand", ["Option", "What it involves", "Cost"], [
        ["A. Keep the name", "Harbour Lights stays. Add \"part of the Sandpiper Bay group\" to the website and cards, and link to StayDesk online booking", "£1,200"],
        ["B. Joint name", "\"Sandpiper Bay at Harbour Lights\": new sign (£3,800), website (£2,200), printed items (£800), launch (£700)", "£7,500"],
        ["C. Full rename", "\"Sandpiper Bay Harbour\": everything in B plus new domain and a marketing campaign", "£11,000"],
      ]),
      h("Other things Sam can spend on"),
      t("options", ["Option", "Cost"], [
        ["Personal letter to all 412 regulars from Helen and Margaret", "£370"],
        ["Regulars' evening with Margaret and Den before they leave", "£950"],
        ["Professional photos for the website", "£650"],
        ["Google hotel advertising", "£300 a month"],
        ["Separate breakfast sitting for coach groups", "£120 a week in extra staff"],
        ["Loyalty offer: 10% off every 4th stay", "Work it out from the regulars' figures"],
      ]),
    ],
  },
];

// problems: "All" or a list of problem numbers.
const STAKEHOLDERS = [
  { id: "H1", who: "Helen Marsh", role: "owner", says: "I want one group, one system, one standard. And I want the loan paid back.", power: "High", interest: "High", problems: "All" },
  { id: "H2", who: "Sam Cole", role: "general manager, Harbour Lights", says: "Last time we nearly lost the staff. I need to see where everyone is, every week.", power: "High", interest: "High", problems: "All" },
  { id: "H3", who: "Margaret Pryce", role: "former owner (handover until 30 September)", says: "The staff are family. If you rush them, they'll walk, and the regulars will follow.", power: "Medium", interest: "High", problems: [1, 2, 4] },
  { id: "H4", who: "Den Pryce", role: "former owner", says: "I kept the diary for 31 years. Nothing was ever double booked.", power: "Low", interest: "Medium", problems: [1, 4] },
  { id: "H5", who: "Jan Hollis", role: "head housekeeper, 22 years", says: "I don't own a smartphone and I'm not getting one.", power: "Low", interest: "High", problems: [1, 2] },
  { id: "H6", who: "Kofi Mensah", role: "receptionist, 19", says: "I've been asking for online booking for two years. I'll help.", power: "Low", interest: "High", problems: [1, 4] },
  { id: "H7", who: "Priya Shah", role: "StayDesk champion lead (seconded from Sandpiper)", says: "I can train people, but I've only got two days a week here.", power: "Low", interest: "High", problems: [1] },
  { id: "H8", who: "Marcus Doyle", role: "head receptionist, Sandpiper", says: "Why are their staff paid more than mine for the same job?", power: "Medium", interest: "Medium", problems: [2] },
  { id: "H9", who: "Luca Romano", role: "head chef", says: "Two kitchens, one of me. Something will slip, and it won't be the food.", power: "Medium", interest: "High", problems: [3] },
  { id: "H10", who: "Kemi Okoro", role: "HR", says: "TUPE protects their terms. If we push changes to contracts, we risk a tribunal.", power: "High", interest: "Medium", problems: [2, 3] },
  { id: "H11", who: "Dan Mercer", role: "StayDesk", says: "We can do the second site in three weeks if your hardware is ready.", power: "Medium", interest: "Medium", problems: [1] },
  { id: "H12", who: "Coastways contracts manager", role: "", says: "One system for both hotels by 1 October, or we book elsewhere.", power: "High", interest: "High", problems: [1, 4] },
  { id: "H13", who: "Harbour Lane residents' group", role: "", says: "Evening diners will park on our lane. We'll object to any licence.", power: "Medium", interest: "High", problems: [3] },
  { id: "H14", who: "Bank manager", role: "", says: "I'll want monthly figures against the plan you gave me.", power: "High", interest: "Low", problems: "All" },
  { id: "H15", who: "Regular guests' letter", role: "signed by 40 guests", says: "Please don't turn Harbour Lights into a chain hotel.", power: "Low", interest: "High", problems: [3, 4] },
  { id: "H16", who: "Hannah Lee", role: "marketing", says: "Keep the name. Harbour Lights has 20 years of reviews behind it.", power: "Low", interest: "Medium", problems: [4] },
  { id: "H17", who: "Linda Carr", role: "head receptionist, Harbour Lights, 18 years", says: "I'll do it, but I need someone patient next to me, not a manual.", power: "Medium", interest: "High", problems: [1, 2] },
  { id: "H18", who: "Graham Pryce", role: "breakfast cook, Den's nephew", says: "Nobody's asked me about the new restaurant. It's my kitchen too.", power: "Low", interest: "High", problems: [2, 3] },
  { id: "H19", who: "Council licensing officer", role: "", says: "Agree to the conditions and show me a parking plan, and I'll recommend approval.", power: "High", interest: "Low", problems: [3] },
  { id: "H20", who: "Tony Webb", role: "maintenance, 25 years", says: "Wi-Fi in the back office? I've been saying that since 2015.", power: "Low", interest: "Medium", problems: [1, 3] },
];

const STAKEHOLDER_INTRO =
  "Power and interest are where each person starts. Some will move during the 13 weeks, and your app should be able to show that.";

const YOUR_BRIEF = [
  p("Build an app that helps Sam solve your one problem between 5 July and the deadline. It should tell him what to do next, warn him before things go wrong, and show Helen whether the targets will be met."),
  p("Sam opens it on a Monday morning, and within two minutes knows what needs doing this week and what could go wrong.", "The test of a good app"),
  h("Who uses it"),
  ul([
    "Sam plans the work, tracks progress and makes decisions. He uses a laptop in the office.",
    "Helen wants one screen showing progress against her targets, money spent and the biggest risks. She checks it once a week.",
    "Staff may give feedback through the app. Remember not everyone has a smartphone (H5).",
  ]),
  h("Tools that fit each problem best"),
  p("You must build in at least three tools. These fit each problem best, but you can use others if you can justify them."),
  t("tools", ["Problem", "Tools that fit best", "What the app could do with them"], [
    ["1. StayDesk", "Gantt and critical path, Kotter, ADKAR, cost-benefit", "Work out the critical path from the task table, test which options get it done by week 13 and what they cost, and track each staff member's ADKAR stage"],
    ["2. Teams", "ADKAR, Kübler-Ross, Lewin force field, stakeholder map, cost-benefit", "Track survey scores week by week, score the forces for and against the shared rota, and cost the pay and travel options per year"],
    ["3. Restaurant", "Gantt and critical path, cost-benefit, stakeholder map, PRINCE2", "Plan the tasks around the fixed licence date, work out the weekly break-even, and manage the residents and the licensing officer"],
    ["4. Customers", "Stakeholder map, cost-benefit, Six Sigma, nudge theory", "Compare the three brand options against the survey and the budget, track online bookings against the 20% target, and plan how to keep the regulars"],
  ]),
  p("McKinsey 7S, SWOT, PESTLE, Kaizen, TQM, Agile.", "Other tools from the toolbox"),
  h("Requirements"),
  h3("Must have"),
  ol([
    "Solve one problem, using that problem pack's data as the starting data.",
    "Build in at least three tools. At least one must be about people (Kotter, ADKAR, Kübler-Ross, Lewin, nudge) and at least one about planning or money (Gantt and critical path, cost-benefit, PRINCE2, Six Sigma).",
    "Show progress against Helen's targets for your problem.",
    "Tell Sam what to do next, not just store information.",
    "Let Sam change the data, for example when a test event happens, and update the results.",
    "Save data between sessions, with Export and Import.",
  ]),
  h3("Should have"),
  ol([
    "A summary screen for Helen with progress, money spent and the three biggest risks.",
    "A warning when the deadline or budget is at risk.",
    "Two tools that affect each other. For example, a delay on the critical path changes the cost-benefit figures, or a falling survey score moves a stakeholder on the map.",
    "A record of decisions, showing for each stakeholder card whether it was accepted, adapted or rejected.",
  ]),
  h3("Could have"),
  ol([
    "A printable weekly report for the bank manager (H14).",
    "Settings that would let the app work for the next hotel Helen buys.",
  ]),
  h("What you hand in"),
  ol([
    "The app: your final .html file, loaded with your problem pack's data.",
    "A one-page design rationale: your problem, the three or more tools you built in and why, one tool you left out and why, and how staff without a smartphone take part.",
    "A user guide for Sam: no more than two pages.",
    "A test log: what you tested, what went wrong, what you changed, and your hand-worked check of one key figure.",
    "A five-minute demo: show the app before and after at least two test events.",
  ]),
  note("The question you will be asked at the end: if Sam had used your app, would the StayDesk mistakes at Sandpiper have happened again at Harbour Lights?"),
];

const EVENTS_INTRO =
  "Your teacher will release these during the build, one at a time. Your app must let Sam respond to the ones for your problem. In your demo, show what the app does when at least two of them happen.";

// TEACHERS: set released: true to show an event to students.
const EVENTS = [
  { week: 2, problem: 1, released: false, text: "The new computers are delayed. Task B takes 3 weeks instead of 2." },
  { week: 3, problem: 2, released: false, text: "Marcus raises the pay gap at a Sandpiper team meeting. Sandpiper's survey score for \"I trust management to treat me fairly\" drops to 2.6." },
  { week: 3, problem: 4, released: false, text: "The local paper runs a story: \"Seaside favourite sold to chain\". Twelve regulars cancel autumn bookings." },
  { week: 4, problem: 3, released: false, text: "The kitchen equipment supplier says delivery takes 6 weeks, not 4." },
  { week: 5, problem: 1, released: false, text: "Priya is off sick for two weeks." },
  { week: 5, problem: 2, released: false, text: "Jan's housekeeping team says no to the shared rota." },
  { week: 6, problem: 3, released: false, text: "No suitable sous chef applies. Recruiting again takes another 3 weeks, or an agency chef costs £780 a week." },
  { week: 6, problem: 4, released: false, text: "Hannah's online booking test shows 38% of people leave the booking page before paying." },
  { week: 7, problem: 1, released: false, text: "Sue Barnard says she'll retire rather than learn StayDesk." },
  { week: 7, problem: 2, released: false, text: "Kofi is offered a job at a hotel in Brighton for £1 an hour more." },
  { week: 8, problem: 3, released: false, text: "The residents' group delivers a petition with 46 signatures before the hearing." },
  { week: 9, problem: 4, released: false, text: "Coastways confirms 6 coach groups for October and November, with 4 of them midweek, when most regulars stay." },
  { week: 11, problem: 1, released: false, text: "Coastways' test booking finds that group bookings don't show breakfast numbers to the kitchen." },
  { week: 11, problem: 2, released: false, text: "Two Sandpiper housekeepers resign, saying Harbour Lights staff \"get special treatment\"." },
  { week: 12, problem: 3, released: false, text: "The licence is granted, but the dining room must close at 22:00, not 22:30." },
  { week: 12, problem: 4, released: false, text: "Helen finds £2,500 left over from another problem and asks whether it should go on the brand or the regulars." },
];

// Fixed dates from the brief, shown on the week calendar.
const WEEK1_MONDAY = "2027-07-05";
const MILESTONES = [
  { date: "2027-07-01", text: "Sale of Harbour Lights completes", problems: "All" },
  { date: "2027-07-05", text: "Week 1 starts", problems: "All" },
  { date: "2027-08-13", text: "Brand decision due", problems: [4] },
  { date: "2027-09-07", text: "Licence hearing (fixed)", problems: [3] },
  { date: "2027-09-30", text: "Margaret and Den's handover ends", problems: "All" },
  { date: "2027-10-01", text: "Deadline: Problems 1, 2 and 4. Coastways autumn season starts", problems: [1, 2, 4] },
  { date: "2027-10-22", text: "Deadline: restaurant open (before half term)", problems: [3] },
  { date: "2027-12-31", text: "End of December: Problem 3 break-even and Problem 4 online booking targets", problems: [3, 4] },
];
