"""Builds services.html from the content below. Run: python3 src/build_services.py

All copy lives here so the five chapters stay consistent. Visuals are drawn by
assets/services.js, keyed by each service id. No claims, clients or numbers are
invented: deliverables describe what we hand over, not results.
"""
import html
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
e = html.escape


def em(s):
    """*word* -> <em>word</em> (after escaping)."""
    out, on = [], False
    for part in e(s).split("*"):
        out.append(part)
        out.append("</em>" if on else "<em>")
        on = not on
    return "".join(out[:-1])


SERVICES = [
    dict(
        id="strategy", n="01", name="Brand Strategy", outcome="Know what you stand for.",
        problem_short="We can’t explain why someone should choose us.",
        head="Be the obvious choice, *for the right people.*",
        lede="A brand that knows what it stands for, how it is seen and why anyone should pick it. Written down, agreed on and used everywhere.",
        quotes=[
            "Ask three people on our team what we do and you’ll get three answers.",
            "Our website, our pitch deck and our Instagram sound like three different companies.",
            "Customers compare us on price because they can’t see what else is different.",
        ],
        really="None of this is a design problem. It is a position nobody has decided on. Until it is decided, every campaign, hire and post starts from zero, and costs more to land.",
        approach="We start with the business, not the logo. We learn how you make money, who you are really for and what you won’t compromise on. Then we look outward: at the category, the competitors and the actual words your audience uses. Strategy is where those two pictures overlap: the one position that is true about you, matters to them and nobody else is holding.",
        does=[
            ("Market and competitor research", "How your category talks, where everyone sounds the same, and the gaps they leave open."),
            ("Audience understanding", "Conversations, reviews, search and comment threads: how people describe the problem in their own words."),
            ("Brand positioning", "The one place in the market you can credibly own, written as a single sentence."),
            ("Differentiation", "The proof that makes that position believable, not just claimable."),
            ("Brand personality", "How the brand behaves: what it would say, and what it would never say."),
            ("Brand narrative", "The story of why you exist, in a minute and in a breath."),
            ("Messaging and communication", "Key messages, headlines and proof, organised by audience and by channel."),
        ],
        steps=[
            ("Understand the business", "Founders, goals, margins, constraints. What has to be true for the brand to work."),
            ("Research the category", "We map how competitors position themselves and where they all cluster."),
            ("Read the audience", "We find what people actually need, in their words, and where no one is answering it."),
            ("Find the white space", "The position that is true about you, matters to them and is still unclaimed."),
            ("Write the narrative", "Positioning becomes a story: who it is for, what is different, why it is believable."),
            ("Set the system", "Voice, messaging and identity direction, so the brand says the same thing everywhere."),
        ],
        gets=[
            "Brand strategy document: positioning, audience, differentiation and proof",
            "Positioning statement and brand narrative, in long and short form",
            "Personality and tone-of-voice guide, with examples of what to say and avoid",
            "Messaging framework by audience and channel",
            "Category and competitor landscape",
            "Identity direction: the brief for how the brand should look and feel",
            "A working session to take your team through all of it",
        ],
        who=[
            "Founders about to raise, launch or rebrand who need the story straight first.",
            "Businesses that have outgrown their first positioning and now sound generic.",
            "Teams where leadership, sales and marketing describe the company differently.",
        ],
        cta="Talk to us about your positioning",
    ),
    dict(
        id="films", n="02", name="Launch Films & Go-to-Market Storytelling", short="Launch Films", outcome="Go to market.",
        problem_short="We’re launching soon and nobody is waiting for it.",
        head="You only launch once. *Make it the one people forward.*",
        lede="We take a product, a business or a new idea from “what is it?” to a finished launch film, and plan where it goes so it reaches the people who matter.",
        quotes=[
            "We’ve built something genuinely new and our launch post looks like everyone else’s.",
            "We have a date and a budget, and no idea what the film should actually say.",
            "Our last video was beautiful. Nobody could tell you what it was for.",
        ],
        really="A launch is the one moment people are willing to pay attention to something they didn’t ask for. Spend it on a feature list or a mood film and that attention goes somewhere else.",
        approach="Story first, camera last. We find the single thing your launch has that nothing else does, build one idea strong enough to carry it, and write the film before anyone talks about cameras. Production, whether live action, AI-assisted or both, follows the idea, not the other way round.",
        does=[
            ("Product and brand understanding", "What it does, who it is for and the one difference worth a minute of someone’s time."),
            ("Concept development", "A single central idea that the whole launch hangs on."),
            ("Creative ideation", "Routes, references and treatments, explored before one is chosen."),
            ("Scriptwriting", "Structure, voiceover and the lines people remember and repeat."),
            ("Visual storytelling", "Storyboards and shot lists that show the film before it is made."),
            ("Creative direction", "Casting, locations, look, sound and every on-set decision."),
            ("Video production", "Shooting, or AI-assisted production where it serves the idea better."),
            ("Post-production", "Edit, sound design, grade, motion graphics and platform cut-downs."),
        ],
        steps=[
            ("Find the difference", "We pressure-test the product until one clear reason to care is left standing."),
            ("Build the concept", "One idea strong enough to carry the film, the posts and the launch day."),
            ("Write the script", "Beat by beat: the problem, the turn, the product, the line people repeat."),
            ("Storyboard it", "Every shot drawn and agreed before anything is filmed."),
            ("Produce the film", "Shoot or generate, directed against the storyboard and the idea."),
            ("Edit and release", "Final cut, the platform versions, and a plan for where each one goes."),
        ],
        gets=[
            "Launch narrative and central creative concept",
            "Script, storyboard and shot list",
            "Creative direction across cast, locations, look and sound",
            "The hero launch film",
            "Platform cut-downs: vertical, square and short teasers",
            "Stills and assets for launch-day posts",
            "A release plan: which cut goes where, and in what order",
        ],
        who=[
            "Funded startups going to market for the first time.",
            "Founders launching a new product, a new category or a raise.",
            "Established brands introducing something that needs explaining, not just announcing.",
        ],
        cta="Talk to us about your launch",
    ),
    dict(
        id="ugc", n="03", name="UGC Campaigns", outcome="Let people say it.",
        problem_short="Our ads say all the right things. Nobody believes them.",
        head="People trust people. *So let people tell it.*",
        lede="Campaigns that speak through creators, customers and communities, built around a concept people actually want to take part in.",
        quotes=[
            "We tried creators. We got thirty videos that all looked like ads.",
            "Our audience scrolls straight past anything with a logo on it.",
            "We don’t know which creators our customers actually listen to.",
        ],
        really="UGC fails when it is treated as cheap production. It works when it is treated as a campaign: one idea, the right people, and enough freedom for it to sound like them.",
        approach="We start with who your audience already trusts, then build a concept that gives creators something to say, not a script to read. We brief tightly on the message and loosely on the delivery, coordinate the production, and run it as one campaign so the pieces add up to something.",
        does=[
            ("Campaign strategy", "What the campaign must change: awareness, consideration or proof, and for whom."),
            ("Audience understanding", "Who your audience follows, trusts and quotes, and where they talk."),
            ("Creator identification", "Creators and communities chosen for fit and credibility, not follower count."),
            ("Campaign concepts", "An idea with room for each creator to make it their own."),
            ("Content briefs", "Clear on the message, open on the delivery, so it still sounds like them."),
            ("Creator coordination", "Outreach, timelines, revisions and approvals, handled for you."),
            ("Content production", "Direction and editing so every piece is usable, on brand and ready to post."),
            ("Campaign execution", "Publishing across creator and brand channels, in a planned sequence."),
        ],
        steps=[
            ("Map who they trust", "We trace the voices your audience already listens to."),
            ("Shape the idea", "A campaign concept people want to join, not just watch."),
            ("Choose the creators", "A shortlist picked for fit and credibility, with the reasoning shown."),
            ("Brief them", "The message is fixed. The way each creator says it is theirs."),
            ("Produce the content", "Shoots, edits and approvals, coordinated end to end."),
            ("Launch and learn", "It goes out as one campaign, and we read what people do with it."),
        ],
        gets=[
            "Campaign strategy and concept",
            "Creator shortlist, with the reasoning behind each pick",
            "Creator briefs and content guidelines",
            "Coordination of outreach, shoots, revisions and approvals",
            "Finished content, ready to publish and to boost",
            "A publishing plan across creator and brand channels",
            "A campaign review: what worked, what didn’t, what to do next",
        ],
        who=[
            "Consumer brands whose audience lives on Instagram and YouTube.",
            "Brands that tried influencer posts and got ads with faces.",
            "Launches that need proof from real people, not just claims from the brand.",
        ],
        cta="Talk to us about a campaign",
    ),
    dict(
        id="social", n="04", name="Social & Content Strategy", outcome="Show up on purpose.",
        problem_short="We post every day and it isn’t adding up to anything.",
        head="Stop posting. *Start building something.*",
        lede="A content system with a clear voice, a few subjects you own and a rhythm your team can actually run, so every post adds to the last one.",
        quotes=[
            "We post five times a week and couldn’t tell you what we’re known for.",
            "Every Monday starts with “what should we post?”",
            "Our numbers move, but we don’t know which posts moved them, or why.",
        ],
        really="Disconnected posts don’t compound. A system does: once people recognise you without seeing the logo, every new post works with the ones before it.",
        approach="We audit what exists honestly, study how your audience uses each platform and choose the few subjects you will own. Then we turn that into a system: pillars, repeatable formats, a calendar and a monthly review that changes what gets made next.",
        does=[
            ("Social media audit", "Every channel, honestly assessed: what works, what doesn’t, and why."),
            ("Audience and category research", "How your audience uses each platform, and what your category already says there."),
            ("Content pillars", "The three or four subjects you will be known for."),
            ("Content strategy", "The role of each channel, and how they work together."),
            ("Brand voice", "How the brand sounds on social, with examples your team can follow."),
            ("Creative direction", "Repeatable formats and a look people recognise in the feed."),
            ("Content calendars", "A monthly plan that balances pillars, formats and moments."),
            ("Performance analysis and optimisation", "The signals that matter, reviewed monthly, feeding the next plan."),
        ],
        steps=[
            ("Audit what exists", "We sort the noise: what has worked, what hasn’t and what is missing."),
            ("Study the audience", "How people actually use each platform, channel by channel."),
            ("Choose the pillars", "A few subjects you will own, and the role each one plays."),
            ("Design formats and voice", "Repeatable shapes, so the brand is recognisable before the logo."),
            ("Build the calendar", "Pillars and formats placed into a rhythm your team can keep."),
            ("Review and refine", "Each month the strongest signals shape what gets made next."),
        ],
        gets=[
            "Social media audit with clear findings",
            "Audience and category insight summary",
            "Content pillars, and the role of each channel",
            "Brand voice guide for social, with examples",
            "Repeatable content formats and creative direction",
            "Monthly content calendars",
            "A monthly performance review that shapes the next month",
        ],
        who=[
            "Brands that post consistently without a clear identity or result.",
            "Founders whose personal and brand channels need one plan.",
            "In-house teams that can produce, but need direction and a system.",
        ],
        cta="Talk to us about your content",
    ),
    dict(
        id="intelligence", n="05", name="Brand Intelligence", sub="The data layer", outcome="Know before you make.",
        problem_short="We decide on gut feel and vanity numbers.",
        head="Know what’s worth making *before you make it.*",
        lede="A structured picture of your brand, your audience and your category, built from research and organised so every decision, and every person and tool that works on the brand, starts from the same truth.",
        quotes=[
            "Decisions come down to whoever argues best in the meeting.",
            "We have dashboards full of numbers and no idea what people actually think.",
            "Every new agency, hire or AI tool needs the whole brand explained from scratch.",
        ],
        really="Most brands know a lot about what happened and very little about why. And what they do know lives in decks, heads and old briefs, so it is re-learned every time.",
        approach="We investigate the brand through five lenses, connect what we find into clear insights, and structure it into one organised body of brand knowledge your team can use, update and hand to collaborators. We use AI heavily for research and organisation. Judgement stays with people.",
        does=[
            ("Brand information architecture", "How your brand knowledge is organised: positioning, audience, voice, proof and products, in one structure."),
            ("Structured brand knowledge", "One source of truth, written so people and AI assistants can both use it consistently."),
            ("Five-lens investigation", "Category, people, competition, brand presence and the human internet."),
            ("Intelligence and insights", "Perception gaps, messaging gaps and white space, each tied to evidence."),
            ("AI-assisted workflows", "Guides and templates for using that knowledge with the AI assistants your team already has."),
            ("Strategic applications", "Turning insight into decisions: what to say, where, and what to test next."),
        ],
        steps=[
            ("Collect the signals", "Reviews, search, comments, competitors, your own channels: everything people already say."),
            ("Read it through five lenses", "Category, people, competition, presence and the human internet."),
            ("Connect the dots", "Patterns across lenses become insights: gaps, tensions and white space."),
            ("Structure the knowledge", "Everything is organised into one brand knowledge base."),
            ("Put it to work", "Briefs, scripts, campaigns and AI prompts all draw from the same source."),
            ("Refresh it", "New signals go back in, so the picture stays current."),
        ],
        gets=[
            "Five-lens brand investigation",
            "Insight map: perception gaps, messaging gaps and white space",
            "Brand knowledge base: your brand’s truth, structured and documented",
            "Brand information architecture, and how to keep it up to date",
            "Guides and templates for using it with AI assistants",
            "Recommended direction, and what to test next",
        ],
        who=[
            "Brands facing a big decision, like a rebrand, a launch or a new market, who want evidence first.",
            "Teams using AI tools and getting generic, off-brand output.",
            "Companies whose brand knowledge lives in scattered decks and people’s heads.",
        ],
        note="What is available today: this is research and structuring led by our team, using AI tools. We are building a software layer for it. It is not offered yet, and we won’t sell anything that isn’t built.",
        cta="Talk to us about brand intelligence",
    ),
]

