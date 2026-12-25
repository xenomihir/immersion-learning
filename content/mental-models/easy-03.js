/* Easy cases 011-020 — Physics, Chemistry & Biology (first half).
   One model each. The brief must never name its own answer. */

module.exports = [
  {
    code: 'MM-E-011',
    title: 'Both Shifts Said the Other Left a Mess',
    level: 'easy',
    domain: 'Healthcare operations',
    setting: 'Hospital ward · 2021',
    models: ['relativity'],
    distractors: [
      'sensitivity_to_fairness',
      'tendency_to_overestimate_consistency_of_behavior_fundamental_attribution_error',
      'seeing_the_front',
      'the_map_is_not_the_territory',
      'trust',
      'sampling',
      'equilibrium',
      'tendency_to_stereotype',
      'availability_heuristic',
    ],
    brief: `Ward 7 had a handover problem that had outlasted three managers. The day team said the night team left the ward in disarray: supply cupboards picked over, notes incomplete, the treatment room cluttered. The night team said exactly the same thing about the day team, with the same conviction and the same specific examples.

Both accounts came from experienced, conscientious nurses. Both were delivered with genuine frustration. Neither team was exaggerating, and an audit of incident reports found no evidence that either was worse than the other on any measurable dimension.

## The obvious explanations, and why they did not hold
The first manager treated it as a personality problem and reshuffled staff between shifts. The complaints followed the shift, not the people. Nurses who had spent two years complaining about the night team moved to nights and, within a month, were complaining about the day team.

The second manager treated it as a communication problem and introduced a structured handover sheet. Compliance was good. The complaints continued unchanged.

The third manager, a former operations analyst, did something different: she installed a simple hourly tally of ward tidiness — cupboard stock levels, items left in the treatment room, outstanding notes — recorded by whoever was on, around the clock, for six weeks.

## What the data showed
The ward had a rhythm. Tidiness was high just after each handover and decayed steadily through the shift as the work of the shift consumed it. It bottomed out shortly before the next handover, when the outgoing team was at its most tired and most pressed, and then recovered as the incoming team reset things during their first quiet hour.

The curve was almost identical on both shifts. Day and night degraded the ward at the same rate and restored it at the same rate.

Here is the part that resolved the argument. **Each team only ever saw the ward at one point in the other team's cycle: the bottom.** A day nurse arriving at 7am encountered the ward at the end of the night team's twelve hours, at the lowest point of the curve. She never saw the night team's 9pm ward, which was immaculate. A night nurse arriving at 7pm saw the day team's trough and never saw their 9am.

Meanwhile, each team's own ward was something they experienced continuously, including all the hours when it looked fine and all the effort they personally put into restoring it. They remembered tidying. They did not remember the state they handed over in, because by then they were exhausted and leaving.

## The resolution
The manager did not try to argue anyone out of their perception, because nobody had perceived anything falsely. Every nurse had accurately reported what they saw from where they stood.

She changed what could be seen. The hourly tally was posted on the wall as a twenty-four hour curve, so both teams could see the whole cycle rather than the single point their position gave them access to. The complaints largely stopped within a month — not because the ward got tidier, but because each team could finally see the portion of the other team's shift that had always been invisible to them.

The ward did get tidier eventually, once the argument was over and both teams agreed to protect the last thirty minutes of each shift for a reset.

## A detail from the tally
One column of the six-week record turned out to matter more than the rest. It logged who had entered each score. When the manager separated the data that way, she found that both teams rated the ward slightly tidier when scoring their own shift than an independent observer did — by about the same margin, in the same direction, on both shifts.

Even the instrument had a position.`,
    answer: {
      summary:
        'Both teams reported accurately, and both reached opposite conclusions, because each could only observe the other at one point in a cycle — the trough immediately before handover — while experiencing their own shift continuously, including every hour that looked fine. Nobody was lying, biased against the other team, or communicating badly. The disagreement was produced entirely by where each observer stood, and it dissolved when the manager made the whole cycle visible rather than trying to correct anyone\'s account of it.',
      per_model: {
        relativity:
          'What an observer measures depends on their frame of reference, and two observers in different frames can both be correct while reporting incompatible things. The diagnostic move here is the one the third manager made: instead of adjudicating between the accounts, she asked what each position could physically see. Once the observation window was identified as the cause, the fix was to change the vantage point rather than the behaviour or the people.',
      },
      common_mistake:
        'This looks like a fairness dispute — two groups each feeling the other is not pulling their weight, with resentment building on both sides. The feelings were real, but reading it that way implies someone is over- or under-contributing, and the hourly tally disproves that: the curves were identical. A fairness diagnosis leads to rebalancing workloads, which the first manager effectively tried via reshuffling, and which did nothing because the imbalance never existed.',
      transfer:
        'The same structure explains why every department believes it is the one that gets things done, why drivers think other lanes move faster (you spend more time being overtaken than overtaking), and why two teams reading the same incident timeline reach opposite conclusions. Before arbitrating a disagreement, ask what each side is positioned to observe and what is structurally hidden from them.',
    },
  },

  {
    code: 'MM-E-012',
    title: 'The Invoice They Never Sent',
    level: 'easy',
    domain: 'B2B sales',
    setting: 'Industrial supply · 2015',
    models: ['reciprocity'],
    distractors: [
      'trust',
      'commitment_consistency_bias',
      'bias_from_incentives',
      'cooperation',
      'social_proof_safety_in_numbers',
      'sensitivity_to_fairness',
      'tendency_to_distort_due_to_liking_loving_or_disliking_hating',
      'specialization',
      'churn',
    ],
    brief: `Kessler Components sold bearings and drive couplings to mid-sized manufacturers. Their account with Voss Pressing was small — around 40,000 euros a year, roughly their sixtieth largest — and had been static for six years.

## The Thursday phone call
At 4pm on a Thursday, Voss's maintenance supervisor called Kessler's regional engineer, Anneke Raad, in a state of some distress. A press line had gone down. The failed part was not a Kessler product. It was a gearbox seal from a competitor's assembly, and the competitor's distributor had quoted eleven days.

Voss ran three shifts. Eleven days of that line being down was somewhere north of 200,000 euros of lost output, and they had a delivery commitment to an automotive customer that they would now miss.

The supervisor was not asking Kessler for anything. He was calling Anneke because he had known her for six years and wanted to think out loud with someone who understood presses.

## What she did
Anneke drove ninety minutes to the plant that evening. She spent three hours in the machine hall with the maintenance team, identified that the failed seal could be substituted with a different profile that Kessler did not sell but that she knew a specialist workshop in Bielefeld kept in stock, called the workshop owner at home, and arranged collection the following morning.

She then stayed until 1am helping fit it, because the crew was two people short on nights.

The line was running by 6am Friday. Voss met its delivery.

Kessler invoiced nothing. There was nothing to invoice — no Kessler part had been sold, and Anneke's time was not billable under any arrangement that existed between the two firms. Her regional director queried the mileage claim and then approved it.

## The following four years
Nothing happened immediately. Voss's purchasing department ran a competitive tender the following quarter, as it always did, and Kessler did not win any additional lines on it.

But over the next four years, the account changed character in ways that never appeared on a single purchase order as a stated reason.

Voss's engineering team began specifying Kessler couplings at the design stage for new lines, which meant the parts were locked in before purchasing ever saw a comparison. When a Kessler delivery arrived damaged, Voss's goods-in accepted it and sorted it out informally rather than raising the rejection that contract terms entitled them to. When Kessler's prices rose 4 percent in a year when a competitor held flat, the purchasing manager did not switch, and told Anneke's director privately that "engineering would not wear it."

Most consequentially, Voss's operations director moved to a much larger group in 2019 and brought Kessler in as a preferred supplier across four plants. That relationship was worth about 1.1 million euros a year.

## The part Anneke could never prove
No one at Voss ever said the two things were connected, and Anneke never mentioned that Thursday again. Her director, reviewing the regional numbers years later, could not draw a defensible line between three hours in a machine hall and 1.1 million euros of annual revenue.

He noticed, though, that of the eleven accounts in the region that had grown more than fivefold, nine had a story like it somewhere in their history.

## The rule Kessler did not write
The regional director considered, at one point, formalising what Anneke had done into a policy: a budgeted allowance of unbilled engineering hours per account, allocated by expected value.

He dropped the idea, and his reasoning is the most useful thing in the file. A budgeted allowance would have to be justified, tracked, and eventually reported on. At that point a maintenance supervisor in a machine hall at midnight would understand exactly what was happening and why, and the thing that made it work would be gone.`,
    answer: {
      summary:
        'Anneke gave something real and unrequested — expertise, a supplier contact, and a night of physical labour — with no invoice, no negotiation, and nothing asked in return. What came back arrived years later, through channels nobody planned: design-stage specification, tolerance on a damaged delivery, absorption of a price rise, and eventually an introduction worth twenty-five times the original account. The return was neither contractual nor immediate, which is exactly why it was so large: a debt that is never named and never settled keeps generating goodwill indefinitely.',
      per_model: {
        reciprocity:
          'People and systems tend to return what they are given, and the return is often disproportionate and delayed. The mechanism runs on a felt obligation that no contract creates, which is why Anneke sending an invoice would have destroyed it — a priced favour is a transaction, and transactions settle. Note the director\'s observation at the end: nine of eleven high-growth accounts had a similar story, which is the closest thing to evidence available for a force that never appears on a purchase order.',
      },
      common_mistake:
        'The obvious label is trust — six years of relationship meant the supervisor called her, and the account deepened because Voss found Kessler reliable. Trust was the precondition, not the cause: it explains why the phone rang, but Kessler had been trusted and static at 40,000 euros for six years before that Thursday. Something changed after the machine hall, and it was not the level of confidence in Kessler\'s reliability — it was that Voss now owed something nobody had priced.',
      transfer:
        'The same asymmetry drives open-source companies that give away the tool and sell the support, the restaurant that comps a dessert, the free sample that outsells the discount, and the colleague who covers your deadline without mentioning it. It also runs in the negative direction, which is the part people forget: a petty slight returns with the same disproportion and the same long delay.',
    },
  },

  {
    code: 'MM-E-013',
    title: 'Keeping the Cold In',
    level: 'easy',
    domain: 'Logistics',
    setting: 'Cold chain · 2020',
    models: ['thermodynamics'],
    distractors: [
      'equilibrium',
      'margin_of_safety',
      'bottlenecks',
      'feedback_loops',
      'law_of_diminishing_returns',
      'first_principles_thinking',
      'efficiency',
      'scale',
      'the_map_is_not_the_territory',
    ],
    brief: `The vaccine consignment spoiled somewhere between the regional depot and the district clinics, and the after-action review turned on a disagreement about what a cold box actually does.

## The depot manager's model
Idowu had run the depot for eleven years and his working explanation was the one nearly everyone uses. A cold box, he said, holds the cold. You chill it, you seal it, and the cold stays inside for as long as the box is any good. On that model, the variables that matter are how cold you get it at the start and how well the lid seals. The specification sheet said the box held its contents below 8 degrees for 48 hours, and the longest route was 31 hours, so there was margin.

His loading protocol reflected this. Boxes were chilled overnight, packed as full as possible — a full box means less of the cold escaping into empty air — and sealed. Drivers were told not to open them.

## What the review found
The consignment had gone out on the hottest week of the year. Ambient temperature at the third-stop handover point, an open concrete yard where boxes waited for the district vehicle, had reached 44 degrees. The boxes had sat in direct sun for between 40 minutes and, on one occasion, four hours.

The reviewer, a logistics engineer from the ministry, put the problem differently, and the difference mattered.

A box does not contain cold, she said. There is no such substance. What a box contains is a quantity of ice or gel packs — a store of the capacity to absorb heat — and what the insulation does is slow the rate at which heat from outside flows in. The box is not a container that leaks. It is a resistor in a path along which heat is always moving, in one direction, from the hot outside toward the cold inside, without pause, for the entire journey.

That reframing changed which variables were load-bearing. The 48-hour specification was measured at an ambient temperature of 25 degrees. The rate at which heat crosses the wall scales with the difference between inside and outside. At 44 degrees ambient, the difference was roughly twice as large, so heat arrived at roughly twice the rate, and the 48-hour box was closer to a 24-hour box. The 31-hour route had eaten its margin and then some.

Packing the box full had also been exactly backwards. The capacity that keeps the contents cold is the frozen mass, not the vaccine. Idowu had been maximising payload and minimising the one thing that was actually doing the work.

## The changes
The new protocol calculated required frozen mass from the expected ambient profile of each route rather than from a single specification number, reserved a fixed proportion of box volume for gel packs regardless of payload pressure, and — the cheapest and most effective change — required that boxes waiting at handover points be placed in shade.

The shade requirement cost nothing. On the yard where the four-hour wait had happened, it cut the heat arriving at the box by more than half.

## The protocol that was not changed
One instruction survived the review intact: drivers were still told not to open the boxes. The reviewer confirmed it was correct and explained it differently. Opening the lid does not let cold escape; it admits a volume of hot air that the frozen mass must then absorb, spending capacity the route will need later.

Same instruction, opposite reasoning. Only the second version tells a driver what to do on a route nobody wrote a rule for.`,
    answer: {
      summary:
        'Idowu\'s model treated cold as a substance to be contained and prevented from escaping. The correct model is that heat flows continuously from hot to cold, the insulation only slows that flow, and the rate of flow scales with the temperature difference across the wall. Three consequences followed and all three had been missed: the 48-hour rating was conditional on the ambient temperature it was measured at, a 44-degree yard roughly doubles the rate of arrival, and the frozen mass — not the payload — is the resource being consumed, so packing the box full was depleting the very thing keeping it cold.',
      per_model: {
        thermodynamics:
          'The model supplies the governing facts: heat moves in one direction, from hotter to colder; it never stops; and the rate depends on the gradient and the resistance in the path. Once stated that way, every practical implication in the case is forced — ratings become conditional on ambient, shade becomes a first-order intervention, and the gel packs become the consumable rather than dead weight. The entire failure traces to a folk model of containment where a flow model was required.',
      },
      common_mistake:
        'It is tempting to call this a margin-of-safety failure: the box was rated 48 hours, the route was 31, and the buffer proved inadequate. That is a fair description of the outcome but not of the cause. A margin diagnosis leads to buying a 72-hour box, which would have failed the same way for the same reason, because the rating itself was conditional on an ambient temperature nobody had checked. The error was in the physical model that made the number look like a fixed property.',
      transfer:
        'The same flow framing applies to a server room where cooling capacity is a rate rather than a reservoir, to a battery that discharges faster the harder it is worked, and to an organisation where order must be continuously supplied or decay proceeds on its own. Anywhere you are tempted to say something "keeps X in", ask instead what is flowing, in which direction, how fast, and what is being consumed to resist it.',
    },
  },

  {
    code: 'MM-E-014',
    title: 'The Report That Outlived Its Reader',
    level: 'easy',
    domain: 'Corporate operations',
    setting: 'Internal reporting · 2022',
    models: ['inertia'],
    distractors: [
      'churn',
      'tendency_to_minimize_energy_output_mental_and_physical',
      'bottlenecks',
      'commitment_consistency_bias',
      'efficiency',
      'hierarchical_organization',
      'equilibrium',
      'law_of_diminishing_returns',
      'denial',
    ],
    brief: `The audit was meant to find software licences nobody used. It found something else on the way.

## The Monday pack
Every Monday at 6am, an automated job assembled what was internally called the Monday Pack: a 34-page PDF of operational metrics, distributed to a mailing list of 41 people. Producing it was not free. Three analysts spent roughly a day and a half each week maintaining the queries behind it, reconciling the numbers that did not tie, and manually correcting two tables that a system migration had broken in 2019 and that had been patched by hand every week since.

That is roughly 220 analyst-days a year.

The auditor checked the mail server logs. Over the preceding twelve months, the PDF had been opened by an average of 1.4 recipients per week. Of the 41 people on the list, 19 had left the company — the distribution list was maintained by a group that no longer existed, so nobody removed them. Eleven had never opened it. Four opened it occasionally. Two opened it most weeks: one analyst who used a single table on page 22, and one director who, when asked, said he opened it to check whether it had arrived, because if it had not arrived it usually meant something upstream had broken.

## Where it came from
The auditor traced the pack's origin. It had been created in 2013 for a specific purpose: a turnaround programme under a chief operating officer who ran a Monday morning review meeting, went through the pack page by page, and expected the numbers live.

That COO left in 2016. The Monday meeting was discontinued in 2017. The turnaround programme formally closed in 2018.

The pack continued.

It continued through a system migration that broke two of its tables. It continued through three reorganisations. It grew: between 2016 and 2022 it went from 19 pages to 34, because whenever a team wanted visibility for a new metric, adding a page to the existing pack was easier than starting something new. Nobody had ever decided to keep producing it. There had simply never been a moment at which anyone decided to stop, and in the absence of such a decision it kept going, consuming a day and a half a week for six years past the end of the thing it existed to serve.

## The attempt to kill it
The auditor recommended discontinuing it. This turned out to be harder than expected, and the difficulty was itself revealing.

No one defended the pack. In eleven conversations, not one person argued it was valuable. What they said instead was that they did not own it, that it had been going a long time, that someone must be using it, and that they would rather not be the person who turned it off in case something depended on it that they could not see.

The decision required a director to sign a memo taking responsibility. It took five weeks to find one willing to, and the memo was two sentences.

Nothing broke. One person — the analyst using page 22 — needed a replacement, which took forty minutes to build.

## The wider sweep
The auditor applied the same test across the company: for each recurring process, what triggered its creation, and does that trigger still exist?

Of 214 recurring reports, 61 had outlived their originating purpose. Their combined annual cost was roughly 1,900 analyst-days. Forty-four were discontinued outright. Eleven were found to have acquired new and genuine uses at some point since their origin, which the auditor noted was precisely why the question has to be asked each time rather than assumed either way.`,
    answer: {
      summary:
        'The pack kept running for six years after its purpose ended, not because anyone valued it but because nothing ever acted on it to stop it. Its origin condition — a COO, a Monday meeting, a turnaround programme — had disappeared entirely, yet the process continued at cost, absorbed a broken migration, and accumulated pages because adding to something already moving was easier than starting something new. The five weeks required to find someone willing to sign the two-sentence memo is the measure of how much force was needed to arrest it.',
      per_model: {
        inertia:
          'A thing in motion continues in motion unless something acts on it; a thing at rest stays at rest. Both halves are present here. The pack kept moving with no one propelling it, and the decision to stop it stayed at rest for years because stopping required an active force — a named person accepting responsibility — that nothing in the system generated. Note that no one had to want the pack for it to survive; indifference was sufficient.',
      },
      common_mistake:
        'A close reading is the tendency to minimise effort: nobody stopped it because stopping was work and continuing was free. That is genuinely part of the story, and it explains the eleven people who deflected. But it does not explain the pack growing from 19 to 34 pages, which was people actively adding to it, nor why the automated job kept running through a migration that broke it. The system had momentum of its own, independent of anyone economising on effort.',
      transfer:
        'The same force keeps subscriptions renewing, meetings recurring after the project ends, legacy code paths live because deleting them requires someone to be confident, regulations outliving their circumstances, and the default option winning enrolment decisions. The practical probe: if this did not exist today, would anyone create it — and if not, what specific force is required to stop it, and who supplies that force?',
    },
  },

  {
    code: 'MM-E-015',
    title: 'The Field Nobody Wanted to Fill In',
    level: 'easy',
    domain: 'Consumer products',
    setting: 'E-commerce checkout · 2018',
    models: ['friction_and_viscosity'],
    distractors: [
      'activation_energy',
      'bottlenecks',
      'tendency_to_minimize_energy_output_mental_and_physical',
      'churn',
      'law_of_diminishing_returns',
      'efficiency',
      'trade_offs',
      'inertia',
      'velocity',
    ],
    brief: `The marketing team had asked for one more thing on the checkout form: a dropdown asking how the customer had heard about the store. Six options, optional, one line. The rationale was reasonable — attribution data was poor and the spend allocation was largely guesswork.

The engineering lead built it in an afternoon and, because the team had a habit of measuring changes, shipped it to half of traffic.

## The measurement
After eleven days the result was clear enough to stop the test.

Checkout completion on the variant with the extra field was **3.1 percentage points lower**, from 68.4 percent to 65.3 percent. On the store's volumes that was a little over 400,000 euros of annualised revenue.

The dropdown was optional. It was not validated, not required, and could be skipped by doing nothing at all. A customer could complete checkout without ever touching it.

## Working out why
The team's first assumption was a bug — a validation error firing incorrectly, or a layout break on mobile. Neither was true. The form worked correctly on every device tested.

Session recordings told a different story, and it was not dramatic. Customers reaching the payment step scanned the form, paused on the new dropdown, and a proportion of them opened it, looked at the six options, thought about which was true, and closed it again without selecting. Median time on the payment step rose by 4.2 seconds.

That was the entire mechanism. Not a barrier, not an error, not a moment of refusal. Four seconds of additional cognitive drag applied to every person at the single most abandonment-sensitive step in the flow.

The abandonment did not concentrate among people who interacted with the dropdown. It was spread across the whole cohort, slightly elevated everywhere, which was the clue that mattered: the effect was not caused by the field being difficult but by the step as a whole being marginally heavier. Checkout is a moment where a meaningful share of people are already half-deciding not to buy. Anything that lengthens the crossing lets more of them fall out, regardless of what that thing is.

## The follow-up experiments
The team ran three more variants over the following two months, and the pattern held with unusual consistency.

Moving the same dropdown to the order confirmation page — after payment — recovered the full 3.1 points and captured attribution data from 31 percent of customers, which was more than the checkout version had collected anyway, because people who have already bought are more willing to answer.

Removing a pre-existing optional "company name" field from the address block *gained* 1.4 points.

Splitting the single payment page into two shorter pages lost 2.2 points, despite each page being simpler, because the number of crossings had gone up.

The lead's summary to the marketing team was that nothing on that page was free, that the cost of an element had almost nothing to do with how hard it was and almost everything to do with where it sat, and that the currency was seconds and small hesitations rather than clicks.

The same dropdown on the product listing page, incidentally, cost nothing measurable at all. Customers browsing are not close to a decision boundary, so a little extra weight there changes nobody's mind. It was the identical element, with the identical four seconds, in a place where it did not matter.

## The rule the team adopted
Any addition to the payment step now had to be justified against a measured cost rather than a presumed one, and the default assumption was that it would cost something. Three of the next five requests were withdrawn once their owners saw the arithmetic, and the two that proceeded were both moved to the confirmation page without argument.`,
    answer: {
      summary:
        'An optional, skippable, correctly functioning dropdown cost 400,000 euros a year by adding 4.2 seconds of drag at the most abandonment-sensitive point in the flow. The loss was spread across the whole cohort rather than concentrated among people who used the field, which shows the mechanism was not difficulty but resistance: the passage itself got slightly heavier, and at a point where many people are already marginal, slightly heavier is enough. The confirming evidence is the three follow-ups — moving the field recovered everything, removing another field gained more, and splitting the page into two easier pages lost ground because it added a crossing.',
      per_model: {
        friction_and_viscosity:
          'Resistance in a path slows whatever is flowing through it, and the effect scales with how much is flowing and how marginal it already is. The case isolates the variable cleanly: the field was optional and skippable, so it blocked nothing, and it still cost 3.1 points purely by making the medium thicker. Note the last experiment — two simpler pages performed worse than one harder page — which only makes sense if resistance per crossing, not difficulty per task, is what is being paid.',
      },
      common_mistake:
        'The obvious label is a barrier to getting started — the extra cost of initiating an action. But the direction is wrong: these customers had already started, had items in the basket, and were at the payment step, so no initial barrier was being overcome. The cost here was continuous drag applied to something already in motion, which is why removing an unrelated field also helped and why an extra page hurt despite each page being easier.',
      transfer:
        'The same mechanics govern an extra approval step that quietly kills internal proposals, a form that must be printed and scanned, a build that takes nine minutes instead of forty seconds, and a benefits programme with low take-up because claiming requires a phone call. The diagnostic: count the crossings and measure the seconds, not the difficulty — and look for losses spread evenly rather than concentrated at the obstacle.',
    },
  },

  {
    code: 'MM-E-016',
    title: 'Eleven Releases, No Progress',
    level: 'easy',
    domain: 'Software strategy',
    setting: 'Enterprise SaaS · 2019',
    models: ['velocity'],
    distractors: [
      'efficiency',
      'optimization',
      'bottlenecks',
      'global_and_local_maxima',
      'law_of_diminishing_returns',
      'churn',
      'second_order_thinking',
      'seeing_the_front',
      'creative_destruction',
    ],
    brief: `The engineering organisation at Tallow Systems was, by every internal measure, performing extremely well.

Deployment frequency had gone from monthly to daily over two years. Lead time from commit to production was under four hours. Change failure rate was 1.8 percent. The team had shipped eleven significant feature releases in the year, against a plan of eight. Engineering satisfaction scores were the highest in the company. The VP of Engineering presented these numbers at the January board meeting and they were, correctly, well received.

## The other set of numbers
The same board meeting included the commercial review.

Net revenue retention was 94 percent, down from 103 two years earlier. Win rate against the primary competitor had fallen from 41 percent to 22 percent. Three of the year's eleven releases had been requested by fewer than five customers. Two had been built because they were technically interesting and the team had capacity. The largest single engineering investment of the year — roughly a third of total capacity — had gone into a workflow-builder feature that, nine months after launch, was used by 6 percent of accounts.

Meanwhile, the two things that came up in almost every lost deal were a reporting module that had been on the roadmap for three years and a single-sign-on integration that had been deferred four times because it was dull work.

## The diagnosis nobody liked
The board asked the obvious question and got an answer that took a while to land. The company was not slow. It was genuinely one of the faster engineering organisations of its size, and the numbers proving it were real, not gamed.

It was moving very quickly in a direction that did not lead to where the business needed to arrive. Every one of those eleven releases represented real work, shipped reliably, by people who cared. The workflow builder was well engineered. It was also, in commercial terms, motion without progress — and because the organisation measured itself on the rate of shipping rather than on displacement toward anything, going faster had made the situation worse rather than better. A slower team would have wasted less.

The chief executive put it in the uncomfortable form at the following leadership session: for two years they had been optimising the wrong quantity, because the quantity they were optimising had no direction attached to it, and a number with no direction attached cannot tell you whether you are getting closer to anything.

## What changed
The metrics were not abandoned — they were genuinely useful and hard-won. What changed was that they stopped being reported alone. Each release now carried a statement of which commercial outcome it was intended to move and by how much, reviewed ninety days after launch against what actually happened.

Four proposed features died at that gate in the first two quarters. The reporting module shipped in month five. Win rate recovered to 34 percent over the following year, on a lower release count than the year before.

The VP of Engineering made a point of keeping the deployment metrics on the same slide throughout. His argument, which the board accepted, was that the capability to ship daily was what made the correction possible at all — a team that needed six weeks to release could not have reoriented in five months. The capability had never been the problem. What had been missing was anything telling it where to point.

## The metric that was hardest to give up
The release count itself was the last thing to go. It had been on the company's internal dashboard for four years, it was the number engineers quoted to recruits, and it went up every quarter, which made it pleasant to look at.

Removing it from the executive deck took two attempts and a direct instruction from the chief executive.`,
    answer: {
      summary:
        'Tallow was genuinely fast and the speed metrics were real. What was missing was direction: eleven releases, a third of capacity on a feature used by 6 percent of accounts, while the two things losing every deal sat undone for years. Speed alone is a magnitude with no bearing attached, so it cannot answer whether you are getting closer to anything — and when the bearing is wrong, going faster increases the distance from the goal rather than reducing it. The fix was not slowing down but attaching a destination to each unit of motion.',
      per_model: {
        velocity:
          'The model insists that direction is part of the quantity, not an optional addition to it. Speed asks how fast; this asks how fast toward what. Tallow had excellent speed metrics and no displacement, which is precisely the failure the distinction exists to name. The corrective they adopted — every release carrying a stated commercial outcome, checked at ninety days — is the practical way of attaching a bearing, and the proof is that win rate recovered on a lower release count.',
      },
      common_mistake:
        'This is easily read as a local-versus-global optimum: the organisation had climbed to the top of a small hill (shipping cadence) and could not see the larger one. But that model describes being stuck at a peak where every nearby move looks worse, and Tallow was not stuck — it was moving fast and continuously, just along a vector that pointed away from where it needed to be. The problem was the bearing of sustained motion, not a plateau it could not leave.',
      transfer:
        'The same distinction separates a researcher publishing steadily in a dead subfield, a salesperson with excellent activity metrics calling on the wrong segment, a fitness programme with rising volume and no defined adaptation, and any dashboard full of rates with no destination beside them. Ask of every speed metric: toward what, and how would we know if we were getting closer?',
    },
  },

  {
    code: 'MM-E-017',
    title: 'The Bolt That Cost Nine Hours',
    level: 'easy',
    domain: 'Heavy industry',
    setting: 'Steel mill maintenance · 2014',
    models: ['leverage'],
    distractors: [
      'bottlenecks',
      'critical_mass',
      'margin_of_safety',
      'scale',
      'multiply_by_zero',
      'activation_energy',
      'irreducibility',
      'efficiency',
      'seeing_the_front',
    ],
    brief: `The maintenance budget review at the Korsvik rolling mill had become an annual argument, and in 2014 the new reliability engineer changed the terms of it by presenting a single table.

## The argument as it stood
Maintenance was allocated by asset value and by hours. The mill's 340 maintainable assets were ranked by replacement cost, and inspection frequency roughly tracked that ranking. The reheat furnace, the roughing stand, and the coiler — collectively about 70 percent of the plant's capital value — absorbed about 70 percent of the maintenance attention. It was a defensible system and had been in place for two decades.

Downtime, however, had been worsening for three years, and nobody could say why.

## The table
The engineer had done something nobody had done before: she pulled every unplanned stoppage over five years, 611 of them, and traced each back to the specific component that had failed. Then she plotted component replacement cost against total downtime hours caused.

The two had almost no relationship.

The reheat furnace, the single most valuable asset in the plant, had caused 40 hours of unplanned downtime in five years. It was enormous, expensive, heavily instrumented, and reliable.

A category the ranking had barely registered accounted for a startlingly large share. Item by item, the top offenders were small, cheap, and unglamorous: a limit switch on the entry guide, a lubrication line coupling, a thermocouple in the descaler, and — the single worst item in the plant — a set of four mounting bolts on the looper arm.

Those bolts cost 11 euros each. When one loosened, the looper went out of alignment, and because a misaligned looper could not be corrected without cooling and clearing the line, each occurrence cost an average of **nine hours** of production. It had happened seven times in five years. Sixty-three hours of downtime, on a plant where an hour was worth roughly 24,000 euros, traceable to a component worth 44 euros.

The cause was equally small. The bolts were specified with a particular locking compound. The compound had been substituted in 2011 for a cheaper equivalent that performed adequately at room temperature and poorly at the temperatures the looper arm actually reached.

## The reallocation
The engineer's proposal did not ask for more money. It asked that inspection frequency be ranked by *downtime hours caused per euro of intervention* rather than by asset value.

Under the new ranking, the looper bolts moved from an annual visual check to a torque verification every shift change — a two-minute task. The lubrication coupling got a 400-euro sensor. The limit switch got a redundant unit for 180 euros. The reheat furnace inspection interval was extended, freeing the hours to pay for all of it.

Total additional spend in year one: just under 9,000 euros. Unplanned downtime fell 31 percent, worth roughly 2.1 million euros of recovered production.

The engineer's line in the report was that the plant had spent twenty years allocating attention in proportion to what things cost rather than in proportion to what they controlled, and that these were not the same list — in fact they were nearly opposite lists, because the expensive things got engineered to be reliable and the cheap ones did not.

## Why nobody had looked
The engineer was asked at the board meeting why twenty years of competent maintenance managers had missed this, and her answer was structural rather than personal. The plant's records were organised by asset, because that is how the accounting system held them. Nothing in twenty years of data had ever been arranged by consequence, so the question she asked had not been askable without two weeks of manual work first.`,
    answer: {
      summary:
        'Attention had been allocated by asset value, which turned out to be nearly uncorrelated with downtime caused. A 44-euro set of bolts controlled 63 hours of production worth roughly 1.5 million euros, because the bolts sat at a point where a tiny failure forced a full cooling and clearing cycle. Reallocating inspection by downtime-hours-per-euro-of-intervention rather than by replacement cost turned 9,000 euros of spend into 2.1 million euros of recovered production — a ratio available only because some points in a system translate small inputs into disproportionately large outputs.',
      per_model: {
        leverage:
          'The model is about finding the points where a small applied force produces an outsized result, and acting there rather than where the mass is. The case makes the ratio explicit and extreme: two minutes per shift on 44 euros of hardware against 24,000 euros an hour of production. The engineer\'s closing observation explains why such points hide — expensive assets attract engineering and become reliable, so the disproportionate control migrates to cheap components nobody ranks.',
      },
      common_mistake:
        'The natural label is a constraint on throughput — the looper as the limiting step in the line. But a constraint governs the rate of flow when everything is working, and the looper did not limit output when it was aligned; the mill ran fine. What made the bolts matter was the ratio between the force needed to secure them and the damage their failure caused, which is a different property from being the narrowest point in the process.',
      transfer:
        'The same asymmetry appears in the single database index that halves page load, the one interview question that predicts performance better than the other eleven, the keystone habit that pulls several others with it, and the review comment that changes a design before it is built. The search procedure is the engineer\'s: measure consequence caused per unit of effort applied, and stop assuming it tracks size or cost.',
    },
  },

  {
    code: 'MM-E-018',
    title: 'The Form That Had to Be Started',
    level: 'easy',
    domain: 'Public services',
    setting: 'Benefits administration · 2017',
    models: ['activation_energy'],
    distractors: [
      'friction_and_viscosity',
      'tendency_to_minimize_energy_output_mental_and_physical',
      'inertia',
      'bottlenecks',
      'denial',
      'scarcity',
      'trust',
      'churn',
      'critical_mass',
    ],
    brief: `The heating supplement was worth around 340 pounds a winter to households that qualified. Eligibility was generous and well defined. The council's own modelling, built from housing benefit and council tax records it already held, estimated that roughly 31,000 households in the borough were eligible.

**Nine thousand claimed it.**

## What the council tried first
The assumption was awareness. Over three years the council ran an information campaign: leaflets, a poster campaign in libraries and GP surgeries, a radio spot, and a letter to every address in the borough.

Take-up moved from 8,800 to 9,400. Follow-up surveys found that awareness of the supplement among eligible households was already 74 percent before the campaign and 81 percent after. People knew about it. Most of them were not claiming it anyway.

The second theory was stigma. This was tested with a rewording of the materials and made no measurable difference.

## What the caseworker noticed
A caseworker in the south of the borough, going through her own notes, put a different explanation forward. She had helped 60 or 70 people apply over the years and the conversations were almost always the same shape. People did not say they had decided not to claim. They said they had been meaning to do it.

The application was six pages. It required a National Insurance number, the most recent two months of bank statements, proof of the tenancy or mortgage, and — the item that came up most — a meter reading and the most recent fuel bill, which had to be a paper bill or a printed statement, not a phone screenshot.

Gathering all of that took most people between forty minutes and two hours spread over several days, because the documents lived in different places and one of them usually had to be requested from the fuel supplier. Filling in the form itself, once everything was assembled, took about eleven minutes.

The caseworker's point was that the eleven minutes were never the problem. The problem was the forty minutes to two hours that had to happen *before* anyone could begin, and that this cost was concentrated entirely at the start, for people who were tired, often unwell, frequently without a printer, and who would receive nothing at all until the whole thing was completed.

## The redesign
The council did three things, all of which attacked the beginning rather than the process.

It pre-filled the four fields it already held from council tax and housing benefit records, so an applicant opened a form that was two-thirds complete. It removed the paper fuel bill requirement in favour of an account number the council could verify directly with the two main suppliers. And it allowed an application to be saved and resumed, so the whole thing no longer had to be crossed in one sitting.

Time from opening the form to submission fell to a median of nine minutes, with nothing needing to be gathered first.

Take-up went from 9,400 to 23,100 in one winter, with no additional promotion of any kind. The eligibility rules did not change. The payment did not change. Awareness did not change.

The caseworker's note in the evaluation was that for three years the council had been answering a question nobody was asking. Every pound of the campaign budget had gone into telling people something that three-quarters of them already knew, while the thing standing between them and 340 pounds sat untouched in the first paragraph of the application pack.

None of the three changes had been proposed in three years of reviews. Every review had been staffed by people asking how to communicate the scheme better, and none by anyone asking what it felt like to begin one.`,
    answer: {
      summary:
        'Awareness was already at 74 percent and three years of promotion barely moved take-up, so information was not the binding constraint. The binding constraint was a large upfront cost — forty minutes to two hours of document gathering — that had to be paid in full before an applicant could even begin, and before any benefit was received. Removing that initial barrier by pre-filling known fields, dropping the paper bill, and allowing the form to be saved took take-up from 9,400 to 23,100 with no change to eligibility, payment, or promotion.',
      per_model: {
        activation_energy:
          'Some outcomes require a threshold to be crossed before anything happens at all, and if the threshold is high enough, a reaction that would be favourable on its merits never gets going. The case separates the two costs cleanly: eleven minutes of actual form-filling versus up to two hours of preparation that had to precede it. The intervention did not make the process easier overall by much — it lowered the barrier at the start, which is the only place that mattered.',
      },
      common_mistake:
        'This looks like ordinary resistance in the process — a heavy form shedding applicants along the way, the same mechanism as an extra field at checkout. But drag distributed through a process predicts people starting and dropping out partway, and that is not what happened: people never began. The cost was concentrated entirely before the first step, which is why saving and resuming helped so much and why shortening the form itself would have done almost nothing.',
      transfer:
        'The same barrier explains the gym membership that goes unused when the bag is not packed, the pension nobody enrols in until enrolment is automatic, the side project that never starts because the environment must be set up first, and the doctor\'s appointment that requires a phone call during working hours. The intervention is always the same: find what must be paid before anything begins, and pay it for them.',
    },
  },

  {
    code: 'MM-E-019',
    title: 'The Person Who Changed Nothing',
    level: 'easy',
    domain: 'Organisational change',
    setting: 'Hospital IT programme · 2018',
    models: ['catalysts'],
    distractors: [
      'leverage',
      'bottlenecks',
      'critical_mass',
      'hierarchical_organization',
      'trust',
      'cooperation',
      'activation_energy',
      'emergence',
      'seeing_the_front',
    ],
    brief: `The electronic prescribing rollout had been stalled for fourteen months. The software was installed, licensed, configured, and tested. Pharmacy wanted it. The medical director had mandated it. Two consultancies had been engaged. Adoption across the trust's eleven wards sat at 11 percent.

## The standoff
The blockage was a genuine disagreement, not a technical fault.

The senior clinicians would not use the system because the drug interaction alerts fired constantly and most were irrelevant — a known problem, since the default rule set was tuned for a general population rather than for oncology and renal patients, where many of the flagged combinations are deliberate and routine. Working through them added ten to fifteen minutes to a ward round. Several consultants had tried it, found it unusable, and gone back to paper.

The IT team would not retune the rule set because doing so meant overriding manufacturer defaults, which required a clinical safety case, sign-off from the trust's safety officer, and acceptance of liability that no one in IT was willing or empowered to accept.

Pharmacy could have written the safety case but did not have access to the configuration, did not have a working relationship with the IT team, and had been told twice that the rule set was not modifiable.

Each group was behaving sensibly given what it knew and what it was allowed to do. The three of them had been in the same room perhaps twice in fourteen months, in meetings with thirty other people and an agenda.

## What happened in March
A clinical pharmacist called Marta Renko was seconded to the programme for eight weeks. She had no budget, no authority over any of the three groups, and no decision rights. Her job title was Implementation Liaison, which was widely understood to mean nothing in particular.

She spent her first two weeks sitting in on ward rounds, then a week with the IT configuration team, then several days with the safety officer.

What she did then was not dramatic and involved no decisions of her own. She established that the rule set *was* modifiable and that IT's belief otherwise came from a vendor email in 2016 that referred to a different module. She found that the safety officer had never been asked about a scoped, specialty-specific rule change and considered it straightforward. She wrote the first draft of the safety case herself, in a form pharmacy could finish and the safety officer could sign. She arranged a forty-minute meeting with one consultant, one configuration engineer, and the safety officer in it, and nobody else.

The retuning took nine days. Alert volume in oncology fell by roughly 80 percent. Adoption across the trust reached 74 percent within four months and 91 percent by the end of the year.

## The part the programme board could not account for
Renko's secondment ended in May. She went back to her substantive post. Nothing about her role was made permanent, and she did not appear in the programme's final report except in a list of contributors.

Nobody could point to a decision she had made, a resource she had supplied, or an authority she had exercised. Every element of the solution — the modifiable rule set, the willing safety officer, the pharmacy expertise, the clinical requirement — had been present in the trust the entire fourteen months. None of them had come into contact with each other.

## The attempt to repeat it
The programme board tried, the following year, to reproduce the effect on a different stalled project by appointing a liaison.

It did not work. The appointee was given a mandate, a reporting line, and a place on the steering committee, and immediately became another party with a position that the existing parties had to accommodate rather than a path between them.`,
    answer: {
      summary:
        'Every component of the solution existed inside the trust for fourteen months: the rule set was modifiable, the safety officer was willing, pharmacy had the expertise, and the clinicians had a clear requirement. What was missing was contact. Renko supplied no resource, made no decision, and held no authority; she lowered the barrier between parties who could not otherwise reach each other, the change proceeded rapidly, and she left unchanged and unrecorded. The programme could not account for her because its model had no category for something that enables a reaction without being part of it.',
      per_model: {
        catalysts:
          'A catalyst lowers the barrier a reaction must cross and emerges unconsumed — it does not appear in the products. That is exactly Renko\'s profile: no budget, no decision rights, no permanent role, absent from the final report, and the difference between fourteen months of stalemate and nine days of work. The tell is that all the reagents were already present; only the path between them was too high to cross unaided.',
      },
      common_mistake:
        'It is tempting to call Renko a high-leverage intervention — small input, enormous output, which is numerically true. But that model describes force applied at an advantageous point, and Renko applied no force: she made no decisions and commanded nothing. The distinction matters practically, because a leverage reading suggests finding the right place to push, while what actually worked was reducing the barrier between parties who then pushed themselves.',
      transfer:
        'The same role appears as the colleague whose presence makes a meeting productive without contributing content, the translator between research and engineering, the neutral venue that makes a negotiation possible, and the one person in a team whose departure mysteriously slows everything. Organisations under-reward these people systematically, because performance systems look for what someone produced and a catalyst produces nothing.',
    },
  },

  {
    code: 'MM-E-020',
    title: 'Two Mediocre Departments',
    level: 'easy',
    domain: 'Corporate strategy',
    setting: 'Industrial conglomerate · 2016',
    models: ['alloying'],
    distractors: [
      'specialization',
      'cooperation',
      'emergence',
      'interdependence',
      'critical_mass',
      'catalysts',
      'niches',
      'monopoly_and_competition',
      'creative_destruction',
    ],
    brief: `The review was meant to identify which of the group's two weakest units to divest. It ended up recommending neither.

## The two units
**Perrin Instruments** made industrial sensors. Its technology was genuinely good — vibration and thermal sensing with a resolution better than most of the market — and it had been losing money for four years. The problem was that it sold components into a market where buyers wanted systems. Customers did not want a better sensor; they wanted to know when a pump was going to fail. Perrin could tell them that a bearing was vibrating at a particular frequency. Turning that into a prediction was someone else's job, and Perrin's customers kept buying cheaper sensors and paying a third party for the analysis.

Standalone assessment: good technology, no route to value, declining margins. Recommended for divestment.

**Halden Analytics** was a fourteen-person software unit acquired in 2013 that had never found a market. Its modelling of equipment degradation was, by several external assessments, excellent. Its commercial problem was data. The models needed high-resolution vibration and thermal inputs, and the sensors its customers already had installed produced readings too coarse and too infrequent to feed them. Halden's sales cycle consisted of explaining to prospects that the software would work beautifully if they first replaced their entire sensing infrastructure, which nobody was going to do.

Standalone assessment: strong capability, unsellable without a prerequisite the customer will not buy. Recommended for divestment.

## What the reviewer noticed
The analyst running the review had read both files in the same week, which is the only reason the observation happened at all. The two units had never met. They sat in different divisions, reported to different group executives, and had no commercial relationship.

Perrin's weakness was that its output stopped short of the thing customers actually wanted. Halden's weakness was that its input required something customers did not have. Each unit's fatal deficiency was precisely the other's surplus.

## The combination
The group combined them into a single business selling predictive maintenance as a service: Perrin's sensors installed and owned by the vendor, Halden's models running on the data they produced, sold to plant operators on a per-asset annual fee with an availability guarantee.

The economics were different in kind, not just in degree. Neither unit had been able to sell an outcome, because neither could deliver one alone; together they could underwrite a guarantee that a pump would not fail unexpectedly, which was the thing buyers had wanted to purchase all along and which no component vendor and no software vendor could offer. The combined business could also charge recurring fees rather than one-off hardware margin, and its data improved with every installed asset in a way that neither predecessor could have accumulated.

By 2019 the combined unit was the group's third most profitable business. Perrin's sensor margins were, in isolation, no better than they had been. Halden's models were the same models.

The reviewer's note in the file observed that both divestment recommendations had been correct on the evidence available, because each unit had been assessed as what it was rather than as what it could become in combination — and that the group had nearly sold two halves of a very good business, separately, to different buyers.

## What the group changed about reviews
The portfolio review template acquired one additional question, asked of every unit proposed for divestment: which other unit in the group holds the thing this one lacks?

In the following three years the question surfaced two further pairings. One was pursued and failed. The other became a modest but genuinely profitable business, and neither would have been visible in a file read on its own.`,
    answer: {
      summary:
        'Two units that were each failing, for opposite and complementary reasons, produced a business with properties neither possessed alone. Perrin could not reach the outcome customers wanted; Halden could not obtain the input it needed. Combined, they could sell a guaranteed outcome on a recurring fee with a data advantage that compounded — none of which was a sum of the parts or available by improving either part. The standalone assessments were each correct and each missed this entirely, because a unit evaluated in isolation cannot reveal what it becomes when fused with something else.',
      per_model: {
        alloying:
          'Combining elements can produce a material whose properties are not an average or a sum of the inputs but something categorically different — steel being harder than either iron or carbon. The case matches the structure precisely: the combined business could underwrite an availability guarantee, which neither predecessor could do at any level of improvement, and the recurring model and compounding data were likewise new properties rather than better versions of old ones.',
      },
      common_mistake:
        'The natural label is complementary capabilities cooperating — two parties each supplying what the other lacks, which is accurate as a description of the mechanics. But cooperation implies two entities that remain themselves while working together, and would predict a supply agreement: Perrin sells sensors to Halden, both improve. That was available and would not have produced the outcome, because the guarantee and the recurring model required a single fused entity, not two parties trading across a boundary.',
      transfer:
        'The same effect shows up when a researcher and an operator co-found a company neither could have built, when two mediocre signals combine into a predictive model, when a drug combination works where each component failed trials alone, and in the reverse warning: portfolio reviews that assess units standing alone will systematically miss every combination in the portfolio.',
    },
  },
];
