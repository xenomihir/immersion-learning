/* Easy cases 051-060 — the remainder of Economics.
   One model each; the brief never names its answer. Target 650-750 words. */

module.exports = [
  {
    code: 'MM-E-051',
    title: 'The Roster That Solved the Wrong Problem',
    level: 'easy',
    domain: 'Healthcare staffing',
    setting: 'Ambulance service · 2019',
    models: ['optimization'],
    distractors: [
      'efficiency',
      'trade_offs',
      'global_and_local_maxima',
      'bottlenecks',
      'margin_of_safety',
      'the_map_is_not_the_territory',
      'bias_from_incentives',
      'law_of_diminishing_returns',
      'equilibrium',
    ],
    brief: `The regional ambulance service had installed a scheduling system that was, by every technical standard, excellent. It ingested three years of call data, modelled demand by hour, postcode, and category, and produced shift patterns that minimised a single defined quantity: the number of crew hours paid for that were not spent on a call.

That quantity had a name in the project business case — unproductive hours — and the system reduced it from 31 percent to 14 percent in eight months. The saving was around 4.2 million pounds annualised. The project won an internal award.

## The thing that got worse
Over the same eight months, the proportion of Category 1 calls — immediately life-threatening — reached within the seven-minute standard fell from 74 percent to 61 percent.

Nobody had gamed anything. The crews worked harder than they ever had. The system was doing exactly what it had been built to do.

## Why the two moved in opposite directions
An operations researcher brought in to reconcile the figures explained the mechanism in a way that made the outcome look inevitable in hindsight.

A crew sitting at a standby point doing nothing is, on the defined measure, waste. It is also the only thing that makes a fast response possible, because response time is determined by how close an available vehicle is when the call comes in, and calls arrive at random across a large geography.

The old roster had produced idle crews scattered across the region. Those idle crews were the response capability. The new roster had eliminated most of them by concentrating shifts into the hours and places where calls were densest, which meant that at any given moment almost every vehicle was already committed to a patient.

When a Category 1 call arrived in a thinly covered area, the nearest available vehicle was now twenty minutes away rather than six. The measure the system minimised and the outcome the service existed to deliver were, structurally, in opposition — and only one of them was in the objective function.

## The second-order effects
It got worse in ways the model had no way to represent.

With less slack, crews took meal breaks later or not at all, and late-shift overruns rose 40 percent. Overrun hours were paid at premium rates, which ate into the saving. Sickness absence rose from 5.1 percent to 8.3 percent over a year, which removed capacity, which tightened the roster further.

Handover delays at emergency departments — always a feature of the system — became far more damaging, because a vehicle queuing at a hospital no longer had a rested colleague somewhere with nothing to do.

## The revision
The service did not abandon the system. It changed what the system was told to minimise.

The new objective was the proportion of Category 1 calls responded to within seven minutes, subject to a cost ceiling, rather than cost subject to a response constraint. The two formulations sound similar and produce very different rosters: the second one buys idle capacity deliberately and places it where coverage is thinnest rather than where calls are densest.

Unproductive hours settled at 24 percent — worse than 14, better than 31. Category 1 performance recovered to 79 percent, above where it had started. Total cost rose about 1.1 million pounds against the low point and remained 3.1 million below the original baseline.

The researcher's note in the evaluation was the sentence the service put on the front of its subsequent business cases: a system will give you exactly what you asked for, and the hard part was never the mathematics but deciding what to put in the objective and what to leave as a constraint.

## What the researcher declined to do
The service asked her to build a composite measure that combined cost and response into a single score, which would have let one dashboard show whether things were improving.

She refused, and her reasoning was the most durable part of the engagement. A composite score, she said, re-creates the original problem in a more sophisticated form: it silently encodes an exchange rate between a patient's outcome and a pound, decides that rate once, on someone's assumption, and then buries it where nobody will ever see it again. Keeping the objective and the constraint separate forces the service to state the ceiling explicitly, in public, and to revisit it.`,
    answer: {
      summary:
        'The system minimised unproductive crew hours and did it superbly, cutting them from 31 to 14 percent. But idle crews scattered across the region were the response capability, so eliminating them pushed Category 1 performance from 74 to 61 percent. The measure being minimised and the outcome the service existed for were structurally opposed, and only one was in the objective. Reformulating it — maximise response performance subject to a cost ceiling, rather than minimise cost subject to a response constraint — produced better performance than the starting point at most of the saving.',
      per_model: {
        optimization:
          'Optimising means driving one defined quantity to its best value, and the result is entirely determined by which quantity you name and what you make a constraint. The case is a clean demonstration because the mathematics was never wrong: the system found a genuine optimum for the problem as stated. Reversing which term was the objective and which the constraint changed the answer completely while using the same model and the same data.',
      },
      common_mistake:
        'The natural label is a trade-off — cost against response time, with the service having pushed too far toward cost. That framing is true but leaves you arguing about where on the curve to sit. It misses the structural point that the two formulations are not points on one curve: minimising cost subject to response and maximising response subject to cost produced rosters of different shape, one concentrating crews where calls were dense and the other spreading them where coverage was thin.',
      transfer:
        'The same failure produces hospitals optimised for bed occupancy that cannot absorb a surge, factories optimised for utilisation that cannot take a rush order, code optimised for line count, and lives optimised for income. Before optimising anything, write down the objective and the constraints explicitly, then ask what the optimum looks like if you swap them.',
    },
  },

  {
    code: 'MM-E-052',
    title: 'The Feature That Cost a Release',
    level: 'easy',
    domain: 'Product development',
    setting: 'Medical device software · 2020',
    models: ['trade_offs'],
    distractors: [
      'optimization',
      'irreducibility',
      'multiply_by_zero',
      'bottlenecks',
      'scarcity',
      'margin_of_safety',
      'law_of_diminishing_returns',
      'debt',
      'trust',
    ],
    brief: `The argument in the room had been going for ninety minutes and both sides had stopped listening, which is usually a sign that the question being argued is not the question that needs answering.

## The two positions
The clinical lead wanted offline operation. Infusion pumps in the product's target markets frequently sat in wards with unreliable network coverage, and a pump that stopped delivering because it could not reach a server was, in her phrase, a device that fails exactly when the building is having a bad day.

The security lead wanted every dose calculation validated server-side before administration. The drug library was the safety-critical component; a corrupted or stale local copy was the failure mode that had produced two recalls elsewhere in the industry, and server-side validation was the control that made it impossible.

Both were right. That was the whole difficulty.

## Why no clever solution existed
The team spent three weeks looking for one, and the engineering director's summary of the search is worth reading carefully.

Cached validation with a time limit worked, but the time limit was the whole question: a cache valid for four hours is a four-hour window of unvalidated dosing, and a cache valid for four minutes does not survive the outages the clinical lead was worried about.

Signed local libraries reduced corruption risk and did nothing about staleness, which was the actual recall cause.

A local validating service on ward hardware moved the problem rather than solving it, and introduced a new device the hospital would have to maintain.

Every option traded some amount of availability for some amount of validation certainty. The rate of exchange varied — some designs gave up very little of one for a lot of the other — but no design gave up nothing. The two properties were in genuine tension, because one requires the device to act without confirmation and the other requires confirmation before action.

## How the decision was actually made
The director stopped the search and reframed the question. The team was not looking for a design with no cost; it was choosing what to pay and in which currency.

That made the decision answerable with evidence rather than argument. They gathered two things: the distribution of network outage durations across 40 representative hospital sites, and the clinical consequence profile of a stale library by drug category.

The outage data showed a long tail — median 90 seconds, but 8 percent of outages exceeded two hours. The consequence data showed that staleness risk was concentrated almost entirely in a small set of high-alert drugs.

## What they built
The design that shipped offered offline operation with a twelve-hour cache for the drug library generally, and hard server-side validation with no offline path for eleven high-alert drug classes.

This is not a compromise in the sense of splitting the difference. It pays for availability in the place where the cost of doing so is low, and pays for validation certainty in the place where the cost of not doing so is high. The clinical lead lost the argument for eleven drug classes. The security lead lost it for everything else.

Both signed the design, and the director's note recorded that the three weeks looking for a solution without cost had been the least productive part of the project, and the twenty minutes spent establishing what the exchange rate actually was had been the most.

## The part that took longest
The eleven high-alert classes were not obvious and were not settled by the engineering team. Identifying them required a clinical working group, a review of adverse event databases, and three rounds of disagreement about two borderline drug families.

That work is the real content of the decision. Once you accept that you are choosing where to spend, the question becomes an empirical one about where the consequences fall, and empirical questions require somebody to go and find out. The three weeks searching for a costless design had felt like engineering and produced nothing; the six weeks classifying drugs felt like administration and produced the product.

## What shipped
The device was approved in two markets in 2021. The twelve-hour cache has, in four years of field data, never been the proximate factor in a reported dosing incident, and the high-alert restriction has three times prevented administration from a stale library.`,
    answer: {
      summary:
        'Offline availability and server-side validation are in genuine tension: one requires acting without confirmation, the other requires confirmation before acting. Three weeks of searching found no design that gave up nothing — only designs with different exchange rates. The decision became answerable once the team stopped looking for a costless option and started measuring what each currency was worth where: outage duration distribution across 40 sites, and staleness consequence by drug category. The result pays for availability where it is cheap and for certainty where the alternative is expensive.',
      per_model: {
        trade_offs:
          'Some properties cannot both be maximised, and choosing more of one necessarily means accepting less of the other. The valuable move in the case is not accepting the trade but characterising it: establishing the exchange rate empirically, then spending differently in different parts of the product where the rate differs. That is what separates a real decision from splitting the difference.',
      },
      common_mistake:
        'This looks like an optimisation problem — find the design that best balances two objectives. But optimisation presupposes a single objective function and a search space, and the three weeks of searching found precisely that no such formulation existed that avoided the cost. What the team faced was a structural incompatibility between two properties, where the only question was what to pay and where, not how to compute a best point.',
      transfer:
        'The same tension governs speed against safety, consistency against availability in distributed systems, privacy against personalisation, breadth against depth in a career, and cost against resilience everywhere. When two goals resist every clever design, stop looking and start measuring the exchange rate — it is usually different in different parts of the problem.',
    },
  },

  {
    code: 'MM-E-053',
    title: 'The Workshop That Made One Part',
    level: 'easy',
    domain: 'Precision engineering',
    setting: 'Machine shop · 2014-2021',
    models: ['specialization'],
    distractors: [
      'niches',
      'circle_of_competence',
      'efficiency',
      'monopoly_and_competition',
      'scale',
      'replication',
      'interdependence',
      'bottlenecks',
      'trade_offs',
    ],
    brief: `Hessling Werkzeugbau employs nineteen people in a town of four thousand and makes one category of thing: guide bushings for a particular family of textile machinery. It has made nothing else since 2014.

## The decision
Until 2013 the shop was a conventional jobbing operation. It took whatever work came — brackets, housings, short-run prototypes, repair parts — and it was reasonably good at all of it and outstanding at none. Margins were thin and falling, because a general machine shop competes with every other general machine shop and with the customer's own maintenance department.

The owner's decision in 2013 was to stop bidding on anything except guide bushings, which at the time represented about 11 percent of revenue.

Every advisor told him it was reckless. He was giving up 89 percent of his market by choice.

## What the concentration bought
The advantages compounded in ways that were not visible from the outside and took several years to accumulate.

**Tooling and fixturing.** A shop making one part family can afford dedicated fixtures that would never pay back across varied work. Setup time on a typical bushing went from 90 minutes to 7.

**Process knowledge.** After a few thousand of the same part, the shop knew things that are not in any handbook: which bar stock supplier's material work-hardened unpredictably, the exact coolant concentration where surface finish stopped improving, that a particular grade needed a stress-relief step after roughing that the drawing did not specify. None of this was written down anywhere until Hessling wrote it down.

**Measurement.** The shop built its own gauging for the critical bore tolerance. It cost 40,000 euros, which is unjustifiable for occasional work and trivial when amortised across the only thing you make.

**Purchasing.** Buying one specification of bar stock in volume rather than eleven specifications occasionally moved material cost down about 18 percent.

## The position it produced
By 2021 Hessling's cost per part was roughly a third of what a competent general shop could achieve, its scrap rate was 0.3 percent against an industry norm nearer 4, and its lead time was eight days against a typical six weeks.

Four textile machinery manufacturers had designed their bushing specifications around what Hessling could hold, which is a different kind of relationship from being a supplier.

The firm turned down work constantly, including from its own existing customers who wanted other parts made, and the owner regarded each refusal as protecting the thing that made the business work.

## The dependency
The concentration has a cost he is entirely clear-eyed about. Hessling is exposed to one product category in one industry. If textile machinery moves to a different bushing architecture, the dedicated fixtures, the gauging, the material contracts, and much of the process knowledge become worthless at once.

He watches the industry's design direction more closely than he watches his own order book, and he has said that the concentration bought him a decade of excellent margins and a permanent obligation to know exactly what his single market is going to do next.

## The offer he refused
In 2019 a private equity group offered to buy Hessling and roll it into a platform of five machine shops, with a plan to cross-sell each shop's capabilities across the combined customer base.

The owner's objection was not about price. It was that the plan's central idea — every shop doing more kinds of work — was an exact reversal of the thing that had made his shop valuable. A Hessling that also made brackets would need general-purpose fixtures, general-purpose material stock, and operators who did several things adequately, and within two years its setup times, scrap rate, and cost per part would be indistinguishable from any other shop in the group.

He noted that the buyer's model valued his margins and proposed to destroy the mechanism producing them, and that this was not dishonesty on their part but a failure to look past the financial statements at what was generating them.`,
    answer: {
      summary:
        'Concentrating on one part family let Hessling accumulate advantages that varied work could never justify: dedicated fixtures cutting setup from 90 minutes to 7, undocumented process knowledge earned over thousands of identical parts, custom gauging amortised across a single product, and volume purchasing on one material specification. The compounding produced a third of a general shop\'s cost, a tenth of its scrap rate, and customers designing their specifications around what the shop could hold. The cost is total exposure to one product category in one industry.',
      per_model: {
        specialization:
          'Concentrating effort on a narrow activity produces capability that generalists cannot reach, because investment in tooling, knowledge, measurement, and supply becomes justifiable once it is amortised across one repeated thing. The case shows the advantage compounding over years rather than arriving at once, and names the structural cost precisely: the same concentration that produces the capability makes the firm fragile to a change in the single thing it does.',
      },
      common_mistake:
        'The obvious neighbour is occupying an unattractive market position where competitors do not want to go. Hessling does end up in such a position, but that is the result rather than the mechanism, and the case spends its evidence elsewhere: setup times, scrap rates, gauging investment, material purchasing. Those are facts about what repetition does to a firm\'s internal capability, not about the competitive emptiness of the space it sits in.',
      transfer:
        'The same compounding explains why a surgeon who performs one procedure daily has better outcomes than one who performs it monthly, why a contract manufacturer beats in-house production, why a language you use every day outruns three you dabble in, and why focused teams outperform generalist ones — along with the matching fragility each time the single thing changes.',
    },
  },

  {
    code: 'MM-E-054',
    title: 'The Outage in a Company That Had No Servers',
    level: 'easy',
    domain: 'Technology risk',
    setting: 'Retail platform · 2021',
    models: ['interdependence'],
    distractors: [
      'ecosystems',
      'bottlenecks',
      'multiply_by_zero',
      'cooperation',
      'margin_of_safety',
      'hierarchical_organization',
      'emergence',
      'irreducibility',
      'scale',
    ],
    brief: `The retailer's engineering team had been rightly proud of its architecture. Nothing ran on its own hardware. Every component was a managed service, each from a vendor with a published availability target, and the team's own code was a thin layer of business logic between them.

On a Tuesday in June, the entire estate was unavailable for four hours and eleven minutes, and the team's incident review found that no component it owned had failed.

## The chain
The proximate cause was a configuration error at a content delivery network, which affected a region for about fifty minutes. The retailer did not use that network directly.

Its identity provider did. With the identity provider degraded, no user could authenticate — including, crucially, the retailer's own services authenticating to each other, because the architecture used the same provider for machine-to-machine tokens.

Unable to obtain tokens, the order service began retrying. Its retry policy was aggressive and had never been tested against a total authentication failure. The retries saturated the connection pool to the payment gateway, which was itself healthy and simply drowning.

The payment gateway's rate limiter, seeing traffic far above the contracted rate, applied a penalty box with a thirty-minute cooldown. That cooldown outlasted the original CDN incident by a considerable margin.

Meanwhile the observability platform, which the team would have used to diagnose all of this, was also unable to authenticate, so the first ninety minutes of the incident were conducted with no telemetry at all. The status page, hosted separately, was updated by hand from a mobile phone.

## What the review found
The team had done capacity planning, failover design, and vendor availability assessment for each component individually. Every vendor had met its own availability target that month. The identity provider's fifty-minute degradation was inside its contractual allowance.

Nothing in the planning had mapped the connections between components — specifically that one provider sat underneath authentication for both users and services, that the observability platform depended on the same provider it was meant to observe, and that the retry policy converted a fifty-minute upstream problem into a four-hour one by triggering a downstream penalty.

The failure was not in any component. It was in the pattern of reliance among them, which no single component's documentation described and which the team had never drawn.

## What changed
Four things, none of them about buying more reliable components.

Machine-to-machine authentication moved to a separate mechanism with a different failure domain from user authentication. Retry policies across every service were rewritten with exponential backoff and a circuit breaker, so that an upstream failure could no longer manufacture a downstream one. The observability platform was moved to a provider with no shared dependencies with the production path.

And the team built and maintained a dependency map that went three levels deep rather than one — including the things its vendors depended on — which was tedious to construct, required vendors to answer questions they were not used to being asked, and identified two further shared points nobody had known about.

## The question the board asked
The non-executive directors wanted to know whether the company should reduce its reliance on managed services and run more infrastructure itself.

The engineering director's answer was that this would not have prevented the incident and would probably have made it more likely. Running identity in-house would have replaced a vendor with a 99.95 percent record with a small internal team, and the shared-dependency problem would simply have relocated. The defect was never that the company depended on others; every architecture depends on something. It was that the shape of those dependencies had never been drawn, so nobody could see that three things believed to be separate all rested on one.

## The map
The dependency map is now reviewed quarterly and has become, in the director's words, the most boring and most valuable document the team maintains.`,
    answer: {
      summary:
        'Every component was healthy and every vendor met its availability target, and the estate was still down for four hours. One provider sat underneath both user and service authentication; an aggressive retry policy converted a fifty-minute upstream degradation into a downstream rate-limit penalty that outlasted it; and the observability platform depended on the very provider it was meant to observe, so the first ninety minutes ran blind. The failure lived in the pattern of reliance between components, which no component\'s documentation described and nobody had mapped.',
      per_model: {
        interdependence:
          'Components rely on each other in ways that make the behaviour of the whole irreducible to the reliability of the parts, and those reliances are frequently invisible because each part documents only itself. The case shows the two characteristic dangers: a shared dependency that couples things believed to be independent, and a dependency loop where the diagnostic tool needs the thing it diagnoses. The remedy was mapping the connections three levels deep, not improving any component.',
      },
      common_mistake:
        'The closest neighbour is the wider web of participants whose collective health matters — the network of vendors around the firm. That framing fits loosely but points at the wrong remedy, because the vendors were all healthy and behaving correctly. Nothing about the surrounding market needed changing; what needed changing was the specific structure of reliance inside one architecture, which is an engineering fact rather than an environmental one.',
      transfer:
        'The same structure appears in a supply chain where two suppliers share a sub-supplier, a portfolio diversified into assets with one common risk factor, a power grid, a team where every workflow routes through one person, and a backup system that depends on the primary to run. The question is never "how reliable is each part?" but "what do these parts rely on in common, and how deep have I actually looked?"',
    },
  },

  {
    code: 'MM-E-055',
    title: 'The Plant That Ran at Ninety-Six Percent',
    level: 'easy',
    domain: 'Manufacturing strategy',
    setting: 'Packaging plant · 2018',
    models: ['efficiency'],
    distractors: [
      'optimization',
      'margin_of_safety',
      'bottlenecks',
      'trade_offs',
      'scale',
      'law_of_diminishing_returns',
      'churn',
      'equilibrium',
      'velocity',
    ],
    brief: `The group's benchmarking report ranked its eleven packaging plants on overall equipment effectiveness, and the plant at Corby had been first for three consecutive years at 96 percent.

The plant at Dunsford sat ninth at 78 percent, and its manager had been asked twice to produce an improvement plan.

## What the customer data showed
A separate exercise, run by the commercial team for unrelated reasons, ranked the same eleven plants on customer-reported service: on-time in full delivery, response to schedule changes, and willingness to accept urgent orders.

Corby ranked eleventh. Dunsford ranked first.

## Why
The two reports were measuring things that stood in direct opposition, and the connection had never been drawn because they were produced by different functions and circulated to different people.

Reaching 96 percent effectiveness requires eliminating everything that is not production: changeovers, idle time, buffer stock between stages, and above all unplanned variation. Corby had achieved it by running long campaigns of a single product, scheduling changeovers into a fixed weekly window, and declining anything that disturbed the sequence.

That is what the number required, and Corby's manager had delivered it precisely. When a customer rang on a Wednesday needing 40,000 units of a different format by Friday, Corby's answer was that the next window for that format was in eleven days. The answer was correct, in the sense that accepting the order would have cost roughly four points of the annual measure.

Dunsford ran at 78 percent because it held changeover capability in reserve, kept partial buffers between stages, and cross-trained operators so a line could be reconfigured without waiting for a specialist. All of that is waste on the effectiveness measure. All of it is what allows a plant to say yes on a Wednesday.

## The commercial arithmetic
The finance team put numbers to it for the first time.

Corby's effectiveness advantage was worth about 1.4 million pounds a year in conversion cost against the group average.

The orders Corby had declined over the same year, which the commercial team could identify because most had been placed with Dunsford instead, carried about 3.8 million pounds of contribution. Two customers had subsequently moved their base volume to a competitor, citing inflexibility, at a further cost the finance team put at 2.2 million.

## The revision
The group did not tell Corby to become Dunsford. It changed what the plants were measured on and, more importantly, stopped measuring them all the same way.

Three plants running high-volume long-campaign products were kept on the effectiveness measure, because for those products the flexibility had little commercial value and the conversion cost saving was real.

The other eight moved to a measure combining conversion cost with a service component, deliberately constructed so that declining a profitable urgent order would show up as a cost rather than as an improvement.

Corby's measured effectiveness fell to 89 percent. Its plant contribution rose 2.9 million pounds. The manager, who had spent three years being told he ran the best plant in the group, took some persuading that the number going down was the point.

## What Corby's manager said afterwards
He made a point at the review that the group took seriously enough to record. For three years he had been responding correctly to the only signal the organisation sent him. Nobody had ever told him that a declined order had a cost, because in his reporting it did not have one — it appeared nowhere, in no number, in no conversation.

He had turned down the Wednesday order in front of his production supervisor and explained that accepting it would cost four points. The supervisor had agreed. Both were behaving as the system asked.

## The measure that was hardest to build
Quantifying declined orders took the commercial team four months, because the plants had never recorded them. A request that was refused by telephone left no trace anywhere. The first version of the new measure relied on cross-referencing orders that had been placed with a second plant after being quoted by a first, which captured perhaps two-thirds of them.`,
    answer: {
      summary:
        'Corby reached 96 percent by eliminating everything that was not production — changeovers, buffers, and above all the capacity to absorb variation — which is exactly what the measure demanded. That same elimination made it unable to accept urgent orders, costing roughly 3.8 million pounds of declined contribution and 2.2 million in lost customers against a 1.4 million cost advantage. Dunsford\'s 78 percent was the visible cost of holding the reconfiguration capability that let it say yes.',
      per_model: {
        efficiency:
          'Getting more output per unit of input means removing whatever does not contribute to output, and the hard part is that slack, buffers, and unused capability look exactly like waste on any such measure while frequently being the source of value elsewhere. The case makes the opposition explicit and quantified: the plant scoring highest on the ratio was the worst performer on the outcome the ratio was supposed to serve.',
      },
      common_mistake:
        'This looks like a missing buffer — Corby had no slack and paid for it, so restore some cushion. The observation is right and the diagnosis is too narrow. A margin framing treats slack as insurance against a bad event, whereas Dunsford\'s spare changeover capability was not protecting against anything; it was a revenue-generating capability that the effectiveness ratio was structurally unable to count. The problem was what the measure valued, not how much cushion was held.',
      transfer:
        'The same opposition appears in a hospital at full bed occupancy, a calendar with no gaps, a supply chain with no inventory, a team with no unallocated time, and code with no redundancy. Whenever a ratio is being maximised, ask what is in its denominator, what disappears when that shrinks, and whether the thing that disappears was doing something the ratio cannot see.',
    },
  },

  {
    code: 'MM-E-056',
    title: 'The Shortcut That Compounded',
    level: 'easy',
    domain: 'Software engineering',
    setting: 'Platform architecture · 2016-2022',
    models: ['debt'],
    distractors: [
      'feedback_loops',
      'inertia',
      'bottlenecks',
      'law_of_diminishing_returns',
      'churn',
      'friction_and_viscosity',
      'irreducibility',
      'trade_offs',
      'scale',
    ],
    brief: `The decision in 2016 was taken in a single afternoon and recorded in three lines of a meeting note.

The team needed to ship a customer-facing reporting feature before a contractual deadline. The correct implementation required a separate read model fed asynchronously from the transactional store. The quick implementation queried the transactional tables directly, with a handful of joins, from the reporting endpoint.

The quick version took four days. The correct version was estimated at five weeks. The note recorded the intention to replace it within two quarters.

## The interest payments
The replacement never happened, and the reason is more interesting than negligence.

Each subsequent feature that touched reporting was built against the shortcut, because that was what existed. By 2018 there were fourteen endpoints querying transactional tables directly. Each one was individually small. Together they meant the transactional schema could no longer be changed without auditing fourteen call sites, which turned routine schema work from an afternoon into a fortnight.

That cost was paid continuously and never attributed to the 2016 decision. It appeared in estimates as ordinary complexity — "this touches reporting, so add a week" — and everyone accepted it as the nature of the system.

By 2020 the load from reporting queries was material enough that the transactional store needed a larger instance class, at roughly 180,000 dollars a year. That was recorded as infrastructure cost.

By 2021 the team had stopped proposing certain features at all, because anything requiring a schema change had a cost that made the business case fail. Nobody wrote down the features that were not proposed.

## The compounding
The engineering director who eventually costed it made the point that the original five-week estimate was the only honest number in the whole history.

Replacing the shortcut in 2016 would have cost five weeks. In 2018, with fourteen call sites, it was estimated at four months. In 2022, with thirty-one call sites, two downstream systems consuming the same endpoints, and a customer contract that specified response formats derived from the transactional schema, the estimate was fourteen months.

The cost of the fix had grown roughly in proportion to how long it had been deferred, and it had grown because the shortcut kept being built upon — which is to say the growth was caused by the system continuing to function successfully.

## What was done
The team did not attempt the fourteen-month remediation. It did something the director described as refinancing.

A read model was built for new work only, and a policy adopted that no new endpoint would query the transactional store. The existing thirty-one were left in place and a retirement schedule attached to each, tied to whenever that feature was next substantially modified.

The principal was not repaid. The rate of accumulation went to zero, and the balance began falling as features were touched in the ordinary course of work. Schema change cost halved within eighteen months.

The director's note added one line for the next team: the 2016 decision was not wrong. Shipping in four days against a contractual deadline was correct. What was wrong was recording the intention to replace it in a meeting note rather than in the backlog with an owner, because an obligation nobody holds is one that quietly compounds.

## Why the note was the failure
The director was specific about which part of 2016 had gone wrong, because the team's instinct was to conclude that shortcuts are bad and should be avoided.

He rejected that reading. The company had a contractual deadline and shipped against it; a five-week implementation would have missed it, and missing it would have cost more than the entire fourteen-month remediation. The four-day version was the right decision on the day.

What failed was the recording. An intention written in a meeting note has no owner, no due date, and no place in any process that surfaces it again. It relies entirely on somebody remembering, and the people who were in that room had all moved on by 2019. An obligation that exists only in memory is one that compounds silently until the settlement price makes it unpayable.`,
    answer: {
      summary:
        'A four-day shortcut taken instead of a five-week implementation was never repaid, and the obligation compounded: each new feature built against it added call sites, which raised the cost of every schema change, which was absorbed as ordinary complexity rather than attributed to the original decision. The remediation estimate grew from five weeks to four months to fourteen months, growing precisely because the system kept being built upon successfully. The fix was to stop the accumulation and retire the balance incrementally rather than repay the principal at once.',
      per_model: {
        debt:
          'Borrowing brings a benefit forward and creates an obligation that grows until it is settled, with the carrying cost paid continuously in the meantime. The case shows every element: the principal (five weeks), the interest (schema changes costing a fortnight instead of an afternoon, plus 180,000 dollars a year of infrastructure), the compounding as the balance grew, and the refinancing that stopped accumulation without repaying the principal.',
      },
      common_mistake:
        'A reinforcing circuit is visibly present — more call sites make change harder, which encourages more shortcuts. But that framing predicts runaway acceleration, and what actually happened was steadier and more specific: an obligation with a principal, a continuously paid carrying cost, and a settlement price that grew with time. The distinction matters because the remedy differs. You break a loop by cutting one of its links; you handle an obligation by stopping accrual and paying it down, which is exactly what worked.',
      transfer:
        'The same structure governs deferred maintenance on a building, an undocumented process that only one person understands, a pension promise, postponed training, and a relationship where difficult conversations keep being put off. The useful discipline is the director\'s: whenever a shortcut is taken deliberately, record the obligation somewhere with an owner, because the carrying cost is invisible and the settlement price rises.',
    },
  },

  {
    code: 'MM-E-057',
    title: 'The Only Supplier of a Standard Part',
    level: 'easy',
    domain: 'Industrial markets',
    setting: 'Rail components · 2012-2022',
    models: ['monopoly_and_competition'],
    distractors: [
      'scarcity',
      'niches',
      'supply_and_demand',
      'bottlenecks',
      'specialization',
      'creative_destruction',
      'interdependence',
      'ecosystems',
      'critical_mass',
    ],
    brief: `The component is a brake cylinder gasket. It is not technically difficult. It is made of a common elastomer, the drawing is forty years old, and any competent seal manufacturer could produce it.

One company makes it, and in ten years its price rose from 34 pounds to 310.

## How the position arose
In 2012 there were four approved suppliers. Two exited as rail rolling stock volumes fell, one was acquired and its seal division closed, and the fourth — Merrow Sealing — was left alone.

Merrow did nothing improper to reach this position. It simply outlasted three competitors in a shrinking market.

## Why nobody entered
The economics of entry are where the case becomes instructive, because on the surface the opportunity looks obvious: a 310 pound part with a manufacturing cost under 20 pounds and a well-understood specification.

**Approval.** Safety-critical rail components require type approval. The process involves fatigue testing to a published standard, a materials dossier, and an assessment by a notified body. Cost: roughly 400,000 pounds. Duration: eighteen to thirty months.

**Volume.** The total market is about 9,000 gaskets a year.

**The incumbent's likely response.** Any entrant must assume Merrow would cut price on approval. Merrow's marginal cost is low, it has no development to recover, and it would rationally price an entrant out for as long as necessary. The entrant would have spent 400,000 pounds and thirty months to enter a market where the incumbent can profitably sell at 40 pounds.

The expected return on entry is therefore negative, despite a gross margin above 90 percent sitting in plain view. The barrier is not the technology and not the cost of making the part. It is the combination of an approval cost that must be sunk before any revenue and a small market that a determined incumbent can make unprofitable at will.

## What the buyers tried
The train operators, who collectively hold far more commercial weight than Merrow, spent four years attempting to solve it.

A joint purchasing agreement produced a 6 percent discount. A tender for an alternative supplier attracted no bidders. An attempt to fund a second supplier's approval collapsed when the operators could not agree on cost sharing and no operator would commit to volumes beyond its own fleet.

A redesign programme to specify a different gasket was costed at 14 million pounds across the fleet and rejected.

## Where it stands
The 2022 settlement was a five-year agreement capping increases at inflation plus two percent, in exchange for the operators funding approval of a second supplier from a shared levy.

The second supplier is expected to be approved in 2026. Merrow's price is expected to fall sharply at that point and the operators' analysis assumes it will — which is itself the clearest evidence about what the 310 pounds had been measuring, given that nothing about the gasket, the elastomer, or the forty-year-old drawing will have changed.

## The wider audit
The settlement prompted the operators to look for other parts with the same structure, and the exercise found more than anyone expected.

Across the fleet there were 340 components with a single approved supplier, of which 61 had seen real-terms price increases above 50 percent in a decade. The common features were consistent: modest technical difficulty, a type-approval cost measured in hundreds of thousands, and an annual market too small to repay it against a defending incumbent.

The operators established a standing fund to sponsor second approvals, prioritised by the product of price increase and annual spend. Two further approvals were completed by 2024, and in both cases the incumbent's price fell before the new supplier had shipped a single part — which is the clearest available evidence that what had been purchased all along was the absence of an alternative.`,
    answer: {
      summary:
        'One supplier ended up alone in a shrinking market through attrition rather than conduct, and price rose ninefold on a part with a manufacturing cost under 20 pounds. Entry did not occur despite a visible 90 percent margin, because approval costs 400,000 pounds sunk over thirty months against a 9,000-unit market, and any entrant must assume the incumbent would price below cost on arrival. The operators\' own assumption that price will collapse when a second supplier is approved in 2026 shows the 310 pounds was measuring the absence of an alternative, not anything about the gasket.',
      per_model: {
        monopoly_and_competition:
          'Price and quality are disciplined by the presence of alternatives, and where alternatives cannot arrive, price separates from cost entirely. The case isolates the mechanism cleanly: the technology is trivial and the margin is visible, so the only thing sustaining the position is that entry requires a large sunk cost into a small market the incumbent can render unprofitable. The expected collapse on a second approval is the controlled experiment.',
      },
      common_mistake:
        'This is easily read as scarcity — a hard-to-obtain component commanding a premium. But nothing here is scarce. The elastomer is common, the drawing is public, and any competent manufacturer could make it tomorrow; the 9,000 units are produced without difficulty every year. What is absent is not supply but an alternative source, and the distinction is what makes the remedy funding an approval rather than finding more material.',
      transfer:
        'The same structure governs pharmaceuticals after patent expiry where the generic market is too small to attract filers, certification-gated industries generally, platform businesses with network effects, a single vendor holding a proprietary data format, and any market where approval costs are large relative to its size. The question is always what specifically prevents a second source, and whether that obstacle can be paid down collectively.',
    },
  },

  {
    code: 'MM-E-058',
    title: 'The Trade That Replaced Itself',
    level: 'easy',
    domain: 'Industrial history',
    setting: 'Typesetting · 1975-1990',
    models: ['creative_destruction'],
    distractors: [
      'evolution_part_one_natural_selection_and_extinction',
      'inertia',
      'churn',
      'monopoly_and_competition',
      'niches',
      'scale',
      'denial',
      'equilibrium',
      'bubbles',
    ],
    brief: `In 1975 hot-metal typesetting was a skilled trade with a seven-year apprenticeship, strong unions, and roughly 180,000 practitioners across Western Europe and North America. By 1990 the occupation had effectively ceased to exist.

## The trade as it was
A Linotype operator sat at a keyboard that assembled brass matrices into a line, cast it in molten lead, and delivered a slug of type. Doing this at production speed, with correct hyphenation and justification, in a hot and dangerous environment, was genuinely difficult. Compositors were among the best-paid manual workers in their economies and their unions were among the most powerful.

The work supported an entire surrounding structure: matrix manufacturers, machine makers, lead suppliers, maintenance specialists, trade schools, and union apprenticeship boards.

## What replaced it
Phototypesetting, then digital composition, did the same job by entirely different means. The economics were not marginally better. Setting a page went from hours to minutes. The capital cost fell by an order of magnitude. The skill requirement collapsed from a seven-year apprenticeship to a few weeks of training, and then dissolved further as page layout moved onto general-purpose computers.

The new method did not improve hot metal. It made the entire apparatus of hot metal — the machines, the matrices, the lead, the apprenticeships, the union structures, the trade schools — irrelevant at once. There was no path from one to the other, and nothing in the old system could be upgraded into the new.

## The destruction
The human cost was concentrated and severe. A forty-five-year-old compositor in 1982 possessed a deep, valuable skill for which demand fell to near zero within a decade, and the skill did not transfer. Employment in the trade fell by more than 90 percent. Several towns whose printing industries were locally dominant never recovered. The disputes of the period were among the bitterest in post-war industrial relations, and the people on the losing side of them were not wrong about what was happening to them.

## The creation
Over the same period, the falling cost of composition did something that is easy to overlook because it was diffuse rather than concentrated.

Publishing a book, a newsletter, a local paper, or a specialist journal went from requiring a trade to requiring a computer. The number of titles published annually in the same markets roughly tripled between 1980 and 1995. Entire categories of publication that had never been economically possible came into existence. The design profession expanded substantially, absorbing work that had previously been distributed between compositors and printers.

The net employment effect across the wider sector was, by most estimates, positive. That fact was of no use whatsoever to a compositor in Bradford in 1985, and the two facts are both true at once.

## The shape of it
An economic historian writing on the period noted that the episode had the structure these transitions usually have: the losses are concentrated on identifiable people in identifiable places over a short period, and the gains are diffuse, spread across many people who do not know they have gained and who mostly did not exist as participants in the old arrangement.

That asymmetry, she argued, explains both why such transitions are resisted so fiercely and why the resistance nearly always fails.

## What the unions asked for and did not get
The disputes of the early 1980s are usually remembered as a fight about whether the new technology would be adopted, which was never seriously in question after about 1978.

The substantive demands were narrower and, in retrospect, more reasonable: retraining at employer expense, a phased transition over years rather than months, and first claim on the new roles for existing compositors. Where those were conceded, the human outcome was markedly better; where they were not, forty-five-year-old men with a redundant trade were left to find their own way.

The historian's observation is that the transition itself was not negotiable and the terms of it entirely were, and that conflating the two — by both sides — produced a decade of disputes about the wrong question while the answerable one went unaddressed.`,
    answer: {
      summary:
        'A new method did not improve hot-metal typesetting but rendered its entire apparatus — machines, matrices, apprenticeships, unions, trade schools — irrelevant at once, with no upgrade path. Employment in the trade fell over 90 percent and the skill did not transfer. Simultaneously, the collapse in composition cost tripled titles published, created categories of publication that had never been viable, and expanded design work, with a net positive employment effect across the sector. Concentrated, identifiable destruction and diffuse, unattributable creation are two halves of one process.',
      per_model: {
        creative_destruction:
          'New methods create value by destroying the arrangements that preceded them, and the two are inseparable rather than sequential. The case shows the defining feature: there was no path from hot metal to digital composition, so the old apparatus could not adapt, only be replaced. It also shows the characteristic asymmetry between concentrated losses and diffuse gains, which is why the process is experienced as pure destruction by the people inside it.',
      },
      common_mistake:
        'Differential survival under changed conditions fits the destruction half well — practitioners selected against on traits that stopped paying. But that model is silent on the other half, and the other half is most of what happened: three times as many titles, whole new categories of publication, an expanded design profession, net positive employment. A selection framing explains who died and has nothing to say about what was built from the same change, which is the part that makes the process worth distinguishing.',
      transfer:
        'The same structure ran through mechanised weaving, refrigeration and the ice trade, digital photography, and streaming against physical media. The practical question for anyone inside it is the uncomfortable one: is my skill an improvement on the old method or a component of the apparatus the new one makes irrelevant — because only the first has an upgrade path.',
    },
  },

  {
    code: 'MM-E-059',
    title: 'The Good Engineers Left First',
    level: 'easy',
    domain: 'Talent management',
    setting: 'Engineering organisation · 2019-2022',
    models: ['gresham_s_law'],
    distractors: [
      'churn',
      'bias_from_incentives',
      'evolution_part_one_natural_selection_and_extinction',
      'feedback_loops',
      'self_preservation',
      'trust',
      'equilibrium',
      'social_proof_safety_in_numbers',
      'sensitivity_to_fairness',
    ],
    brief: `The cost-control programme at Tenby Software was, on paper, mild. Salary increases were capped at 2 percent across the engineering organisation for two consecutive years, against market movement of roughly 7 percent. Promotions continued but with a tightened budget. No redundancies.

The chief people officer's modelling projected attrition rising from 12 percent to perhaps 16 percent, with a cost saving of 4.1 million pounds. The saving materialised. Attrition reached 19 percent, a little above forecast.

The problem was not the rate. It was the composition.

## Who left
By the end of the second year, of the engineers the company's own calibration process had placed in its top performance band in 2019, **71 percent had left**. Of those in the bottom two bands, 8 percent had left.

The organisation had shrunk by about a fifth and its capability had fallen by considerably more than that.

## The mechanism
The head of engineering put it to the executive in terms that were not comfortable.

An engineer with strong skills and a good reputation has a market. A 2 percent increase against a market moving 7 percent is a 5 percent annual pay cut in real terms, and that engineer can correct it in six weeks by taking a call from a recruiter. For them the cap is not a constraint; it is a price signal about how the company values them, and they can act on it cheaply.

An engineer whose skills are weaker, or narrower, or specific to this codebase, has no such option. For them the cap is simply a pay cut with no available response. They stay.

The policy was applied uniformly and therefore fell entirely unequally. It did not reduce compensation across the organisation; it selectively removed the people for whom the compensation was below what they could obtain elsewhere, which is the same set of people the company most needed.

## The second round
What made it compound was that the departures changed the environment for those who remained.

Each senior departure increased the load on the remaining strong engineers, several of whom had joined partly to work alongside those people. The two most capable engineers to leave in year two both cited, in exit interviews, the departure of colleagues rather than pay.

Meanwhile hiring to replace them was happening at market rate, because new hires are priced by the market rather than by the internal cap. By year two the company was paying new arrivals more than it paid people who had been doing the same job for four years, which was visible, corrosive, and accelerated the process further.

## The repair
The company abandoned the uniform cap and moved to a differentiated structure: market-rate adjustments targeted at roles and individuals where external demand was demonstrably high, funded by a smaller total increase elsewhere.

Total compensation cost rose about 2.6 million pounds against the capped plan. Attrition in the top band fell to 9 percent within a year.

The head of engineering's summary was that a uniform policy in a non-uniform market is not neutral. It is a mechanism for selecting who leaves, and it selects on exactly the quality you would least want to sort on.

## The detail that ended the argument
The executive's initial resistance was that differentiated pay would be seen as unfair and would damage morale among the majority who did not receive an adjustment.

The head of engineering's response was that this had already happened, and produced the evidence. Because replacement hires were priced by the market, the company was by then paying a new joiner roughly 14 percent more than an incumbent in the same role with four years of service. Engineers knew this, because engineers talk to each other. The uniform policy had not produced fairness; it had produced a visible and indefensible inversion, while also removing the people best placed to object to it.

## What the data showed a year later
Median tenure in the top performance band, which had fallen from 4.1 years to 2.3, recovered to 3.6. The differentiated structure was, in the annual engagement survey, rated more fair than the uniform one it replaced.`,
    answer: {
      summary:
        'A uniform pay cap in a market that was not uniform acted as a selection mechanism. Engineers with strong external options faced a real-terms cut they could correct in six weeks and did — 71 percent of the top band left — while those without options had no available response and stayed, at 8 percent attrition. The organisation shrank by a fifth and lost far more capability than that, then compounded as departures drove further departures and new hires arrived above the pay of incumbents doing the same job.',
      per_model: {
        gresham_s_law:
          'When two things of different quality are forced to circulate at the same nominal value, the better one is withdrawn and the worse one remains. The case is a precise match: a single pay rate applied to engineers of very different market value caused exactly the ones valued above that rate to exit, leaving those valued below it. The uniformity of the policy is what produced the sorting, which is the counterintuitive part.',
      },
      common_mistake:
        'The obvious label is attrition — a departure rate that rose and hollowed the organisation out. But the rate barely exceeded forecast at 19 percent against 16, and the damage had almost nothing to do with the rate. It came entirely from the composition, with a nine-to-one split between the top and bottom bands. Treating this as a retention problem points you at engagement and exit interviews rather than at the pricing mechanism that was doing the sorting.',
      transfer:
        'The same displacement occurs when a firm pays all graduates identically and loses the best, when lax standards drive careful contributors out of a forum, when a fixed exchange rate drives the stronger currency into hoarding, and when tolerating poor performance causes strong performers to leave. Wherever quality varies and price does not, expect the good to be withdrawn.',
    },
  },

  {
    code: 'MM-E-060',
    title: 'The Warehouses Nobody Needed',
    level: 'easy',
    domain: 'Real estate',
    setting: 'Industrial property · 2019-2023',
    models: ['bubbles'],
    distractors: [
      'supply_and_demand',
      'social_proof_safety_in_numbers',
      'feedback_loops',
      'critical_mass',
      'equilibrium',
      'narrative_instinct',
      'churn',
      'randomness',
      'creative_destruction',
    ],
    brief: `Between 2019 and 2022 the price of logistics warehousing in the region rose 140 percent, and every step of the rise was justified by reasoning that was, at the time, correct.

## The real foundation
Online retail penetration genuinely accelerated. Warehouse vacancy in the region fell from 7 percent to 1.8 percent, which is functionally full. Rents rose because tenants competed for scarce space.

Investors buying at 2019 prices made excellent returns on genuine fundamentals. This is worth stating plainly: the thing began as a correct observation about a real shift.

## How the reasoning changed
By 2021 the character of the arguments had altered in a way that was hard to see from inside.

Valuations were increasingly justified by reference to recent transactions rather than to rental income. A yield of 3.1 percent on a warehouse let to a logistics tenant was defensible only if rents continued rising at the rate of the preceding two years, and the case for that was largely that they had.

New funds were raised specifically to buy the sector, which meant a pool of capital that had to be deployed regardless of price. Fund managers competing for the same assets bid against each other, and the resulting transaction prices became the comparable evidence justifying the next valuation.

Development started on speculative sites with no tenant, on the reasoning that space was scarce — a reasoning that was true when the decisions were taken and that, in aggregate, was busy making itself false.

Lending standards loosened. Loan-to-value ratios moved from 55 to 70 percent on assets whose income no longer covered debt service at anything other than continued rental growth.

## The turn
Three things happened close together in 2022. Online retail penetration stopped rising and fell back somewhat as physical retail recovered. Interest rates rose sharply, which raised required yields and cut values mechanically. And roughly 4 million square metres of speculative development completed at once — the output of decisions taken in 2020 and 2021 when space was scarce.

Vacancy went from 1.8 percent to 9.4 percent in fourteen months. Rents fell 18 percent. Capital values fell 41 percent.

## What separated the two phases
The analyst who wrote the post-mortem for a pension investor was careful to identify where the transition had occurred, because the early reasoning and the late reasoning used the same words.

Her test was what the price depended on. Through 2020, warehouse valuations were supported by rental income from signed leases at rents tenants were demonstrably paying. From roughly mid-2021, valuations were supported by the expectation that the next buyer would pay more, with the evidence for that expectation being that the last buyer had.

Once the second kind of support dominates, the arrangement requires continuous new buyers to sustain it, and the supply of those is the only thing holding it up. It also becomes self-defeating in a way the first kind is not: the high prices call forth the speculative development that eliminates the scarcity the prices were based on.

Her note ended by observing that nobody in the chain had behaved irrationally in isolation, and that this is the usual finding.

## The investors who avoided it
The post-mortem included a short section on the small number of institutional buyers who had reduced exposure during 2021, and what they had in common was not superior forecasting.

None of them had predicted interest rate rises or the retail reversal. What they had done was apply a mechanical rule: they would not underwrite an asset where the income at the purchase price failed to cover debt service without assumed rental growth. That rule took them out of the market in the middle of 2021, roughly eighteen months before the turn, during which time they watched competitors post better returns and had to explain themselves to their own investment committees.

The analyst's closing observation was that the rule cost them real money for a year and a half, that no version of it could have been timed better, and that this is the ordinary price of the only defence that reliably works.`,
    answer: {
      summary:
        'The rise began on genuine fundamentals — online retail growth, vacancy falling to 1.8 percent, real rental increases — and then changed character. From mid-2021 valuations were supported by recent transaction prices rather than rental income, funds raised to deploy into the sector bid against each other creating the comparables that justified the next valuation, lending loosened, and speculative development proceeded on a scarcity the development itself was eliminating. When rates rose and 4 million square metres completed, vacancy went to 9.4 percent and values fell 41 percent.',
      per_model: {
        bubbles:
          'Prices detach from the underlying economics and become sustained by the expectation of further price rises, which requires a continuous supply of new buyers. The analyst\'s test is the usable diagnostic: ask what the price depends on — income actually being paid, or the belief that the next buyer pays more. The case also shows the self-defeating property, where high prices call forth the supply that destroys the scarcity underneath them.',
      },
      common_mistake:
        'Reading this as ordinary market dynamics captures the beginning and misses the middle. Supply and demand explains the 2019-2020 rise completely and would predict prices correcting smoothly as supply responded. It does not explain valuations justified by other valuations, capital that had to be deployed regardless of price, lending against income that did not cover debt service, or a 41 percent collapse. Those belong to the phase where price became its own justification.',
      transfer:
        'The same phase change appears in tulips, railway shares, dot-com equity, housing before 2008, and crypto assets. The signature is always the same: the argument shifts from what the thing earns to what someone will pay, new money arrives with a mandate to deploy, credit loosens, and supply expands on the strength of a scarcity the expansion is removing.',
    },
  },
];