NAV = [("index.html#why", "Philosophy"), ("index.html#pillars", "Pillars"), ("services.html", "Services"),
       ("index.html#method", "How we work"), ("index.html#explore", "Explorations"), ("index.html#beliefs", "About")]


def nav(cls=""):
    cur = ' aria-current="page" class="on"'
    return "".join(f'<a href="{h}"{cur if t == "Services" else ""}>{t}</a>' for h, t in NAV)


def short(s):
    return s.get("short", s["name"])


def chapter(i, s):
    nxt = SERVICES[(i + 1) % len(SERVICES)]
    quotes = "".join(f'<li class="rise"><span class="q-mark" aria-hidden="true">“</span>{e(q)}</li>' for q in s["quotes"])
    does = "".join(
        f'<li class="rise"><span class="d-n">{k + 1:02d}</span><h4>{e(t)}</h4><p>{e(d)}</p></li>' for k, (t, d) in enumerate(s["does"]))
    steps = "".join(
        f'<li class="step" data-i="{k}"><button type="button" class="step-b"><span class="step-n">{k + 1:02d}</span><span class="step-t">{e(t)}</span></button><p>{e(d)}</p></li>'
        for k, (t, d) in enumerate(s["steps"]))
    gets = "".join(f'<li class="rise">{e(g)}</li>' for g in s["gets"])
    who = "".join(f'<li class="rise">{e(w)}</li>' for w in s["who"])
    note = f'<p class="honest"><b>Honest note.</b> {e(s["note"])}</p>' if s.get("note") else ""
    sub = f' <span class="ch-sub">· {e(s["sub"])}</span>' if s.get("sub") else ""
    return f'''
<section class="ch ch-{s["id"]}" id="{s["id"]}" data-svc="{s["id"]}" aria-labelledby="h-{s["id"]}">
  <header class="ch-open wrap">
    <div class="ch-num" aria-hidden="true">{s["n"]}</div>
    <div class="ch-head">
      <p class="ch-tag"><b>{e(s["name"])}</b>{sub}<span class="ch-out">{e(s["outcome"])}</span></p>
      <h2 id="h-{s["id"]}" class="rise">{em(s["head"])}</h2>
      <p class="ch-lede rise">{e(s["lede"])}</p>
    </div>
  </header>

  <div class="wrap ch-problem">
    <div class="lbl"><b>A</b>Sound familiar?</div>
    <ul class="quotes">{quotes}</ul>
    <p class="really rise"><span>What’s really going on.</span> {e(s["really"])}</p>
  </div>

  <div class="wrap ch-solve">
    <div class="lbl"><b>B</b>How we approach it</div>
    <p class="approach rise">{e(s["approach"])}</p>
  </div>

  <div class="wrap ch-does">
    <div class="lbl"><b>C</b>What we actually do</div>
    <ol class="does">{does}</ol>
  </div>

  <div class="ch-method" data-vis="{s["id"]}">
    <div class="wrap">
      <div class="lbl"><b>D</b>The NOETIS method</div>
      <div class="method">
        <div class="stage" aria-hidden="true"><div class="vis" id="vis-{s["id"]}"></div><div class="stage-meter"><i></i></div></div>
        <ol class="steps">{steps}</ol>
      </div>
    </div>
  </div>

  <div class="wrap ch-get">
    <div>
      <div class="lbl"><b>E</b>What you get</div>
      <ul class="gets">{gets}</ul>
      {note}
    </div>
    <div>
      <div class="lbl"><b>F</b>Who this is for</div>
      <ul class="who">{who}</ul>
    </div>
  </div>

  <div class="wrap ch-cta">
    <div class="cta-card">
      <div class="cta-eye eye" data-eye></div>
      <div class="cta-copy">
        <p class="cta-k">{e(short(s))} · {e(s["outcome"])}</p>
        <h3>Recognise the problem? <em>Let’s talk it through.</em></h3>
        <p>A 30-minute discovery call. You tell us where things stand; we tell you honestly whether this is the right service, or whether you need less than you think.</p>
      </div>
      <div class="cta-act">
        <a class="pill pill-lg mag js-cta" href="index.html?service={s["id"]}#book">{e(s["cta"])} <span aria-hidden="true">→</span></a>
        <a class="next-svc" href="#{nxt["id"]}"><span>Next service</span><b>{nxt["n"]} {e(short(nxt))}</b><i>{e(nxt["outcome"])}</i></a>
      </div>
    </div>
  </div>
</section>'''


