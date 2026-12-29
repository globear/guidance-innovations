// Copy for the upgraded pages: the 3D system story, ERP contrast, data assessment, learning loop,
// proof and the page for ERP and IT teams. English is the source; the other five languages live in
// src/locales/site.*.ts with the same shape. All figures here are worked examples, never results.
import type { LabelId, PanelText } from "./system/scene";
import { thSite } from "./locales/site.th";
import { zhHansSite } from "./locales/site.zh-hans";
import { zhHantSite } from "./locales/site.zh-hant";
import { msSite } from "./locales/site.ms";
import { viSite } from "./locales/site.vi";

type TB = { t: string; b: string };
export type Workflow = { trigger: string; reads: string; prepares: string; approves: string; writes: string; metric: string };

export type SiteText = {
  nav: { system: string; assessment: string };
  stage: { aria: string; hint: string; labels: Record<LabelId, string>; panel: PanelText };
  contrast: { eyebrow: string; title: string; lead: string; a: string; b: string; rows: [string, string][] };
  model: { pause: string; play: string };
  story: { eyebrow: string; title: string; lead: string; erp: string; example: string; steps: { name: string; title: string; body: string; erp: string; trace: string }[]; link: string };
  assess: { eyebrow: string; title: string; lead: string; steps: TB[]; honesty: string; button: string; more: string };
  loop: { eyebrow: string; title: string; lead: string; tag: string; item: string; from: string; to: string; reason: string; ask: string; rule: string; yes: string; saved: string; steps: string[] };
  proof: { eyebrow: string; title: string };
  ways: { eyebrow: string; title: string; lead: string; link: string };
  workflow: { eyebrow: string; title: string; labels: Workflow };
  workflows: Record<string, Workflow>;
  system: {
    eyebrow: string; title: string; lead: string; explore: string;
    map: { eyebrow: string; title: string; lead: string; a: string; b: string; rows: [string, string][] };
    io: { eyebrow: string; title: string; read: string; write: string; reads: TB[]; writes: TB[]; fail: string };
    split: { eyebrow: string; title: string; stays: string; adds: string; staysItems: string[]; addsItems: string[] };
    ladder: { eyebrow: string; title: string; lead: string; steps: { t: string; b: string; up: string }[] };
    log: { eyebrow: string; title: string; lead: string; tag: string; rows: [string, string][] };
    faq: { eyebrow: string; title: string; items: { q: string; a: string }[] };
  };
  assessPage: {
    eyebrow: string; title: string; lead: string;
    send: { eyebrow: string; title: string; items: string[]; note: string };
    how: { eyebrow: string; title: string };
    ai: { eyebrow: string; title: string; lead: string; seesT: string; sees: string[]; neverT: string; never: string[]; foot: string };
    next: { eyebrow: string; title: string; steps: TB[] };
    data: { eyebrow: string; text: string };
  };
  work: { boot: { eyebrow: string; title: string; lead: string; items: TB[] } };
  leaders: { title: string; items: TB[]; addon: string };
  team: { lead: string; does: string[]; check: { eyebrow: string; title: string; items: TB[] } };
  caseSteps: { approve: string; expand: string; expandArtifact: string };
};

