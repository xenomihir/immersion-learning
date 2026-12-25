/* Medium cases 001-010 — two interacting models each.
   The brief must never name either answer. Target 700-900 words. */

module.exports = [
  {
    code: 'MM-M-001',
    title: 'The Campaign That Won the Wrong Room',
    level: 'medium',
    domain: 'Marketing',
    setting: 'Enterprise software launch · 2021',
    models: ['audience', 'framing'],
    distractors: [
      'representation',
      'genre',
      'contrast',
      'narrative_instinct',
      'social_proof_safety_in_numbers',
      'the_map_is_not_the_territory',
      'first_conclusion_bias',
      'circle_of_competence',
    ],
    brief: `The campaign cost 4.1 million dollars and by every measure the marketing team tracked, it was the most successful in the company's history.

## What it achieved
Unaided brand awareness in the target sector went from 14 percent to 39 percent. The launch film had 2.4 million views. Three trade publications named the product among the year's notable releases. The team won two industry awards. Inbound enquiries rose 280 percent.

Closed revenue after four quarters was 11 percent below the pre-launch run rate.

## The product
The product was a data governance platform. It did one thing exceptionally well: it made a company's regulatory audit trail continuous and queryable, so that when a regulator asked who had accessed a particular customer record in March, the answer took ninety seconds instead of three weeks.

## The campaign
The creative direction was built around transformation and possibility. The film showed a young analyst having an insight, a team rallying, a product shipping. The headline was about unlocking the potential in your data. The website led with speed, collaboration, and innovation. It was, everyone agreed, genuinely good work — modern, confident, and a clear departure from the grey compliance advertising the category was known for.

## Who actually buys
The sales analysis after the fact laid out something the creative brief had never contained.

A platform of this kind is bought by a Chief Risk Officer or a Head of Compliance, almost always after a specific triggering event: a regulatory finding, a failed audit, an enforcement action at a competitor. The buyer is not seeking possibility. They are seeking to not be the person sitting in front of a regulator without an answer.

That buyer is typically fifty-five, has been personally named in a regulatory correspondence at least once, and evaluates purchases on whether they will still be defensible in a hearing three years from now. They do not watch launch films. They read the technical documentation, ask three peers at other institutions what they use, and require a reference call with someone who has been through an examination with the product in place.

Meanwhile the 280 percent enquiry increase was real and was almost entirely from a different population: data analysts, engineering managers, and innovation teams who found the film compelling and had no budget and no authority to buy a governance platform.

Sales spent two quarters working an enlarged pipeline of people who could not buy, while the compliance buyers who could were untouched by any of it.

## The second problem
The wording did more than reach the wrong people. It actively damaged the product's standing with the right ones.

Two of the three lost deals the sales team could reconstruct cited the same concern: the product had been presented as an innovation tool, and an innovation tool is not what a risk officer wants sitting between them and a regulator. One prospect's head of compliance said, in a call the account manager recorded in the notes, that he needed something boring, and that the advertising had made him wonder whether the vendor understood what the product was for.

The same capability — a continuous, queryable audit trail — could have been presented as evidentiary rigour, defensibility, or examination readiness. Those words describe the identical software and land on the identical buyer in an entirely different way. The presentation chosen had been selected for its appeal to the category's advertising conventions rather than for what it did in the mind of the person signing.

## The revision
The second campaign cost 600,000 dollars. It consisted of a technical white paper co-authored with a former regulator, a reference programme built around three named institutions that had been through an examination with the product, and a series of closed roundtables for heads of compliance.

It generated 31 enquiries. Nineteen became opportunities. Revenue in the following year was 62 percent above the pre-launch run rate.

The marketing director's note in the review conceded both errors at once: the first campaign had been built for the people who would enjoy it rather than the people who would buy, and the language it used had positioned the product as the opposite of what its buyer needed it to be.`,
    answer: {
      summary:
        'Two distinct failures compounded. The campaign was built for a population that could not buy — analysts and engineering managers who watched the film and had no budget — while the actual buyer was a compliance officer who does not watch launch films and evaluates on defensibility. Separately, the language chosen actively worked against the product with that buyer: presenting an audit-trail tool as an innovation platform made at least two risk officers doubt the vendor understood what it was for. The identical capability described as evidentiary rigour would have landed differently on the same person.',
      per_model: {
        audience:
          'Who the work is for determines everything about what it should be, and the creative brief never established that the buyer was a fifty-five-year-old risk officer acting after a triggering event rather than an enthusiastic analyst. The 280 percent enquiry rise is the clean evidence: the campaign reached a real population very effectively, and that population had no authority to purchase.',
        framing:
          'The same facts presented differently produce different judgements. A continuous queryable audit trail is one capability; called innovation it reads as risk, and called examination readiness it reads as safety. The compliance officer who said he needed something boring is reacting entirely to presentation, not to the software, which is what makes this separable from the targeting error.',
      },
      common_mistake:
        'The tempting single answer is that the company misunderstood its own market, which collapses two distinct failures into one. Reaching the wrong people and describing the product wrongly are independent: the second campaign could have reached compliance officers with the same innovation language and still failed, and the innovation framing shown to the right audience did fail in two reconstructed deals. Treating it as one error leads to fixing the targeting and keeping the language.',
      transfer:
        'The same pair governs a scientific paper written for a grant committee rather than a journal, a job application framed for the candidate rather than the hiring manager, public health messaging that reaches the already-persuaded, and a proposal that describes what a system does rather than which fear it removes. Ask who signs, then ask what word makes them feel safer.',
    },
  },

  {
    code: 'MM-M-002',
    title: 'The Post-Mortem That Wrote a Novel',
    level: 'medium',
    domain: 'Incident analysis',
    setting: 'Financial services outage · 2020',
    models: ['narrative_instinct', 'hindsight_bias'],
    distractors: [
      'first_conclusion_bias',
      'falsification_confirmation_bias',
      'availability_heuristic',
      'tendency_to_overestimate_consistency_of_behavior_fundamental_attribution_error',
      'plot',
      'representativeness_heuristic',
      'denial',
      'seeing_the_front',
    ],
    brief: `The payment platform was down for six hours on a Friday and the incident report ran to forty pages. It was clear, well written, and the executive committee found it entirely satisfying.

## The report's account
The report told a coherent story. A release had gone out on Thursday afternoon containing a change to the transaction reconciliation job. That change had a defect. The defect caused a gradual buildup of unreconciled records overnight, which exhausted a table partition at 06:40 on Friday, which took the platform down. The release had been approved by an engineer who had not run the full integration suite because he was under time pressure to make a month-end deadline.

The report's recommendations followed from the story: mandatory full-suite runs before release, a second approver for reconciliation changes, and a review of month-end deadline pressure.

## What the reviewer found
A staff engineer who had not been involved was asked to sanity-check it before publication, and her memo was not welcome.

She made two observations.

**The first was about how clean the story was.** Every element in the forty pages pointed in one direction, and every fact that had been included was a fact that fitted. She went back to the incident channel and pulled everything that had been said during the six hours.

In the first two hours the engineers on the call had considered, seriously and with evidence, four possible causes. A network partition in the primary region had genuine supporting evidence — there had been packet loss, unrelated, that morning. A downstream provider had been degraded for eleven minutes. A configuration change to the connection pool had gone out on Wednesday. And the reconciliation defect.

The report mentioned none of the first three. Not to dismiss them — it did not mention them at all. Once the cause was known, the narrative had been assembled backwards from it, and everything that did not serve the line was simply absent. The result read as though the path had been obvious throughout, which is precisely what the incident channel showed it had not been.

**The second was about the engineer.** The report described him as being under time pressure and skipping the integration suite, which was factually correct and, she argued, functioned as a character in a story rather than as a finding.

She pulled the data. Over the preceding twelve months, the full integration suite had been skipped on 61 percent of releases. It took 90 minutes and was flaky enough that engineers had learned to distrust it. Nineteen different engineers had skipped it. None of the other releases had caused an outage, so none had generated a report, so the practice had never been visible as a practice.

The engineer named in the report had done the ordinary thing that almost everyone did, on the one occasion when it happened to intersect with a defect. The report's account made his decision look like the pivotal choice, which meant the recommendation addressed his behaviour rather than a suite nobody trusted.

## What she proposed instead
Her memo argued that both features of the report came from the same place: a finished story is enormously more satisfying than an accurate account of a confused six hours, and once the ending is known the beginning rearranges itself to fit.

The revised report kept the technical chain and added two sections: the four hypotheses under live consideration and the evidence for each at the time, and the base rate of suite-skipping across the organisation.

The recommendations changed completely. Mandatory full-suite runs were dropped in favour of fixing the suite's flakiness and cutting its runtime, on the reasoning that a mandate against a 61 percent behaviour would produce either a worse bottleneck or more creative avoidance.`,
    answer: {
      summary:
        'The report assembled a single clean causal line backwards from the known outcome, silently omitting the three other hypotheses that had genuine supporting evidence during the incident, so the path read as obvious when the channel showed it had not been. It also cast the releasing engineer as the pivotal actor, when the data showed suite-skipping ran at 61 percent across nineteen engineers and only became visible on the one occasion it coincided with a defect. Both features made the account satisfying and misdirected every recommendation.',
      per_model: {
        narrative_instinct:
          'People construct and prefer coherent stories, with actors, decisions, and a causal line, and a forty-page report with a named engineer making a fateful choice is that shape exactly. The tell is what got left out: three live hypotheses with real evidence are simply absent, not argued against, because they do not fit the line. The story was not falsified so much as assembled.',
        hindsight_bias:
          'Once the outcome is known it becomes almost impossible to reconstruct how uncertain things were beforehand, and the path appears inevitable. The incident channel is the counter-evidence the reviewer used — four hypotheses, seriously held, with supporting facts — none of which survived into a report written after the answer was in hand.',
      },
      common_mistake:
        'This is easily read as confirmation bias: the team settled on a cause and gathered evidence for it. But the report was written after the cause was confirmed, not while it was contested, and the engineers had in fact cycled through four hypotheses without clinging to any. What happened afterwards was reconstruction rather than selective search — the difference matters, because a confirmation diagnosis suggests better evidence-gathering during the incident, when the incident handling was sound and the reporting was not.',
      transfer:
        'The same pair distorts accident investigations, market post-mortems explaining yesterday\'s move, biographies of successful founders, and any review conducted after the result is known. The corrective is procedural: record what was believed and considered while the outcome was still open, and compare base rates before naming any individual decision as pivotal.',
    },
  },

  {
    code: 'MM-M-003',
    title: 'The Shortage That Made Itself',
    level: 'medium',
    domain: 'Consumer behaviour',
    setting: 'Retail supply · 2021',
    models: ['social_proof_safety_in_numbers', 'availability_heuristic'],
    distractors: [
      'scarcity',
      'supply_and_demand',
      'feedback_loops',
      'critical_mass',
      'narrative_instinct',
      'bubbles',
      'tendency_to_want_to_do_something_fight_flight_intervention_demonstration_of_value_etc',
      'equilibrium',
    ],
    brief: `There was no shortage of cooking oil in the country in March. By the end of April there was, and nothing had happened to the supply.

## The sequence
A trade publication ran a piece on 14 March noting that two overseas producers had reduced output and that wholesale prices might rise later in the year. The article was accurate, measured, and specifically said that retail availability was not expected to be affected.

A regional newspaper picked it up on 17 March under a headline about cooking oil supplies. A television news segment on 19 March filmed a supermarket aisle in which one facing was empty for ordinary restocking reasons, with a reporter standing in front of it.

From 20 March, purchases of cooking oil ran at roughly four times normal volume.

## What shoppers were actually doing
Post-hoc interviews with several hundred shoppers found something that surprised the researchers: very few of them said they believed there was a shortage.

What they said, in one form or another, was that they had seen other people buying it. The dominant reported reason for purchasing three bottles instead of one was that the shelf was emptier than usual and other trolleys had several bottles in them. A significant number described feeling faintly foolish while doing it and doing it anyway, on the grounds that if everyone else was buying and they did not, they would be the ones without oil.

The second reported factor was the television segment. Shoppers who had seen it estimated the severity of the situation far higher than those who had not, and the estimate did not track anything about their own local availability. One image of one empty facing, easily recalled, was doing more work in their judgement than the full shelves they had personally walked past for three weeks.

## The mechanics of the empty shelf
A supermarket holds roughly two to three days of cover on a staple. Normal demand is extremely stable, which is what makes tight cover economic.

At four times normal demand, two days of cover disappears in twelve hours. Replenishment runs nightly on a schedule set by forecast demand, so the following morning's delivery arrives sized for a normal day.

By 22 March shelves were genuinely empty, and now every shopper entering the store saw direct evidence of a shortage. The estimate that had been driven by a television image was now confirmed by the shelf in front of them, which had been emptied by people acting on the television image.

Purchasing rose to six times normal. Two retailers imposed limits, which several outlets reported as confirmation that the situation was serious.

## What ended it
Nothing was done about supply, because nothing was wrong with supply. Imports over the period were within 3 percent of the prior year.

The episode ended when households ran out of storage space and had, collectively, somewhere between four and nine months of cooking oil in their cupboards. Purchasing fell below normal for eleven weeks as that stock was worked through, and two retailers ended up discounting to clear inventory they had ordered at the peak.

The retail analysis afterwards estimated the total cost across the sector at 40 million pounds in expedited logistics, excess ordering, and subsequent markdowns — for an event in which the quantity of cooking oil entering the country never changed.

## The one retailer that did better
A discount chain with 90 stores held availability throughout and did so by accident rather than foresight. Its replenishment for staples ran on a fixed weekly cycle rather than a demand forecast, because its systems were older and less responsive.

That inflexibility, which had been on an improvement roadmap for two years as a known weakness, meant its shelves refilled on schedule regardless of what the previous day's sales had said. Shoppers arriving found oil, did not see an emptying shelf, and did not see other trolleys stacked with bottles, so the behaviour never took hold in those stores.

The chain's operations director declined to draw a lesson from it publicly. Privately he noted that a system which cannot react to a signal also cannot amplify one.`,
    answer: {
      summary:
        'Supply never moved — imports were within 3 percent of the prior year — and a shortage appeared anyway. Shoppers largely did not believe there was one; they bought because other trolleys had several bottles and the shelf looked emptier, which is copying behaviour rather than responding to a belief about supply. Separately, a single easily recalled television image of one empty facing drove severity estimates far above what anyone\'s own local shelves justified. Together these produced four times normal demand against two days of cover, which manufactured the real empty shelves that then confirmed everyone\'s estimate.',
      per_model: {
        social_proof_safety_in_numbers:
          'When uncertain, people take the behaviour of others as information about what to do, and the interviews isolate this cleanly — shoppers reported buying because others were buying, several while feeling foolish about it, and few reported believing in a shortage. The behaviour propagated without the belief that would supposedly justify it.',
        availability_heuristic:
          'Judgements of likelihood and severity track how easily an instance comes to mind rather than its actual frequency. One vivid televised image of a single empty facing outweighed three weeks of personally observed full shelves, and the measured gap between viewers and non-viewers in severity estimates is the evidence.',
      },
      common_mistake:
        'The obvious label is a reinforcing loop — empty shelves cause buying which causes empty shelves — and that loop is genuinely present from 22 March. But it cannot explain the start. On 20 March the shelves were normal and purchasing had already quadrupled, so something had to initiate the behaviour before any physical evidence existed. A loop framing describes the amplification and is silent on the ignition, which is where both human mechanisms did their work.',
      transfer:
        'The same pair drives bank runs, fuel panics, share price momentum, restaurant queues that lengthen because they are long, and the disproportionate fear that follows a televised rare event. The diagnostic: check whether the behaviour is being justified by a belief people actually hold, and check whether the vivid instance driving everyone\'s estimate is representative of anything.',
    },
  },

  {
    code: 'MM-M-004',
    title: 'The Programme That Could Not Be Stopped',
    level: 'medium',
    domain: 'Project governance',
    setting: 'Public sector IT · 2016-2022',
    models: ['commitment_consistency_bias', 'denial'],
    distractors: [
      'inertia',
      'self_preservation',
      'bias_from_incentives',
      'multiply_by_zero',
      'first_conclusion_bias',
      'falsification_confirmation_bias',
      'hierarchical_organization',
      'debt',
    ],
    brief: `The case management replacement was approved in 2016 with a budget of 84 million pounds and a three-year timetable. It was cancelled in 2022 having spent 310 million and delivered a system used by one of the eleven intended agencies.

## The decision points
An independent review identified eleven separate moments at which the programme could have been stopped, and reconstructed what happened at each.

**2017, month 14.** The first integration milestone was missed by seven months. The programme board's paper described the delay as recoverable and approved a revised plan. The paper's own risk annexe noted that the integration approach had not been proven at any scale and that the supplier had not delivered a comparable system before. The board discussed the timetable and did not discuss the annexe.

**2018, month 26.** An external assurance review rated the programme red and recommended a fundamental replan. The programme director's response was a twelve-page rebuttal. The board accepted the rebuttal. Two board members later told the review they had found it unconvincing at the time and had not said so, because the programme had by then been publicly announced twice and a minister had named it in a speech.

**2019, month 38.** The pilot agency's user acceptance testing recorded 1,400 defects, of which 210 were rated critical. The programme reported to the board that testing had identified a number of issues typical of a system at that stage. Nobody asked what the typical number was. Nobody at the meeting had a comparison.

**2020, month 50.** Spend passed the original budget. The board paper leading into that meeting was titled "Path to Delivery" and contained no option to stop. The review found that no paper put to the board in six years had ever contained a stop option, and that no one had asked for one.

## The two things the review identified
The review was careful to distinguish two mechanisms that had operated together and that it thought were usually conflated.

The first was about consistency with a position already taken. Each escalation of commitment made the next one easier and reversal harder, because stopping would have meant that the previous decision had been wrong — and the people assessing whether to continue were largely the same people who had decided to continue last time. By 2020 the board contained no member who had not personally approved at least four continuations. A stop decision was not merely a judgement about the programme; it was a judgement about themselves.

The second was about what got absorbed. The review noted that the evidence had not been hidden at any point. The 2017 risk annexe, the 2018 red rating, the 210 critical defects were all in front of the board, in writing, on time. What happened was that each was systematically reinterpreted into a form that did not require action: a delay became recoverable, a red rating became a difference of professional opinion, 1,400 defects became a normal stage of testing.

The review's most quoted line was that the programme had never lacked information and had never lacked governance, and had instead possessed an unusually robust capacity to look directly at evidence of failure and continue.

## The end
The programme was stopped in 2022 by a new permanent secretary in her fourth week, on the basis of the same assurance reports that had been circulating for four years. She told the review that the papers had made it obvious, and that she could not account for why it had required someone new except that she had not been in any of the previous rooms.

The eleven agencies that were to have received the system continued on their existing platforms, three of which were themselves overdue for replacement.`,
    answer: {
      summary:
        'Every escalation made reversal harder because stopping would have meant that previous decisions — taken by the same people, repeatedly — had been wrong, so a stop decision became a judgement about the board itself, and no paper in six years ever contained one. Alongside that, evidence of failure was never hidden and never acted on: a seven-month slip became recoverable, a red assurance rating became a difference of professional opinion, and 210 critical defects became a normal stage of testing. The fact that a newcomer stopped it in four weeks on the same evidence isolates both mechanisms precisely.',
      per_model: {
        commitment_consistency_bias:
          'Having taken a position, people work to remain consistent with it, and the pressure grows with each public and personal repetition. The structural detail is decisive: by 2020 every board member had personally approved at least four continuations, so continuing was the only choice that did not require them to convict their own prior judgement.',
        denial:
          'Evidence that would require an unwelcome conclusion gets reinterpreted rather than rejected outright. The review is explicit that nothing was concealed — the annexe, the red rating, and the defect count all arrived on time and in writing — and each was converted into a form that permitted continuation. That is a different failure from not knowing.',
      },
      common_mistake:
        'The natural single answer is that the programme had momentum and nobody stopped it, which is true and explains nothing about why. That framing predicts a programme drifting on in the absence of a decision, whereas this one was actively re-approved eleven times by people looking at damning evidence. Something had to convert that evidence into permission, and something had to make reversal personally costly — and a momentum reading has no account of either.',
      transfer:
        'The same pair sustains a failing acquisition, a research direction defended past its evidence, a relationship, a military engagement, and a product nobody will kill. The two practical counters are structural: put a named stop option in every paper so that continuing is a choice rather than a default, and get the periodic decision made by someone who did not make the last one.',
    },
  },

  {
    code: 'MM-M-005',
    title: 'The Depot They Never Visited',
    level: 'medium',
    domain: 'Operations management',
    setting: 'Parcel network · 2019',
    models: ['seeing_the_front', 'tendency_to_overestimate_consistency_of_behavior_fundamental_attribution_error'],
    distractors: [
      'the_map_is_not_the_territory',
      'relativity',
      'bias_from_incentives',
      'hierarchical_organization',
      'tendency_to_stereotype',
      'sampling',
      'trust',
      'bottlenecks',
    ],
    brief: `Depot 14 had the worst performance in the network on the two measures that headquarters tracked: parcels scanned per hour, and mis-sorts per thousand.

## The head office view
The pattern had been stable for three years. Depot 14 ran about 18 percent below network average on productivity and roughly double the network mis-sort rate.

The operations director's assessment, supported by the data and consistent across three years, was that Depot 14 had a workforce culture problem. The phrase used in the quarterly review was that the site had never taken ownership of its numbers. Two site managers had been replaced. A performance improvement programme had run twice. Targeted training had been delivered. Nothing had moved.

The third replacement manager was appointed in 2019, and the director's brief to her was to address attitudes on the floor.

## What she found in her first fortnight
She spent it on the sorting floor on night shift, which — as she noted in her first report, in a sentence the director did not enjoy — was something no head office visitor had done in the three years the depot had been under scrutiny. Two site visits had occurred, both daytime, both accompanied, both lasting under three hours.

The findings were almost entirely physical.

**The building was the wrong shape.** Depot 14 was a converted 1970s warehouse with a structural column grid that forced the main sorting belt into an L. Every parcel travelling the network's standard sort path had to be manually transferred at the corner. That transfer was about 1.4 seconds per parcel and accounted for nearly the whole productivity gap when multiplied by volume.

**The chute labelling was ambiguous.** Because of the L, the chute numbering ran anticlockwise, opposite to every other depot in the network. Agency staff — who made up 40 percent of the night workforce and moved between depots — arrived with the standard layout in their hands and sorted into the wrong chutes. Mis-sorts were concentrated overwhelmingly in the first three shifts of any agency worker's assignment, which the depot's own logs showed and which had never been analysed.

**The scanners were an older model.** Depot 14 had not been included in a 2017 hardware refresh because its volumes were below the threshold for the business case. The older units took roughly 0.6 seconds longer per scan and failed to read damaged labels at about three times the rate.

None of this was hidden. All of it was visible to anyone standing on the floor at 2am.

## What the manager wrote
Her report made a second point that was harder for head office to hear than the first.

Three years of assessment had attributed a stable performance gap to the disposition of the people working there. The same workers, on the same shifts, with a straightened belt, corrected chute labels, and current scanners, moved to 4 percent above network average within seven months — with no change of personnel, no new training, and no improvement programme.

The attitudes head office had been diagnosing had been an inference drawn from a number, made by people who had never been in the building at the hour the number was produced. The workforce had been doing an unusually difficult version of the job, competently, for three years, and had been told twice that the problem was their ownership.

## What head office did with the report
The operations director's initial response was to question the sample, on the grounds that a fortnight on one depot's night shift was a thin basis for overturning three years of data.

The manager's reply was that she was not disputing the data. The productivity gap and the mis-sort rate were exactly as reported, and she had found nothing to suggest otherwise. What she disputed was the explanation attached to them, which had been supplied by nobody who had observed the work and had never been tested against anything.

The network subsequently required that any site placed on a performance improvement programme first receive a physical assessment conducted during the shift where the performance gap occurred. Four further sites were assessed in the following year. Three had layout or equipment causes that accounted for most of their gap.`,
    answer: {
      summary:
        'Three years of stable underperformance had a wholly physical explanation — an L-shaped belt forcing a 1.4-second manual transfer on every parcel, anticlockwise chute numbering that misled agency staff arriving with the standard layout, and pre-refresh scanners running 0.6 seconds slower. All of it was visible to anyone on the floor at 2am, and nobody from head office had ever been there at that hour. Meanwhile the gap had been attributed to workforce attitude, and the same people on the same shifts went 4 percent above network average once the conditions changed.',
      per_model: {
        seeing_the_front:
          'Decisions made from reports miss what is obvious to anyone present at the place the work happens. The decisive detail is the specificity: two daytime visits under three hours in three years, while the measured problem occurred on night shift. Everything the new manager found required no analysis at all — only being in the building at the right hour.',
        tendency_to_overestimate_consistency_of_behavior_fundamental_attribution_error:
          'A persistent performance gap was explained by the character and disposition of the people rather than by the conditions they worked in. The controlled test is unusually clean: identical personnel, identical shifts, changed environment, performance moving from 18 percent below to 4 percent above.',
      },
      common_mistake:
        'A tempting single answer is that the metrics misled — head office was steering by numbers detached from reality. But the numbers were accurate. Depot 14 genuinely was 18 percent slower with double the mis-sorts, and a corrected metric would have shown the same thing. The failure was not in what was measured but in never going to look at why, and then filling the explanatory gap with a judgement about people.',
      transfer:
        'The same pair produces policy written about a service nobody has queued for, a manager diagnosing motivation in a team whose tooling is broken, a teacher\'s assessment of a pupil with undiagnosed hearing loss, and any persistent gap explained by attitude. Before attributing an outcome to who someone is, go and stand where they stand at the hour it happens.',
    },
  },

  {
    code: 'MM-M-006',
    title: 'The Competitor With Nothing to Lose',
    level: 'medium',
    domain: 'Competitive strategy',
    setting: 'Legal services · 2018-2023',
    models: ['asymmetric_warfare', 'contrast'],
    distractors: [
      'monopoly_and_competition',
      'creative_destruction',
      'niches',
      'framing',
      'scale',
      'evolution_part_two_adaptation_and_the_red_queen_effect',
      'specialization',
      'leverage',
    ],
    brief: `Brackley & Vane had 340 lawyers, eleven offices, and a corporate practice that had been among the region's three largest for two decades. Between 2018 and 2023 it lost roughly 40 percent of its mid-market corporate work to a firm with nineteen lawyers.

## The challenger
Tolley Legal did not attempt to be a smaller Brackley & Vane. Its founders had been partners at a firm of that kind and had built something structured around the incumbents' constraints rather than their own ambitions.

Where Brackley billed by the hour, Tolley quoted fixed fees for defined transaction types and published them. Where Brackley staffed a transaction with a partner, two associates, and a trainee, Tolley used one senior lawyer and software for document review. Where Brackley had eleven offices, Tolley had none and met clients at their premises.

## Why the incumbent could not copy it
Brackley's management examined the fixed-fee model three times in five years and declined it each time, for reasons that were correct.

Roughly 60 percent of Brackley's cost base was fixed: eleven office leases with an average of nine years remaining, a partnership structure in which profit share was calculated on billable hours, a management accounting system built around hourly recovery, and an associate promotion track that assumed a leverage ratio of four to one.

Moving to fixed fees would have collapsed recovery against that cost base immediately, while the savings — smaller teams, less office space — would have arrived over years as leases expired and partners retired. The transition arithmetic was genuinely unsurvivable, and Tolley's founders had known it would be when they designed the model, because they had sat in Brackley's management meetings.

The asymmetry was not that Tolley was better. On any measure of capability, Brackley was stronger: deeper expertise, more specialisms, better precedent library, higher-calibre lateral hires. The asymmetry was that Tolley had no fixed cost base to protect and could therefore fight in a way its larger opponent could not answer without destroying itself.

## The second thing Tolley did
Fixed fees alone would not have moved 40 percent of a market. What turned a pricing difference into a decision was how it was presented.

Tolley's proposals showed, on the first page, the fixed fee alongside the client's own average spend with their existing firm for the same transaction type, drawn from figures the client supplied. A general counsel looking at 78,000 pounds next to their own historic 214,000 pounds is not evaluating a fee; they are looking at a gap.

Brackley's proposals quoted hourly rates and an estimate. An estimate of 190,000 pounds read as a number. Placed beside 78,000 it read as something else entirely, and Brackley had no control over the second document.

The firm's business development director eventually identified this as the sharper of the two problems. Brackley's fees had been defensible for twenty years because they were assessed against other similar firms, all of whom charged similarly. Tolley had changed what its fee sat next to, and the same 190,000 pounds that had been unremarkable in 2017 was, against a published alternative, the central fact of every pitch.

## Where it went
Brackley withdrew from the mid-market entirely in 2023 and concentrated on complex work where hourly billing remained the norm and where Tolley's model did not reach. Revenue fell 22 percent and profit per partner rose, which the managing partner described as the only available move rather than a strategy.

## What the incumbent tried first
Before withdrawing, Brackley spent eighteen months on two responses, both of which failed for the same underlying reason.

It launched a fixed-fee sub-brand staffed from the existing firm, which had to carry an allocation of the same offices and the same partner profit share, and therefore priced at 140,000 pounds rather than 78,000. Clients treated it as a slightly cheaper Brackley, which is what it was.

It then attempted to compete on value rather than price, producing material on depth of expertise and transaction experience. The business development director's assessment was that this argument was true, was the firm's genuine strength, and arrived in a room where the client had already seen two numbers side by side and had stopped listening.`,
    answer: {
      summary:
        'Tolley did not out-compete Brackley on capability — Brackley was stronger on every measure. It chose a form of competition its larger opponent could not answer: fixed fees against a 60 percent fixed cost base of long leases, hours-based profit sharing, and a four-to-one leverage model, where the transition arithmetic was genuinely unsurvivable. Separately, publishing the fee beside the client\'s own historic spend changed what Brackley\'s 190,000 pound estimate was judged against, turning a number that had been unremarkable for twenty years into the central fact of every pitch.',
      per_model: {
        asymmetric_warfare:
          'A weaker party wins by fighting on terms the stronger one cannot match without damaging itself. The case names the mechanism precisely: Tolley had no fixed cost base to protect, and Brackley examined the same model three times and correctly declined it each time. The incumbent\'s inability to respond came from its strengths, not its weaknesses.',
        contrast:
          'Judgement is comparative, and what a thing is placed beside determines how it reads. The identical 190,000 pound estimate was defensible for twenty years while it sat beside similar firms and became the problem the moment it sat beside a published 78,000. Brackley had no control over the second number, which is what made the comparison so effective.',
      },
      common_mistake:
        'This looks like a new entrant displacing an incumbent with a superior model, which is the usual disruption story. But that framing implies Brackley was slow or blind, and the case shows the opposite: management examined the model three times and each rejection was analytically correct given its cost base. Nothing about better foresight would have helped. What mattered was that one party could adopt a posture the other could not, and that the comparison was made visible at the point of decision.',
      transfer:
        'The same pair appears in insurgencies against conventional armies, open-source software against licensed vendors, discount airlines against flag carriers, and any challenger that publishes a price an incumbent cannot match. When assessing a small competitor, ask what they can do that you would have to dismantle yourself to copy, and what your offer is currently being placed beside.',
    },
  },

  {
    code: 'MM-M-007',
    title: 'The Screening Test That Found Nothing',
    level: 'medium',
    domain: 'Medical screening',
    setting: 'Occupational health · 2019',
    models: ['failure_to_account_for_base_rates', 'representativeness_heuristic'],
    distractors: [
      'sampling',
      'probabilistic_thinking',
      'randomness',
      'tendency_to_overgeneralize_from_small_samples',
      'survivorship_bias',
      'tendency_to_stereotype',
      'first_conclusion_bias',
      'regression_to_the_mean',
    ],
    brief: `The company had 40,000 employees and a new chief medical officer with a proposal: annual screening for a serious cardiac condition using a test with excellent published characteristics.

## The test
The test detected the condition in 94 percent of people who had it, and returned a positive result in 4 percent of people who did not. Both figures came from large validated studies and neither was disputed.

The proposal's business case reasoned that a test which is right 94 percent of the time, applied to a workforce, would identify roughly 94 percent of affected employees in time for treatment.

## What the occupational health physician worked out
She was asked to review it and returned a single page of arithmetic.

The condition's prevalence in a working-age population of this profile is about 1 in 2,000, or 0.05 percent. In 40,000 employees, that is approximately **20 people** with the condition.

Of those 20, the test would correctly identify 19.

Of the 39,980 without it, the test would return a positive result for 4 percent — approximately **1,599 people**.

So the screening would produce about 1,618 positive results, of which 19 would be correct. An employee receiving a positive result had roughly a **1.2 percent** chance of actually having the condition.

The business case had implicitly treated the 94 percent as the answer to "if the test says I have it, do I?" It is the answer to a different question: "if I have it, will the test say so?" Those two are only close when the condition is common, and at 1 in 2,000 they are not remotely close.

## The downstream cost
The physician then costed what 1,599 false positives would do.

Each positive result required a confirmatory cardiac workup: an echocardiogram, a referral, and in most cases a period of several weeks of waiting. The confirmatory pathway itself carried a small complication rate. Employees with a positive result would be advised to avoid certain duties pending confirmation, which for a workforce including drivers and plant operators meant temporary redeployment for around 1,600 people annually.

She noted, from the literature, that a substantial minority of people cleared by confirmatory testing after a false positive continue to report anxiety and altered behaviour for a year or more.

## The second error
The chief medical officer's revised proposal narrowed the screening to a high-risk subgroup, which was the correct direction. His method of defining the subgroup was not.

He proposed screening employees who matched the clinical picture of the condition: middle-aged, overweight, sedentary, family history. The physician's objection was that this description is also the picture of a very large fraction of the workforce, and that the condition in question is in fact weakly associated with several of those features and strongly associated with one uncommon one — a particular pattern on a resting ECG present in about 2 percent of adults.

Selecting on how closely someone resembled a mental image of a cardiac patient felt like risk stratification and was not. It would have selected roughly 9,000 employees, most of whom carried no elevated risk of this specific condition, while missing thin and active employees who carried the actual marker.

## What was adopted
Screening was restricted to employees with the ECG pattern, about 800 people, in whom prevalence is roughly 1 in 90. At that prevalence the same test yields a positive predictive value near 20 percent — still requiring confirmation, but a defensible pathway rather than 1,599 unnecessary workups.

## What the chief medical officer said afterwards
He made a point at the review that the physician recorded with some sympathy. Nothing in his medical training had been wrong, and he had not misread the studies; the 94 percent figure was correctly reported and correctly understood as a property of the test.

What he had not done was ask what happens when a property of the test meets a property of the population. Those are separate facts that live in separate places — one in the validation literature, one in an epidemiology table — and no document he had read contained both.

The review's recommendation was accordingly procedural rather than educational: any screening proposal put to the company must state, on its first page, the expected number of true positives and false positives at the intended population's prevalence, in whole people rather than percentages.`,
    answer: {
      summary:
        'A test that detects 94 percent of true cases produces 1,618 positives in 40,000 people when prevalence is 1 in 2,000, of which only 19 are correct — a 1.2 percent chance that a positive means anything. The business case had read the 94 percent as answering "if the test says so, do I have it?" when it answers the reverse, and the two only coincide when the condition is common. The revised proposal then selected a subgroup by how closely people matched a mental picture of a cardiac patient, which would have caught 9,000 mostly low-risk employees while missing the thin active ones carrying the actual marker.',
      per_model: {
        failure_to_account_for_base_rates:
          'How often the condition occurs in the population dominates what any positive result means, and ignoring it inverts the conclusion entirely. The arithmetic is the whole lesson: identical test, identical accuracy, and a positive result that means 1.2 percent at one prevalence and 20 percent at another.',
        representativeness_heuristic:
          'Judging likelihood by resemblance to a mental prototype rather than by actual predictive association. The proposed subgroup looked exactly like a cardiac patient and was selected for that reason, while the genuinely predictive marker — an uncommon ECG pattern — carries no resemblance to anything and appears in people who look entirely healthy.',
      },
      common_mistake:
        'Calling this a probability error captures the flavour and not the content, since everyone involved was reasoning about probabilities and using correct published figures. Nothing was miscalculated. The first failure was omitting one specific quantity — how common the condition is — which is what converts a sensitivity figure into a meaningful answer, and the second was substituting resemblance for association when that quantity was finally taken seriously.',
      transfer:
        'The same pair governs airport security alerts, fraud detection systems, drug testing in low-prevalence populations, hiring on the basis of who looks like a strong candidate, and any rare-event screening. Two questions catch both: how common is this in the group I am testing, and is the feature I am selecting on predictive or merely typical?',
    },
  },

  {
    code: 'MM-M-008',
    title: 'The Lawsuit Neither Side Could File',
    level: 'medium',
    domain: 'Intellectual property',
    setting: 'Semiconductor patents · 2014-2020',
    models: ['mutually_assured_destruction', 'two_front_war'],
    distractors: [
      'cooperation',
      'monopoly_and_competition',
      'equilibrium',
      'trust',
      'asymmetric_warfare',
      'reciprocity',
      'counterinsurgency',
      'interdependence',
    ],
    brief: `Two semiconductor companies of comparable size held patent portfolios that read directly onto each other's products. Neither sued the other for six years, and the reason was not goodwill.

## The position
Each firm's legal analysis had reached the same conclusion independently. Company A's portfolio contained roughly 40 patents that A's counsel believed B infringed, several of them foundational to B's highest-margin product line. Company B's portfolio contained a comparable set pointing the other way.

Litigation by either party would have been met immediately by counterclaims. The realistic outcome, on both sides' modelling, was three to five years of proceedings, legal costs in the region of 90 million dollars each, injunction risk against product lines representing a third of revenue for both, and a settlement that would most likely arrive at a cross-licence — which is what they already had in practice without paying for it.

Both firms understood that the other understood this. That mutual understanding was the whole of the arrangement. There was no agreement, no contract, and no communication on the subject.

## What made it hold
The stability depended on three conditions that the general counsel of Company A listed in an internal note.

Each side's portfolio had to remain credible, which required continued filing and maintenance costing both firms a great deal annually for a capability neither intended to use.

Each side had to be able to see the other's position, which is why both continued to publish and to let the other's counsel understand the portfolio's shape rather than concealing it.

And neither could acquire a decisive advantage, because the arrangement rested on symmetry rather than on restraint.

## What broke it
In 2019 Company B acquired a smaller firm whose portfolio covered an area where A had almost nothing — a packaging technology relevant to A's next product generation but not its current one.

B's litigation counsel put forward an aggressive position: the acquisition gave B a front on which A could not counterclaim, and B should assert there while A's exposure was still prospective.

Company A's response was the more interesting part. Its general counsel's advice was not to seek a matching packaging portfolio, which would have taken years. It was to make clear, through the ordinary channels by which such things become known, that any action on the packaging front would be answered on the memory-interface front where A's position was strongest and where B's current revenue was concentrated.

The message was that B could not open a new front without reopening the old one, and that a party fighting on two fronts divides its resources and its attention while its opponent concentrates on the one that matters most.

B did not file. The acquisition was folded into B's defensive portfolio and a broadened cross-licence was negotiated in 2020 covering both areas.

## The cost of the arrangement
A's general counsel noted in his final memo before retiring that the arrangement had held for six years, had cost both firms perhaps 400 million dollars in maintaining portfolios neither used, and had been unquestionably cheaper than the alternative.

He also noted that it was not peace, and that describing it as a good relationship — as two industry articles had — misunderstood it entirely. Nothing about it depended on either party wanting to avoid harming the other.

## The part the industry got wrong
Two trade publications wrote the 2020 cross-licence up as evidence of a maturing industry learning to collaborate, and one quoted an analyst describing the two firms as having built a relationship of mutual trust.

The general counsel's memo addressed this directly. Nothing that had occurred between 2014 and 2020 required either party to trust the other about anything. The arrangement had worked precisely because it required no trust: each side's restraint was guaranteed by its own self-interest and by the other's visible capacity to retaliate, which is a considerably more reliable foundation than goodwill.

He added that a reader who took the collaboration framing seriously and applied it to their own negotiations would misjudge every one of them, because they would look for shared interest where they should be measuring relative capacity to inflict harm.`,
    answer: {
      summary:
        'Neither firm sued because each could destroy the other, both knew it, and both knew the other knew — an arrangement resting on symmetry rather than restraint, with no agreement and no communication. It required continued spending to keep each portfolio credible and visible. When an acquisition gave B a front A could not answer, A did not try to match it; it signalled that opening the new front would reopen the old one, forcing B to divide resources and attention across two theatres while A concentrated on the one carrying B\'s current revenue.',
      per_model: {
        mutually_assured_destruction:
          'Stability produced by each party\'s capacity to inflict unacceptable damage on the other, with the deterrent working only while it is credible, visible, and symmetric. The three conditions in the general counsel\'s note are exactly the ones this requires, and the closing memo\'s insistence that it was not peace and involved no goodwill is the essential point.',
        two_front_war:
          'Fighting in two theatres divides resources and attention while the opponent concentrates. A\'s counter-move did not neutralise the new front; it attached the old one to it, so that B\'s calculation stopped being about packaging alone and became about defending its highest-revenue line at the same time.',
      },
      common_mistake:
        'A natural reading is sustained cooperation between rivals who both benefit from not fighting, and the outcome does look cooperative. But mutual restraint requires the parties to be better off through the restraint itself, and here each would have attacked instantly given a decisive advantage — which is exactly what B\'s counsel proposed the moment one appeared. The stability came from symmetric capacity to destroy, not from any shared interest, and it lasted precisely as long as the symmetry did.',
      transfer:
        'The same pair governs nuclear deterrence, price wars neither retailer starts, employers in a small town who avoid poaching, and a company weighing litigation against a customer who is also a supplier. The practical questions: what makes my deterrent credible and visible, and can I make any new front my opponent opens reconnect to the one where I am strongest?',
    },
  },

  {
    code: 'MM-M-009',
    title: 'Ninety Seconds in the Control Room',
    level: 'medium',
    domain: 'Emergency response',
    setting: 'Chemical plant · 2017',
    models: ['influence_of_stress_including_breaking_points', 'first_conclusion_bias'],
    distractors: [
      'availability_heuristic',
      'falsification_confirmation_bias',
      'denial',
      'occam_s_razor',
      'tendency_to_want_to_do_something_fight_flight_intervention_demonstration_of_value_etc',
      'seeing_the_front',
      'hindsight_bias',
      'narrative_instinct',
    ],
    brief: `The release lasted eleven minutes and the investigation concentrated on ninety seconds in the middle of it.

## The situation
At 03:14 a high-pressure alarm sounded on a reactor. The night shift control room had two operators, one with nineteen years of experience and one with four.

The senior operator's first action, taken within about eight seconds, was to identify the cause as a blocked relief line. This was a reasonable hypothesis: it had happened twice in his career, the pressure profile was broadly consistent, and the response — opening a secondary vent path — was well drilled.

The actual cause was a cooling water failure on the reactor jacket, which produces a similar early pressure signature and requires an entirely different response.

## The ninety seconds
The investigation reconstructed the sequence from the control system log and the voice recording.

At 03:14:20 the senior operator announced the blocked relief line and began the vent procedure.

At 03:15:05 the junior operator said that the jacket outlet temperature was reading high. This was the single piece of information that distinguished the two causes, it was displayed on a screen four feet away, and it was correct.

At 03:15:11 the senior operator repeated the vent instruction.

At 03:15:40 the junior operator said the temperature again, more loudly.

At 03:16:02 the senior operator told him to focus on the vent.

At 03:16:50 the automatic trip fired and the release began.

The senior operator recognised the true cause at approximately 03:19, unprompted, and his subsequent actions were rapid and correct. In his interview he said he could not explain why he had not heard the temperature reading, that he remembered the junior operator speaking but not what he had said, and that he had been entirely certain about the relief line from the first few seconds.

## The two findings
The investigation identified two distinct mechanisms and was careful to separate them, because the site's initial instinct had been to conclude that the senior operator had been complacent.

**The first was about what the situation did to both men.** Under an alarm condition with rising pressure, attention narrows sharply, working memory contracts, and the ability to take in information that does not fit the current frame degrades measurably. The investigation cited the operator's inability to recall what was said to him twice as a documented feature of acute stress rather than as inattention. The junior operator's own performance degraded too: he had the correct information and repeated it more loudly rather than escalating, moving to the screen, or invoking the site's stop-work authority, which he was entitled to do and later said he had not thought of.

**The second was about how early the conclusion had formed.** Eight seconds is enough to generate a hypothesis and not enough to test one. Once formed, it functioned as the frame through which everything else was assessed, which is why the temperature reading did not register as contradiction — it did not register at all.

The investigation noted these were separable: a hypothesis formed in eight seconds is hard to displace under any conditions, and acute stress made the operator additionally unable to receive the evidence that would have displaced it. Either alone would have been survivable; the combination consumed ninety seconds the plant did not have.

## What changed
The site introduced a mandatory twenty-second diagnostic hold on non-imminent alarms, during which the operator states the hypothesis aloud and the second operator states one piece of evidence that would contradict it. It also gave the junior role an explicit escalation script, on the reasoning that speaking more loudly is what people do when the correct action is not already written down for them.`,
    answer: {
      summary:
        'A hypothesis formed in eight seconds became the frame through which everything after it was assessed, so the one distinguishing piece of evidence — jacket outlet temperature, correct, stated twice, four feet away — did not register as contradiction. Simultaneously, acute stress narrowed both men\'s attention: the senior operator could not recall what was said to him, and the junior operator repeated himself more loudly rather than escalating or invoking stop-work authority he did not think of. Either mechanism alone was survivable; together they consumed ninety seconds.',
      per_model: {
        influence_of_stress_including_breaking_points:
          'Acute stress narrows attention, contracts working memory, and degrades the intake of information that does not fit the current frame — and it amplifies whatever other tendencies are present. The evidence is behavioural rather than inferred: one man could not recall words spoken to him twice, and the other defaulted to volume instead of the escalation route available to him.',
        first_conclusion_bias:
          'The first plausible explanation to arrive occupies the mind and closes it to alternatives. Eight seconds is enough to generate a hypothesis and not to test one, and the subsequent instructions show the frame operating — the temperature was not rejected as evidence, it was never processed as evidence at all.',
      },
      common_mistake:
        'This is often labelled confirmation bias — an operator seeking support for his theory and discounting what conflicted. But he did not discount the temperature; the recording and his interview both indicate he never registered it. Confirmation implies evidence assessed and weighed down, which points you toward training people to consider disconfirming data. What actually happened needed a structural interrupt, because no amount of intending to consider evidence helps if the intake is closed.',
      transfer:
        'The same combination appears in emergency medicine when an early diagnosis anchors a resuscitation, in aviation when a crew fixates under warning conditions, in security incidents at 3am, and in any high-pressure decision made in seconds. The counters are structural rather than attitudinal: force a brief hold, require the hypothesis stated aloud, and give the junior person a script rather than hoping they speak up.',
    },
  },

  {
    code: 'MM-M-010',
    title: 'The Raise That Made Everyone Unhappy',
    level: 'medium',
    domain: 'Compensation',
    setting: 'Technology company · 2022',
    models: ['sensitivity_to_fairness', 'relative_satisfaction_misery_tendencies'],
    distractors: [
      'tendency_to_feel_envy_jealousy',
      'gresham_s_law',
      'bias_from_incentives',
      'social_proof_safety_in_numbers',
      'trust',
      'contrast',
      'relativity',
      'commitment_consistency_bias',
    ],
    brief: `The company spent an additional 9.4 million pounds on salaries in March and finished the year with its worst engagement scores in a decade.

## What was done
A benchmarking exercise found the company paying below market in several roles. The executive approved a correction. Every employee received an increase; the size varied by how far their role sat below benchmark, ranging from 2 percent to 19 percent.

Nobody's pay went down. The average increase was 7.8 percent against inflation of 4 percent. On any absolute measure every single employee was better off than before.

## The first reaction
The increases were communicated individually and confidentially, and for about a week the response was positive.

Then people talked to each other.

An engineer who received 6 percent discovered that a colleague of the same level, same tenure, and similar performance rating had received 14 percent. The difference was entirely explained by the benchmark: the colleague worked in a specialism where external market rates had moved sharply, and the engineer did not.

This was a defensible reason and the company explained it. It did not help, and the exit interviews explain why: the engineer's objection was not that 6 percent was too little. He said explicitly that he had been pleased with 6 percent until he learned what his colleague had received. His complaint was about the process — that a rule had been applied which he had not known existed, that he had no opportunity to argue his own market position, and that the company had made a decision about his relative worth without telling him the criteria.

## The second reaction
A wider pattern emerged in the engagement survey and it was not about the process.

Satisfaction with pay correlated almost not at all with the size of the increase received. It correlated strongly with the difference between a person's increase and the largest increase they knew about in their immediate team.

Employees who received 11 percent in teams where the maximum was 12 percent were content. Employees who received 11 percent in teams where someone received 19 percent were substantially less content than colleagues who had received 8 percent in a team topping out at 9.

The same 11 percent produced opposite responses depending entirely on what sat next to it. An absolute gain of 11 percent, well above inflation, registered as a loss.

## What the company concluded
The head of reward's review separated the two effects, because the remedies differ.

The process complaint was answerable. The company had applied an undisclosed rule to an outcome people cared about, given no route to contest it, and offered no explanation until asked. It published the benchmarking methodology the following year, disclosed the salary band and market position for every role, and created a mechanism for employees to submit market evidence. Process complaints fell sharply.

The comparison effect was not answerable in the same way, and the review said so. As long as increases vary — which they must, if market rates vary — people will evaluate their own against the best one they can see, and a majority will find themselves below it by construction. The company could reduce the visibility of the comparison, reduce the variance, or accept the effect. It chose to reduce variance slightly, disclose fully, and stop treating the resulting discontent as evidence that something had gone wrong.

The following year's exercise cost 6.1 million pounds, produced smaller average increases, and scored better on every measure.

## The thing that was hardest to accept
The executive's first instinct on seeing the survey was that the communication had been poor and that better messaging would have prevented the reaction.

The head of reward argued against this at some length. Better messaging would genuinely have helped with one of the two effects — the process complaint was a communication failure and was fixed by communication. It would have done nothing about the other, because no wording changes what an 11 percent award looks like once the recipient knows a colleague received 19.

Her paper's closing line was that the company had spent 9.4 million pounds making every employee better off and had been surprised when a majority of them felt worse, and that the surprise was the finding worth keeping.`,
    answer: {
      summary:
        'Two separate mechanisms produced the discontent. People objected to an undisclosed rule applied to something they cared about with no route to contest it — a complaint about process rather than amount, and one the company fixed by publishing the methodology and bands. Independently, satisfaction tracked the gap between a person\'s increase and the largest one they knew about rather than the increase itself: identical 11 percent awards produced contentment or resentment depending purely on what sat beside them, and an absolute gain well above inflation registered as a loss.',
      per_model: {
        sensitivity_to_fairness:
          'People respond powerfully to whether a process is just, independently of the outcome it produces. The engineer\'s own account is decisive — he was pleased with 6 percent and objected to a rule he had not known existed and could not contest. That complaint was answerable by disclosure and a mechanism for evidence, and disclosure did in fact resolve it.',
        relative_satisfaction_misery_tendencies:
          'Wellbeing is assessed against comparison points rather than in absolute terms, so the same outcome registers as a gain or a loss depending on what surrounds it. The survey isolates this: satisfaction correlated with the gap to the highest visible award and barely at all with the size received, with 11 percent outperforming and underperforming 8 percent depending on the team.',
      },
      common_mistake:
        'The obvious single label is envy — people resenting colleagues who got more. That covers part of the comparison effect and misses the process complaint entirely, which the exit interviews state plainly and which was fixed by publishing a methodology rather than by changing anyone\'s pay. It also mischaracterises the second effect, since employees were not resenting individuals but evaluating their own position against a reference point, which happens with impersonal benchmarks too.',
      transfer:
        'The same pair governs bonus rounds, promotion cycles, academic grant allocation, sibling treatment, and salary transparency debates generally. The practical split: process objections are genuinely fixable by disclosure and a route to contest, and comparison effects are a feature of how people evaluate rather than a problem to be solved — manage variance and visibility, and stop reading the residual discontent as failure.',
    },
  },
];