def finder():
    rows = []
    for s in SERVICES:
        rows.append(f'''<li><a class="fr" href="#{s["id"]}" data-to="{s["id"]}">
      <span class="fr-n">{s["n"]}</span>
      <span class="fr-q">“{e(s["problem_short"])}”</span>
      <span class="fr-s"><b>{e(short(s))}</b><i>{e(s["outcome"])}</i></span>
      <span class="fr-go" aria-hidden="true">→</span></a></li>''')
    return "".join(rows)


def chapnav():
    return "".join(
        f'<a href="#{s["id"]}" data-to="{s["id"]}"><span>{s["n"]}</span>{e(short(s))}</a>' for s in SERVICES)


PAGE = f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Services · NOETIS</title>
<meta name="claude:search" content="NOETIS services page: brand strategy, launch films, UGC campaigns, social and content strategy, brand intelligence. Black editorial agency page with a problem finder, five service chapters and an animated method diagram for each.">
<meta name="description" content="Brand strategy, launch films, UGC campaigns, social and content strategy, and brand intelligence. Start with the problem, see exactly what we do and what you get.">
<meta name="theme-color" content="#050505">
<meta property="og:title" content="NOETIS · Services">
<meta property="og:description" content="Five services. Each one starts with a problem.">
<meta property="og:type" content="website">
<meta property="og:image" content="https://noetis.in/og.png">
<link rel="icon" href="assets/noetis-eye-symbol.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;1,500&family=Instrument+Sans:wght@400;500;600&family=JetBrains+Mono:wght@500&family=Syncopate:wght@400;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/site.css">
<link rel="stylesheet" href="assets/services.css">
</head>
<body data-page="services">
<a class="skip" href="#main">Skip to content</a>
<div class="grain" aria-hidden="true"></div>
<div class="cursor" id="cursor" aria-hidden="true"><span></span></div>

