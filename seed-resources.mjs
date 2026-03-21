/**
 * Seed script to pre-populate the resources table with 12 sample artifacts.
 * Run: node seed-resources.mjs
 *
 * These are written in Mrinal Chakraborty's voice — personal, opinionated,
 * grounded in real experience. No corporate jargon.
 */

import "dotenv/config";
import mysql from "mysql2/promise";

const DATABASE_URL = process.env.DATABASE_URL;
if (!DATABASE_URL) {
  console.error("DATABASE_URL not set");
  process.exit(1);
}

function slugify(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .substring(0, 200);
}

const now = new Date();

const articles = [
  // ===== WHITEPAPERS (3) =====
  {
    title: "Micro AI Factories: Why MSMEs Don't Need a Data Centre to Win at AI",
    slug: "micro-ai-factories-msmes-dont-need-data-centre",
    description: "A practical framework for building lightweight, sovereign AI capabilities inside small businesses — without the enterprise price tag.",
    category: "whitepaper",
    contentType: "writeup",
    status: "published",
    author: "Mrinal Chakraborty",
    tags: "sovereign-ai, msme, micro-ai-factory, infrastructure, affordable-ai",
    content: `Nobody told the neighbourhood kirana store owner that he needs a $2M GPU cluster to figure out which products fly off the shelf on Tuesdays. Yet that's exactly what the AI industry keeps implying — that you need massive infrastructure before you can even start thinking about intelligence.

I've spent the better part of two decades watching this pattern repeat. First it was "big data" — you needed a Hadoop cluster before you could ask a question. Then it was "cloud-first" — you needed to migrate everything before you could experiment. Now it's "foundation models" — you apparently need billions of parameters before you can do anything useful. Each wave, the same gatekeeping dressed in new jargon.

Here's what I've actually seen work on the ground, across 50+ PoCs we've delivered at Kritrim-ai. A garment exporter in Tiruppur doesn't need GPT-4 to predict which designs will sell next season. He needs a fine-tuned model running on a $200/month cloud instance, trained on his own order history. A pharma distributor in Nagpur doesn't need computer vision at scale — she needs a single camera pointed at her warehouse shelf, running a model that cost $3,000 to build. These are what I call Micro AI Factories. Small, purpose-built, sovereign. They run on your data, inside your cost envelope, and they answer your questions — not some generic benchmark.

The India budget allocated $7.5B for AI this year — a 206% jump. That's a national pivot, not incremental growth. But the real transformation won't come from a handful of large enterprises deploying AI at scale. It'll come from ten thousand MSMEs each deploying one focused AI capability that makes their specific business 15% more efficient. That's the multiplier effect nobody's talking about.

At Kritrim-ai, we build these Micro AI Factories. Average cost of a PoC? Under $10,000. Average time to first insight? Six weeks. We're not selling you a platform or a subscription. We're building you a tool that works, handing you the keys, and stepping back. If your business runs on tight margins and real decisions, that's exactly where we operate. Reach out — let's figure out what your first Micro AI Factory should do.`
  },
  {
    title: "The $9,400 Question: What an AI Pilot Actually Costs (And What It Shouldn't)",
    slug: "the-9400-question-what-ai-pilot-actually-costs",
    description: "Breaking down the real economics of AI experimentation for small businesses, based on 50+ delivered PoCs.",
    category: "whitepaper",
    contentType: "writeup",
    status: "published",
    author: "Mrinal Chakraborty",
    tags: "ai-economics, poc, mvp, pricing, msme, experimentation-currency",
    content: `I keep a spreadsheet. Every PoC we deliver at Kritrim-ai, I log the final cost. The median across 50+ projects sits at $9,402. Not because we price-engineered it there — it just keeps landing in that zone. And every time I share that number with a founder or an MSME owner, the reaction is the same: "That's it?"

The AI consulting industry has done a spectacular job of making everything sound expensive. "Discovery phase" — $30K. "Data readiness assessment" — $50K. "Model selection and architecture" — another $40K. By the time you've finished the PowerPoint, you've burned through more cash than most MSMEs spend on technology in a year. I've sat in those rooms. I've written some of those proposals, earlier in my career. And I can tell you — 70% of that cost is process overhead, not engineering value.

Here's what actually costs money in an AI pilot: getting the data into a usable shape (usually 40% of the effort), building and validating the model (30%), and making it work inside your existing workflow (30%). That's it. No "AI strategy roadmap" needed. No six-month "transformation journey." You have a business problem. We figure out if AI can solve it. If yes, we build the thing. If no, we tell you honestly and save you the money. I've turned away projects where the answer was clearly "just hire one more person" — because that was the right call, not the profitable one.

The concept I keep coming back to is experimentation currency. Every business has a finite budget for trying new things. If you blow it all on one overengineered AI initiative that takes 18 months, you've learned one thing. If you run four focused pilots at $9K each, you've learned four things — and at least one of them will stick. The math isn't complicated. The industry just doesn't want you to do it.

Kritrim-ai exists because I got tired of watching small businesses get priced out of the AI conversation. We work with MSMEs, research labs, and startups — teams where every dollar has to justify itself. If you've been told AI is "too expensive for your scale," I'd love to show you what $9,400 and six weeks can actually produce. The first conversation is free. The spreadsheet doesn't lie.`
  },
  {
    title: "Sovereign AI for the Rest of Us: Building Intelligence You Actually Own",
    slug: "sovereign-ai-for-the-rest-of-us",
    description: "Why data sovereignty isn't just a government concern — and how small businesses can build AI they control.",
    category: "whitepaper",
    contentType: "writeup",
    status: "published",
    author: "Mrinal Chakraborty",
    tags: "sovereign-ai, data-ownership, msme, privacy, india-ai",
    content: `Last month, a textile manufacturer in Surat asked me a question that stopped me cold: "If I use your AI to predict my fabric demand, who owns the patterns it learns?" He wasn't a tech person. He'd never heard of model weights or training data. But he understood, instinctively, that his 30 years of order data was valuable — and he wasn't about to hand it to a cloud platform that might sell insights to his competitors.

That conversation is happening more often now, and it should be. The dominant AI narrative pushes everything toward centralised platforms — send your data to our API, use our model, pay per token. It works beautifully for the platform. It works less beautifully for the business whose competitive advantage lives in its data. When a spice exporter's pricing patterns, a machine shop's defect rates, or a clinic's patient flow data goes into someone else's model, the value extraction runs in one direction. The business gets a prediction. The platform gets the pattern.

Sovereign AI doesn't mean building your own ChatGPT. It means making deliberate choices about where your data lives, what models touch it, and who benefits from the intelligence it generates. For most MSMEs, this looks like a locally-hosted model trained on proprietary data, running on infrastructure you control (or at minimum, infrastructure where the data doesn't leave your jurisdiction). India's $7.5B AI budget push is partly about this — building national AI capability that isn't dependent on foreign model providers. But sovereignty starts at the business level, not the national level.

In practice, we've built sovereign AI setups for under $15,000 — a fine-tuned model, deployed on Indian cloud infrastructure, trained exclusively on the client's data, with no external API dependencies. The model belongs to the client. The training data never leaves their environment. The inference runs on their terms. It's not as flashy as "powered by GPT-4" in your marketing deck. But it's yours. Completely.

At Kritrim-ai, sovereignty isn't a premium feature — it's the default. Every PoC we deliver, the client owns the model, the data pipeline, and the deployment. We document everything so your internal team can maintain it. Because the whole point of affordable AI is that it should make you more independent, not more dependent. If that resonates with how you think about your business, let's talk.`
  },

  // ===== CASE STUDIES (3) =====
  {
    title: "How a 12-Person Pharma Distributor Cut Stockouts by 34% with a $7,800 AI Pilot",
    slug: "pharma-distributor-cut-stockouts-34-percent",
    description: "A real-world case of demand forecasting for a small pharmaceutical distribution business — no enterprise tools, no six-month timeline.",
    category: "case_study",
    contentType: "writeup",
    status: "published",
    author: "Mrinal Chakraborty",
    tags: "case-study, pharma, demand-forecasting, msme, stockouts",
    content: `The owner called me on a Saturday. Not because it was urgent in the startup sense — nobody's server was down. It was urgent in the MSME sense: he'd just lost a hospital contract because he couldn't fulfil an order for a common antibiotic. Third time that quarter. His words: "I have 2,000 SKUs and one guy with an Excel sheet trying to predict what 40 hospitals will need next week."

That's the reality for most small distributors. They're not running SAP. They don't have a "supply chain team." They have one person, a spreadsheet, and gut instinct built over years. The gut instinct is actually quite good — but it doesn't scale to 2,000 SKUs across seasonal demand patterns, regulatory changes, and hospital procurement cycles that shift without warning.

We built a demand forecasting model in five weeks. The data source was embarrassingly simple: three years of invoices exported from Tally. No API integration, no data warehouse, no ETL pipeline. We cleaned the CSV, engineered features around seasonality and hospital ordering patterns, and trained a gradient boosting model. Total compute cost for training: $12. The model runs weekly on a scheduled job, outputs a reorder list, and sends it to the owner's WhatsApp. That last part — the WhatsApp delivery — took almost as long to build as the model itself, because that's where the owner actually lives.

Six months in, stockouts dropped 34%. Not because the model is perfect — it misses edge cases, and the owner still overrides it for products he knows better. But for the other 1,800 SKUs he doesn't have time to think about? The model handles it. The hospital contract came back. The owner hired a second warehouse person with the margin he recovered.

This is what a $7,800 AI pilot looks like. No dashboards nobody opens. No "insights platform" gathering dust. A model that sends a WhatsApp message every Monday morning with what to reorder. If your business runs on inventory decisions and you're tired of guessing, Kritrim-ai builds exactly this kind of thing. We start with your data, not our assumptions.`
  },
  {
    title: "Vision AI on the Shop Floor: Catching Defects a QC Team of Three Was Missing",
    slug: "vision-ai-shop-floor-catching-defects",
    description: "How a small auto-parts manufacturer deployed camera-based inspection for under $11,000 — and what surprised us about the results.",
    category: "case_study",
    contentType: "writeup",
    status: "published",
    author: "Mrinal Chakraborty",
    tags: "case-study, vision-ai, manufacturing, quality-control, defect-detection",
    content: `The QC manager didn't believe us. "My team catches everything," he said, arms crossed, standing next to the inspection line. He'd been doing this for 14 years. His three-person team inspected 800 brake caliper housings a day, and their rejection rate was 2.1%. Industry average for similar parts is around 3%. He was proud of that number, and he should have been.

We weren't there to replace his team. The plant owner had a different problem: customer returns. Despite the 2.1% internal rejection rate, about 0.8% of shipped parts were coming back with surface defects — hairline cracks and porosity marks that visual inspection under fluorescent lighting simply couldn't catch consistently. Each return cost roughly $45 in logistics, replacement, and relationship damage. Across 200,000 units a year, that's $72,000 in annual return costs. The AI pilot cost $10,800.

The setup was deliberately minimal. One industrial camera ($600), mounted above the conveyor at the final inspection station. A compact inference server ($1,200) running a YOLOv8 model we fine-tuned on 3,000 labelled images of good and defective parts. The QC team helped us label the training data — which turned out to be the most valuable part of the project, because it forced everyone to agree on what "defective" actually meant. Turns out, the three inspectors had slightly different thresholds. The model unified that.

After eight weeks of parallel running (camera flags defects, humans still make the final call), the combined human+AI rejection rate went to 3.4%. Customer returns dropped to 0.2%. The QC manager — the skeptic — became the model's biggest advocate. His exact words: "It catches the ones I'd catch if I had better eyes and wasn't tired at 4 PM." That's the honest truth about vision AI on the shop floor. It doesn't replace experienced people. It gives them superhuman consistency.

Kritrim-ai builds these vision inspection systems for manufacturers who can't afford a $200K enterprise solution but can't afford to keep shipping defective parts either. One camera, one model, trained on your parts. If you're losing money on returns and your QC team is already doing their best, let's see what a second pair of eyes — tireless ones — can do for your line.`
  },
  {
    title: "From 6 Hours to 40 Minutes: Automating Invoice Processing for a Logistics MSME",
    slug: "automating-invoice-processing-logistics-msme",
    description: "An agentic automation case where we replaced manual data entry across three systems — without touching the existing software.",
    category: "case_study",
    contentType: "writeup",
    status: "published",
    author: "Mrinal Chakraborty",
    tags: "case-study, automation, invoice-processing, logistics, agentic-ai",
    content: `The operations head showed me her daily routine. Every morning, she'd open emails from 15-20 transporters, download PDF invoices, manually key freight charges into Tally, cross-reference them against delivery receipts in a shared Google Sheet, flag discrepancies, and update a tracking spreadsheet for the accounts team. Six hours. Every single day. She'd been doing this for three years and had developed a genuinely impressive system of colour-coded tabs and keyboard shortcuts. But it was still six hours of copy-paste across three systems.

The obvious enterprise answer is "implement an ERP." The realistic MSME answer is "we can't afford to stop operations for six months while someone configures SAP." This logistics company had 35 employees, ran on Tally + Google Workspace + email, and needed those systems to keep working exactly as they were. Any solution that required "migrating to a new platform" was dead on arrival.

So we built an agentic workflow. An AI agent monitors the inbox, extracts structured data from PDF invoices (vendor, amount, date, delivery reference), cross-matches against the Google Sheet, flags mismatches, and pushes clean entries into Tally via its import function. No API integration with Tally — we literally generate the import file format that Tally already accepts. The agent runs every morning at 6 AM, and by the time the operations head arrives at 9, there's a summary on her phone: 18 invoices processed, 2 flagged for manual review, here are the discrepancies.

The 40-minute figure in the title is real — that's how long she now spends on what used to take six hours. Most of that time is reviewing the flagged items, which are genuinely ambiguous cases the agent correctly escalates. The accuracy on clean invoices is 96%. We built this in four weeks for $8,500. The operations head cried when we showed her the first automated run. Not dramatically — just quietly, at her desk. Three years of repetitive work, and suddenly it was handled.

This is what agentic AI looks like for real businesses. Not a chatbot answering FAQs. Not a copilot suggesting code. An agent that does the boring, error-prone, soul-crushing work that nobody should spend six hours a day on. Kritrim-ai builds these workflows. We don't ask you to change your tools. We work with what you have. If someone on your team is spending hours on data entry between systems, that's exactly the problem we solve.`
  },

  // ===== GUIDES (3) =====
  {
    title: "Your First AI Pilot in 6 Weeks: A No-Nonsense Playbook for MSME Owners",
    slug: "first-ai-pilot-6-weeks-playbook-msme",
    description: "A step-by-step guide for business owners who want to try AI without the consulting theatre.",
    category: "guide",
    contentType: "writeup",
    status: "published",
    author: "Mrinal Chakraborty",
    tags: "guide, ai-pilot, msme, getting-started, playbook, experimentation",
    content: `I'm going to save you $30,000 and three months. That's what a typical "AI readiness assessment" costs from a mid-tier consulting firm. They'll interview your team, audit your data, produce a 60-page deck, and conclude with "you need better data governance before you can start." You already knew that. Everyone's data is messy. The question is whether it's messy enough to be useless, or messy enough to be normal.

Here's the playbook we use at Kritrim-ai, stripped of all the consulting theatre. Week 1: Pick one business problem where you currently make decisions based on gut feel or outdated information. Not "transform our business with AI" — one specific decision. "Which products should I restock this week?" or "Which customer invoices are likely to be paid late?" or "Are these parts defective?" One question. Week 2: Gather the data you already have. This is usually invoices, order history, customer records, images, or sensor logs. It lives in Excel, Tally, Google Sheets, or a folder on someone's desktop. Don't clean it yet. Just collect it.

Week 3-4: This is where the actual AI work happens. A competent team (and I mean two people, not twenty) can clean your data, build a baseline model, and show you initial results in two weeks. If someone tells you this takes three months, they're either padding the timeline or they don't know what they're doing. The first model won't be perfect. It'll be 70-80% accurate. That's fine. The point is to see if AI can even answer your question with the data you have. If yes, you iterate. If no, you've spent two weeks and learned something valuable.

Week 5-6: Integration. This is where most pilots die — not because the model doesn't work, but because nobody figured out how to put it into the daily workflow. The model needs to deliver its output where your team already works. That might be a WhatsApp message, an email summary, a row in a Google Sheet, or a simple dashboard. If the output requires someone to log into a new system, open a new tab, or learn a new tool, adoption will be zero. I've seen brilliant models gather dust because the output was a "dashboard" that nobody had time to check.

That's it. Six weeks, one problem, one model, one delivery channel. At Kritrim-ai, we've run this playbook 50+ times. The average cost lands around $9,400. Some are less, some are more — depends on data complexity. But the structure is always the same: pick a question, find the data, build the model, deliver the answer where people actually work. If you've been circling the AI conversation for months without starting, stop circling. Pick one question. We'll help you answer it.`
  },
  {
    title: "How to Evaluate an AI Vendor When You're Not Technical (And Shouldn't Have to Be)",
    slug: "evaluate-ai-vendor-not-technical",
    description: "Practical red flags and green flags for MSME owners shopping for AI partners — from someone who's been on both sides.",
    category: "guide",
    contentType: "writeup",
    status: "published",
    author: "Mrinal Chakraborty",
    tags: "guide, vendor-evaluation, msme, ai-partner, due-diligence",
    content: `A furniture manufacturer in Pune told me he'd been pitched by four AI companies in two months. Each one promised "transformational outcomes." Each one used words he didn't understand. Each one quoted between $40,000 and $150,000. He asked me: "How do I know who's real?" Fair question. I've been on both sides of that table — selling AI services at large firms, and now building AI for small businesses. Here's what I wish someone had told him before those meetings.

Red flag number one: they start with technology, not your problem. If the first slide is about "our proprietary platform" or "our fine-tuned LLM," walk out. A good AI partner starts by understanding your business — what decisions you make, what data you have, what's costing you money. The technology choice comes after the problem is clear, not before. Red flag number two: they can't give you a rough cost estimate in the first meeting. AI projects have uncertainty, yes. But an experienced team can look at your problem and say "this is a $8-15K project" or "this is a $50-80K project" within the first conversation. If they need a $20K "discovery phase" before they can even estimate, they're either inexperienced or padding.

Red flag number three: they want a 12-month contract. No AI pilot should take 12 months. If it does, it's not a pilot — it's a programme, and you should be paying programme prices only after the pilot proves value. Green flag: they show you similar work. Not a generic case study with anonymised everything — actual examples of problems similar to yours, with specific numbers. "We reduced stockouts by 34% for a pharma distributor" is a green flag. "We delivered transformational AI solutions across industries" is a red flag wrapped in a green flag's clothing.

The most important question you can ask any AI vendor: "What happens if it doesn't work?" A honest partner will say "we'll tell you in week 3 if the data isn't sufficient, and you'll have spent $3,000 instead of $30,000." A dishonest one will never acknowledge the possibility of failure. AI isn't magic. Some problems aren't solvable with the available data. Some are solvable but not worth the investment. A good partner helps you figure that out quickly and cheaply.

At Kritrim-ai, we lose deals because of this honesty. I've told prospects "you don't need AI for this — hire a part-time analyst" and watched them go to a competitor who promised them the moon. Some of them come back six months later, having spent $60K on a "platform" they don't use. We'd rather be the partner you trust than the vendor you regret. If you're evaluating AI options and want a straight conversation, no pitch deck required — just reach out.`
  },
  {
    title: "Data Readiness for AI: What You Actually Need (Spoiler: Less Than You Think)",
    slug: "data-readiness-for-ai-less-than-you-think",
    description: "Debunking the myth that you need 'perfect data' before starting an AI project — with real examples of what 'good enough' looks like.",
    category: "guide",
    contentType: "writeup",
    status: "published",
    author: "Mrinal Chakraborty",
    tags: "guide, data-readiness, data-quality, msme, getting-started, practical-ai",
    content: `"Our data isn't ready for AI." I hear this sentence at least twice a week. It's become the default excuse for not starting, and the AI industry is partly to blame. We've created this mythology that you need pristine, labelled, warehoused data before an AI model can do anything useful. It's like saying you need a professional kitchen before you can cook dinner.

Let me tell you what "data ready" actually looked like in our last ten projects. A garment exporter had three years of orders in Tally — exported as a CSV with inconsistent column names and about 8% missing values. Ready enough. A pathology lab had 15,000 test reports in PDF format, no structured database, just files in folders named by month. Ready enough. A machine shop had defect photos taken on the floor supervisor's phone, stored in a WhatsApp group. Seriously. Ready enough. In each case, the data cleaning took 3-5 days, not 3-5 months. The key insight: you don't need all your data to be perfect. You need enough of it to be usable for one specific question.

The "data readiness" consulting industry exists because it's profitable, not because it's necessary. A $50K data governance project makes sense for a bank with 200 systems and regulatory requirements. It makes zero sense for an MSME with Tally, Google Sheets, and a shared drive. Your data is already "ready" if you can answer yes to three questions: Do you have at least 6 months of historical records for the thing you want to predict? Can you export it as a file (CSV, Excel, PDF, images)? Is there a human who currently makes the decision you want AI to help with? If yes to all three, you're ready. The rest is engineering, and that's our job.

The real data problem for MSMEs isn't quality — it's confidence. Business owners have been told so many times that their data is "not good enough" that they believe it. Meanwhile, their competitor who didn't attend that webinar just exported their Tally data, handed it to someone who knows what they're doing, and got a working demand forecast in four weeks. The gap between "ready" and "not ready" is much smaller than the industry wants you to believe.

Kritrim-ai starts every engagement with a free data assessment. Not a 60-page report — a 30-minute call where we look at what you have and tell you honestly whether it's enough for what you want to do. Nine times out of ten, it is. The tenth time, we tell you what to start collecting and check back in three months. No charge for honesty. If you've been sitting on the sidelines because someone told you your data isn't ready, let's have that conversation. You might be closer than you think.`
  },

  // ===== BLOG POSTS (3) =====
  {
    title: "India Isn't the World's Back Office Anymore. It's the Inference Engine.",
    slug: "india-isnt-back-office-its-inference-engine",
    description: "Why 2026 marks the year India stops outsourcing intelligence and starts exporting it.",
    category: "blog_post",
    contentType: "writeup",
    status: "published",
    author: "Mrinal Chakraborty",
    tags: "india-ai, sovereign-ai, gcc, hyderabad, inference-engine, opinion",
    content: `I've been in this industry long enough to remember when "India IT" meant maintaining someone else's COBOL code at 2 AM. Then it meant building someone else's Java applications. Then it meant running someone else's cloud infrastructure. Always someone else's. Always the execution layer, never the decision layer. That's changing, and if you're not paying attention, you're going to miss the most significant shift in Indian technology in 30 years.

The numbers tell part of the story. India's AI budget hit $7.5 billion this year — a 206% increase. GCCs in Hyderabad alone are adding tens of thousands of AI-focused roles. But numbers are just numbers. What's actually happening on the ground is more interesting. I'm seeing GCCs in Hyderabad that used to be "offshore development centres" now running their company's global AI strategy. Not implementing it — defining it. The decision-making is moving here, not just the coding. When a Fortune 500's AI roadmap is being designed in Gachibowli, not Palo Alto, something fundamental has shifted.

For MSMEs, this shift creates an unusual window. The talent that used to be locked inside large enterprises and GCCs is becoming accessible. Engineers who've built AI systems for global banks are now freelancing, consulting, or joining smaller firms. The cost of AI expertise in India is a fraction of what it is in the US or Europe, but the quality is world-class. I've built teams where a single engineer in Hyderabad delivers what a three-person team in San Francisco would — not because they work harder, but because they've been solving these problems at scale for years.

The risk is that MSMEs miss this window. The talent is available now. The infrastructure costs are at historic lows. The government is actively subsidising AI adoption. But windows close. In five years, these AI engineers will be absorbed into the next wave of GCC expansion, costs will normalise, and the opportunity to build AI capability cheaply will have passed. The MSMEs that start now — even with a single $9K pilot — will have a structural advantage over those that wait.

At Kritrim-ai, we're building from Hyderabad because this is where the talent, the energy, and the opportunity converge. We work with MSMEs who understand that AI isn't a luxury — it's the next layer of business infrastructure, like electricity or internet. If you're an MSME owner reading this and thinking "maybe next year," I'd gently push back. The inference engine is running. The question is whether your business is connected to it.`
  },
  {
    title: "Stop Calling It 'Digital Transformation.' Call It What It Is: Survival.",
    slug: "stop-calling-it-digital-transformation",
    description: "A frank take on why the language around AI adoption needs to change — especially for businesses operating on thin margins.",
    category: "blog_post",
    contentType: "writeup",
    status: "published",
    author: "Mrinal Chakraborty",
    tags: "opinion, digital-transformation, msme, ai-adoption, survival, business",
    content: `I was at a conference last month where a speaker used the phrase "digital transformation journey" eleven times in a 20-minute talk. I counted. Each time, the audience of MSME owners nodded politely, the way you nod when someone explains something you've heard a hundred times but never seen work in practice. "Digital transformation" has become the "thoughts and prayers" of the business world — well-intentioned, universally offered, practically useless.

Here's what's actually happening to businesses that don't adopt AI in the next 2-3 years. Their competitors — the ones who automated invoice processing, or deployed demand forecasting, or added vision-based quality checks — will operate at 15-25% lower costs. Not because AI is magic, but because it eliminates the specific inefficiencies that eat margins. When your competitor can fulfil orders 20% faster because their inventory prediction is better, your customer doesn't care about your "transformation journey." They care about who delivers on time. This isn't transformation. It's survival arithmetic.

The language matters because it shapes urgency. "Transformation" sounds optional, aspirational, something you do when you have spare budget and a quiet quarter. "Survival" sounds like what it is — a response to a competitive environment that's changing whether you participate or not. I've watched three businesses in our network lose major contracts in the past year to competitors who deployed simple AI tools. Not sophisticated ones. A demand forecast here, an automated quality check there. Small advantages that compound into existential threats.

I'm not trying to scare anyone into buying AI services. I'm trying to reframe the conversation from "should we explore AI?" to "which specific problem should AI solve for us this quarter?" The first question leads to endless committee meetings. The second leads to a pilot project, results in six weeks, and a clear answer about whether AI works for your business. Most of the time, it does. Sometimes it doesn't. Either way, you know — and knowing is better than wondering while your competitor figures it out first.

Kritrim-ai works with businesses that have moved past the "should we" stage. If you're still there, that's okay — but the clock is ticking. We offer a free 30-minute consultation where we look at your business and identify the one AI pilot most likely to deliver measurable results. No "transformation roadmap." No 60-page deck. Just a straight answer about where to start. Because starting is the only transformation that matters.`
  },
  {
    title: "Why I Left Enterprise AI to Build for the Businesses Nobody Talks About",
    slug: "why-i-left-enterprise-ai-for-msmes",
    description: "A personal note on why Kritrim-ai exists, and what 20 years in the AI industry taught me about who actually needs this technology.",
    category: "blog_post",
    contentType: "writeup",
    status: "published",
    author: "Mrinal Chakraborty",
    tags: "personal, founder-story, msme, kritrim-ai, purpose, ai-democratisation",
    content: `Twenty years. That's how long I spent building AI for companies that could already afford it. Banks, telecom giants, pharmaceutical corporations, global retailers. The budgets were large, the problems were interesting, and the impact was... incremental. A 2% improvement in fraud detection for a bank processing $50 billion in transactions is worth a lot of money. But the bank was going to be fine either way. It had 200 data scientists, a $30M AI budget, and consultants from every firm you've heard of. My contribution was real, but it wasn't essential.

The moment that changed everything was a conversation with a guy who runs a small packaging business in Hyderabad. Fifteen employees. He was losing 12% of his raw material to cutting waste because his operators estimated dimensions by eye. I did the math in my head — a simple computer vision system could probably cut that waste in half. Cost to build: maybe $8,000. Annual savings: roughly $40,000. That's not a 2% improvement on an already-profitable operation. That's the difference between expanding and shutting down. And nobody was building it for him, because nobody in the AI industry was looking at businesses his size.

I started Kritrim-ai because the gap between "AI is transforming everything" and "AI is available to everyone" is enormous. The technology exists to solve real problems for small businesses. The talent exists — especially here in Hyderabad. The cost has come down to a point where a meaningful AI pilot costs less than a mid-range car. But the delivery model is broken. Enterprise consulting firms won't touch a $10K project. Freelancers don't have the domain expertise. And the "AI-as-a-service" platforms require technical sophistication that most MSME owners don't have and shouldn't need.

So we built something in between. A team that understands enterprise-grade AI (because we've built it for 20 years) but delivers it at MSME-grade pricing and timelines. No six-month discovery phases. No $50K minimum engagements. No platform subscriptions. You have a problem, we build a solution, you own it. Fifty-plus projects later, the model works. Not every project succeeds — I'd be lying if I said otherwise. But the ones that do create the kind of impact that enterprise AI never gave me: a business owner who can now compete, hire, grow, because a $9K investment unlocked something they couldn't do before.

If you're running a business with 5 to 500 people and you've wondered whether AI could help but never found someone who'd take your problem seriously at your budget — that's exactly why Kritrim-ai exists. I didn't start this to build another AI consultancy. I started it because the businesses that need AI the most are the ones getting it the least. Let's fix that, one pilot at a time.`
  },
];

