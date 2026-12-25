/* Easy cases 003-010 — the rest of the General Thinking Tools,
   plus one judgement model. One model each. */

module.exports = [
  {
    code: 'MM-E-003',
    title: 'The Price Everyone Quoted',
    level: 'easy',
    domain: 'Manufacturing',
    setting: 'Battery engineering · 2013',
    models: ['first_principles_thinking'],
    distractors: [
      'supply_and_demand',
      'social_proof_safety_in_numbers',
      'creative_destruction',
      'scarcity',
      'equilibrium',
      'law_of_diminishing_returns',
      'commitment_consistency_bias',
      'optimization',
      'specialization',
    ],
    brief: `Every serious analyst covering electric vehicles in 2013 agreed on the number that killed the category. A lithium-ion battery pack cost about **600 dollars per kilowatt-hour**. A car needed roughly 60 kilowatt-hours to be usable. That was 36,000 dollars of battery in a vehicle that had to compete against a 25,000 dollar sedan. The arithmetic did not work, and it had not worked for a decade.

## How the number was arrived at
The 600 dollar figure was not invented. It was the honest output of a well-functioning process. Analysts surveyed the pack manufacturers. Pack manufacturers quoted what packs currently cost to build, which reflected what cells currently cost to buy, which reflected what the cell producers' lines currently cost to run at current volumes with current yields. Every link in that chain was accurate.

Forecasts were built the same way: take 600, apply the historical rate of improvement — a few percent a year — and project forward. On that method the pack reached a competitive price somewhere in the late 2030s. Boards made capital allocation decisions on this basis. Several large manufacturers concluded that batteries were a dead end for mass-market vehicles and directed their engineering spend toward hydrogen and efficient combustion instead.

## The other way to ask the question
One engineering team approached it from an entirely different direction. They did not ask what packs cost. They asked what a battery *is*.

A pack, stripped to its constituents, is a quantity of lithium, nickel, cobalt, aluminium, graphite, copper, steel, and polymer separator, arranged in a particular geometry. All of those are commodities with spot prices published daily on the London Metal Exchange and elsewhere. So the team priced them: how many kilograms of each does a kilowatt-hour of storage require, and what does that material cost on the open market today?

The answer came to roughly **80 dollars per kilowatt-hour** of raw material.

This did not mean packs could be made for 80 dollars. It meant something more precise and more useful: of the 600 dollar price, about 80 dollars was bound by the physical and chemical requirements of storing that much energy, and the remaining 520 was the accumulated cost of *how the industry currently happened to make them* — small production runs, low yields, manual module assembly, cells designed for laptops and consumer electronics rather than vehicles, and a supply chain with several layers of margin stacked in it.

None of those 520 dollars were laws of nature. They were engineering and manufacturing choices, and engineering and manufacturing choices can be changed.

## What followed from that
The distinction reframed the entire problem. The question stopped being "when will the industry's improvement rate bring 600 down to a workable number?" and became "what would we have to build to get much closer to 80, and what is the fastest path there?" Those are different questions with different answers, and the second one had a schedule attached to it: build cells at automotive scale, in a purpose-designed format, in a plant co-located with the module assembly, and take the intermediary margins out.

The 2030s timeline turned out to be wrong by more than a decade. The firms that had reasoned from the prevailing quote had not miscalculated. They had accepted a number as a constraint when it was actually a description of a temporary arrangement.

## The asymmetry in the two methods
One further feature of the episode deserves attention. The survey method produces a number that is defensible, auditable, and almost always right about the present. The decomposition method produces a number that is contestable, depends on assumptions about yield and geometry, and is frequently wrong in its details. The first is safer to publish, and the second is the only one that tells you which parts of a constraint are negotiable.`,
    answer: {
      summary:
        'The industry reasoned by analogy to the present: packs cost 600 dollars, so the future is 600 dollars improved at the historical rate. The alternative was to decompose the object into the things that are irreducibly true about it — the physical quantity of each material required to store a kilowatt-hour, at its market price — and treat everything above that floor as a contingent fact about current manufacturing rather than a constraint. That decomposition produced an 80 dollar floor and, far more importantly, converted a fixed obstacle into a list of addressable engineering problems worth 520 dollars.',
      per_model: {
        first_principles_thinking:
          'The method is to strip a problem back to what is necessarily true — here, material composition and commodity prices — and rebuild upward, rather than inheriting a conclusion from what currently exists. Note that this was not a matter of thinking harder about the same 600 dollar figure. The 600 was never wrong. It was answering a different question: what does this cost today, given how it is currently made. Only by rebuilding from constituents does the crucial split appear between the part that physics fixes and the part that habit fixes.',
      },
      common_mistake:
        'A tempting read is that competitors simply fell for consensus — everyone quoted 600, so nobody questioned 600. But the analysts were not deferring to each other; each independently surveyed manufacturers and got the same correct answer. The number was not a fashion, it was a measurement. Treating this as herd behaviour implies the fix is independent thinking about the same question, when the actual fix was changing which question got asked.',
      transfer:
        'The same move is available wherever an established price, timeline, or limit is quoted as though it were a property of the universe: the cost of launching a kilogram to orbit, the time required to sequence a genome, the headcount required to run a support desk, the six weeks a compliance review "takes". Ask what the thing is made of, what the floor would be if you built it fresh today, and what specifically accounts for the gap.',
    },
  },

  {
    code: 'MM-E-004',
    title: 'The Policy They Could Not Test',
    level: 'easy',
    domain: 'Insurance',
    setting: 'Claims policy · 2022',
    models: ['thought_experiment'],
    distractors: [
      'sampling',
      'probabilistic_thinking',
      'trade_offs',
      'optimization',
      'randomness',
      'margin_of_safety',
      'second_order_thinking',
      'global_and_local_maxima',
      'equilibrium',
    ],
    brief: `Meridian Household Insurance had a threshold problem. Claims below a certain value were paid automatically without an adjuster review; claims above it went into a queue that took eleven days on average. The threshold sat at 900 dollars, a figure inherited from a 2011 committee and never revisited. The claims director wanted to move it. Nobody could agree which way.

## Why the obvious method was unavailable
The natural approach would be a controlled trial: route a random half of claims through a 1,500 dollar threshold, keep the rest at 900, compare fraud losses and customer retention after six months.

Legal killed it in one meeting. Applying materially different claims-handling standards to two randomly selected groups of policyholders — people holding identical contracts and paying identical premiums — was not defensible under the regulator's fair-treatment rules. It did not matter that the intent was research. A policyholder in the control group who waited eleven days while a statistically identical neighbour was paid instantly had a legitimate complaint, and the company would have created the evidence for it themselves.

Historical data was not much better. The threshold had been 900 for eleven years, so the dataset contained no variation to learn from. Industry benchmarks existed but reflected different books, different geographies, and different fraud environments.

## The reasoning the team used instead
The head of claims analytics took a different approach in the following week's session. She proposed that they work out what would happen at the two impossible extremes, on the grounds that the endpoints are often easier to reason about than the middle.

**Suppose the threshold were zero.** Every claim, however small, goes to an adjuster. The team worked through it: the queue depth rises by a factor they could estimate from current volumes, average settlement time goes from eleven days to something closer to forty, and the adjuster cost of reviewing a 60 dollar claim exceeds the claim. Fraud losses fall, but not to zero, because the adjusters are now so overloaded that review quality collapses. Crucially, they realised, the *rate* of fraud detection per adjuster hour would drop — a point nobody had raised in six weeks of arguing about the middle.

**Suppose the threshold were infinite.** Everything pays automatically. Settlement is instant, adjuster cost goes to zero, and the question becomes purely how fast organised fraud discovers this. Here the team's estimates diverged sharply, from months to weeks — and that disagreement turned out to be the real disagreement underneath the whole debate. The people who wanted a higher threshold believed fraud rings adapt slowly; the people who wanted it lower believed they adapt fast.

## What it produced
Neither endpoint was a proposal. Nobody was going to set the threshold to zero or to infinity. But working through them did three things the six weeks of argument had not: it surfaced the non-obvious effect of review quality degrading under load, it located the one empirical question the disagreement actually turned on, and it established that the sensible range was bounded well below infinity and well above zero.

The team then spent its effort on the adaptation-speed question, which *was* answerable from external fraud-ring data. The threshold moved to 1,400 dollars.

## Why it was resisted at first
Two members of the committee objected that this was not evidence and could not be treated as such, which was correct and beside the point. Nobody proposed to set policy on it. What it produced was a map of the argument: which effects were agreed, which were disputed, and which had never been mentioned at all. Six weeks of debate had produced none of those three things, because every contribution had been a position on the middle rather than an account of the mechanism.`,
    answer: {
      summary:
        'The team could not run the experiment in the world, so they ran it in their heads — deliberately, at the extremes, and with the reasoning made explicit so others could attack it. The value was not a prediction about zero or infinity, since neither would ever be implemented. It was that pushing the variable to its limits made two hidden things visible: a mechanism nobody had noticed (review quality degrading under queue load) and the single empirical disagreement the entire six-week argument actually rested on.',
      per_model: {
        thought_experiment:
          'This is structured reasoning about a situation you cannot or should not construct, used to extract real information. The technique here is the classic one of taking a parameter to its limits, where the dynamics are usually simpler and the second-order effects stand out. Note that it did not replace evidence — it directed the team toward the one piece of evidence that mattered, which is the honest use of the method.',
      },
      common_mistake:
        'It looks like the team was reasoning about probabilities — fraud rates, likelihood of detection, expected losses. But probability was the subject matter, not the method; they had no distribution to reason over, which is exactly why the controlled trial was wanted in the first place. Reading this as a forecasting exercise misses that the move was constructing an unbuildable scenario to reason inside, and it was that construction, not any estimate, that surfaced the review-quality mechanism.',
      transfer:
        'The same device works whenever the real trial is impossible, unethical, or too slow: what happens if we hire nobody for a year, if every customer churned tomorrow, if this service had infinite latency, if the tax rate were 100 percent. The endpoints are rarely options, but they expose mechanisms that the contested middle hides.',
    },
  },

  {
    code: 'MM-E-005',
    title: 'The Bag Ban That Added Plastic',
    level: 'easy',
    domain: 'Public policy',
    setting: 'Municipal regulation · 2016',
    models: ['second_order_thinking'],
    distractors: [
      'bias_from_incentives',
      'feedback_loops',
      'trade_offs',
      'equilibrium',
      'the_map_is_not_the_territory',
      'law_of_diminishing_returns',
      'emergence',
      'sensitivity_to_fairness',
      'multiply_by_zero',
    ],
    brief: `The ordinance passed with unusual ease. From the first of March, retailers in the city would no longer distribute single-use plastic carrier bags. The council's impact assessment was straightforward and, as far as it went, entirely correct: the city's grocers handed out approximately 240 million of these bags a year, each weighing about 5 grams, for a total of roughly 1,200 tonnes of thin polyethylene entering the waste stream annually. Eliminate the bag, eliminate the tonnage.

## The first year
Compliance was excellent. Within four months, plastic carrier bag distribution in the city had fallen by over 90 percent. The council published the figure. On the measure the ordinance had been written to move, it was a clear success.

An environmental economist at the state university then ran a wider audit, looking not at carrier bags but at total retail polyethylene entering the municipal waste stream.

It had gone **up**.

## Where the plastic went
Three separate things had happened, none of which appeared in the impact assessment.

**The bags had a second job.** A significant share of those carrier bags had never gone straight to landfill. Households had been using them as bin liners for small kitchen and bathroom waste, as dog-waste bags, and to line lunchboxes. When the free supply stopped, people bought purpose-made bin liners. Sales of small plastic bin bags in the city rose 118 percent. A purpose-made bin liner weighs around 15 grams — three times the carrier bag it replaced — because it is engineered to hold weight without tearing, whereas the carrier bag had been getting that job done as a hand-me-down.

**The substitute was heavier.** Shoppers who did not bring their own switched to the thicker reusable polypropylene bags sold at the till for 15 cents. These weigh roughly 80 grams. They are genuinely better *if reused enough times* — the frequently cited figure is somewhere above 10 to 20 uses to break even on material alone. Surveys in the city found the median purchased reusable bag was used 3.1 times. Many were bought at the till by shoppers who had forgotten theirs, taken home, and added to a drawer already containing a dozen others.

**Paper had its own bill.** Retailers who switched to paper sacks moved a heavier, bulkier product requiring more trucks; the assessment had counted plastic tonnage only, so this was invisible to it.

## The uncomfortable arithmetic
Netting it out, the economist found the city had removed roughly 1,100 tonnes of thin polyethylene and added roughly 1,450 tonnes of thicker polyethylene and polypropylene, before counting the paper freight.

The council's response was instructive. The deputy who had sponsored the ordinance pointed out, correctly, that carrier bag litter on streets and in waterways had fallen sharply, which had been a genuine part of the motivation and was not captured in the tonnage figures either. Bin liners and reusable bags do not blow into storm drains. So the picture was not a simple reversal: one real benefit had been won, and a different, larger cost had been incurred, and the original assessment had measured neither of them properly.

None of this made the ordinance's goal wrong, and none of it was unknowable in advance — the bin-liner substitution had been documented in two other jurisdictions before the vote. The assessment had simply stopped one step too early. It had modelled what happens when you remove the bag, and not what happens *next*, when 240 million small jobs that the bag had quietly been doing all need doing by something else.

The economist's report was circulated to the council and the ordinance was not amended. The deputy who had sponsored it left office the following year; his successor inherited a policy that was popular, visible, and by the only measurement anyone had taken, counterproductive.`,
    answer: {
      summary:
        'The impact assessment modelled the immediate, intended consequence — remove the bag, remove its tonnage — and stopped there. But the bag was not only a carrier; it was also, for a large share of households, a free bin liner and dog-waste bag. Removing it did not remove those needs, it redirected them onto heavier purpose-made products. Add a substitute bag three times the weight, a reusable one sixteen times the weight used a median of 3.1 times, and the freight cost of paper, and the net effect reversed. Every consequence was foreseeable; the analysis simply did not follow the chain past step one.',
      per_model: {
        second_order_thinking:
          'The discipline is to keep asking what happens after the first effect lands — and then after that. The first-order effect here was real and achieved: 90 percent fewer carrier bags. The second-order effects were the substitutions people made to get the same jobs done, and those ran the other way and were larger. The case is a clean illustration because the first-order measurement was accurate and the policy still failed on its own terms.',
      },
      common_mistake:
        'This is often filed as an unintended-consequences story about bad incentives — the 15 cent charge nudged shoppers toward a worse product. But no incentive was misaligned: shoppers buying bin liners and reusable bags were behaving exactly as anyone would, and the retailers were complying faithfully. Nothing here was gamed. The failure was analytical rather than motivational, which matters because an incentive diagnosis leads you to reprice the reusable bag, while the real fix is modelling the substitution before you legislate.',
      transfer:
        'The same pattern appears wherever something is removed without asking what quietly depended on it: rent caps that reduce rents and the supply of rentable units, antibiotics that clear an infection and the competing flora, a deprecated internal tool whose real users were three other teams downstream, a traffic lane removed to calm a street that pushes the volume onto a residential one. The prompt is simply: this solves the stated problem, and then what?',
    },
  },

  {
    code: 'MM-E-006',
    title: 'The Forecaster Who Would Not Say Yes',
    level: 'easy',
    domain: 'Energy trading',
    setting: 'Weather derivatives · 2018',
    models: ['probabilistic_thinking'],
    distractors: [
      'randomness',
      'sampling',
      'thought_experiment',
      'margin_of_safety',
      'regression_to_the_mean',
      'first_conclusion_bias',
      'denial',
      'trade_offs',
      'failure_to_account_for_base_rates',
    ],
    brief: `The commercial director wanted one thing from the meeting, and he said so in the first minute: a straight answer about whether the winter would be cold.

Halvorsen ran the weather desk. The firm sold heating-degree-day contracts to utilities who wanted protection against mild winters, and bought them from industrials who wanted protection against harsh ones. The book's exposure for the coming season was being set that week.

## The answer he gave
Halvorsen did not say yes and did not say no. He said that the December-to-February heating-degree-day total for the region had a long-run median of 2,410, that the current El Niño state and North Atlantic pressure anomaly shifted his distribution modestly warm, and that his working numbers were: a 23 percent chance the season came in above 2,550 — a genuinely cold winter — a 31 percent chance below 2,270, and the remaining 46 percent in between. He added that his spread was wider than usual this year because the two leading indicators disagreed, and that he would narrow it in about three weeks when the stratospheric signal resolved.

The commercial director asked him to just say which one.

Halvorsen said he could tell him the single most likely bucket, but it carried 46 percent, which meant it was more likely to be wrong than right, and that if the firm sized its book as though that bucket were going to happen it would be badly hurt in the 54 percent of worlds where it did not.

## The two winters that followed
That season came in at 2,290 — the warm end of the middle bucket. Because the book had been sized against the whole distribution rather than a point call, the desk made money on the mild outcome and would also have survived the cold tail. The commercial director noted, not unkindly, that Halvorsen had essentially said "somewhere in the middle" and been right, which anyone could have done.

The following season the picture looked much cleaner. Every indicator pointed the same way and Halvorsen's distribution tightened considerably: 71 percent chance of a cold season above 2,550. This was as close to a call as he ever came, and the desk positioned accordingly — but still not fully, because 29 percent is not nothing.

The winter came in at 2,180. Unusually mild. A sudden stratospheric warming in early January that no model had flagged in November.

The desk lost money, but roughly a third of what it would have lost had it treated the 71 percent as a yes. In the post-mortem the commercial director argued the forecast had been wrong. Halvorsen argued that a 71 percent forecast is supposed to be wrong 29 percent of the time, and that the test of the desk was not whether this call landed but whether, across the eleven seasons he had been keeping score, things he called at 70 percent had happened about 70 percent of the time.

He produced the record. Over eleven years, across 340 resolved calls, his 70-percent bucket had come in at 68 percent. His 90-percent bucket had come in at 87. His 50s were genuine coin flips. The record was the argument: if the numbers he attached to his forecasts had been decorative, they would not have tracked reality across three hundred resolutions.

The desk kept its sizing policy unchanged.

## The institutional problem
What Halvorsen could never solve was that his method produced no satisfying sentences. A colleague who said "it's going to be a cold one" and turned out right was remembered as having called it; Halvorsen saying twenty-three percent and being right was remembered as hedging. The desk's returns over eleven years were the best in the firm, and he was passed over for the commercial director's role twice.`,
    answer: {
      summary:
        'Halvorsen refused to collapse an uncertain future into a yes or no, and instead maintained a distribution over outcomes, sized positions against the whole distribution, and tracked whether his stated confidences matched observed frequencies over time. That last part is what separates this from mere hedging: a record showing his 70-percent calls landing 68 percent of the time is evidence the numbers meant something. The mild winter after a 71 percent cold call was not a failure of the method — it was one of the 29 percent, and the method had already priced it.',
      per_model: {
        probabilistic_thinking:
          'The model is estimating the likelihood of outcomes using what you know, expressing it in numbers rather than words, and acting in proportion to it. Three markers are present here: he gave a distribution rather than a point, he sized exposure against the tails rather than the mode, and he kept a calibration record so the confidences could be checked. The eleven-year track record is the crucial detail — without it, stated percentages are just decorated guesses.',
      },
      common_mistake:
        'The natural label is randomness — weather is chaotic, so nobody can call it, and Halvorsen was just respecting the noise. But he was not treating outcomes as unknowable; he had real signal, he shifted his distribution on El Niño and pressure anomalies, and he tightened it to 71 percent when indicators aligned. Randomness would imply the base rate is the best anyone can do, while the whole case is about extracting and quantifying an edge over it.',
      transfer:
        'The same discipline separates a doctor who says "this is probably nothing" from one who says "about 4 percent chance of malignancy, which is why I want the biopsy", and a project plan with one date from one with a distribution of dates. The practical test in any domain: are you stating confidences as numbers, sizing your commitment to them, and keeping score so you find out whether your 70s are really 70s?',
    },
  },

  {
    code: 'MM-E-007',
    title: 'The Launch Plan Written Backwards',
    level: 'easy',
    domain: 'Product management',
    setting: 'Software launch · 2020',
    models: ['inversion'],
    distractors: [
      'thought_experiment',
      'margin_of_safety',
      'first_principles_thinking',
      'bottlenecks',
      'falsification_confirmation_bias',
      'second_order_thinking',
      'seeing_the_front',
      'first_conclusion_bias',
      'critical_mass',
    ],
    brief: `The team had been in the room for two hours and had produced a list of forty-one items under the heading "How do we make this launch a success?"

The list was not bad, exactly. It contained sensible things: press outreach, a webinar series, an onboarding email sequence, a launch-day blog post, a referral incentive, three integration partnerships. It was also, the lead noticed, almost entirely a list of *activities* — things the team already knew how to do and was already broadly planning to do. Two hours of discussion had produced a longer to-do list and no new information.

## The question they asked instead
After the break, the lead rubbed out the heading and wrote a different one: **"It is six months after launch. This was a disaster. What happened?"**

The instruction was to be specific and to name failures they could actually imagine happening, not generic risks. The room was quiet for a moment and then produced material considerably faster than it had all morning.

The first answers were the obvious ones: nobody heard about it; people heard and did not care. But within twenty minutes the list had become much more uncomfortable and much more useful.

*Support drowned in week one.* The product's core action generated a configuration step that, in beta, roughly a third of users got wrong on the first attempt. In beta that was fine — thirty confused users. At launch volumes it was a few thousand, arriving at a four-person support team with no macro, no documentation for that step, and a queue that would be a week deep by Wednesday. Every one of those users would form their impression of the product while waiting.

*The trial converted no one because the value took eleven days to appear.* The product's benefit came from accumulated data. The trial was fourteen days. A user signing up would spend eleven of those days looking at an empty dashboard.

*The biggest customer's security review killed the integration in month four.* The enterprise pilot everyone was counting on required a SOC 2 report the company had not started.

*The launch pulled the team off the reliability work* that the existing paying customers had been promised in Q1, and those customers churned while everyone was busy.

## What changed
Of the four, exactly one had appeared on the morning's list of forty-one, and it had been item thirty-something.

Three of the four were addressable with weeks of work: a redesigned configuration step with a sensible default, a trial clock that started on first data rather than on signup, and an early start on the security audit. The fourth — the opportunity cost to existing customers — was not fixable but was at least now a decision made deliberately rather than by accident.

The launch slipped five weeks. The lead's summary in the retrospective was that the morning's question could only ever return things they already wanted to do, because that is the only kind of answer it admits, whereas the afternoon's question returned the things standing between them and the outcome — and those were where all the information was.

## What the technique cost
The afternoon was not comfortable. Two members of the team pushed back hard on the premise, arguing that assuming failure was defeatist and would leak into how people talked about the launch externally. The lead's answer was that a specific fear written on a whiteboard on a Tuesday in March is a work item, whereas a vague unease carried into June is a liability, and that the team would end up more confident in the launch rather than less.

They were, though it took about a fortnight and one of the two never fully agreed.`,
    answer: {
      summary:
        'Asking how to succeed returned forty-one activities the team was already inclined toward, because a question framed toward the goal tends to retrieve plans rather than obstacles. Flipping it — assume total failure, work out what caused it — returned four specific, concrete failure paths, three of which were cheaply preventable and only one of which had surfaced in two hours of forward-facing discussion. The power is not in pessimism; it is that the failure framing admits a different class of answer.',
      per_model: {
        inversion:
          'The move is to approach a problem from its opposite end: instead of asking how to achieve what you want, ask what would guarantee you do not get it, then avoid those things. The case shows why it works mechanically — the forward question has an answer space full of actions you already favour, while the inverted one forces retrieval of specific mechanisms of failure. Much of success is avoiding the well-known ways of losing, and those are far easier to enumerate than the ways of winning.',
      },
      common_mistake:
        'This reads like a structured hypothetical, and it is one — but that framing is too broad to be the answer. Plenty of hypotheticals would not have worked: "imagine it is six months after launch, what happened?" asked neutrally would likely have produced the same optimistic list again. The specific lever was stipulating the negative outcome and reasoning back from it. What made this productive was the direction of the question, not merely that it was imagined.',
      transfer:
        'The same reversal powers the pre-mortem in project planning, the threat model in security ("how would I break in?" rather than "how do I secure this?"), the checklist in aviation, and the investor who asks what would have to be true for this to go to zero. Where a goal is vague and the paths to it are many, the paths to ruin are usually few and nameable.',
    },
  },

  {
    code: 'MM-E-008',
    title: 'The Server That Only Broke on Tuesdays',
    level: 'easy',
    domain: 'Software engineering',
    setting: 'Site reliability · 2017',
    models: ['occam_s_razor'],
    distractors: [
      'first_conclusion_bias',
      'availability_heuristic',
      'falsification_confirmation_bias',
      'randomness',
      'bottlenecks',
      'sampling',
      'irreducibility',
      'feedback_loops',
      'circle_of_competence',
    ],
    brief: `The incident channel had been open for five weeks. Every Tuesday, between roughly 02:10 and 02:50, the payments API's p99 latency went from 180 milliseconds to somewhere north of nine seconds, a few hundred requests timed out, and then everything returned to normal on its own. No other day. No deploys on Tuesdays. No traffic pattern that distinguished Tuesday from Wednesday.

## The theories
By week three the channel had accumulated an impressive body of hypotheses, each defended by a competent engineer.

The **cache stampede theory** held that a cohort of keys written during Monday's batch import shared a TTL and expired simultaneously, sending a thundering herd at the database. It was internally consistent and would have explained the duration. It required that the import produce keys with a 24-hour-plus TTL, which nobody had verified.

The **connection pool theory** proposed a slow leak in a library reaching exhaustion on a weekly cycle. It explained the self-recovery neatly.

The **noisy neighbour theory** held that another tenant on the shared host ran something heavy on Tuesday nights. This had the attraction of being unfalsifiable from inside the account, and it absorbed a week.

The **leap-second and clock-skew theory** appeared in week four and was elaborate enough that two engineers spent three days on it.

Each theory acquired supporters, and each required at least one unverified assumption to hold, sometimes several. The cache theory needed a TTL nobody had checked plus a key distribution nobody had sampled. The clock theory needed a skew pattern nobody had observed plus a retry path that amplified it.

## The thing nobody had looked at
In week five a newly joined engineer asked a question that felt almost rude in a channel that had reached this level of sophistication: had anyone listed everything that was scheduled to run at 02:10 on a Tuesday?

Nobody had. The theories had all started from the symptom and reasoned toward mechanisms. Nobody had started from the calendar.

She ran the crontabs across the fleet. There was one entry that fired weekly, Tuesdays at 02:00: a full logical backup of the primary payments database, added eight months earlier during a compliance push, configured with no resource limits and no read-replica target. It read the entire table set off the primary. On a database that had roughly tripled in size since the job was written, the backup now took about forty minutes and saturated the disk throughput the API depended on.

It required no unverified assumptions. It explained the day, the start time, the duration, the self-recovery, the gradual worsening over eight months, and the absence of any application-layer signal — because nothing was wrong at the application layer.

## Afterwards
The fix took an afternoon: point the backup at a read replica and add a throughput cap. The retrospective's most quoted line was the new engineer's, which was that four theories had each needed two or three things to be true that nobody had checked, and the actual cause had needed nothing to be true except a line in a crontab that anyone could have read in week one.

The uncomfortable follow-up was why five weeks had passed. The channel's conclusion was that the investigation had been genuinely enjoyable. Distributed cache behaviour and clock skew are interesting problems that reward expertise; reading a crontab is neither interesting nor a display of skill. The team had been drawn, without noticing, toward the hypotheses that were most worth being right about rather than the ones most likely to be right.

The backup job itself was never wrong to exist. It had been a correct and necessary response to a real compliance requirement, configured sensibly for a database a third of the size, and then left alone while the thing it was reading grew underneath it.`,
    answer: {
      summary:
        'Four competing explanations each required multiple unverified assumptions to hold; the true cause required none, and was sitting in a scheduled job that matched the day, the hour, the duration, and the eight-month worsening exactly. The available evidence — a strictly weekly, fixed-time, self-resolving event — was most economically explained by something that runs weekly at a fixed time and finishes. The engineers reasoned forward from symptoms into increasingly elaborate mechanisms without first exhausting the explanation that needed the fewest new moving parts.',
      per_model: {
        occam_s_razor:
          'The principle is to prefer the explanation requiring the fewest unsupported assumptions, not the one that is shortest to state or most familiar. The case makes the accounting explicit: cache stampede needed an unchecked TTL plus an unsampled key distribution; clock skew needed an unobserved skew plus an amplifying retry path; the cron job needed nothing beyond a file anyone could read. Simplicity here is a count of unverified premises, which is what makes it usable rather than merely a slogan.',
      },
      common_mistake:
        'It is tempting to call this confirmation bias — engineers defending pet theories and hunting for supporting evidence. But the channel was not suppressing disconfirming evidence; the theories were abandoned readily as each failed, and the group cycled through four in five weeks. Nobody clung. The failure was in never ranking the candidates by how much had to be assumed, which let elaborate explanations absorb weeks before a cheaper one was even enumerated.',
      transfer:
        'The same discipline applies to a medical workup where a common condition presenting atypically beats a rare one presenting typically, to a data discrepancy more likely caused by a timezone than by a distributed-consistency failure, and to a colleague going quiet who is more likely busy than plotting. Count the assumptions each story needs and check the cheapest one first.',
    },
  },

  {
    code: 'MM-E-009',
    title: 'The Two-Line Email',
    level: 'easy',
    domain: 'Workplace dynamics',
    setting: 'Corporate communication · 2023',
    models: ['hanlon_s_razor'],
    distractors: [
      'tendency_to_overestimate_consistency_of_behavior_fundamental_attribution_error',
      'narrative_instinct',
      'first_conclusion_bias',
      'trust',
      'availability_heuristic',
      'influence_of_stress_including_breaking_points',
      'denial',
      'tendency_to_distort_due_to_liking_loving_or_disliking_hating',
      'sensitivity_to_fairness',
    ],
    brief: `The email arrived at 4.52pm on a Thursday, addressed to Priya and copied to the programme director and the head of finance.

> Numbers in the Q3 deck don't reconcile. Can't sign off. — D

That was the entire message. No greeting, no specifics, no sign-off beyond the initial.

## The reading
Priya had spent nine days on that deck. She read the email four times and each reading made it worse.

The copy list was the part that stung. If Dinesh had a question about the reconciliation he could have asked her. Instead he had gone to the programme director — her manager's peer — and to finance, and had done it in a way that put on record, in writing, that her numbers did not add up. The phrase "can't sign off" was not a question. It was a verdict, delivered to an audience.

She had context for this. Dinesh had pushed for a different vendor at the selection stage and had lost that argument, partly on the strength of analysis she had done. There had been a tense moment in a steering meeting in June. He had been, she thought, notably cool since.

By 6pm she had drafted a reply of some length. It reconciled the numbers line by line, noted that the variance he was presumably referring to was the reclassification agreed in the August change request — which had been circulated to him — and observed, in a sentence she reworked several times to sound reasonable, that questions of this kind might be more efficiently resolved directly.

She was still editing it at 7.15pm when her phone buzzed.

## What had actually happened
The message was from Dinesh.

He had been in a taxi to the airport when finance had called him for sign-off before their 5pm cutoff. He had opened the deck on his phone, seen a figure in the summary table that did not match the figure he remembered from the July version, and had about ninety seconds and four percent of battery. He had typed what he could, copied the two people who were waiting on the decision so they would know why it was delayed, and the phone had died mid-flight to Frankfurt.

He had found a charger at the hotel. His message read: *"Sorry — that email was abrupt, I was in a taxi with a dying phone. Is the difference the August reclass? If so I'm fine, just tell me and I'll sign in the morning. Apologies for the cc, I only wanted them to know it was me holding it up."*

## The part worth sitting with
Everything in Priya's reading had been coherent. The terseness, the copy list, the flat declarative tone, the history, the timing — all of it fitted a deliberate move, and a reasonable person could assemble that picture from the evidence available.

The evidence was also entirely consistent with a man in a moving car with a dying battery and a 5pm deadline. Both stories explained every fact. She had picked the one that required Dinesh to have intended the effect the message had on her, rather than the one that required only that he had been rushed and thoughtless.

## What she did instead
Priya deleted the draft and replied to Dinesh's message with two lines confirming the reclassification. He signed at 8am. Neither of them mentioned it again.

The part she found most uncomfortable on reflection was not that she had been wrong. It was how much evidence she had assembled, and how quickly, and how coherent the case had felt while she was building it. Nothing in the process of constructing that reading had felt like guessing.`,
    answer: {
      summary:
        'Two explanations fitted every available fact: a calculated public undermining, or a rushed message from a taxi with a dying phone. Priya selected the hostile one, assembling motive from real but circumstantial history. The corrective is to default to the incompetence-or-haste explanation before the malice explanation, because carelessness is vastly more common than strategy and because the hostile reading is the one that generates escalating responses. Note that the evidence never distinguished the two; it was the prior that did all the work.',
      per_model: {
        hanlon_s_razor:
          'Never attribute to malice what is adequately explained by carelessness, haste, or thoughtlessness. The key word is "adequately" — the rule is not that malice never happens, but that when both readings fit the facts equally, the base rates strongly favour the careless one, and the cost of getting it wrong is asymmetric. Priya\'s seven-hour draft reply was about to make a real enemy on the strength of a phone battery.',
      },
      common_mistake:
        'A close and tempting read is the fundamental attribution error — explaining Dinesh\'s behaviour by his character while ignoring his situation, which is genuinely part of what happened. But that model describes a general bias in how we explain others\' conduct, whereas the specific fork here was between two motives for the same act: deliberate harm versus haste. The situational factor mattered because it supplied the innocent explanation, not because Priya was over-weighting disposition in general.',
      transfer:
        'The same default belongs in code review comments read as attacks, a friend who did not reply, a partner organisation that missed a deadline, and a government policy that looks coordinated but is usually several departments failing to talk. The practical version: before responding to the hostile reading, ask what a tired, rushed, badly-informed version of this person would have done, and check whether it looks identical.',
    },
  },

  {
    code: 'MM-E-010',
    title: 'The Dropout Pattern',
    level: 'easy',
    domain: 'Venture capital',
    setting: 'Investment research · 2019',
    models: ['survivorship_bias'],
    distractors: [
      'failure_to_account_for_base_rates',
      'tendency_to_overgeneralize_from_small_samples',
      'representativeness_heuristic',
      'narrative_instinct',
      'sampling',
      'regression_to_the_mean',
      'availability_heuristic',
      'randomness',
      'hindsight_bias',
    ],
    brief: `The analysis was presented to the partnership in March and it was, everyone agreed, unusually clean work for a junior associate.

She had assembled every venture-backed company in the firm's sector that had reached a billion-dollar valuation over the preceding fifteen years — 214 of them — and coded each founder on nineteen attributes. Most of the attributes showed nothing. One showed a great deal.

**Forty-one percent of those founders had left university without completing a degree.** In the general population of people who start a degree in that country, the non-completion rate is about twelve percent. Among the founders of the most valuable companies in the sector, it was more than three times that.

## The case that was built on it
The associate's recommendation was measured. She did not propose that dropping out caused success. She proposed it was a *marker* — evidence of conviction strong enough to override a safe default, a tolerance for social disapproval, and an early willingness to bet on oneself. All three, she argued, were plausibly causal for founding a company that becomes enormous.

The partnership found it persuasive. A screening weight was discussed. One partner observed that the effect size was larger than anything else in the deck.

## The question from the back of the room
The firm's oldest partner, who had been quiet, asked how many founders were in the denominator.

The associate said 214 — every company that had reached a billion dollars.

He said that was the numerator. He wanted the denominator: how many people had left university to start a company in that sector over the same fifteen years, whether or not it had worked.

Nobody had that number, because that population does not assemble itself into a dataset. Failed companies do not publish. Founders who ran out of money at eighteen months and took a salaried job do not appear in any database of company formation outcomes. The 214 were the ones still standing, and the study had examined only the ones still standing.

## What the fuller picture looked like
It took two months and an approximation. Using national company-registration data cross-referenced with a higher-education participation panel, the research team assembled a rough cohort of people who had left a degree programme to work on a company in the sector.

The cohort was large — tens of thousands. The overwhelming majority of those companies no longer existed. When the same nineteen attributes were coded across that fuller population, the non-completion rate among founders who reached a billion dollars was essentially indistinguishable from the rate among founders who failed.

The trait had been just as common among the people the study could not see. What had looked like a signal about winning was a fact about who attempts the thing at all — and the study had been built from a sample defined by having won.

## The wider lesson the firm took
The partnership's eventual conclusion was not that the associate had been careless. Her nineteen attributes had been coded carefully, her statistics were sound, and her interpretation had been appropriately cautious about causation. The defect was in the sampling frame, and it was invisible from inside the analysis, because nothing in the dataset announces what is missing from it.

The firm added a standing question to its research template, to be answered before any conclusion was drawn from a set of companies: *by what process did a company come to be in this table, and what does that process systematically exclude?* For the dropout study, the honest answer would have been that the process was "reached a billion dollars", which excludes precisely the comparison group the conclusion depended on.

Two other pieces of internal research failed the same test when it was applied retroactively.`,
    answer: {
      summary:
        'The sample consisted entirely of companies that reached a billion dollars, so any trait common among people who attempt startups would appear elevated relative to the general population, whether or not it had anything to do with succeeding. The missing population — the tens of thousands who left university, founded something, and failed — is structurally invisible because failure does not generate records. When it was reconstructed, the trait was equally common there, which means the original comparison had been measuring who enters the arena, not who wins in it.',
      per_model: {
        survivorship_bias:
          'The error is drawing conclusions from a sample that was filtered by the very outcome you are trying to explain. The tell is in the oldest partner\'s question: the 214 were the numerator, and there was no denominator, because the failures are not recorded anywhere. Correcting it required deliberately reconstructing the unseen population from registration and participation data, which is almost always the only remedy — the missing cases will never show up on their own.',
      },
      common_mistake:
        'The natural label is base rates — she compared 41 percent against the general-population figure of 12 percent and drew a conclusion. The comparison was indeed wrong, but not because she ignored a base rate; she used one explicitly. The problem is that she used the wrong reference class. The relevant base rate was non-completion among everyone who attempts a startup, and that number was unavailable precisely because the sample had been filtered by survival. The base-rate error is downstream of the filtering, not the cause of it.',
      transfer:
        'The same distortion runs through studies of successful habits drawn only from successful people, building codes inferred from structures still standing after an earthquake, fund performance tables that quietly drop closed funds, and any "we analysed the top performers and found" claim. The question that exposes it every time: what would I have had to observe to be in this dataset, and who is missing because they failed that test?',
    },
  },
];