<header class="head" id="head">
  <span class="progress" id="progress" aria-hidden="true"></span>
  <div class="wrap head-in">
    <a class="brand" href="index.html" aria-label="NOETIS home"><img src="assets/noetis-wordmark-butter.png" alt="NOETIS" width="2400" height="349"></a>
    <nav class="nav" aria-label="Main">{nav()}</nav>
    <a class="pill mag js-cta" href="index.html#book">Let’s talk <span aria-hidden="true">→</span></a>
    <button class="menu-btn" id="menuBtn" type="button" aria-expanded="false" aria-controls="menu"><span></span><span></span><b class="sr">Menu</b></button>
  </div>
</header>

<div class="menu" id="menu" hidden>
  <nav aria-label="Mobile">{nav()}</nav>
  <a class="pill pill-lg js-cta" href="index.html#book">Book a discovery call <span aria-hidden="true">→</span></a>
  <p class="menu-mail">Or write to <a href="mailto:hello@noetis.in">hello@noetis.in</a></p>
</div>

<nav class="chapnav" id="chapnav" aria-label="Services">
  <div class="wrap chapnav-in">{chapnav()}<span class="chapnav-bar" id="chapBar" aria-hidden="true"></span></div>
</nav>

<main id="main">
<section class="s-hero" id="top" aria-labelledby="sTitle">
  <div class="wrap">
    <div class="eyebrow"><b>Services</b><span>What we do</span></div>
    <h1 id="sTitle">Five services. <em>Each one starts with a problem.</em></h1>
    <div class="s-hero-row">
      <p class="s-sub">Find the sentence that sounds like your week. It leads to the service built for it: what we do, how we do it, and exactly what you get.</p>
      <div class="s-hero-eye eye" id="sEye"></div>
    </div>
    <ol class="finder" id="finder">{finder()}</ol>
    <p class="finder-foot">Not sure which one? Most work starts with one and grows into a loop. <a href="#loop">See how they connect ↓</a></p>
  </div>
