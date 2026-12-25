/* Easy cases 041-050 — diminishing returns, Mathematics, and the
   first of Economics. One model each; the brief never names its answer. */

module.exports = [
  {
    code: 'MM-E-041',
    title: 'The Ninth Reviewer',
    level: 'easy',
    domain: 'Software quality',
    setting: 'Code review policy · 2021',
    models: ['law_of_diminishing_returns'],
    distractors: [
      'bottlenecks',
      'friction_and_viscosity',
      'optimization',
      'trade_offs',
      'global_and_local_maxima',
      'efficiency',
      'margin_of_safety',
      'sampling',
      'hierarchical_organization',
    ],
    brief: `After a serious production incident, the platform team at Corvid Systems changed its code review policy. Where one approval had been required, two would now be needed. The reasoning was straightforward and, as it turned out, half right.

## The first change
Defect escape rate — the proportion of merged changes that later required a corrective fix — fell from 4.2 percent to 2.6 percent over the following quarter. Review turnaround rose from a median of 3 hours to 7. The team judged this a clear win and said so.

## The second change
Nine months later, after another incident of a different kind, the requirement went to three approvals. The logic was the same logic, applied again: if two reviewers caught more than one, three would catch more than two.

Defect escape rate fell from 2.6 percent to 2.3 percent.

Review turnaround rose from 7 hours to 26.

## The measurement that settled it
An engineer on the team, irritated by the change, did something more useful than complaining. She pulled eighteen months of review data and tagged every review comment that had identified a genuine defect — something that would have caused incorrect behaviour — as opposed to style, naming, or preference.

The distribution was stark.

The **first** reviewer on a change found, on average, 3.1 genuine defects per hundred changes. The **second** reviewer found 0.9 — still substantial, and concentrated in areas the first reviewer had not touched, usually because the second had different domain knowledge. The **third** reviewer found 0.15, and roughly two-thirds of those were duplicates of something the first two had already raised.

The reason was not that third reviewers were lazy. It was that the defects available to be found were not evenly distributed. The obvious ones went to the first reviewer. The ones requiring specific context went to whoever had that context, which was sometimes the second. By the third pass, what remained was mostly the class of defect that reading code does not catch at all — race conditions, load behaviour, integration assumptions — and adding readers does not help with those.

## The cost side
Meanwhile the costs were not flattening. They were compounding.

Twenty-six hours of turnaround meant a change written on Monday merged on Wednesday. Engineers responded by batching work into larger changes, because a large change and a small change cost the same in review latency. Larger changes are harder to review, so defect density per change rose. Some engineers began bundling unrelated fixes into whatever change was already in flight, which made attribution of later problems considerably harder.

The team also found that the third reviewer, knowing two others had already looked, reviewed less carefully — a documented effect that showed up clearly when the engineer compared comment density by review position.

## The revision
The policy went to two approvals, with a third required only for changes touching payments, authentication, or the data migration path.

Escape rate settled at 2.5 percent. Turnaround returned to 8 hours. The engineer's summary in the design document was that the team had correctly observed a real improvement from one reviewer to two, and had then assumed the relationship was linear, when what they were actually climbing was a curve that had already flattened by the time they reached the top of it.

She added a line that the policy was now reviewed annually against the same measurement, because the right number of reviewers is a property of the codebase and the team, not a principle.

## The number the team stopped quoting
For two years the platform team had described its review policy to candidates as evidence of engineering rigour, and the approval count was the shorthand for it. Going back to two felt, to several people, like a retreat.

The engineer's answer in the design document was that rigour is a property of catching defects, not of counting signatures, and that a policy which pushed engineers toward larger and less reviewable changes was producing less rigour while displaying more of it.`,
    answer: {
      summary:
        'Each additional reviewer caught less than the one before — 3.1 defects per hundred changes for the first, 0.9 for the second, 0.15 for the third, two-thirds of them duplicates — because the defects available to be found were not evenly distributed and the ones that remained were the kind reading code cannot catch. Meanwhile costs did not flatten: turnaround went from 7 hours to 26, which pushed engineers into larger batched changes with higher defect density, and the third reviewer read less carefully knowing two others had. The third approval bought 0.3 points of escape rate for a near-fourfold latency increase.',
      per_model: {
        law_of_diminishing_returns:
          'Beyond some point, each additional unit of input yields less output than the one before it, and eventually the marginal gain is smaller than the marginal cost. The case documents the curve precisely rather than asserting it, and shows the crucial asymmetry: the benefit curve flattened while the cost curve stayed linear or worsened, which is what turns a diminishing return into a negative one.',
      },
      common_mistake:
        'It is tempting to call review a constraint on throughput — 26 hours of latency gating every change, with the fix being more review capacity. But the team had ample reviewers; nothing was queueing for want of people. Adding a third reviewer increased latency because it added required work, not because any stage was starved. A constraint diagnosis points you toward hiring reviewers, which would have made the latency worse, not better.',
      transfer:
        'The same curve governs fertiliser per hectare, test coverage past a certain percentage, hours studied before an exam, redundant systems beyond the second, and interviewers in a hiring loop. The practical discipline is the engineer\'s: measure the marginal contribution of each additional unit separately rather than the total, because the average will hide a flattening curve indefinitely.',
    },
  },

  {
    code: 'MM-E-042',
    title: 'The Survey That Asked the Wrong Forty Thousand',
    level: 'easy',
    domain: 'Market research',
    setting: 'Product research · 2019',
    models: ['sampling'],
    distractors: [
      'survivorship_bias',
      'failure_to_account_for_base_rates',
      'tendency_to_overgeneralize_from_small_samples',
      'randomness',
      'the_map_is_not_the_territory',
      'representativeness_heuristic',
      'availability_heuristic',
      'regression_to_the_mean',
      'social_proof_safety_in_numbers',
    ],
    brief: `The research was, by the standards of the industry, unusually well resourced. Forty-one thousand responses. A margin of error the deck reported as plus or minus 0.5 percent. Eleven months of fieldwork.

Its headline finding was that 68 percent of the bank's customers wanted the branch network reduced in favour of improved digital services, and that only 14 percent considered branch access important to their choice of bank.

The board approved a programme closing 340 branches.

## What happened
Over the following two years the bank lost 190,000 current account customers on net, against a plan that had modelled 40,000. Complaint volumes tripled. Two regional newspapers ran sustained campaigns. The customers who left were, on average, older and held substantially higher deposit balances than those who stayed, and deposits fell 11 percent against a market that grew.

## The review
The research had been conducted properly in every respect except one.

Responses had been collected through three channels: a prompt in the mobile app after a completed transaction, an email to customers with a registered address, and a pop-up on the internet banking site. All three were well designed, professionally administered, and generated a large volume of responses.

All three could only reach a customer who was already using a digital channel.

A customer who did their banking in a branch, who had never downloaded the app, and whose email address the bank did not hold — of which there were roughly 900,000 — had no route into the sample at all. Not a low probability of being included. Zero probability.

The 41,000 responses were a genuinely excellent measurement of what digitally active customers thought. The margin of error of 0.5 percent was arithmetically correct and described the precision with which the study had measured that population. It said nothing whatever about the population the board believed it was reading about, and no increase in response count would have changed that, because the missing group could not be reached by adding more of the same.

## The correction
The bank commissioned a second study using a different method: a stratified sample drawn from the full customer file, contacted by post and telephone, with in-branch interception for customers with no usable contact details. It gathered 2,900 responses — fourteen times fewer than the original.

Its finding was that 31 percent favoured branch reduction, and that among customers over 65 and among those in the top deposit quintile, branch access was the single most cited reason for staying with the bank.

The 2,900-response study, with a margin of error of roughly 1.8 percent, predicted the actual outcome. The 41,000-response study with a margin of error of 0.5 percent had been wrong by 37 percentage points.

The head of research put the lesson in a single line in the methodology note that the bank subsequently attached to every study: the quantity of responses tells you how precisely you have measured whoever you reached, and nothing at all about whether you reached the right people.

## Why nobody had objected
The methodology had been reviewed internally before fieldwork began and had passed. The reviewers had checked sample size, question wording, response rate, and weighting — all of which were sound — and none had asked the prior question of who the channels could physically reach, because the channels were the ones the bank always used and had never previously been treated as a research decision at all.

The weighting is worth noting separately. The study had been demographically weighted to match the customer base on age and region, which made its output look representative and did nothing to fix the problem. Weighting adjusts for people who are under-represented in a sample. It cannot do anything for people who are absent from it, because there is nothing to weight up.

## The cost of the lesson
The bank reopened 40 of the 340 branches at a cost of roughly 26 million pounds, recovered perhaps a third of the lost deposits, and carried the reputational damage in two regions for several years.`,
    answer: {
      summary:
        'Every response channel — in-app prompt, email, internet banking pop-up — required the respondent to already be digitally active, so roughly 900,000 branch-dependent customers had zero probability of inclusion. The 41,000 responses measured digitally active customers with genuine precision, and the 0.5 percent margin of error was arithmetically correct about that group and silent about the population the board thought it was reading. A stratified study with 2,900 responses and a worse margin of error predicted the real outcome, because it drew from the right frame.',
      per_model: {
        sampling:
          'Conclusions about a population depend entirely on how the subset was drawn, and a systematically excluded group cannot be recovered by collecting more of what you already have. The case separates the two things that get confused: size, which governs precision within whoever you reached, and frame, which governs who could have been reached at all. The 2,900-response study beating the 41,000-response study by 37 points is the cleanest possible demonstration that the second matters more.',
      },
      common_mistake:
        'The close reading is survivorship — a sample filtered so that a whole category is invisible, which is structurally similar. But that model describes filtering by an outcome, where the missing cases are missing because they failed. Here nobody failed at anything: branch customers were excluded by the collection method before any outcome occurred, and they were perfectly well known to the bank, sitting in its own customer file. The defect was in how the subset was drawn, not in what happened to the people who are absent.',
      transfer:
        'The same defect runs through online polls, app-store reviews, exit surveys given only to people who reached the exit, clinical trials recruited from a single teaching hospital, and any research where the invitation travels through the channel being studied. The question that catches it every time: who, in the population I care about, had no chance of appearing in this data?',
    },
  },

  {
    code: 'MM-E-043',
    title: 'The Fund Manager With Eleven Good Years',
    level: 'easy',
    domain: 'Asset management',
    setting: 'Fund selection · 2020',
    models: ['randomness'],
    distractors: [
      'regression_to_the_mean',
      'survivorship_bias',
      'narrative_instinct',
      'tendency_to_overgeneralize_from_small_samples',
      'sampling',
      'probabilistic_thinking',
      'hindsight_bias',
      'first_conclusion_bias',
      'falsification_confirmation_bias',
    ],
    brief: `The pension trustees had a recommendation in front of them and one dissenting voice.

The recommendation was to allocate 400 million pounds to a fund whose manager had beaten his benchmark in eleven of the preceding fourteen years. The consultant's paper described his process at length: a disciplined valuation screen, a concentrated portfolio of around thirty holdings, low turnover, and a stated philosophy of buying quality businesses during periods of temporary distress. The manager presented well. His explanations of individual positions were detailed and convincing.

## The dissent
One trustee, a retired actuary, asked the consultant a question that took the room some time to absorb.

How many managers, she asked, were in the universe from which this one had been selected?

The answer, after some checking, was approximately 2,400 in the relevant category.

She then did the arithmetic on the whiteboard. Suppose — purely as a null hypothesis, she stressed, not as a belief — that every one of those 2,400 managers had no skill whatsoever and each year's result was a coin flip against the benchmark. How many would you expect to beat it in eleven years or more out of fourteen, by chance alone?

The binomial arithmetic gives a probability of about 2.9 percent for any individual manager. Across 2,400 managers, the expected number achieving that record purely by chance is roughly **seventy**.

Seventy managers, in a universe with no skill in it at all, would have a record at least as good as the one in the paper.

## What that did and did not establish
She was careful about what the calculation proved, and this is the part that made it useful rather than merely deflating.

It did not show the manager was unskilled. It showed that his record, on its own, was not evidence of skill, because a world containing seventy such records generated by nothing would look identical to a world containing one generated by ability. The record could not distinguish the two.

It also explained why his explanations were so persuasive. Anyone with eleven good years can produce a coherent account of why, and would sincerely believe it. The seventy chance-driven managers would each have a philosophy, a process, and detailed reasoning about their positions, because humans reliably construct explanations for outcomes regardless of what produced them.

## What she asked for instead
Her proposal was that the trustees look at things that could discriminate between the two worlds: whether returns were attributable to the stated process or to a single sector bet that happened to work, how the strategy performed in the specific conditions it claimed to exploit, whether position-level decisions showed the discipline the philosophy described, and whether the manager's stated process had changed after periods of underperformance.

That analysis took four months. It found that roughly 70 percent of the excess return over fourteen years came from an overweight position in a single sector held throughout, and that the valuation screen the philosophy described had been quietly widened twice.

The allocation was not made.

## The argument that was made against her
The consultant's response, which the trustees took seriously, was that the fourteen-year record was not the only evidence — there was also the process, the philosophy, and the manager's evident command of his own portfolio.

The actuary agreed that these were evidence of something, and then made the sharper point. Every one of the seventy chance-driven managers would also have a process, a philosophy, and command of their portfolio. Those things are prerequisites for being in the universe at all, not discriminators within it. Anything possessed by all 2,400 cannot help you choose among them.

What she wanted was evidence that would look different depending on which world you were in, and the attribution analysis was the first thing anyone had proposed that met that standard.

## What the trustees did with it
The allocation policy was rewritten to require a returns attribution before any manager selection, regardless of track record length.`,
    answer: {
      summary:
        'Across 2,400 managers, roughly seventy would post eleven good years in fourteen through nothing but chance, so a record of that shape cannot distinguish a skilled manager from an unskilled one — both worlds look identical from the outside. The persuasive explanations do not help, because anyone with a good run produces a coherent account of it and sincerely believes it. Discriminating required evidence the record could not supply: attribution of returns to the stated process, which turned out to show 70 percent from one sector bet and a screen that had been quietly widened twice.',
      per_model: {
        randomness:
          'Chance alone generates patterns that look exactly like skill, especially when a large number of trials is filtered down to the impressive ones. The actuary\'s move is the operative technique: compute how many such records the null hypothesis would produce across the full population, and compare. Seventy expected by chance against one observed means the observation carries essentially no information, which is a different and stronger claim than saying the manager might have been lucky.',
      },
      common_mistake:
        'The natural label is survivorship — the trustees were shown one manager out of 2,400 because he was the one still standing. That filtering is genuinely present and the 2,400 figure is what makes the arithmetic work. But the deeper point is not that failures were hidden; it is that chance alone, applied to that many trials, manufactures records indistinguishable from skill, so even a complete unfiltered list would not have told you which of the seventy to pick. The problem is what noise produces, not only what selection conceals.',
      transfer:
        'The same arithmetic applies to hot-hand streaks, a sales rep with three outstanding quarters, a school topping the league table, a trading strategy that backtests beautifully across many tried variants, and a medical study reaching significance after many outcomes were examined. Always ask how many trials the impressive result was selected from, and what chance alone would produce at that count.',
    },
  },

  {
    code: 'MM-E-044',
    title: 'The Training That Worked and the Praise That Did Not',
    level: 'easy',
    domain: 'Performance management',
    setting: 'Sales organisation · 2018',
    models: ['regression_to_the_mean'],
    distractors: [
      'randomness',
      'bias_from_incentives',
      'sampling',
      'pavlovian_association',
      'first_conclusion_bias',
      'falsification_confirmation_bias',
      'tendency_to_overgeneralize_from_small_samples',
      'hindsight_bias',
      'narrative_instinct',
    ],
    brief: `The sales director at Lanteri Group ran what he described as a simple, evidence-based management system, and he could point to eight years of results supporting it.

## The system
Every quarter he reviewed individual performance against target. Representatives in the bottom decile were placed on a two-day intensive coaching programme. Representatives in the top decile received public recognition at the national sales meeting and a letter from the chief executive.

His observation, repeated often and sincerely, was that the coaching worked and the praise did not. Reps who went through coaching improved the following quarter with remarkable consistency — in his tracking, 78 percent of them. Reps who were publicly praised declined the following quarter almost as reliably, 71 percent of them.

He had drawn the management conclusion that followed: correction produces improvement, and recognition produces complacency. Over the years he had reduced the recognition programme and expanded the coaching.

## The analyst's test
A new commercial analyst was asked to quantify the return on the coaching programme so it could be expanded further. She approached it by constructing a comparison the company had never had.

Quarterly sales performance for an individual rep is driven by target quality, territory, the mix of accounts in play, deal timing, a large customer's budget cycle, illness, a competitor's promotion, and genuine skill. Most of those vary quarter to quarter in ways the rep does not control. The measured quarter therefore contains a stable component and a fluctuating one.

A rep in the bottom decile in any given quarter is likely to be there through some combination of lower stable ability and an unusually bad draw on the fluctuating component. In the following quarter the stable part persists and the fluctuating part is drawn afresh, which on average is less bad. The rep improves. A rep in the top decile has, symmetrically, had an unusually good draw, which on average is not repeated, and declines.

This happens whether or not anything is done to them.

She then built the control group: reps who had landed in the bottom decile in quarters before the coaching programme existed, and reps who had been in the bottom decile but missed coaching due to scheduling conflicts.

**Bottom-decile reps who received coaching improved 78 percent of the time. Bottom-decile reps who received nothing improved 74 percent of the time.**

Top-decile reps who were publicly praised declined 71 percent of the time. Top-decile reps who were not praised declined 69 percent of the time.

## What it meant
The coaching was not worthless. Four percentage points of improvement above the untreated rate is a real effect, and at the company's scale it was worth having. It was also roughly one-twentieth of the effect the sales director had believed he was buying, and it did not justify the expansion.

The recognition programme was not causing complacency. It was, at most, associated with a two-point difference that the sample could not distinguish from noise.

The uncomfortable part, which the analyst put diplomatically in her paper, was that eight years of consistent, carefully observed evidence had pointed at a conclusion that was mostly an artefact of which quarter you chose to measure from.

## The response
The sales director's first reaction was that the analyst had made an error, and he spent a fortnight checking her control groups himself. He found no error.

His second reaction was more interesting and is the reason the episode is worth studying. He pointed out, correctly, that he had been running this system for eight years and had watched hundreds of individual reps improve after coaching, in person, in front of him. The analyst's answer was that every one of those observations was real and that she was not disputing any of them.

What she disputed was the comparison he had silently been making. He had been comparing each rep to themselves in the prior quarter, when the only comparison that could establish an effect was against a rep in the same position who received nothing — and that comparison had never existed anywhere in eight years of data.

## The change
Coaching was retained and targeted differently: at reps whose rolling four-quarter average was low, rather than at whoever happened to be bottom in a single quarter.`,
    answer: {
      summary:
        'Reps are selected into the bottom decile partly by an unusually bad draw on factors they do not control, and that draw is not repeated next quarter, so they improve whether or not anything is done. The same logic in reverse applies to the top decile. Against a control group the coaching produced 78 percent improvement versus 74 with nothing, and praise produced 71 percent decline versus 69 — real but tiny effects, roughly a twentieth of what eight years of consistent observation had suggested, because the observation had no comparison built into it.',
      per_model: {
        regression_to_the_mean:
          'When a measurement combines a stable component with a fluctuating one, extreme observations are disproportionately driven by the fluctuating part, and subsequent measurements move back toward the average regardless of any intervention. The case shows why this so reliably fools careful observers: the movement is real, consistent, and in the direction the intervention was meant to produce, so it constitutes a permanent supply of confirming evidence for whatever was done to the extreme group.',
      },
      common_mistake:
        'The obvious label is chance — quarterly results are noisy and the director was reading noise as signal, which is true as far as it goes. But pure noise would predict extreme performers moving in either direction next quarter, roughly symmetrically. What actually happened was directional and predictable: bottom-decile reps improved and top-decile reps declined, reliably, for eight years. That specific pattern is produced by selecting on an extreme value, and it is what makes the effect systematically misleading rather than merely random.',
      transfer:
        'The same artefact explains why speed cameras look effective when installed at sites chosen after a bad accident year, why patients improve after treatment begun at their worst moment, why the second album disappoints, and why punishing poor performance always appears to work while rewarding good performance appears to backfire. The corrective is always the same: find out what happens to a comparable extreme group that receives nothing.',
    },
  },

  {
    code: 'MM-E-045',
    title: 'The Acquisition With One Unsigned Page',
    level: 'easy',
    domain: 'Corporate development',
    setting: 'Technology acquisition · 2017',
    models: ['multiply_by_zero'],
    distractors: [
      'margin_of_safety',
      'bottlenecks',
      'irreducibility',
      'leverage',
      'critical_mass',
      'trade_offs',
      'second_order_thinking',
      'probabilistic_thinking',
      'optimization',
    ],
    brief: `The deal had taken fourteen months and by any conventional assessment it was excellent.

## What was right about it
The target was a machine-vision company with genuinely differentiated technology, a defensible patent position, and a product that the acquirer's industrial customers had been asking for by name. Commercial diligence confirmed the market. Technical diligence confirmed the technology worked and was three years ahead of the nearest alternative. Financial diligence found no surprises. Cultural assessment, which the acquirer took unusually seriously, rated the fit as strong and identified a retention plan for the eleven engineers who mattered.

Integration planning was thorough: a hundred-day plan, a named executive sponsor, a dedicated programme team, and a clear product roadmap for combining the target's vision stack with the acquirer's controller platform.

The price, at 240 million dollars, was defensible on every multiple the committee examined.

## The page
Buried in the target's contract file was a supply agreement with a specialist sensor manufacturer. The target's product depended on a particular sensor for which, at the time, no equivalent existed at the required specification. The agreement was exclusive, ran for six more years, and contained a change-of-control clause permitting the supplier to terminate on thirty days' notice if the target were acquired by certain categories of company.

The acquirer was in one of those categories. It competed with the supplier in an adjacent segment.

Legal diligence had found the clause. It had been logged on the issues list, rated medium, and assigned an action to obtain a waiver before closing. The action had been carried across four weekly meetings. In the final fortnight, with three genuinely contentious points still open, it slipped off the active list. The deal closed.

## The thirty days
The supplier terminated eleven days after the announcement.

The acquirer's response was competent and made no difference. Alternative sensors were evaluated: the nearest available was 40 percent below the required specification, which took the product from best in class to unremarkable. A development programme to build the sensor internally was costed at 60 million dollars and four years. A negotiation with the supplier was attempted; the supplier, having decided it preferred the acquirer as a weakened competitor to a strengthened one, was not interested at any price.

The target's product could not be built. The patents covered a system that no longer had a component. The eleven engineers, retained on generous terms, had nothing to work on, and seven left within eighteen months.

The acquirer wrote off 197 million dollars.

## The post-mortem
The committee's review was unusually blunt about the structure of the error.

Every other element of the transaction had been correct and remained correct. The technology was still excellent. The market was still there. The price had been fair for what was being bought. The integration plan was, in the reviewer's words, the best the company had produced.

None of it mattered, because the product required a component the company could not obtain, and every projected benefit of the deal ran through the existence of that product. The diligence process had been designed to assess each element and score it, and it had scored this one medium. It had no mechanism for recognising that some elements are not weighted contributions to an overall picture but conditions on whether the picture exists at all.

## The process change
The acquirer restructured its diligence in one specific way. Alongside the scored issues list, every transaction now required a separate and much shorter document listing conditions precedent — items whose failure would eliminate the rationale for the deal entirely rather than reduce its value.

That list could not be scored, weighted, or traded off. Each item was either resolved before closing or the deal did not close. On the first three transactions under the new process the list ran to four, two, and six items.

The reviewer noted that the change cost almost nothing to implement and would have prevented the entire loss, and that the reason it had not existed before was not oversight but a category error: the company had built a process that was very good at comparing things and had no way to represent something that was not comparable to anything.`,
    answer: {
      summary:
        'Every component of the transaction was sound — technology, market, price, culture, integration plan — and none of it mattered, because the product depended on a sensor the acquirer could not obtain after a change-of-control clause was triggered. The clause had been found, rated medium, and dropped from the active list. The structural error was in the diligence design: it scored each element and combined the scores, when this particular element was not a weighted contribution but a condition on whether any of the others counted for anything.',
      per_model: {
        multiply_by_zero:
          'Some factors do not add to or subtract from a result; they annihilate it, because everything else runs through them. The case shows the characteristic failure mode of scoring systems, which is that a condition of this kind gets recorded as "medium" on a scale where it does not belong. The tell is available in advance: ask whether the value survives if this element is absent, and if the answer is no, it is not a weighted factor.',
      },
      common_mistake:
        'This reads like a missing buffer — the acquirer had no fallback for a single-source component and paid for it. Building in an alternative would indeed have helped, but a margin framing implies degrees: more cushion, less damage. What happened here had no degrees. There was no partially-working product and no reduced-value deal; the entire 240 million dollars of thesis ran through one component, and its absence took the whole thing to zero rather than reducing it.',
      transfer:
        'The same structure appears in a regulatory approval every projection assumes, a single key employee who holds an undocumented system, a visa without which a hire cannot start, one integrity failure that voids an otherwise excellent record, and any plan where several steps must all succeed. Identify the factors whose absence makes the rest irrelevant and treat them categorically differently from the ones that merely reduce the total.',
    },
  },

  {
    code: 'MM-E-046',
    title: 'Two Offers That Looked Different',
    level: 'easy',
    domain: 'Negotiation',
    setting: 'Commercial contracting · 2022',
    models: ['equivalence'],
    distractors: [
      'framing',
      'trade_offs',
      'optimization',
      'contrast',
      'representation',
      'first_principles_thinking',
      'debt',
      'relativity',
      'scarcity',
    ],
    brief: `The procurement negotiation had been running for five weeks and had reached the stage where both sides were repeating themselves.

## The two positions
The supplier's offer: a unit price of 84 euros, payment terms of 30 days, a three-year commitment, and an annual price escalator fixed at 3 percent.

The buyer's demand: a unit price of 79 euros, payment terms of 90 days, a one-year commitment with options, and no escalator.

Each side had explained at length why its position was necessary. The supplier's sales director had described the 84 euro price as reflecting genuine cost. The buyer's procurement lead had described 79 as a market benchmark that could be evidenced.

## What the finance analyst did
The buyer's analyst was asked to prepare a briefing for the escalation meeting and instead prepared something else. She converted both offers into a single figure: total cost per unit in present value terms over three years, at the company's own cost of capital of 6 percent, at forecast volumes.

The supplier's offer came to **86.20 euros** per unit in present-value terms.

The buyer's demand came to **85.90 euros**.

Five weeks of negotiation, and two positions described by both sides as far apart, were thirty cents apart on the only measure that determined what the company would actually pay.

The reason was that each side had been optimising different levers without converting them to a common unit. The supplier's 3 percent escalator added roughly 4.10 euros over three years. The buyer's 90-day terms were worth about 1.05 euros per unit in financing benefit at 6 percent. The three-year commitment, which the supplier valued because it justified a dedicated production line, was worth a genuine 3.80 euros in avoided setup cost — and the buyer had been treating it as a pure concession costing nothing to grant and therefore demanding to be paid for it.

## What the conversion made possible
Once both offers sat on the same scale, the negotiation changed character entirely, because it became obvious which levers each side valued asymmetrically.

The supplier cared disproportionately about the three-year commitment, which was worth 3.80 to them and cost the buyer very little, since the buyer had no intention of switching and its own forecast covered the period.

The buyer cared disproportionately about payment terms, which were worth about 1.05 per unit to it and cost the supplier less than that, because the supplier had cheaper access to working capital than the buyer's internal hurdle rate implied.

The settlement reached in one further meeting was: 82.50 euros, 60-day terms, four-year commitment, 2 percent escalator. Present value per unit: 84.10 euros for the buyer, against 85.90 they had been demanding. For the supplier, the four-year commitment and the escalator produced a better outcome than their own opening position.

Both sides did better than the position they had spent five weeks defending, and neither had been bluffing. They had simply been arguing about four different quantities in four different units, none of which said anything on its own about what either party would end up with.

## Why five weeks had been possible
The analyst's note afterwards observed that neither negotiating team was badly staffed or inexperienced. Both contained people who could have done her calculation in an afternoon.

What prevented it was that the negotiation had been structured as a sequence of positions on four separate terms, and each round consisted of a concession on one term traded for a concession on another. In that format nobody is ever holding a single number, so nobody ever notices that the numbers they are trading are denominated in different things.

## The practice that followed
The buyer's commercial team adopted a standing rule: before any negotiation reached a second meeting, both the current offer and the current demand had to be expressed as a single present-value figure, circulated internally.

On the first four negotiations after the rule was adopted, two were found to be within 2 percent of each other on that measure while both sides believed themselves far apart.`,
    answer: {
      summary:
        'Two positions that appeared far apart were 30 cents apart once converted to a common unit — present-value cost per unit over three years. The five weeks had been spent arguing about price, terms, duration, and escalator as separate quantities in incompatible units, none of which determined the outcome on its own. Once expressed on the same scale, the asymmetries became visible: the commitment was worth 3.80 to the supplier and almost nothing to the buyer, terms were worth more to the buyer than they cost the supplier, and a settlement better than both opening positions followed in one meeting.',
      per_model: {
        equivalence:
          'Things that look different can be shown to be the same, or comparable, once expressed in a common unit — and until they are, no comparison is possible at all. The case demonstrates both halves: the conversion revealed that the two positions were nearly identical in what mattered, and it revealed where the parties valued the same lever differently, which is exactly the information a negotiation needs and which four separate incomparable numbers cannot supply.',
      },
      common_mistake:
        'The tempting label is how the offers were presented — each side packaged its position to look favourable, and the analyst saw through the packaging. But neither side was doing that. Both stated their terms plainly, and both genuinely believed the positions were far apart, which is why five weeks passed. The obstacle was not presentation but the absence of any shared measure, and the fix was translation rather than seeing through a frame.',
      transfer:
        'The same move unlocks comparisons between a salary and an equity grant, renting against buying, two energy sources at different capacity factors, a headline tax rate against an effective one, and cloud spend against the headcount it replaces. Whenever a comparison feels intractable, suspect that the quantities have never been put in the same unit, and do that first.',
    },
  },

  {
    code: 'MM-E-047',
    title: 'Why the Small Pack Went Stale First',
    level: 'easy',
    domain: 'Food manufacturing',
    setting: 'Packaging development · 2016',
    models: ['surface_area'],
    distractors: [
      'scale',
      'thermodynamics',
      'friction_and_viscosity',
      'churn',
      'law_of_diminishing_returns',
      'equivalence',
      'margin_of_safety',
      'optimization',
      'efficiency',
    ],
    brief: `The complaint data made no sense to the brand team. The new 40-gram single-serve pack of roasted nuts was generating staleness complaints at roughly nine times the rate of the established 400-gram pack, despite using identical product, identical film, and an identical nitrogen flush process.

## What was checked and eliminated
Quality investigated thoroughly. Seal integrity was tested on both formats and passed. Oxygen transmission rate through the film was identical, as it was the same film. Residual oxygen after flushing was measured at 1.9 percent in the small pack and 2.1 percent in the large — marginally better in the small one. Product came off the same roasting line on the same day. Warehouse and transit conditions were the same. Shelf life had been set at nine months for both, based on the testing done for the 400-gram format.

The team spent four months ruling things out before a process engineer from the film supplier asked a question about geometry.

## The arithmetic
The 400-gram pack was a pillow pack roughly 240 by 160 millimetres. Its total film area was about 768 square centimetres, holding 400 grams of product.

The 40-gram pack was 110 by 75 millimetres. Film area about 165 square centimetres, holding 40 grams.

Film area per gram of product:
- 400-gram pack: **1.9 square centimetres per gram**
- 40-gram pack: **4.1 square centimetres per gram**

Oxygen ingress through a barrier film is proportional to the area of that film. The rate per square centimetre was identical in both formats. The amount of product available to absorb that oxygen before going rancid was not.

Per gram of nuts, the small pack was admitting more than twice as much oxygen over the same period. At nine months, the small pack had taken in roughly the oxygen dose that the large pack would take in at about twenty months.

This is a general property of making things smaller. Volume falls with the cube of linear dimension and surface falls with the square, so the ratio of surface to contents rises as the object shrinks — and every process that happens across a boundary gets relatively stronger.

## The consequences, in both directions
The same arithmetic explained two other things the company had noticed and never connected.

The small pack's headspace nitrogen was lost faster through the seal for the same reason, which was why residual oxygen measured better at filling and worse at month six.

And in an entirely different product line, the arithmetic ran the right way round: the company's bite-sized baked snack browned and crisped far faster than its full-sized equivalent at the same oven temperature, because heat also crosses a boundary and the small item had far more boundary per gram. The bakery team had been compensating with a shorter cycle for years without knowing why it was necessary.

## The fix
Shelf life for the 40-gram format was reset to five months, and a higher-barrier metallised film was specified for it alone, at a cost that was acceptable because the film area per pack was small even though it was large per gram.

The product development standard was amended to require that barrier calculations be done per gram of contents rather than per pack.

## The wider audit
The development standard change prompted a review of every format the company had launched in the preceding five years, looking for shelf lives that had been inherited from a larger or smaller sibling rather than tested independently.

Seven products were found with inherited specifications. Three were shortened. Two were lengthened — the arithmetic runs both ways, and a large format inheriting a small format's shelf life is leaving months of saleable life unclaimed.

The remaining two were unaffected because the limiting mechanism for those products was moisture migration within the product itself rather than anything crossing the pack wall, which the reviewer noted was the useful discipline: the geometry only governs the processes that actually happen at the boundary, and identifying which those are has to come first.`,
    answer: {
      summary:
        'Oxygen ingress is proportional to film area while the product available to absorb it is proportional to mass, and shrinking a pack raises the ratio of boundary to contents — 4.1 square centimetres per gram in the small pack against 1.9 in the large. Identical film, identical seal, and identical flush therefore produced more than twice the oxygen dose per gram, so a nine-month shelf life derived from the large format was roughly twice too long for the small one. The same arithmetic, running the other way, explained why small baked items cook faster.',
      per_model: {
        surface_area:
          'The boundary of an object grows with the square of its linear size while its contents grow with the cube, so the ratio of boundary to contents rises sharply as things get smaller and falls as they get larger. Every process that occurs across a boundary — ingress, heat transfer, reaction, exposure — scales with that ratio rather than with size alone. The case gives both directions, which is what makes it a property of geometry rather than a fact about packaging.',
      },
      common_mistake:
        'This is easily filed as a size effect: the model that says behaviour changes with size and relationships do not hold across magnitudes. That is the right family but too coarse to be the answer, because it does not say which quantity changes or in which direction. The specific and predictive fact is the boundary-to-contents ratio, which produces an exact number — 4.1 against 1.9 — and tells you in advance that halving the pack roughly halves the shelf life.',
      transfer:
        'The same ratio explains why small mammals must eat constantly to maintain temperature, why crushed ice cools a drink faster than a block, why catalysts are made porous, why a small team has proportionally more communication boundary per person, and why microservices multiply interface surface faster than they divide code. Whenever something changes size, ask what happens at its boundary and how much is inside.',
    },
  },

  {
    code: 'MM-E-048',
    title: 'The Best Warehouse in the Wrong Place',
    level: 'easy',
    domain: 'Logistics strategy',
    setting: 'Distribution network · 2015-2021',
    models: ['global_and_local_maxima'],
    distractors: [
      'optimization',
      'law_of_diminishing_returns',
      'bottlenecks',
      'inertia',
      'scale',
      'trade_offs',
      'efficiency',
      'velocity',
      'commitment_consistency_bias',
    ],
    brief: `Over six years the distribution centre at Rothsay became, by internal benchmark and by two external audits, the most efficient facility of its type in the group.

## The climb
The improvement programme was patient and genuine. Pick rates rose 41 percent through slotting optimisation and a voice-picking system. Dock-to-stock time fell from 14 hours to 3. Inventory accuracy reached 99.94 percent. Cost per unit shipped fell 34 percent in real terms. Each year's improvement was smaller than the last, as the obvious gains were taken and the remaining ones required more effort, which the team treated as the normal shape of a maturing operation.

By 2021 the programme had largely run out of things to do. The remaining proposals had payback periods over seven years.

## The question nobody had asked
A network study commissioned for an unrelated reason — a lease renewal — asked a question the improvement programme had never been scoped to ask: given where the company's customers now were, where should its distribution centres be?

Rothsay had been sited in 1998. At that time the customer base was concentrated in the industrial north, and Rothsay sat close to its centre of gravity. Over twenty-three years the customer base had shifted substantially south and east, partly through market changes and partly through two acquisitions.

The study modelled the current network against alternatives. Its finding was that a two-site network — one in the Midlands, one in the south-east — would reduce total cost to serve by 22 percent, of which only a small part came from facility operations. The bulk came from outbound freight, which had grown to represent 61 percent of total logistics cost as average delivery distance rose year after year.

Twenty-two percent was roughly two-thirds again the entire six-year gain the Rothsay improvement programme had delivered.

## The uncomfortable structure of it
The improvement programme had not been wasted and had not been badly run. Every gain it made was real and would carry over to a new site. The trouble was that it had been climbing a hill whose height was capped by a decision made in 1998, and nothing available from inside the programme could see that cap, because every measurement the programme used was a measurement of Rothsay against itself.

Cost per unit shipped from Rothsay had improved 34 percent. Cost to serve a customer — which includes getting the unit to them — had improved about 9 percent, because freight distance had been quietly working against it the whole time. The first number was on every dashboard. The second existed nowhere.

The programme had also, without anyone intending it, made the larger move harder. Six years of investment in Rothsay-specific automation, a workforce trained on it, and a management narrative of Rothsay as the group's flagship all constituted reasons not to move, and each year of successful improvement added to them.

## The decision
The group opened a south-east facility in 2022 and reduced Rothsay to a regional role rather than closing it, which captured about 15 of the available 22 points and avoided writing off the automation.

The network study was made a standing three-yearly exercise, on the reasoning that the question of whether you are working on the right thing does not get answered by working harder on the thing you have.

## What the improvement team was told
The group was careful about how the finding was communicated, because the natural reading inside the facility was that six years of good work had been judged worthless.

The operations director's framing was that the team had answered the question it was given extremely well, and that the question had been the wrong one for at least a decade — which was a failure of whoever set it, and that person was in the room and was him.

Every member of the Rothsay improvement team was offered a role in the new facility. Nine of eleven took it, and the slotting and voice-picking work transferred essentially intact, which was part of why the south-east site reached target productivity in seven months rather than the eighteen the group had budgeted for.`,
    answer: {
      summary:
        'Six years of genuine improvement raised Rothsay to the top of what a facility sited in 1998 could achieve, while the customer base had moved and outbound freight had grown to 61 percent of logistics cost. A two-site network offered 22 percent — more than the entire improvement programme had delivered — but nothing inside the programme could see it, because every measurement compared Rothsay against itself. Worse, each year of successful improvement added automation, training, and narrative that made relocating harder.',
      per_model: {
        global_and_local_maxima:
          'Climbing steadily upward takes you to the top of whichever hill you happen to be standing on, which may be far below the highest point available. The case shows both defining features: improvement genuinely ran out — the remaining proposals had seven-year paybacks, the signature of a summit — and the better peak was invisible from where they stood, because it required changing position rather than elevation. The increasing switching cost is the characteristic trap, since success at the local peak is what strands you there.',
      },
      common_mistake:
        'The flattening curve makes diminishing returns the obvious call, and the programme did exhibit it — each year\'s gain smaller than the last. But that model says keep going until marginal cost exceeds marginal benefit and then stop, which is roughly what Rothsay did, and it would never have surfaced the 22 percent. What the situation actually required was recognising that the whole curve was bounded by a location decision, and that a different curve existed elsewhere.',
      transfer:
        'The same structure appears in a career optimised inside a role that caps below a different field, a codebase refactored repeatedly within an architecture that limits it, a diet perfected within a framework that is wrong for you, and a product improved for a shrinking segment. The diagnostic: when improvements get expensive, ask whether the ceiling is the effort or the position — and measure the outcome you care about, not the thing you are optimising.',
    },
  },

  {
    code: 'MM-E-049',
    title: 'The Ingredient Nobody Could Buy',
    level: 'easy',
    domain: 'Commodities',
    setting: 'Specialty chemicals · 2021',
    models: ['scarcity'],
    distractors: [
      'supply_and_demand',
      'monopoly_and_competition',
      'bottlenecks',
      'bubbles',
      'multiply_by_zero',
      'interdependence',
      'trade_offs',
      'ecosystems',
      'margin_of_safety',
    ],
    brief: `The additive went into roughly forty percent of the world's high-performance lubricants. It cost about 9 dollars a kilogram and had done, within a narrow band, for eleven years. In eighteen months it went to 68 dollars, and for a period of about nine weeks it could not be bought at any price at all.

## What happened
Three things coincided, none of them individually dramatic.

A plant in Louisiana representing roughly 18 percent of global capacity went down after a hurricane and stayed down for seven months. A Chinese producer representing about 22 percent was idled for eleven weeks by a provincial environmental enforcement campaign. And demand rose about 6 percent as industrial activity recovered.

The supply shortfall at its peak was around 25 percent.

The price rose by a factor of seven and a half.

## Why the response was so disproportionate
The buyers' behaviour, examined afterwards, was individually rational and collectively catastrophic.

A lubricant blender with three weeks of additive inventory faces an asymmetry. If the additive is available, the cost of holding extra is a few weeks of working capital. If it is not, the blending plant stops, contracts with automotive customers are breached, and the damage runs to tens of millions. Faced with that asymmetry, every blender attempted to build inventory from three weeks to twelve at the same time.

That behaviour added roughly nine weeks of demand on top of a market already short 25 percent, which is what produced the nine weeks when the material simply did not exist to be purchased. Blenders who had no inventory bid whatever was necessary, because 68 dollars a kilogram on an additive used at 2 percent treat rate is a small fraction of the value of a running plant.

The allocation that emerged was not by price alone. Producers, who had to choose whom to supply, favoured long-standing customers on multi-year agreements over spot buyers, regardless of what spot buyers offered. Two large blenders found that relationships they had spent a decade treating as a cost centre were the only reason they received anything.

## What the episode revealed
The company's own review made a distinction that had not previously appeared in its planning.

For eleven years the additive had been treated as a cost line. It was cheap, it was always available, and the procurement function's entire attention had gone to negotiating the price down by a few percent a year. It was, in the reviewer's phrase, an input that had never been in short supply and therefore had never been thought about.

What the eighteen months demonstrated was that the additive's availability, rather than its price, had been the load-bearing fact all along, and that availability had been invisible precisely because it had never been tested. The company had spent eleven years optimising the number that did not matter.

The changes that followed were about the resource rather than the price: a second qualified source at a specification the company had previously rejected as unnecessary, a strategic inventory of sixteen weeks funded outside the working capital target, a reformulation programme to reduce treat rate by 30 percent, and multi-year agreements that traded a higher average price for guaranteed allocation.

The average price paid rose about 8 percent. The company shipped through the following disruption without stopping a plant.

## The argument inside the company
The sixteen-week strategic inventory was contested for most of a year. It sat outside the working capital target, it tied up roughly 14 million dollars, and it appeared on no efficiency measure as anything other than a cost.

The procurement director's argument, which eventually carried, was that the company had spent eleven years being paid a small premium in efficiency for carrying a risk it had never priced, and that the eighteen months had supplied the price. Against a single nine-week outage, the inventory paid for itself several times over.

The review also noted something the company found harder to act on. The two blenders who had received allocation during the shortage had done so because of relationships their procurement functions had spent a decade treating as sentimental. Nothing in the company's supplier scorecard had a field for that, and nothing was added, because nobody could work out how to measure it without destroying it.`,
    answer: {
      summary:
        'A 25 percent supply shortfall produced a sevenfold price move and nine weeks when the material could not be bought at all, because every buyer faced an asymmetry — a few weeks of working capital against a stopped plant — and simultaneously tried to build inventory, adding nine weeks of demand to an already short market. Allocation then ran partly on relationships rather than price. For eleven years the additive had been managed as a cost line because it had always been available, so the company had been optimising price while availability was the load-bearing fact.',
      per_model: {
        scarcity:
          'When a resource is genuinely limited, its behaviour changes character: price stops being a smooth function of quantity, non-price allocation appears, and holding the resource becomes more valuable than the cost of holding it. The case shows the most dangerous property of all — an input that has never been short is invisible, so attention goes to the negotiable variable rather than the binding one, for as long as the binding one stays slack.',
      },
      common_mistake:
        'Supply and demand is the obvious answer and it correctly describes the mechanics: supply fell, demand rose, price cleared the market. But that model would predict a price move roughly proportional to the shortfall, and a 25 percent gap producing a 650 percent move is not that. The extra behaviour — simultaneous hoarding, allocation by relationship rather than price, periods with no market at all — belongs to the regime a resource enters when it becomes genuinely limited, not to ordinary market clearing.',
      transfer:
        'The same regime governs housing in constrained cities, rare-earth elements, organ transplants, senior engineers during a hiring boom, water in drought, and your own attention. The practical question for any input: not what does this cost, but what happens if it is simply unavailable, and how would I find out before it is.',
    },
  },

  {
    code: 'MM-E-050',
    title: 'The Christmas Trees That Ran Out',
    level: 'easy',
    domain: 'Agriculture',
    setting: 'Seasonal crop market · 2016-2022',
    models: ['supply_and_demand'],
    distractors: [
      'scarcity',
      'equilibrium',
      'bubbles',
      'feedback_loops',
      'irreducibility',
      'monopoly_and_competition',
      'creative_destruction',
      'churn',
      'randomness',
    ],
    brief: `The cycle in the cut Christmas tree market is unusually legible, because the lag between a decision and its consequence is close to a decade and everyone in the industry can see it coming.

## 2016: the trough
Wholesale prices for a two-metre Nordmann fir fell to about 11 euros, the lowest in real terms in fifteen years. Growers were losing money on every tree. The cause was well understood: a planting surge eight to ten years earlier, during a period of high prices, had reached harvest size all at once.

A third of the growers in the region cleared their plantations and put the land into arable. Almost nobody planted new stock in 2016 or 2017, because planting a tree that would sell at 11 euros in a decade made no sense at all.

## 2022: the peak
Wholesale prices reached 34 euros. Retailers ran out in the first week of December in several markets. A specialist newspaper ran a piece on the shortage that treated it as a surprise.

It was not a surprise to anyone in the trade. The trees that would have supplied 2022 were the trees not planted in 2014 through 2017. The gap was precisely the width of the earlier collapse, arriving on schedule.

## The mechanism
The market has two features that produce this shape reliably.

Supply is fixed at the moment of sale. A grower in November 2022 has exactly the trees planted in 2012 and cannot produce one more at any price. There is no short-run response available — no overtime, no extra shift, no imports of consequence, because every producing region is on the same cycle.

Demand is fairly stable in quantity and quite insensitive to price. A household buying a tree for Christmas is not much deterred by 34 euros instead of 20, and not much encouraged to buy two at 11.

With a near-vertical supply at any given moment and a demand curve that barely responds, small quantity changes produce large price swings. A 15 percent shortfall in available trees does not produce a 15 percent price rise; it produces something closer to a 60 percent one, because price has to move a long way before quantity demanded moves at all.

## Why it keeps happening
Growers are not irrational and the cycle is not a mystery to them. The difficulty is that the decision has to be made ten years before the information arrives.

A grower planting in 2022, looking at 34 euro prices, is planting for 2032. Everyone else is looking at the same 34 euros and reasoning the same way. The 2022 planting area in the region was up roughly 70 percent on 2016. Anyone in the trade will tell you what 2032 looks like.

Several larger growers have tried to break the pattern by planting counter-cyclically — heavily in 2016 when everyone else stopped. Those growers had an exceptional 2022. Whether the strategy survives depends on whether they can bear ten years of holding a position that looks wrong for most of its life, which is the same problem in a different form.

## What the pattern does to the industry
The cycle has a second consequence that matters more than the price swings themselves. Because the trough wipes out roughly a third of growers each time, the knowledge, the land, and the equipment leave the industry permanently, and the recovery is supplied disproportionately by larger operations with the balance sheet to sit through a decade.

Regional grower numbers fell from about 1,400 in 2004 to about 600 by 2022, while planted area was roughly unchanged. The swings did not merely move money around; they concentrated the industry, and each cycle concentrates it further.

Several growers' associations have tried to publish forward planting data so the industry could see its own aggregate position. The attempts have generally failed, for a reason that is itself instructive: an individual grower benefits most from planting counter-cyclically while everyone else does not, so the information that would stabilise the market is exactly the information each participant has a reason not to share.`,
    answer: {
      summary:
        'Supply is fixed at the moment of sale by a planting decision made a decade earlier, and demand barely responds to price, so a 15 percent quantity shortfall produces a 60 percent price move rather than a proportionate one. Growers then make the next decade\'s planting decision from today\'s price, all at the same time and in the same direction, which manufactures the opposite imbalance ten years out. The 2022 shortage was the exact width of the 2016 collapse, arriving on schedule.',
      per_model: {
        supply_and_demand:
          'Price is set where the quantity offered meets the quantity sought, and the size of any price move depends on how responsive each side is. The case is instructive because both curves are unusually steep: supply cannot respond at all within a season and demand hardly responds to price, which is exactly the configuration that turns modest quantity changes into violent price swings. The ten-year lag then feeds today\'s price into a future quantity, producing the recurring cycle.',
      },
      common_mistake:
        'Calling this scarcity captures the 2022 shortage but not the phenomenon. Genuine scarcity means a resource is fundamentally limited; Christmas trees are not, and the 2016 problem was a glut so severe that growers destroyed plantations. What the case describes is a market oscillating between surplus and shortage because of how the two sides respond to price and how long the production lag is — a cyclical property of the market, not a limit on the resource.',
      transfer:
        'The same oscillation drives the pork cycle, semiconductor fabs, oil rigs, commercial property, and the supply of trained radiologists — anywhere production takes years and everyone reads the same current price. The practical implication is uncomfortable: the right time to commit capacity is when the price is at its worst and everyone else is leaving.',
    },
  },
];
