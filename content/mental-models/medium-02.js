/* Medium cases 011-020 — two interacting models each.
   The brief must never name either answer. Target 750-900 words. */

module.exports = [
  {
    code: 'MM-M-011',
    title: 'The Newsletter That Published Whenever It Was Ready',
    level: 'medium',
    domain: 'Media',
    setting: 'Subscription publishing · 2020-2023',
    models: ['rhythm', 'churn'],
    distractors: [
      'critical_mass',
      'inertia',
      'feedback_loops',
      'audience',
      'law_of_diminishing_returns',
      'equilibrium',
      'performance',
      'replication',
    ],
    brief: `The research note was excellent and the business was dying, and for two years nobody could connect the two facts.

## The product
A two-person outfit published deep analysis of industrial supply chains to about 4,000 paying subscribers at 380 dollars a year. The work was genuinely differentiated — the founders had spent decades in the sector and their notes were quoted by people who did not subscribe.

Editorial policy was that a note shipped when it was ready and not before. In practice that meant three notes in one week and then eleven days of nothing, or a fortnight of silence broken by a 9,000-word piece. The founders regarded this as a quality commitment and said so publicly.

## The numbers
Annual renewal sat at 58 percent. On a 4,000-person base that is roughly 1,680 people leaving each year, against acquisition of about 1,900. Net growth was 220 subscribers a year on marketing spend that had tripled.

The founders' explanation was price. They tested 280 dollars for a cohort and renewal moved to 60 percent.

## What the analysis found
A consultant paid to examine acquisition instead examined departures, and the finding was not about the writing.

**Renewal correlated almost perfectly with how predictably a subscriber received the product.** Subscribers who had received at least one note in each of the eight weeks before renewal renewed at 81 percent. Subscribers who had experienced a gap of more than twelve days in that window renewed at 34 percent.

The content was identical. The people in the 34 percent group had, if anything, received slightly more total words, because the long gaps were followed by the largest notes.

The mechanism turned out to be mundane and entirely mechanical. A subscriber who receives something every Tuesday builds a slot for it. They know what the product is because they encounter it on a schedule, and the encounter is what keeps the subscription present in their mind when the renewal email arrives eleven months later.

A subscriber who receives nothing for two weeks does not consciously decide to disengage. They simply stop expecting it, and when a note does arrive it lands as an interruption rather than as an arrival. Several cancellation surveys used almost the same phrase: that the subscriber had forgotten they had it.

**And the departures compounded in a way the founders had never modelled.** At 58 percent renewal the business had to replace 42 percent of its base annually just to stand still, which is what had consumed the tripled marketing budget. The consultant's arithmetic showed the ceiling: at 1,900 acquisitions a year and 42 percent annual loss, maximum sustainable size was about 4,500 subscribers. They were at 89 percent of a ceiling nobody had calculated, and no amount of acquisition spend could pass it.

## The change
The founders resisted for four months, on the correct observation that forcing a schedule would sometimes mean publishing a note that was not finished.

The compromise was a fixed Tuesday slot with a defined minimum — a short market read of 600 words on weeks where no long note was ready — plus the long notes whenever they came. The 600-word pieces were, by the founders' own assessment, the least interesting thing they had ever published.

Renewal moved to 74 percent in the first year and 79 percent in the second. The ceiling moved from roughly 4,500 to about 9,000. Subscribers reached 6,100 on lower marketing spend than the year before.

The most-quoted line in the consultant's report was that the founders had spent two years improving a product that people were not failing to value, and were simply failing to remember.`,
    answer: {
      summary:
        'Renewal tracked the regularity of arrival, not the quality or quantity of content: subscribers receiving something weekly renewed at 81 percent, those with a twelve-day gap at 34 percent, despite the second group receiving slightly more total words. A predictable slot keeps the product present in a subscriber\'s mind; an irregular one lets them stop expecting it, and cancellation surveys repeatedly said they had forgotten they had it. That 42 percent annual loss then imposed a hard ceiling around 4,500 that no acquisition spend could pass.',
      per_model: {
        rhythm:
          'A recurring, expected pattern of arrival does work that the content itself cannot. The evidence isolates it cleanly — identical writing, slightly more words for the worse-renewing group, and a 47-point renewal gap explained entirely by whether the arrivals were regular. The fix that worked was a guaranteed weekly slot filled with the founders\' least interesting material.',
        churn:
          'The rate of departure scales with the base and sets a maximum reachable size at any given intake. At 42 percent annual loss and 1,900 acquisitions the ceiling was about 4,500, and the business sat at 89 percent of it while spending three times as much on marketing. Halving the loss rate roughly doubled the ceiling.',
      },
      common_mistake:
        'The obvious single read is that the price was wrong, which the founders tested — 280 dollars moved renewal by two points. It is also tempting to call the whole thing a retention problem and stop there, but that names the symptom. Retention was the measurement; the cadence of delivery was the cause, and the ceiling arithmetic was the consequence. Treating it as one undifferentiated churn problem points you at win-back campaigns rather than at a publishing calendar.',
      transfer:
        'The same pair governs a gym membership used sporadically, a podcast that skips weeks, a team ritual that lapses, a medication taken irregularly, and any subscription where the value is real and the encounter is not scheduled. Measure departure against regularity of contact before measuring it against satisfaction.',
    },
  },

  {
    code: 'MM-M-012',
    title: 'The Album Nobody Could Hum',
    level: 'medium',
    domain: 'Music industry',
    setting: 'Record release · 2018',
    models: ['melody', 'genre'],
    distractors: [
      'audience',
      'performance',
      'representation',
      'contrast',
      'rhythm',
      'framing',
      'niches',
      'critical_mass',
    ],
    brief: `The record cost 400,000 dollars, was made by musicians of unquestioned ability, and sold 11,000 copies.

## What it was
The band's previous album had sold 340,000. That record had been straightforwardly what listeners expected of them: guitar, verse, chorus, hooks you could carry out of the room.

The new one was a deliberate departure. The band had spent eighteen months working with an arranger from the contemporary classical world, and the result used extended harmony, irregular metres, and structures that developed continuously rather than returning. Critics who engaged with it seriously called it their most ambitious work. Two of them called it their best.

## The two problems the label's post-release analysis identified
**The first was about what listeners could take away.** The album had almost no repeated, singable material. The arranger had been explicit that returning to a stated theme was the convention he most wanted to avoid, and the band had agreed.

The consequence was measurable in an unexpected place. Streaming data showed that listeners who played the record once returned to it at a fraction of the usual rate — 9 percent within thirty days against a catalogue norm near 40. The label's analyst argued that the thing that brings a listener back is not appreciation but a fragment they cannot get out of their head, and that the record had been carefully constructed to contain none.

Radio would not play it, and the reason given by three programmers was the same: there was nothing to trail. A station that plays a track wants listeners to recognise it on the second exposure, and recognition requires something repeated.

**The second was about where it was filed.** The record was released on the band's existing label, in the rock racks, with a cover in the band's established visual language, and reviewed by rock critics.

Those critics assessed it against the conventions of the category it had been placed in, and by those conventions it failed: no hooks, no choruses, songs that did not resolve. Several reviews said as much while acknowledging the musicianship. Meanwhile the audience that might genuinely have wanted it — listeners who follow contemporary composition and post-rock — never encountered it, because nothing about its placement, packaging, or promotion reached them.

The label's head of A&R made the point that the record had been reviewed as a disappointing rock album rather than as a successful example of something else, and that this had been decided by the racking, not by the music.

## The counterfactual the label ran
Eighteen months later the label released a similar record by a different act — comparable ambition, comparable unsingability — through its classical imprint, with appropriate packaging, sent to a different set of critics and playlists.

It sold 40,000 copies, which for that imprint was a substantial success, and was reviewed enthusiastically by people who had the vocabulary for it.

The head of A&R's conclusion was that the first record had made two independent mistakes. It had removed the thing that makes a listener return, which is a real cost that no placement could have offset. And it had then been presented inside a set of expectations it could not satisfy, which turned a difficult record into a failed one. Either alone would have been survivable. Together they produced 11,000 copies.

## What the band said about it
The songwriter gave one interview about the record two years later and made a distinction the label had not.

He accepted that the album gave listeners nothing to hold onto and said he would make the same choice again, because the alternative was writing hooks he no longer found interesting. What he regretted was everything around it: the cover, the imprint, the press list, the fact that it went to people who had loved the previous record and were entitled to be disappointed.

His phrase was that they had put a difficult record in an easy record's clothes, and that the clothes had made a demanding album look like a failed one.`,
    answer: {
      summary:
        'Two independent failures compounded. The record deliberately contained no repeated singable material, and the thing that brings a listener back is a fragment they cannot shake — return rates were 9 percent against a 40 percent norm, and radio would not play it because there was nothing to recognise on second exposure. Separately, it was racked, packaged, and reviewed as a rock album, so critics judged it by conventions it could not meet while the audience that wanted it never encountered it. A comparable record released through a classical imprint sold four times as many.',
      per_model: {
        melody:
          'A repeated, memorable line is what a listener carries away and what brings them back, independently of whether the work is good. The streaming return rate and the radio programmers\' identical objection both measure the same absence, and the case is careful that this was a real cost the packaging could not have offset.',
        genre:
          'Work is received through the conventions of the category it is filed under, and the filing is a decision separate from the work. Rock critics assessed it by rock conventions and found it wanting; the same kind of record placed in a classical imprint was assessed by different conventions and succeeded.',
      },
      common_mistake:
        'The tempting single answer is that the band misjudged its audience. That merges two separable things: the audience problem was solvable by placement, as the counterfactual release demonstrates, while the absence of anything repeatable was intrinsic to the record and would have reduced returns in any category. Collapsing them suggests the fix was marketing, when marketing addressed only one of the two.',
      transfer:
        'The same pair governs a technical talk with no takeaway line, a product launched into the wrong category, a novel shelved beside the wrong books, and any work whose memorability and whose classification fail independently. Ask what a person carries away, and separately ask what shelf they found it on.',
    },
  },

  {
    code: 'MM-M-013',
    title: 'The Forecast That Was Too Detailed to Doubt',
    level: 'medium',
    domain: 'Strategic planning',
    setting: 'Corporate scenario planning · 2021',
    models: ['failure_to_see_false_conjunctions', 'narrative_instinct'],
    distractors: [
      'probabilistic_thinking',
      'availability_heuristic',
      'representativeness_heuristic',
      'first_conclusion_bias',
      'hindsight_bias',
      'randomness',
      'thought_experiment',
      'plot',
    ],
    brief: `The planning team put two scenarios to the board and asked each director to rate how likely each was.

## Scenario A
"Our primary competitor experiences a significant operational disruption in the next eighteen months."

Four sentences of supporting context. No specifics.

## Scenario B
"Our primary competitor's new Guadalajara facility suffers a qualification failure during regulatory inspection, forcing a six-month remediation, during which they lose the Henderson contract to us and their chief operating officer departs."

Two pages of supporting context: the facility's construction timeline, the specific regulatory standard, the inspection schedule, the Henderson renewal date, and a profile of the COO including two previous departures under pressure.

## The ratings
Median board estimate for Scenario A: **30 percent**.
Median board estimate for Scenario B: **55 percent**.

Eleven of twelve directors rated B as more likely than A.

## Why this cannot be right
Scenario B is a subset of Scenario A. Every world in which the Guadalajara qualification failure occurs is a world in which the competitor experiences a significant operational disruption. B also requires four further things — the remediation lasting six months, the Henderson loss, the win going specifically to them, and a named individual resigning.

A conjunction of five specific events cannot be more probable than one of them alone. It can only be less probable, and in this case considerably less: if each additional condition is even 60 percent likely given the first, B sits near 4 percent.

The board had not made an arithmetic error. Nobody was calculating. They were assessing how plausible each account felt, and the detailed one felt far more plausible because it explained itself.

## The second mechanism
The planning lead's post-mortem argued that the detail was not incidental — it was doing specific work, and the work was narrative rather than evidential.

Scenario B had a sequence with causation: a facility, an inspection, a consequence, a contract moving, a person resigning. It had a shape. It resolved. Each element made the next feel like a natural continuation, and the whole thing was easy to picture and easy to retell.

Scenario A had no such shape. It was a category, not an event, and categories are hard to hold in mind and impossible to retell at dinner.

The lead noted that in three subsequent meetings, directors referred to Scenario B by its details — "the Guadalajara thing" — and nobody referred to Scenario A at all, despite it being strictly more likely and strictly more useful for planning, since it covered every disruption including the ones nobody had imagined.

## What it cost
The company built a contingency plan around Scenario B: capacity reserved to absorb Henderson volume, a recruitment approach to the competitor's operations staff, and a sales campaign timed to the inspection window.

The competitor's disruption, when it came fourteen months later, was a cyber incident that halted order processing for three weeks. None of the contingency applied. The reserved capacity sat idle and the sales campaign was timed to an inspection that passed uneventfully.

The planning process was changed to require that every scenario be stated at the least specific level that still supports a decision, with details attached separately and explicitly labelled as illustration rather than as forecast.

## The experiment the planning lead ran afterwards
To test whether the board would repeat it, she prepared the following year's scenarios in two versions and split the directors into two groups without telling them.

Group one received four scenarios written at the category level. Group two received the same four scenarios, each elaborated with two pages of specifics.

Every scenario was rated higher by group two, on average 19 points higher, despite being logically identical and strictly less probable in the elaborated form. Two directors in group two wrote unprompted that the scenarios felt unusually well researched.

She circulated the result with the scenarios, which she said was the only intervention that had ever visibly changed how the board rated anything.`,
    answer: {
      summary:
        'Scenario B is strictly contained within Scenario A and requires four additional conditions, so it cannot be more likely — yet eleven of twelve directors rated it nearly twice as probable. Nobody miscalculated; they assessed plausibility, and the detailed version felt more plausible because it explained itself. The detail was doing narrative work: B had a causal sequence that resolved and could be retold, so directors referred to it by name in three later meetings while the strictly more likely and more useful Scenario A was never mentioned.',
      per_model: {
        failure_to_see_false_conjunctions:
          'Adding specific conditions to a claim can only reduce its probability while reliably increasing how likely it feels. The containment relationship here is exact and checkable — every Guadalajara world is a disruption world — which is what makes the 30-against-55 rating a demonstrable error rather than a difference of judgement.',
        narrative_instinct:
          'A coherent causal sequence with actors and a resolution is far more compelling and far more memorable than a category. The evidence is behavioural: directors retold Scenario B by its details across three meetings and never once raised A, so the narrative shape determined not only the ratings but what the organisation could keep in mind.',
      },
      common_mistake:
        'This is often filed as a general failure of probabilistic reasoning, which is too broad to act on. The board was not bad at probability in the abstract — it was substituting a judgement of plausibility for a judgement of likelihood on a specific structural relationship it never checked. Naming the containment makes the error visible in seconds; naming "poor probabilistic thinking" leads to training that would not have caught it.',
      transfer:
        'The same pair distorts risk registers full of vivid specific scenarios, intelligence assessments, medical differentials that favour the illustrative case, investment theses that read well, and any forecast where detail is mistaken for rigour. The check is mechanical: if one statement contains another, it must be rated lower, whatever it feels like.',
    },
  },

  {
    code: 'MM-M-014',
    title: 'The Schedule With No Slack',
    level: 'medium',
    domain: 'Construction',
    setting: 'Hospital build · 2019-2022',
    models: ['margin_of_safety', 'optimization'],
    distractors: [
      'efficiency',
      'bottlenecks',
      'trade_offs',
      'irreducibility',
      'critical_mass',
      'second_order_thinking',
      'law_of_diminishing_returns',
      'probabilistic_thinking',
    ],
    brief: `The programme was planned to finish in 31 months and finished in 49.

## The plan
The scheduling consultancy had produced something genuinely sophisticated. Every one of 2,400 activities was resource-levelled, sequenced, and compressed. The critical path ran through 340 activities with zero float. Non-critical activities had been deliberately drawn down to near-zero float as well, because float represents resources sitting idle, and the client's brief had been to minimise programme duration and preliminaries cost.

The plan was, by the consultancy's own modelling, the shortest defensible programme for the scope. It won a planning award.

## What happened
Nothing exotic. A steel delivery arrived eleven days late in month six. A mechanical subcontractor went into administration in month fourteen. An archaeological find stopped groundworks for three weeks. A specialist cladding inspection failed and required nine days of rework.

Four ordinary events on a three-year construction programme. Not one of them was unforeseeable, and the risk register listed three of the four.

The steel delay consumed eleven days and pushed a following activity, which had no float, which pushed the one after it. Because every path had been compressed to near-zero float, there was nowhere for a delay to be absorbed, and a disturbance on any path propagated to the completion date at full size.

Worse, the compression had made the paths interdependent in ways the plan did not display. Activities that had been logically parallel were now sharing the same levelled crews on adjacent days, so a slip in one directly delayed another that had no logical relationship to it. The eleven-day steel delay eventually cost 26 days by the time it had travelled through the resource links.

## The recovery attempts made it worse
Each delay triggered an acceleration: extra shifts, weekend working, additional crews. The acceleration cost money and produced congestion — more trades in the same space, more clashes, more rework. The cladding failure occurred during one such acceleration and the investigation attributed it partly to the compressed inspection window.

By month twenty the programme was being replanned monthly, each replan compressing what remained, each compression removing the capacity to absorb the next event.

## The review
The client's own review made a distinction the consultancy disputed.

The plan had not been wrong about anything. Every duration was defensible, every sequence was correct, and the 31-month figure was genuinely achievable — in the single world where none of the four events occurred.

What it lacked was any capacity to be wrong. A programme with zero float is a forecast that assumes the forecast is correct, and it converts every ordinary disturbance into a delay to the completion date rather than absorbing it.

The review's recommendation was that float be treated as a purchased commodity with a stated price rather than as waste to be eliminated. The follow-on project was planned at 34 months with float deliberately distributed at the merge points where paths converged, at a preliminaries cost about 6 percent higher.

It finished in 35 months, absorbing two events of similar size to the ones that had derailed the first.

## What the consultancy disputed
The consultancy's formal response to the review was that float had not been eliminated but distributed according to the client's stated priorities, and that adding three months to the programme would have failed the tender evaluation, which scored duration at 40 percent of the total.

Both points were correct, and the review accepted them. It observed that this made the problem structural rather than a failure by any party: a procurement process that scores duration heavily and resilience not at all will reliably select the plan with the least capacity to absorb an ordinary week.

The client changed its own tender scoring before the follow-on project, adding a resilience criterion and requiring bidders to state where float sat and what it was protecting against.`,
    answer: {
      summary:
        'The schedule was compressed until every path had near-zero float, because float looks like idle resource against a brief to minimise duration and cost. That made the 31-month plan achievable only in the world where nothing went wrong. Four ordinary events, three of them on the risk register, propagated to the completion date at full size — and resource levelling had coupled logically independent paths, so an eleven-day steel delay cost 26. The follow-on project bought 3 months of deliberate float for 6 percent more preliminaries and absorbed comparable events.',
      per_model: {
        margin_of_safety:
          'Capacity beyond the expected requirement exists to absorb being wrong, and the plan had none. None of the four events was unforeseeable — three were on the register — so this was not a forecasting failure but the absence of anywhere for an ordinary disturbance to go. The follow-on programme is the controlled comparison: same class of events, absorbed rather than propagated.',
        optimization:
          'Driving a defined quantity to its best value gives you exactly what you named, and the brief named duration and preliminaries cost. Float scores as pure waste against both, so a correct optimisation removes it. The consultancy\'s plan was not a mistake within its own formulation, which is precisely the danger — the objective function had no term for resilience.',
      },
      common_mistake:
        'Calling this a constraint problem — the critical path as the bottleneck — misreads it. A constraint is a single limiting step relieved by adding capacity there, but here 340 activities all had zero float simultaneously and the damage came from delay propagating across coupled paths. Adding capacity to any one would have changed nothing, because the defect was the absence of buffer everywhere rather than a shortage at one point.',
      transfer:
        'The same pair produces a calendar booked to the minute, a supply chain with no inventory, a hospital at full occupancy, a budget with no contingency, and a team with no unallocated capacity. Whenever something is optimised, ask what the objective function has no term for — and whether the thing being eliminated as waste was absorbing variance.',
    },
  },

  {
    code: 'MM-M-015',
    title: 'The Test Suite That Got Faster and Caught Less',
    level: 'medium',
    domain: 'Software engineering',
    setting: 'Continuous integration · 2021',
    models: ['bottlenecks', 'global_and_local_maxima'],
    distractors: [
      'law_of_diminishing_returns',
      'efficiency',
      'optimization',
      'friction_and_viscosity',
      'trade_offs',
      'feedback_loops',
      'irreducibility',
      'sampling',
    ],
    brief: `The continuous integration pipeline took 51 minutes and the team spent a year getting it to 9.

## The work
The effort was methodical and every step was sound.

The team profiled the pipeline and found the unit test stage taking 31 of the 51 minutes. They parallelised it across sixteen workers: 31 minutes to 4.

Next was the build stage at 11 minutes, addressed with a remote cache: down to 2.

Then container image construction at 6 minutes, reduced to 1 with layer caching.

Integration tests, at 3 minutes, were left alone.

Total: 9 minutes. Each intervention had correctly targeted whatever stage was then the largest, and each delivered what it promised.

## What the team measured afterwards
Developer satisfaction rose sharply. Merges per day rose 40 percent.

Production incidents rose 60 percent.

## The thing the pipeline had never contained
An engineer investigating the incident rise categorised twelve months of production defects by whether any conceivable test in the existing pipeline could have caught them.

Roughly 70 percent could not. They were failures of a kind the pipeline had never been built to detect: behaviour under sustained load, interactions with third-party API changes, data migrations against production-shaped data, and configuration differences between staging and production.

The pipeline, at 51 minutes or at 9, tested the same things. Making it faster had made a good pipeline fast without making it a pipeline that caught those defects.

The 40 percent merge increase then interacted with that gap. More changes reaching production per day, through a gate that was blind to 70 percent of the defect classes, produced proportionally more incidents. The speed improvement had been real and had amplified an existing weakness that nobody had measured because the pipeline's own metric was duration.

## The structure of the error
The engineer's write-up made the point carefully, because the team's instinct was to conclude the optimisation had been a mistake.

It had not been. Nine minutes was genuinely better than 51 and the merge rate increase was a genuine gain. The problem was that a year of effort had gone into moving along one dimension — pipeline duration — and that dimension had a floor. By the end, integration tests at 3 minutes were the largest remaining stage, and further work would have bought minutes against a 9-minute baseline.

The team had climbed to the top of what a faster version of the existing pipeline could deliver. The much larger available gain was in a different direction entirely: testing things the pipeline did not test at all. That gain had been invisible throughout, because every measurement the team took was a measurement of duration, and a defect class you do not test for does not appear in any timing profile.

## What was done
A load-test stage and a migration-rehearsal stage were added, taking the pipeline to 21 minutes. A staging environment was rebuilt from production configuration weekly.

Incidents fell below the pre-optimisation baseline. The pipeline is slower than it was at its fastest, and the team's own dashboard now leads with defect escape rate rather than duration.

## Why nobody had noticed
The engineer's write-up included a short section on why the gap had persisted for years before the optimisation began.

The pipeline reported on itself. Every dashboard showed stage durations, pass rates, and flakiness, all of which were measurements of what the pipeline did. None of them measured what it did not do, and no instrument that lives inside a system can report on a category the system has never contained.

Finding the 70 percent required leaving the pipeline entirely and categorising production defects by hand, which nobody had reason to do while the only question being asked was how to make the pipeline faster.`,
    answer: {
      summary:
        'Each optimisation correctly targeted the largest remaining stage and delivered exactly what it promised, taking 51 minutes to 9. But the pipeline at both durations tested the same things, and roughly 70 percent of production defects were classes it had never been built to detect. The 40 percent merge increase then pushed more changes through a gate blind to those classes, raising incidents 60 percent. A year of work had climbed to the top of one dimension — duration — while the much larger gain sat in a direction no timing profile could reveal.',
      per_model: {
        bottlenecks:
          'Throughput is set by the largest stage, and relieving it moves the limit elsewhere — which is exactly what the team did four times, correctly. The model explains why the work was methodical and effective, and also why it terminated: at 9 minutes with integration tests the largest remaining stage, further relief had almost nothing left to give.',
        global_and_local_maxima:
          'Steady improvement takes you to the top of the hill you are on, which may sit far below a better one reachable only by changing direction. Duration was that hill. The alternative — testing defect classes the pipeline never covered — was invisible because every measurement was a timing measurement, and an untested class appears in no profile.',
      },
      common_mistake:
        'The flattening pattern makes diminishing returns the obvious call, and it is genuinely present: the fourth optimisation bought far less than the first. But that model says stop when marginal cost exceeds marginal benefit, which the team roughly did, and it would never have surfaced the 70 percent. Diminishing returns tells you when to stop climbing; it does not tell you that you are on the wrong hill.',
      transfer:
        'The same pair appears in a study routine optimised for hours rather than retention, a sales process optimised for call volume rather than segment, a factory optimised for cycle time while quality escapes rise, and any improvement programme whose measurements all share one dimension. When gains get small, ask whether the ceiling is effort or direction — and what your instruments structurally cannot see.',
    },
  },

  {
    code: 'MM-M-016',
    title: 'The Bounty That Bred Snakes',
    level: 'medium',
    domain: 'Public policy',
    setting: 'Wildlife management · 2014-2018',
    models: ['incentives', 'second_order_thinking'],
    distractors: [
      'bias_from_incentives',
      'feedback_loops',
      'equilibrium',
      'supply_and_demand',
      'ecosystems',
      'the_map_is_not_the_territory',
      'optimization',
      'trade_offs',
    ],
    brief: `The invasive python population in the wetland was estimated at 30,000 and rising. In 2014 the state introduced a bounty: 200 dollars per animal, on production of a carcass.

## The first year
It looked like a success. 4,100 animals were submitted. The programme cost 820,000 dollars and the agency reported it as the most effective control measure attempted.

## The second year
Submissions rose to 7,300. The agency read this as improving hunter efficiency and expanded the budget.

Population surveys, conducted independently, showed the wild population had not declined. It had risen slightly.

## What was actually happening
An enforcement review in year three found three distinct behaviours, none of which the programme's designers had modelled and all of which were entirely rational responses to what the programme actually paid for.

**Breeding.** The bounty paid per carcass with no requirement to demonstrate where the animal had been caught. A python reaches submittable size in about eighteen months and a clutch is 30 to 60 eggs. Several operations had set up breeding facilities, at a cost per animal far below 200 dollars. The review estimated that between 30 and 40 percent of year-two submissions had never been in the wild.

**Selective harvesting.** Hunters who were genuinely working the wetland had discovered that taking large breeding females destroyed future supply, and several reported deliberately releasing them while taking juveniles. The programme paid the same for both, so the rational move was to harvest sustainably — which is precisely the opposite of eradication.

**Import.** A smaller number of submissions were traced to animals purchased from the exotic pet trade in neighbouring states, where the wholesale price was under 40 dollars.

## The two things the review separated
The review was explicit that these were two different failures with different remedies.

The first was that the programme paid for the wrong thing. It paid for a carcass, and a carcass is not what the state wanted. What the state wanted was a reduction in the wild population, and the measure it chose was related to that outcome only under assumptions nobody had written down — that carcasses could only come from the wetland, and that hunters had no interest in the future stock.

The second was that the design had modelled only the first effect. Pay per snake, receive snakes, population falls. Nobody had asked what a person receiving 200 dollars per animal would do next, and the answers were not obscure: anyone who can produce the thing you are buying more cheaply than you are paying will do so, and anyone whose income depends on a stock will manage that stock rather than exhaust it.

The review noted that the breeding response had been documented in a colonial-era bounty scheme and in two twentieth-century programmes, and was discussed in the academic literature the agency had commissioned and not read.

## The replacement
The programme was replaced with paid contract removal: teams on a day rate, working assigned zones under supervision, with payment tied to zone survey outcomes rather than to carcasses.

Cost per animal removed rose from 200 dollars to about 340. The wild population fell 22 percent over three years, the first measured decline since surveys began.

## The detail the agency found hardest
The review's most uncomfortable finding was about the sustainable-harvest behaviour, because unlike the breeding and importing it involved no deception of any kind.

The hunters releasing large females were working the wetland, submitting genuine wild animals, and complying with every term of the programme. They had simply noticed that their income depended on a stock and had begun managing it, which is what any rational person does with a renewable resource they are paid to extract.

The agency could not draft a rule against it. Any requirement to take breeding females would have been unenforceable on the water, and the behaviour was indistinguishable from ordinary hunting luck in the submission data.`,
    answer: {
      summary:
        'The programme paid 200 dollars per carcass, so people produced carcasses by the cheapest available route: breeding animals for submission, importing them at 40 dollars from the pet trade, and — among genuine hunters — releasing large breeding females to sustain future supply. Every response was rational and none was modelled. Two failures compound: the measure paid for was only related to the intended outcome under unstated assumptions, and the design traced the first effect without asking what a person paid per animal would do next.',
      per_model: {
        incentives:
          'People respond to what is actually rewarded, and here that was possession of a carcass rather than reduction of a wild population. Each of the three behaviours is the cheapest route to the payment, including the sustainable-harvest response that inverted the programme\'s entire purpose while remaining perfectly compliant with it.',
        second_order_thinking:
          'The design modelled pay-per-snake and stopped. The next step — what does a person receiving 200 dollars per animal do — produces breeding, importing, and stock management immediately, and the review notes these had been documented in three prior schemes and in literature the agency had commissioned. The consequences were not obscure, merely unasked.',
      },
      common_mistake:
        'Reading this as only an incentive failure gets the mechanism right and the remedy wrong. An incentive diagnosis points at the price — pay less, pay more, add conditions — when the replacement that worked changed what was purchased entirely, from an object to an outcome, at a higher cost per animal. Getting there required following the chain past the first effect, which is a separate discipline from recognising that people respond to rewards.',
      transfer:
        'The same pair produced the Hanoi rat-tail bounty and its rat farms, bug bounties that encourage bug introduction, paying developers per line of code, and school funding tied to attendance rather than learning. Before paying for anything, ask what the cheapest way to supply it is and what the recipient does the day after they are paid.',
    },
  },

  {
    code: 'MM-M-017',
    title: 'The Accelerator That Beat the Market',
    level: 'medium',
    domain: 'Venture investing',
    setting: 'Startup accelerator · 2013-2023',
    models: ['survivorship_bias', 'regression_to_the_mean'],
    distractors: [
      'sampling',
      'randomness',
      'failure_to_account_for_base_rates',
      'narrative_instinct',
      'hindsight_bias',
      'representativeness_heuristic',
      'tendency_to_overgeneralize_from_small_samples',
      'falsification_confirmation_bias',
    ],
    brief: `The accelerator's pitch to investors rested on two numbers, and an analyst engaged by a prospective limited partner found that neither survived examination.

## The first number
"Companies in our portfolio have a five-year survival rate of 61 percent, against a market average of 18 percent."

The analyst asked how the portfolio was defined. The answer was companies that had completed the programme and raised a subsequent round.

Roughly 340 companies had entered the programme over the decade. About 190 had completed it. Of those, 94 had raised a subsequent round, and those 94 were the portfolio.

The 61 percent was therefore a survival rate measured across companies that had already survived two filters — completing a demanding programme and raising money afterwards. Measured across all 340 entrants, five-year survival was 21 percent, against the 18 percent market figure.

The accelerator had not fabricated anything. Every company it listed was real and every survival figure was accurate. The population had simply been defined after the fact by the outcome being measured, and the two dropped cohorts were invisible because a company that fails to raise stops filing, stops publishing, and stops appearing anywhere the accelerator would count it.

## The second number
"Companies show a median 3.4x revenue increase in the twelve months following the programme."

The analyst asked how companies were selected for admission. Admission was competitive, and the strongest criterion was recent traction — the selection committee explicitly favoured companies showing sharp recent revenue growth.

That criterion selects for companies at an unusually good moment. A startup's quarterly revenue combines a durable underlying trajectory with a large amount of noise: one enterprise deal closing, a seasonal effect, a competitor's outage, a press mention. Companies admitted on the strength of a spike had, by construction, experienced an unusually good draw on that noise.

The following twelve months would, on average, be less extreme regardless of what the programme did — and for companies selected at their peak, that means the measured change is dominated by the fall back toward their real trajectory. A 3.4x increase against a spike-inflated base is not what it appears.

The analyst built the comparison the accelerator had never had: companies that applied, were rated in the same band by the selection committee, and were rejected for capacity reasons rather than quality.

Accepted companies: 3.4x median revenue increase over twelve months.
Comparable rejected companies: 2.9x.

## The finding
The programme was worth something. A 0.5x median difference against a matched cohort is a real effect and, on the fee structure, arguably a good one.

It was roughly one-seventh of the effect the marketing claimed, and the gap came from two distinct sources: a portfolio defined by the outcome it was being measured on, and an admission criterion that selected companies at their best moment and then measured what happened next.

The accelerator adopted the analyst's methodology in its subsequent reporting, and its next fund raised less.

## What the accelerator said in response
Its managing director's reply to the analyst was that the programme had never claimed a causal effect and that the numbers were descriptive statistics about its portfolio, which was true of the fine print.

The analyst's counter was that the numbers appeared on a page headed with the fee structure, beside a paragraph about what the programme does for companies, and that no reader had ever been expected to treat them as descriptive.

The limited partner passed. Two others who saw the analysis also passed. The accelerator's revised materials, using the matched-cohort figure, remain among the more honest in the sector, and its managing director has said publicly that the honesty cost it roughly 40 million dollars of commitments.`,
    answer: {
      summary:
        'Two independent distortions. The advertised 61 percent survival was measured on 94 companies that had already passed two filters — completing the programme and raising a round — with 246 dropped entrants invisible because failed startups stop appearing anywhere; across all 340 the figure was 21 percent against a market 18. Separately, admission favoured sharp recent traction, which selects companies at an unusually good moment, so the subsequent twelve months would look worse regardless. Against matched rejected companies the real effect was 3.4x versus 2.9x.',
      per_model: {
        survivorship_bias:
          'The portfolio was defined by the outcome being measured, so the statistic could only ever look good. The 246 missing companies are structurally invisible — a startup that fails to raise stops filing and stops publishing — and recovering the honest 21 percent required deliberately reconstructing the full entrant cohort.',
        regression_to_the_mean:
          'Selecting on an extreme recent value guarantees that the next measurement moves back toward the underlying trajectory, whatever the intervention does. Admission explicitly favoured recent traction spikes, so a large part of the measured 3.4x was the fall back from an unusually good draw, and only a matched comparison group could separate that from programme effect.',
      },
      common_mistake:
        'Calling the whole thing a sampling problem covers the first distortion and misses the second entirely. The 3.4x figure was not produced by who was counted — it was measured on the accepted cohort correctly — but by when they were measured relative to their own peak. A sampling diagnosis fixes the denominator and leaves the revenue claim standing.',
      transfer:
        'The same pair inflates hedge fund track records, school improvement programmes that select on a bad year, medical treatments begun at peak symptoms, and any before-and-after claim where entry depended on an extreme value. Two questions: who is missing because they failed, and were participants selected at an unusual moment?',
    },
  },

  {
    code: 'MM-M-018',
    title: 'The Town That Could Not Fill Its Vacancies',
    level: 'medium',
    domain: 'Regional economics',
    setting: 'Local labour market · 2015-2022',
    models: ['critical_mass', 'niches'],
    distractors: [
      'scale',
      'ecosystems',
      'specialization',
      'churn',
      'feedback_loops',
      'equilibrium',
      'evolution_part_one_natural_selection_and_extinction',
      'interdependence',
    ],
    brief: `The engineering firms in the valley could not hire, and raising salaries did not help.

## The situation
Four precision engineering companies operated within twenty miles of each other, employing about 900 people between them. All four made components for a narrow set of industrial applications, and all four needed the same uncommon skill: CNC machinists able to work to sub-micron tolerances on exotic alloys.

Between 2015 and 2020 the four firms collectively failed to fill roughly 140 vacancies. Two raised salaries 35 percent above the regional average and still could not recruit.

## What the economic development officer found
Her analysis started from the observation that the problem was not that these people did not exist. It was that they would not move to the valley, and the reason was not the salary.

A machinist with this skill considering relocation faces a question the salary cannot answer: what happens if this job ends? In a city with forty employers who need the skill, the answer is that you find another job in a fortnight. In the valley, the answer is that there are four employers, and if you left one under difficult circumstances there might realistically be two.

That asymmetry dominated the decision. Candidates were not weighing 35 percent more money against 35 percent less; they were weighing it against the risk of having to move their family again.

The same logic applied to partners' careers, to the absence of a specialist training provider, and to the fact that no supplier of the specialist tooling held stock within 200 miles, which meant every machinist in the valley worked with longer lead times than they would elsewhere.

## Why the four firms could not solve it individually
Each firm had tried. One built an apprenticeship; it produced six machinists over four years, two of whom left for a larger cluster. One raised salaries, which moved people between the four firms without adding any. One brought in contractors at three times the cost.

None of these could work, because the thing making the valley unattractive was not a property of any firm. It was a property of the density of the labour market itself, and no single employer could change that by acting alone. Four firms is below the threshold at which a specialist labour market becomes self-sustaining — where enough employers exist that the skill is worth acquiring locally, training providers appear, suppliers hold stock, and the risk of a single job ending stops being existential.

## What was tried instead
The development officer's proposal was to stop competing for a national pool and instead deepen the local one in a way that only made sense collectively.

The four firms jointly funded a training centre with a guaranteed intake, and — the contentious part — signed a mutual undertaking to interview any graduate leaving another member firm, which converted the four employers into something closer to one market from a candidate's point of view. A tooling distributor was offered a subsidised unit and held stock locally from 2019.

Vacancies filled slowly and then faster. By 2022 the four firms employed 1,340 people, two further firms had relocated into the valley specifically because the skill was now available, and the training centre was oversubscribed.

The officer's note observed that none of it would have worked at two firms, and that it had very nearly not worked at four.

## The part that nearly killed it
The mutual interview undertaking took fourteen months to agree and two of the four firms refused it initially, for a reason that was entirely sound: it looked like an agreement to make poaching easier.

What changed the position was an analysis showing where the 140 unfilled vacancies had actually cost each firm. All four were losing more from an empty seat than any of them had ever lost to a competitor hiring one of their machinists, by roughly a factor of six.

The development officer's note recorded that the arithmetic had been available to any of them for five years and that none had run it, because each had been framing the problem as competition for a scarce resource rather than as a shortage of the resource itself.`,
    answer: {
      summary:
        'Four employers is below the density at which a specialist labour market sustains itself. A machinist relocating cannot be compensated by salary for the risk that the job ends in a place with four possible employers, and below that threshold no training provider appears, no supplier holds stock, and no individual firm can change any of it alone. The remedy worked by raising density collectively — joint training with guaranteed intake, a mutual interview undertaking that made four employers read as one market, and a local tooling distributor.',
      per_model: {
        critical_mass:
          'Below a threshold the system decays and above it becomes self-sustaining, and the case shows both sides. Individual firm efforts decayed exactly as the model predicts — an apprenticeship losing graduates to larger clusters, salary rises shuffling the same people. After the collective intervention, two further firms relocated because the skill was available, which is the self-reinforcing phase.',
        niches:
          'A narrowly bounded specialism with few participants has properties a general market does not: no substitutes for the employer, and for the worker an exit risk that no wage offsets. The skill was uncommon enough to be valuable and uncommon enough that four employers could not support it, which is the characteristic bind of a small specialised space.',
      },
      common_mistake:
        'Reading this as a surrounding-network problem — the valley lacking the suppliers and institutions a healthy cluster has — describes the symptoms accurately but inverts the causation. The training provider and the tooling distributor were absent because employer density was below threshold, not the reverse, which is why the intervention that worked targeted density directly and the supporting institutions followed.',
      transfer:
        'The same pair governs rural medical specialties, a single-employer company town, minority language survival, a conference that needs enough attendees to be worth attending, and any market where participants assess exit options rather than current terms. Ask what the threshold is and whether any single actor can cross it alone — because if not, the only remedies are collective.',
    },
  },

  {
    code: 'MM-M-019',
    title: 'The Maintenance That Was Always Next Year',
    level: 'medium',
    domain: 'Asset management',
    setting: 'Water utility · 2008-2021',
    models: ['debt', 'inertia'],
    distractors: [
      'law_of_diminishing_returns',
      'denial',
      'self_preservation',
      'bias_from_incentives',
      'feedback_loops',
      'commitment_consistency_bias',
      'churn',
      'tendency_to_minimize_energy_output_mental_and_physical',
    ],
    brief: `The mains replacement programme was set at 1.1 percent of the network per year in 2008, against an engineering assessment that 1.9 percent was required to hold the asset base steady.

## Why the lower figure was chosen
It was a reasonable decision made under real pressure. The regulator had set a price control that made the higher figure difficult, the network was performing acceptably, and the gap was presented to the board as a deferral rather than a reduction — the difference would be made up in the following control period.

The paper recording this described the shortfall as a temporary measure and included an indicative catch-up profile.

## The thirteen years
The catch-up never happened, in any control period, and the reasons were different each time.

In 2013 the utility was managing a large capital project and the programme stayed at 1.1 percent. In 2015 a leakage target required diverting crews to detection work. In 2018 the assessment was revised and the required rate rose to 2.1 percent, because thirteen years of deferral had moved more of the network into the age band where failure rates climb. The gap was now larger than it had been, and the catch-up profile correspondingly steeper and correspondingly less affordable.

By 2021 the required rate was 2.4 percent and the actual rate was 1.2 percent.

## What the deferral cost while it was being deferred
Burst frequency rose from 118 per thousand kilometres to 194. Each burst carried emergency repair cost at roughly four times the planned replacement cost per metre, plus compensation, plus traffic management.

The review costed it. Cumulative avoided capital over thirteen years was about 340 million pounds. Cumulative additional operating cost over the same period was about 510 million, before counting the enlarged replacement liability now standing at an estimated 1.9 billion.

The operating cost had never been attributed to the 2008 decision. It appeared each year in the emergency repair budget as ordinary operational expenditure and was discussed as a performance issue for the operations director.

## The second mechanism
The review identified something separable from the arithmetic.

No board meeting in thirteen years had ever taken a decision to continue at the lower rate. The rate continued because it was the rate. Each annual plan started from the previous year's programme and adjusted at the margin, and a return to 1.9 percent would have required somebody to actively propose a large increase against competing priorities, with no external event forcing the question.

The 2008 paper's catch-up profile was never formally abandoned. It simply stopped appearing in documents around 2012, and the review could not identify the meeting at which it was dropped, because there was not one.

## What changed
The 2021 settlement fixed the replacement rate in the regulatory determination itself, removing it from the annual planning cycle. The utility also began reporting emergency repair cost against a line labelled as deferred replacement, which made roughly 40 million pounds a year visible as a carrying cost for the first time.

The review's closing observation was that the 2008 decision was defensible and the thirteen subsequent non-decisions were what actually cost the money.

## What the regulator concluded
The regulatory review of the period was blunter than the utility's own. It found that the 2008 price control had made the lower rate difficult to avoid and that the regulator therefore shared responsibility for the first year.

It found no shared responsibility for the following twelve. The utility had never, in any submission across three control periods, asked for funding at the assessed replacement rate. It had submitted plans built from the previous plan, and the regulator had approved what was submitted.

The review observed that a body which only ever receives incremental proposals will only ever fund incremental changes, and that nothing in the process had required anyone to state what the network actually needed.`,
    answer: {
      summary:
        'A deferral of 0.8 percent of network replacement created an obligation that grew: the required rate rose from 1.9 to 2.4 percent because deferral pushed more assets into the high-failure band, and the carrying cost — 510 million pounds of emergency repairs against 340 million of avoided capital — was booked annually as ordinary operating expenditure and never attributed to the original decision. Separately, the low rate persisted for thirteen years without any board ever deciding to continue it; each plan started from the previous one, and the catch-up profile vanished from documents at a meeting the review could not identify.',
      per_model: {
        debt:
          'A benefit brought forward creates an obligation with a carrying cost paid continuously and a settlement price that grows. Every element is present and quantified: the principal, the interest in emergency repairs, the compounding as the required rate climbed from 1.9 to 2.4, and the 1.9 billion balance. Making the carrying cost visible as a named line was the change that mattered.',
        inertia:
          'A thing in motion continues unless something acts on it, and the return to a higher rate stayed at rest because it required an active proposal that nothing generated. The decisive evidence is negative: no meeting ever decided to continue, and the catch-up profile was never abandoned at any identifiable point — it simply stopped appearing.',
      },
      common_mistake:
        'This is easily read as denial, a board unable to face an unwelcome liability. But the evidence was not reinterpreted or resisted; the 2018 reassessment raising the required rate to 2.1 percent was accepted without dispute. Nobody disagreed with the engineering. The failure was that acceptance never converted into an agenda item, which is a different problem with a different fix — and the fix that worked removed the decision from the annual cycle entirely.',
      transfer:
        'The same pair governs deferred software rewrites, postponed dental work, pension underfunding, undocumented systems, and any obligation whose settlement price rises while its carrying cost is booked somewhere else. Name the carrying cost as a line item, and make continuing the deferral an explicit decision with an owner rather than the default.',
    },
  },

  {
    code: 'MM-M-020',
    title: 'The Clause They Never Enforced',
    level: 'medium',
    domain: 'Commercial relationships',
    setting: 'Manufacturing partnership · 2012-2022',
    models: ['trust', 'reciprocity'],
    distractors: [
      'cooperation',
      'commitment_consistency_bias',
      'interdependence',
      'sensitivity_to_fairness',
      'bias_from_incentives',
      'mutually_assured_destruction',
      'ecosystems',
      'specialization',
    ],
    brief: `The contract between the two firms ran to 84 pages and contained a liquidated damages clause for late delivery of 0.5 percent of order value per day.

In ten years it was invoked once, by accident, by a new accounts clerk, and was reversed within a day with an apology.

## How the relationship actually ran
The supplier, a family-owned forging business, delivered to a mid-sized hydraulics manufacturer. Late deliveries occurred perhaps four times a year, usually by a day or two.

What happened on those occasions was not contractual. The supplier's production manager would telephone before the delivery was late rather than after, explain what had happened, and say what he could do. The customer's planner would look at which of the pending orders actually needed the parts that week and tell him which to prioritise. Sometimes the customer resequenced its own assembly to accommodate. Sometimes the supplier ran a Saturday shift at its own cost without mentioning it.

Neither behaviour was required by anything. The 84 pages said nothing about telephoning early or resequencing assembly.

## The economics of it
A consultant engaged to review the customer's supply base costed this in 2019 and found it substantial.

The early-warning calls alone were worth an estimated 400,000 pounds a year, because a planner told on Tuesday that Thursday's delivery would slip on Friday can resequence at no cost, while the same information arriving Thursday afternoon costs a line stoppage.

Nothing in the contract could have produced that. A penalty clause creates an incentive to conceal a delay until it is unavoidable, because disclosure is what triggers the penalty. The consultant noted, with some feeling, that the customer's other major supplier — governed by an identical clause that was enforced — disclosed delays on average 40 hours later.

## Where it came from
The relationship manager could date the change. In 2013 the hydraulics manufacturer had a serious quality escape and needed 4,000 forgings reworked in eleven days, which was not the supplier's fault and not the supplier's problem.

The supplier's owner put two shifts on it, delivered in nine days, and invoiced only materials. The sum forgone was around 60,000 pounds, which for a business that size was not trivial.

He was never asked for it and never mentioned it again. What followed over the next decade was a pattern the consultant could document: the customer stopped competitively tendering that category, paid invoices in 21 days against contractual 60, and on two occasions gave the supplier advance notice of demand changes that gave it three months of planning advantage.

Nobody ever connected any of these to 2013, and the relationship manager was clear that no arrangement existed. Each side simply behaved generously toward a party that had behaved generously toward it, and each act made the next one likely.

## What ended it
The customer was acquired in 2021. The acquirer's procurement function ran a competitive tender across all categories, as its policy required, and moved the forging category to a supplier 7 percent cheaper.

Disclosure of delays moved from roughly two days before to roughly a day after. The customer's line stoppage cost in 2022 exceeded the tender saving by a factor of about four.

## What the acquirer could have seen
The consultant's 2019 report, which costed the early-warning calls at 400,000 pounds a year, existed in the customer's own files and was not read during the acquisition.

It would not have helped much if it had been. The report described a behaviour, not an asset. There was no contract term to assign, no clause to novate, and nothing on the balance sheet that a buyer could have valued or a seller could have sold. The thing that produced 400,000 pounds a year was a production manager's willingness to make a phone call he was not required to make, to a planner he had known for nine years.

The relationship manager retired in 2022. He was asked in his exit interview whether the new supplier would eventually behave the same way, and said it might, in about a decade, if somebody gave them a reason to.`,
    answer: {
      summary:
        'An 84-page contract with a penalty clause was never enforced, and the relationship ran on behaviour no contract required: early disclosure of delays worth an estimated 400,000 pounds a year, resequenced assembly, and unbilled Saturday shifts. The penalty clause could not have produced this — the identical clause enforced with another supplier delayed disclosure by 40 hours, because disclosure is what triggers the penalty. The pattern traced to one unreciprocated act in 2013 worth 60,000 pounds forgone, after which each side kept behaving generously toward the other without any arrangement existing.',
      per_model: {
        trust:
          'Where one party can rely on another\'s word, behaviours become possible that no contract can specify — the early telephone call being the clearest, since its whole value depends on disclosing something that a penalty regime punishes. The 40-hour comparison against the contractually governed supplier is the controlled measurement.',
        reciprocity:
          'Giving without a price attached returns disproportionately and over a long delay. The 2013 rework cost 60,000 pounds and was never invoiced or mentioned; what came back over a decade was category exclusivity, 21-day payment, and advance demand information, none of it connected by anyone to the original act.',
      },
      common_mistake:
        'The natural single label is cooperation between two parties who both benefit from working well together. That describes the equilibrium and misses how it was created and why it was fragile. Sustained cooperation is maintained by ongoing mutual interest and would survive an ownership change; this arrangement did not, because it rested on an accumulated obligation attached to specific people and a reliance that a procurement policy could not see, price, or transfer.',
      transfer:
        'The same pair explains why long-standing supplier relationships outperform their contracts, why a doctor who is trusted gets information a form cannot extract, why teams with history move faster than their process, and why acquisitions reliably destroy value that never appeared on any schedule. Before replacing a relationship with a cheaper one, ask what is currently happening that nothing requires.',
    },
  },
];