</section>

{"".join(chapter(i, s) for i, s in enumerate(SERVICES))}

<section class="s-loop" id="loop" aria-labelledby="loopTitle">
  <div class="wrap">
    <div class="eyebrow"><b>06</b><span>How the services connect</span></div>
    <h2 id="loopTitle">One loop, <em>five ways in.</em></h2>
    <ol class="loop-row">
      <li><b>Discover</b><span>Brand Intelligence</span><p>What is true about the brand, the people and the category.</p></li>
      <li><b>Define</b><span>Brand Strategy</span><p>The position and story that come out of it.</p></li>
      <li><b>Distribute</b><span>Launch Films · UGC Campaigns · Social &amp; Content</span><p>The work that carries the story to people.</p></li>
      <li><b>Learn</b><span>Brand Intelligence</span><p>What people did with it, fed into the next round.</p></li>
    </ol>
    <div class="loop-cta">
      <p>You don’t have to buy the loop. Start where the problem is, and we’ll tell you honestly what else, if anything, it needs.</p>
      <a class="pill pill-lg mag js-cta" href="index.html#book">Book a discovery call <span aria-hidden="true">→</span></a>
    </div>
  </div>
</section>
</main>

<footer class="foot">
  <div class="wrap">
    <div class="foot-mark"><img src="assets/noetis-wordmark-butter.png" alt="NOETIS" width="2400" height="349"></div>
    <div class="foot-grid">
      <p class="foot-line">Network of Engagement, Trust &amp; Intelligent Storytelling.</p>
      <nav aria-label="Footer"><a href="index.html#why">Philosophy</a><a href="index.html#pillars">Pillars</a><a href="services.html">Services</a><a href="index.html#method">How we work</a><a href="index.html#explore">Explorations</a><a href="index.html#book">Contact</a></nav>
      <p><a href="mailto:hello@noetis.in">hello@noetis.in</a></p>
    </div>
    <div class="foot-base"><span>© 2026 NOETIS</span><span>Marketing intelligence for the human internet.</span><button type="button" class="link" id="motionBtn">Reduce motion</button></div>
  </div>
</footer>

<script src="assets/site.js"></script>
<script src="assets/services.js"></script>
</body>
</html>
'''

(ROOT / "services.html").write_text(PAGE, encoding="utf-8")
print("wrote services.html", len(PAGE))