async function seed() {
  const connection = await mysql.createConnection(DATABASE_URL);

  console.log("Connected to database. Seeding resources...\n");

  // Check if resources already exist
  const [existing] = await connection.execute("SELECT COUNT(*) as count FROM resources");
  const count = existing[0].count;
  if (count > 0) {
    console.log(`Database already has ${count} resources. Skipping seed to avoid duplicates.`);
    console.log("To re-seed, delete existing resources first: DELETE FROM resources;");
    await connection.end();
    return;
  }

  for (const article of articles) {
    const publishedAt = now.toISOString().slice(0, 19).replace("T", " ");
    const createdAt = publishedAt;

    await connection.execute(
      `INSERT INTO resources (slug, title, description, content, category, contentType, status, author, tags, viewCount, downloadCount, createdAt, updatedAt, publishedAt)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 0, ?, ?, ?)`,
      [
        article.slug,
        article.title,
        article.description,
        article.content,
        article.category,
        article.contentType,
        article.status,
        article.author,
        article.tags,
        createdAt,
        createdAt,
        publishedAt,
      ]
    );
    console.log(`  ✓ ${article.category.toUpperCase().padEnd(12)} | ${article.title}`);
  }

  console.log(`\nSeeded ${articles.length} resources successfully.`);
  await connection.end();
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