const en: SiteText = {
  nav: { system: "The system", assessment: "Data assessment" },
  stage: {
    aria: "3D model of the system: your existing systems at the bottom, then connectors, the shared map, the AI agent and the approval screen, with approved actions written back to the ERP.",
    hint: "Drag to turn",
    labels: {
      erp: "ERP", excel: "Excel", accounting: "Accounting", line: "LINE OA", pos: "POS", email: "Email",
      customer: "Customer", order: "Sales order", product: "Item", stock: "Stock", supplier: "Supplier", purchase: "Purchase order", shipment: "Shipment", invoice: "Invoice",
      context: "Context", tools: "Tools", guardrails: "Guardrails", rules: "Your rules", log: "Decision log", model: "AI model",
      connectors: "Read only", writeback: "Written back to the ERP", learn: "Correction becomes a rule",
      L0: "Your systems", L1: "Connectors", L2: "Shared map", L3: "AI agent", L4: "Approval",
    },
    panel: {
      head: "PROPOSED ACTION · SAMPLE DATA", title: "Reorder brake pads BP-1042",
      rows: [["Stock covers", "6 days"], ["Supplier lead time", "10 days"], ["Open purchase orders", "None"], ["Proposed order", "220 pcs"]],
      approve: "APPROVE", edit: "EDIT", reject: "REJECT", done: "APPROVED · 180 PCS · DRAFT PO CREATED",
    },
  },
  contrast: {
    eyebrow: "ERP and AI", title: "Your ERP stores the records. We make them work together.",
    lead: "An ERP is a filing cabinet: sales, stock, purchasing and finance each have a drawer. We build the layer that reads across every drawer, spots what is about to go wrong, prepares the fix, and writes the approved action back. Your ERP stays the official record.",
    a: "A typical ERP project", b: "Guidance Innovations",
    rows: [
      ["You change your business to fit the software", "We fit the AI to how you already work"],
      ["Many months before the first result", "First workflow live in 2 to 6 weeks"],
      ["Records what happened", "Flags what's next and prepares the action"],
      ["Replaces the systems you have", "Works on top of them and writes back"],
      ["Settings are fixed at go-live and rarely revisited", "Your team's corrections become approved rules, every week"],
    ],
  },
  model: { pause: "Pause the model", play: "Play the model" },
  story: {
    eyebrow: "How the system works", title: "From a row in your ERP to a finished action.",
    lead: "Follow one reorder through the whole system, from the stock figure to the purchase order.",
    erp: "In ERP terms", example: "Example · sample data",
    steps: [
      { name: "Your systems", title: "Nothing is replaced.", body: "ERP, accounting, Excel, LINE, POS and email stay as they are. Your team keeps working in the tools they know.", erp: "Master data, documents and stock balances stay put. The ERP remains the official record.", trace: "Brake pads BP-1042: 38 on hand in the ERP. The supplier's 10-day lead time lives in Excel." },
      { name: "Connect", title: "We read only what one workflow needs.", body: "Each source gets its own connector and its own permissions. Every sync checks for missing keys, duplicates and impossible values.", erp: "API where there is one, a read-only database user where allowed, or a scheduled export.", trace: "Stock, sales and open purchase orders read at 06:00. No missing keys." },
      { name: "Map", title: "Separate tables become one business.", body: "Items, suppliers, orders, stock and customers are linked in one shared map, so the AI can see across the drawers. We build it once and reuse it for every later workflow.", erp: "Master data and documents become linked objects, with the keys you already use.", trace: "BP-1042 → one supplier → no open purchase order → 14 customer orders this week." },
      { name: "Agent", title: "The AI works inside clear limits.", body: "An agent is a model plus the software around it. That software picks what the model sees, which tools it may use and what it must never do.", erp: "The agent has its own user and its own authorisations. At first it can read and propose. It can't post.", trace: "Sells 6 a day, so 38 covers 6 days. Lead time is 10. Propose 220 pieces." },
      { name: "Approve", title: "A person makes the decision.", body: "The buyer sees the action, the numbers behind it and the reason. One tap to approve, edit or reject, on the web or in LINE.", erp: "An approval step with a named approver, an amount limit and a recorded reason.", trace: "The buyer changes 220 to 180. Reason: workshops close for Songkran." },
      { name: "Write back", title: "The result lands in your ERP.", body: "Approved actions go back into the system they belong to, so nobody types anything twice and nobody keeps two versions.", erp: "Through the API or an import file your ERP accepts, so its own checks still run. If it fails, it shows as “approved, not written”.", trace: "Draft purchase order for 180 pieces created. Name, time and reason logged." },
      { name: "Learn", title: "Every correction makes it better.", body: "When the same correction repeats, the system drafts a rule. A manager approves it, and it's tested against past decisions before it goes live.", erp: "Rules are versioned, with an owner, a date, examples and an expiry. Any rule can be switched off.", trace: "Same edit before three holidays. Suggested rule: order less before long holidays." },
    ],
    link: "See the details for ERP and IT teams",
  },
  assess: {
    eyebrow: "Start here", title: "See your business in your own data, before we build anything.",
    lead: "Send exports from the systems you already use. Our assessment tool, Guidance Nexus, checks them, finds how your departments connect and shows what the numbers say.",
    steps: [
      { t: "Connect your files", b: "We find how your departments link. A person approves every link." },
      { t: "What the numbers show", b: "Every number is calculated from your data, and you can open it to see how." },
      { t: "Where to act first", b: "Findings with the evidence, other explanations and an honest confidence level." },
      { t: "Your report", b: "The same numbers, an action plan, and the extra data that would confirm each finding." },
    ],
    honesty: "We tell you how sure we are. If a pattern is only a correlation, or the data is too old or too small, the report says so.",
    button: "Book an assessment with Guidance Innovations", more: "How the assessment works",
  },
  loop: {
    eyebrow: "The learning loop", title: "It gets better every week, and your team stays in charge.",
    lead: "The AI model doesn't change. What improves is what it knows about your business, and the rules your team has approved.",
    tag: "Example · duty check for an importer", item: "Steel bracket, origin Vietnam", from: "Duty 5%", to: "Duty 0%", reason: "ASEAN Form D attached",
    ask: "Same correction, 5 times. Save it as a rule?", rule: "If the origin is in ASEAN and a valid Form D is attached, apply the preferential rate.",
    yes: "Approve rule", saved: "Rule live · tested against past decisions first",
    steps: ["The AI suggests", "Your team corrects, with a reason", "A manager approves the rule"],
  },
  proof: {
    eyebrow: "Proof", title: "Measured in baht and hours.",
  },
  ways: { eyebrow: "Ways to run it", title: "Cloud, in your office, or both.", lead: "Our tools already work with Claude, OpenAI, Gemini, DeepSeek, Qwen and others, or with a model running in your office. You can start in the cloud and move later without a rebuild.", link: "See where your data goes" },
  workflow: { eyebrow: "One workflow, end to end", title: "What the AI does, and who decides.", labels: { trigger: "It starts when", reads: "The AI reads", prepares: "The AI prepares", approves: "Who approves", writes: "Written back to", metric: "What we measure" } },
  workflows: {
    factories: { trigger: "A supplier delivery slips and a line will run short", reads: "Open purchase orders, stock, the production plan", prepares: "A message to the supplier and a revised plan", approves: "The purchasing manager", writes: "The expected date on the purchase order", metric: "Line stops caused by missing materials" },
    logistics: { trigger: "A trip falls behind its delivery window", reads: "GPS, dispatch, customer orders", prepares: "A new stop order and a LINE update for the customer", approves: "The dispatcher", writes: "Trip status, and the customer's LINE chat", metric: "On-time rate and complaint calls" },
    hotels: { trigger: "A guest sends a message, day or night", reads: "Bookings, house rules, past answers", prepares: "A reply in the guest's language, or a hand-over", approves: "The front desk, for anything unusual", writes: "A request in the hotel's task list", metric: "Reply time and front-desk hours" },
    travel: { trigger: "An inquiry arrives by LINE, WeChat or email", reads: "Rate sheets, seasons, availability notes", prepares: "A complete quote, ready to send", approves: "The sales person", writes: "The quote and lead in your sales list", metric: "Time from inquiry to quote" },
    restaurants: { trigger: "The branches close for the night", reads: "POS, purchasing, waste, recipes", prepares: "One thing to fix today for each branch manager", approves: "The area manager", writes: "A task for each branch", metric: "Food cost and waste" },
    importers: { trigger: "A shipment is booked", reads: "Item master, supplier, certificates, past entries", prepares: "The customs code, the duty estimate and the paperwork", approves: "Your customs officer or broker", writes: "The code and certificate status on the item record", metric: "Hours per shipment and duty overpaid" },
  },
  system: {
    eyebrow: "For ERP and IT teams", title: "Built on top of your ERP, not instead of it.",
    lead: "If you run an ERP, you already know most of this. Here is each part in the terms you use every day.",
    explore: "Pick a layer, or drag to turn the model",
    map: {
      eyebrow: "Same ideas, new layer", title: "What you know, and what it becomes.", lead: "Nothing here asks you to change how your ERP is set up.",
      a: "In your ERP", b: "In our layer",
      rows: [
        ["Master data: items, customers, suppliers", "Objects in one shared map, with the keys you already use"],
        ["Sales orders, purchase orders, invoices", "Linked documents, followed from order to payment across every system"],
        ["Reorder points and planning runs", "Kept. The agent also weighs lead times, holidays and past corrections, and explains why"],
        ["Approval workflow", "Approve, edit or reject, with a named person and a reason"],
        ["Posting a document", "Write-back through an interface your ERP accepts, so its own checks still run"],
        ["Users and authorisations", "The agent has its own user, with separate rights to read and to write"],
        ["Change log", "A decision log: what was suggested, which data was used, who decided and why"],
      ],
    },
    io: {
      eyebrow: "Data in, actions out", title: "How we read, and how we write.", read: "Reading", write: "Writing back",
      reads: [
        { t: "API", b: "The first choice wherever your ERP or its vendor offers one." },
        { t: "Read-only database user", b: "Where allowed. It can look, and it can't change a row." },
        { t: "Scheduled export", b: "CSV or Excel on a timetable. It works with almost any system." },
      ],
      writes: [
        { t: "API", b: "Creates the document as a draft, under the agent's own user." },
        { t: "Import file", b: "In the format your ERP already accepts." },
        { t: "A task for a person", b: "Where there's no safe way to write, someone enters it with everything prepared." },
      ],
      fail: "If a write-back fails, the action stays “approved, not written” and goes to the top of the daily summary. Nothing disappears quietly.",
    },
    split: {
      eyebrow: "Clear boundaries", title: "What stays, and what we add.", stays: "Stays in your ERP", adds: "Our layer adds",
      staysItems: ["The official record of every transaction", "Stock balances and valuation", "Accounting entries, tax and invoicing", "Your users, roles and period closing"],
      addsItems: ["One map across ERP, Excel, LINE and accounting", "Early warnings that come with a prepared action", "Approval with the reason recorded", "Rules that improve from your team's corrections"],
    },
    ladder: {
      eyebrow: "Earned trust", title: "Automation is earned, one action at a time.", lead: "Each type of action moves up only when the numbers and the owner agree. If corrections rise, it moves back down.",
      steps: [
        { t: "Shadow", b: "The AI suggests silently. We compare it with what your staff did.", up: "Typical target: 90% match for 2 weeks" },
        { t: "Approve", b: "Every action needs one tap from a named person.", up: "Typical target: 95% approved unedited for 2 to 4 weeks" },
        { t: "Automatic, with review", b: "Low-risk actions run on their own, and a daily list shows what was done. Payments never do.", up: "More corrections? Back to Approve" },
      ],
    },
    log: {
      eyebrow: "Audit trail", title: "Every decision can be explained later.", lead: "This is the record kept for each action, whether a person approved it, changed it or said no.", tag: "Decision log · sample record",
      rows: [["decision", "D-0042 · reorder"], ["item", "BP-1042 brake pads"], ["data used", "stock, sales 90 days, supplier lead time"], ["suggested", "220 pcs"], ["final", "180 pcs"], ["decided by", "Buyer · edited"], ["reason", "Workshops close for Songkran"], ["written back", "Draft PO · 10:42"]],
    },
    faq: {
      eyebrow: "Questions from ERP teams", title: "What your IT team will ask.",
      items: [
        { q: "Our ERP already has reorder alerts. Why add this?", a: "If they work and people use them, keep them, and we'll start somewhere else. Often the levels were set once and never updated, or the reason to act sits outside the ERP: a supplier's message, a holiday, a sheet in Excel. That gap is where we work." },
        { q: "Do you write directly into our database?", a: "No. We write through an API or an import file your ERP accepts, so its own validation, numbering and permissions still apply. If there's no safe way in, a person enters a prepared task." },
        { q: "Which ERPs can you work with?", a: "Any system that offers an API, a read-only database user or an export. SAP Business One, Odoo and Express are common in Thailand. We confirm the exact route for yours before we agree the scope." },
        { q: "What if the AI is wrong?", a: "At first nothing is written without a person's approval. Wrong suggestions are corrected with a reason, and the correction is used to improve the rules." },
        { q: "Does this need a data warehouse or a clean-up project first?", a: "No. We connect only what the first workflow needs, usually 5 to 10 kinds of records, and fix the data problems that affect that workflow." },
        { q: "What do we keep if we stop working together?", a: "Your ERP and its data are untouched. You also keep the map documentation, the rules, the decision log and the admin guide." },
      ],
    },
  },
  assessPage: {
    eyebrow: "Data assessment", title: "See how your business really runs.",
    lead: "Before we build anything, we read exports from the systems you already use and show you what they say, how sure we are, and where to act first.",
    send: {
      eyebrow: "What to send", title: "Exports you can make today.", items: ["Sales and orders", "Stock and items", "Purchasing and suppliers", "Invoices and payments", "Returns or complaints", "Deliveries"],
      note: "CSV or Excel, straight from your ERP, POS or accounting system. You don't need all of them. We agree the list on the first call.",
    },
    how: { eyebrow: "How it works", title: "Four steps. A person checks each one." },
    ai: {
      eyebrow: "What AI sees", title: "AI sees the shape of your data, never the rows.", lead: "The numbers are calculated by the software, not by AI. AI helps to read column names and draft findings, and it never calculates or changes a number.",
      seesT: "Sent, only with permission", sees: ["Dataset and column names", "Types, date ranges and fill rates", "Masked patterns, such as AAA-99999", "Checked totals, to draft findings"],
      neverT: "Never sent", never: ["Your rows", "Your files", "Your company name", "Our notes"],
      foot: "Every request is shown before it's sent, then logged. The assessment can also run with no AI at all.",
    },
    next: {
      eyebrow: "What happens next", title: "From report to working prototype.",
      steps: [
        { t: "We walk you through the report", b: "What we found, what we can't tell yet, and which action to take first." },
        { t: "A 1 to 2 day bootcamp", b: "We build a working prototype of that action, on your data, with your team." },
        { t: "A scoped proposal", b: "The scope and timeline for your first workflow. If AI isn't the right fix, we'll say so." },
      ],
    },
    data: { eyebrow: "Your files", text: "Your exports are kept and analysed on our own machine. Before you send anything, we agree in writing how long we keep the files and when they are deleted." },
  },
  work: {
    boot: {
      eyebrow: "Mini bootcamp", title: "One or two days. A working prototype.", lead: "After the assessment, we take the top opportunity and build it with your team, on your own data.",
      items: [
        { t: "Morning", b: "AI basics in plain language, a walk through your report, and a map of the chosen workflow." },
        { t: "Afternoon", b: "We build a working prototype on your export while you watch." },
        { t: "You leave with", b: "A prototype, a one-page plan and an honest answer: go ahead, or not yet." },
      ],
    },
  },
  leaders: {
    title: "Fewer things to chase. One list of decisions.",
    items: [
      { t: "Decisions, not charts", b: "Each morning you see what needs your yes or no, with the action already prepared." },
      { t: "Work that finishes itself", b: "Reminders, reorders and quotes move forward once your team approves them." },
      { t: "Proof every month", b: "A short report in baht and hours, compared with the numbers we wrote down before we started." },
    ],
    addon: "Add-on",
  },
  team: {
    lead: "Reed leads your project from the first call. Each specialist owns one part of it.",
    does: [
      "Leads your project. Comes into your operation, learns how it really runs, then designs and builds the system with you.",
      "Builds the connections to your ERP and databases, so approved results land in the right place.",
      "Explains our work in plain language, so you know what you're getting.",
      "Designs the approval screens your team uses, so each decision is clear and quick.",
    ],
    check: {
      eyebrow: "Check us", title: "Don't take our word for it.",
      items: [
        { t: "Check the certificates", b: "Each one opens on the issuer's own website." },
        { t: "Talk to the engineer", b: "Your first call is with the person who will build your system." },
        { t: "See it on your own data", b: "Start with a data assessment. You read the report before anything is built." },
        { t: "Get it in writing", b: "Every project has a data processing agreement, and you own what we build." },
      ],
    },
  },
  caseSteps: {
    approve: "A named person approves each action until it has earned trust.",
    expand: "The connections, the map and the approval screen are reused for the next workflow, so it takes less time and costs less.",
    expandArtifact: "Second workflow on the same map",
  },
};

const dict: Record<string, SiteText> = { en, th: thSite, "zh-Hans": zhHansSite, "zh-Hant": zhHantSite, ms: msSite, vi: viSite };
export const siteContent = (lang: string): SiteText => dict[lang] ?? en;
