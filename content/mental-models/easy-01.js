/* Easy cases 001-010 — General Thinking Tools.
   One model each. The brief must never name its own answer. */

module.exports = [
  {
    code: 'MM-E-001',
    title: 'The Dashboard That Never Went Red',
    level: 'easy',
    domain: 'Operations',
    setting: 'Freight logistics · 2019',
    models: ['the_map_is_not_the_territory'],
    distractors: [
      'feedback_loops',
      'bias_from_incentives',
      'denial',
      'sampling',
      'optimization',
      'bottlenecks',
      'first_conclusion_bias',
      'efficiency',
      'seeing_the_front',
    ],
    brief: `Northbound Freight moved pallets for grocery chains across four states. Its executive dashboard had one number that mattered above all others, displayed in the centre of the screen in a font twice the size of anything else: **on-time delivery percentage**. For eleven consecutive quarters it sat between 94 and 97 percent. Bonuses were tied to it. Board decks opened with it. A framed printout of the quarter it first crossed 95 hung in the operations room.

## The complaints that made no sense
In the spring, the company's second-largest customer — a regional supermarket group — gave notice. In the exit call, their supply chain director said her stores had been receiving late deliveries "constantly, for over a year." The Northbound account manager pulled up the dashboard on the call and read the number aloud: 96.2 percent on time for that account. There was a long pause. The director said, flatly, that she did not know what that number was measuring, but it was not her deliveries.

Two more accounts left over the following months. Each time the story was the same: furious operational complaints from the customer, a serene green number on the screen.

## What the number was actually counting
An operations analyst was eventually asked to reconcile the two accounts of reality. She went looking for the definition behind the metric, which turned out to be buried in a specification written seven years earlier.

In that specification, a delivery was recorded as "on time" when the trailer was scanned into the **regional cross-dock hub** within its scheduled window. At the time it was written, this was a perfectly sensible definition: Northbound's own trucks ran hub to hub, and a contracted third party handled the final leg from hub to individual store. The last mile was somebody else's performance problem, so it was excluded.

Four years ago, Northbound had brought the last mile back in house. It now owned the vans, employed the drivers, and was contractually responsible for the arrival time at each store's loading dock. Nobody had revisited the specification. The scanner at the hub still fired, the dashboard still turned green, and the entire final leg of the journey — the part the customer actually experienced — was invisible to the number the whole company was steering by.

## How the gap was allowed to widen
It got worse than mere blindness. Because the hub scan was the measured event, dispatchers under pressure learned to optimise for it. A trailer arriving at the hub at 5.55pm for a 6pm cutoff counted as a clean success, even though every store on that route would now be unloaded well after opening. Routing decisions, staffing, and the sequence in which trailers were emptied all quietly bent toward making the scan happen on schedule — which, in several documented cases, made the actual store deliveries later than they would otherwise have been.

The analyst ran the numbers a second way, from the proof-of-delivery timestamps the drivers' handhelds had been capturing at each store the whole time. Measured at the dock, where the customer stood, on-time performance was 71 percent. The data to know this had existed for four years. It had simply never been the number on the screen.

## The aftermath
The dashboard was rebuilt around dock arrival. On-time performance "fell" from 96 percent to 71 percent overnight, and the operations director had to spend two board meetings explaining that nothing had changed except what they could see. It took six quarters of genuine work to get the real figure to 91 percent — at which point, for the first time, customers started saying so.`,
    answer: {
      summary:
        'Northbound was steering by a representation of its business that had quietly stopped corresponding to the business. The metric was accurate about what it measured — hub scans — and the hub scan had been a fair proxy for customer experience back when a third party owned the last mile. When the company insourced that leg, the territory changed and the instrument did not. Everyone then managed the instrument, which is the failure mode that makes this so dangerous: a representation you trust completely does not just mislead you, it actively pulls behaviour toward optimising the proxy at the expense of the thing the proxy was standing in for.',
      per_model: {
        the_map_is_not_the_territory:
          'The dashboard was a deliberately simplified model of delivery performance, and like any model it left things out — here, the entire final leg. The danger was not that the abstraction was crude; all useful abstractions are. It was that the organisation forgot it was looking at an abstraction at all, so when reality drifted away from it, the green number was believed over three departing customers. The proof-of-delivery timestamps show the territory was observable the whole time; nobody looked, because they thought they already were.',
      },
      common_mistake:
        'The tempting read is a broken incentive: bonuses were tied to the number, so of course people gamed it. The incentive genuinely made things worse, but it cannot be the root cause, because the dashboard was already wrong before anyone bent routing decisions toward the hub scan — the definition went stale four years earlier when the last mile was insourced, and the company would have been flying blind even with no bonus attached. Treating this as an incentive problem leads you to change the compensation plan and keep the broken metric.',
      transfer:
        'The same shape appears wherever a proxy outlives the arrangement that made it valid: a test suite that passes because it stopped exercising the changed code path, a credit rating built on a correlation structure that held until the underlying loans changed character, a country tracking unemployment with a definition that excludes the discouraged workers who now make up most of the problem. The question to keep asking is not "is this number accurate?" but "what was this number a stand-in for, and is it still standing in for it?"',
    },
  },

  {
    code: 'MM-E-002',
    title: "The Surgeon's Second Portfolio",
    level: 'easy',
    domain: 'Personal finance',
    setting: 'Private investing · 2021',
    models: ['circle_of_competence'],
    distractors: [
      'hindsight_bias',
      'availability_heuristic',
      'tendency_to_overgeneralize_from_small_samples',
      'falsification_confirmation_bias',
      'bubbles',
      'probabilistic_thinking',
      'randomness',
      'margin_of_safety',
      'social_proof_safety_in_numbers',
    ],
    brief: `Dr. Renata Alves was, by any measure available, excellent at her job. Twenty-two years as an orthopaedic surgeon. A revision-arthroplasty technique that carried her name in two textbooks. Complication rates in the lowest decile nationally, sustained across more than four thousand procedures. When difficult cases came through the region, they came to her.

## The adjacent bet
Her retirement savings sat in low-cost index funds, a decision her accountant had made for her in 2004 and which she had never revisited. In her early fifties she decided this was unambitious. She had, she reasoned, an advantage that the market did not: she understood medicine. She read the clinical literature weekly. She could evaluate a trial design. She could look at a Phase II readout for an orthobiologic and form a view on whether the underlying science was real — a view, she was confident, better than that of almost any generalist fund manager pricing that same company.

This was not an unreasonable belief. It was, as far as it went, true.

She moved a substantial share of her liquid savings into a concentrated position across six small-cap biotechnology companies, each working on something in or adjacent to musculoskeletal repair. She picked them the way she picked surgical techniques: she read everything, she formed a judgement about whether the mechanism would work, and she committed.

## What happened to each one
Over the following three years, her scientific judgement turned out to be substantially correct. Four of the six had therapies that did roughly what she had predicted they would do in the body. On the specific question she was qualified to answer — does this work? — she outperformed the market's expectations.

She lost sixty-one percent of the position.

One company's therapy worked and the company still failed: it ran out of money fourteen months before its pivotal readout and raised at a valuation that wiped out existing holders. Another worked, and was approved, and then could not secure reimbursement coding, so no hospital could bill for it and nobody bought it. A third was scientifically sound and got caught in a patent interference action that consumed four years and most of the cash. A fourth succeeded outright and was acquired — at a price that reflected a liquidation preference stack she had never read, which routed most of the proceeds to preferred holders ahead of her.

The two companies whose science she had rated weakest were, three years on, the two with the best returns. Both had unremarkable products and very good commercial teams.

## The part she could see afterwards
Reviewing it later with her accountant, she could name precisely what had gone wrong, and it was not that she had been wrong about biology. Every one of those six outcomes had been determined by dilution mechanics, reimbursement politics, intellectual property litigation, capital structure, and commercial execution. She had not been ignorant of these things in the sense of never having heard of them. She had simply never considered that they, rather than the science, would be what determined the result — because in her own field, the technical question really is the question that decides the outcome.

Her knowledge had been real, deep, and almost entirely orthogonal to the thing she was being paid or punished for predicting.

## The account she kept afterwards
Alves rebuilt the position into index funds and kept one small allocation: a single company whose reimbursement pathway she had spent four months learning properly, filing by filing. It performed unremarkably. She described it to her accountant as the only holding she had ever owned where she could state, in advance and in writing, the three things that would determine whether she made money, and check each of them quarterly.`,
    answer: {
      summary:
        'Alves had genuine, hard-won expertise — and she deployed it on a question it did not cover. Her domain answered "will this molecule work in a human body?" The investment outcome turned on financing, reimbursement, patent litigation, capital structure, and commercial execution. She was not overconfident about medicine; she was right about medicine. Her error was in the boundary: she assumed that because her knowledge was adjacent to the subject matter, it extended to the decision. The sharpest evidence is that her best returns came from the two companies whose science she rated worst, which is what a result looks like when the variable you can read is not the variable that drives the outcome.',
      per_model: {
        circle_of_competence:
          'The model is about knowing where the edge of your genuine understanding sits — and, critically, that the edge is often not where the subject-matter boundary is. Alves stayed inside "medicine" and still stepped far outside what she actually understood, because the investment question was only nominally a medical one. Note what she did not do: she never asked what would have to be true for her to lose money, which would have surfaced dilution and reimbursement immediately. That is the practical test for the boundary, and it is available to anyone willing to ask it.',
      },
      common_mistake:
        'The obvious reading is overconfidence — a successful professional assuming her success transfers. But look at the evidence: her scientific calls were largely correct, so she was not overrating her own judgement in the domain she used. Calling this overconfidence implies the fix is more humility about biotech science, when in fact more humility there would have changed nothing. The failure was in mapping the boundary of what the decision required, not in rating her ability within it.',
      transfer:
        'This is the shape behind the engineer who assumes software skill transfers to running a software company, the doctor who assumes clinical authority transfers to public health policy, and the specialist consultant hired for adjacent work because the client cannot see where the specialism ends. The diagnostic question is not "do I know a lot about this area?" but "what specifically determines the outcome here, and do I have any edge on that?"',
    },
  },
];
