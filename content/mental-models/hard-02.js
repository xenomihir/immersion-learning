/* Hard cases 007-015 — three compounding models each.
   The brief must never name any answer. Target 850-1000 words. */

module.exports = [
  {
    code: 'MM-H-007',
    title: 'The Ward That Closed Itself',
    level: 'hard',
    domain: 'Healthcare operations',
    setting: 'District hospital · 2018-2022',
    models: ['feedback_loops', 'churn', 'margin_of_safety'],
    distractors: [
      'bottlenecks',
      'equilibrium',
      'critical_mass',
      'efficiency',
      'inertia',
      'scale',
      'law_of_diminishing_returns',
    ],
    brief: `The elderly care ward had 28 beds in 2018 and closed in 2022, and the closure was presented to the trust board as a consequence of recruitment difficulty in a national labour shortage.

## The sequence the review reconstructed
It began with a budget decision that was, in isolation, unremarkable. Establishment was set at 34 nurses against a safe-staffing assessment of 39, on the basis that the ward had been running with five vacancies anyway and funding posts that could not be filled was not sensible.

**2018.** Running five short meant a higher patient-to-nurse ratio on most shifts. Documentation slipped, breaks were taken late, and the ward began using agency staff to cover gaps — agency nurses who did not know the patients and needed supervision from the substantive staff, which consumed the time of the people already stretched.

**2019.** Nurse turnover, historically 13 percent, reached 22 percent. Exit interviews were consistent and specific: not pay, not the work itself, but never being able to give the care they had been trained to give. Each departure removed an experienced nurse and produced a vacancy that took five months to fill and eight months to become productive.

**2020.** Turnover reached 31 percent. Because departures were disproportionately experienced staff with options, the ward's skill mix shifted toward newly qualified nurses, who require supervision — again from the diminishing pool of senior staff. The ward now had more vacancies than the original establishment gap, produced entirely by its own conditions.

**2021.** Agency spend was 41 percent of the ward's pay bill. The finance director, correctly noting that agency costs were out of control, restricted agency booking. Shifts ran uncovered. Two serious incidents occurred within four months. Both investigations cited staffing levels.

**2022.** Turnover 38 percent. The ward could not be staffed safely and was closed, its patients distributed across two other wards that were themselves running three and four short.

## What the review identified
Three things, which the trust had been treating as one.

**The circuit.** Every step produced the conditions for the next. Short staffing degraded working conditions, which raised departures, which worsened short staffing. Agency use consumed senior time, which degraded conditions further. Restricting agency produced incidents, which made the ward harder to recruit to. The review's diagram had no beginning after 2018 — every arrow led back into the loop, which is why every intervention aimed at one point had been absorbed.

**The rate of loss.** At 38 percent annual turnover against a 34-post establishment, the ward needed to recruit thirteen nurses a year to stand still, in a regional market supplying perhaps forty across all employers. At 13 percent it had needed four. The review made the point that the ward had not failed to recruit — it had recruited more nurses in 2021 than in any prior year — and had been running against an outflow that its own conditions had tripled.

**The absent buffer.** The 2018 decision removed the five posts that had been absorbing variation. A ward at establishment can cover sickness, a difficult patient, a late discharge, or a training day from within itself. A ward five short cannot, so each ordinary event becomes an escalation, and the escalations were what the exit interviews described.

The review was explicit that the five funded-but-unfilled posts had not been waste. They had been the only thing standing between ordinary variation and the conditions that drove people out — and because they were unfilled, their value was invisible in every financial report.

## The trust's response
A second ward showing early signs of the same pattern was funded to establishment plus two, with agency access protected and a commitment not to review the arrangement for twenty-four months.

Turnover there fell from 26 percent to 11 percent over two years. Total pay cost, including the reduced agency spend, was about 4 percent lower than the year before the intervention.`,
    answer: {
      summary:
        'A decision to fund 34 posts instead of 39 removed the buffer that had been absorbing sickness, training, and difficult shifts, so every ordinary event became an escalation. Those conditions drove departures, departures worsened the conditions, and agency cover consumed the senior time that might have relieved them — a circuit with no entry point after 2018, which is why every single-point intervention was absorbed. Meanwhile the loss rate tripled, so a ward needing four recruits a year needed thirteen from a regional market supplying forty, while actually recruiting more nurses than ever.',
      per_model: {
        feedback_loops:
          'Each output returned as an input: short staffing degraded conditions, conditions raised departures, departures deepened short staffing. The review\'s diagram having no beginning after 2018 is the diagnostic signature, and it explains why restricting agency spend — a sensible action at one point — produced incidents that made recruitment harder still.',
        churn:
          'The departure rate determines how much recruitment is needed to stand still and sets the maximum sustainable size. Going from 13 to 38 percent moved the requirement from four nurses a year to thirteen against a regional supply of forty, which is why the ward could recruit at a record rate and still shrink.',
        margin_of_safety:
          'The five unfilled posts were capacity to absorb ordinary variation, and removing them meant sickness or a late discharge had nowhere to go. Their value was invisible precisely because they were never filled, so no financial report ever showed what they had been preventing — and the second ward, funded to establishment plus two, cost 4 percent less in total.',
      },
      common_mistake:
        'The trust\'s own account was a recruitment problem in a national shortage, which is the single most tempting reading and is contradicted by its own data: the ward recruited more nurses in 2021 than in any previous year. A shortage framing points at the external labour market and at pay, neither of which appeared in the exit interviews, and it cannot explain why a comparable ward funded above establishment cut turnover by more than half in the same market.',
      transfer:
        'The same three compound in engineering teams where attrition raises on-call load, in schools losing teachers to the conditions their departures create, in haulage firms short of drivers, and in any system where the buffer was cut because it looked idle. Ask what the outflow rate is, what it was before, and what the eliminated slack had been quietly absorbing.',
    },
  },

  {
    code: 'MM-H-008',
    title: 'The Model That Learned the Hospital',
    level: 'hard',
    domain: 'Machine learning',
    setting: 'Clinical prediction · 2020-2022',
    models: ['sampling', 'the_map_is_not_the_territory', 'falsification_confirmation_bias'],
    distractors: [
      'survivorship_bias',
      'representativeness_heuristic',
      'randomness',
      'failure_to_account_for_base_rates',
      'regression_to_the_mean',
      'algorithms',
      'first_conclusion_bias',
    ],
    brief: `The sepsis prediction model reported an area under the curve of 0.94 in validation and was deployed across eleven hospitals. Eighteen months later it was withdrawn.

## The development
The model was trained on 240,000 admissions from a single large academic centre, with a carefully held-out test set from the same institution. Performance on that test set was excellent and reproducible, and the work was published in a respectable journal.

The team was experienced and the methodology was, by the standards of the field, above average: proper temporal splitting, no obvious leakage, sensible regularisation, and a reviewer had specifically checked for the failure modes then in fashion.

## What deployment revealed
At the eight hospitals outside the original network, performance collapsed to an AUC between 0.61 and 0.72 — barely better than the simple rule-based alert it had replaced, and worse at the thresholds clinicians actually used.

The investigation found three things, and separating them mattered because the team's instinct was to describe all of it as a data quality problem.

**The training population was not the deployment population.** The academic centre was a tertiary referral hospital. Its patients arrived sicker, having already been assessed elsewhere, with a sepsis prevalence roughly three times that of the district general hospitals the model was deployed into. It also had a different case mix, a different antibiotic protocol, and a nursing observation frequency about 40 percent higher. The model had been validated on a held-out set drawn from the same institution, which tests whether it generalises across time and patients — and says nothing about whether it generalises across hospitals.

**The model had learned the hospital rather than the disease.** The single strongest feature in the deployed model, by a large margin, turned out to be the interval between consecutive observation recordings. At the training centre, nurses observed deteriorating patients more often, so a shortening interval was a powerful signal. The model had learned to detect nurses worrying.

This is a real signal and a useful one, and it is also a fact about how that hospital staffed its wards rather than about sepsis. At a district hospital with fixed four-hourly observation rounds, the feature carried almost no information. The model was not measuring physiology; it was measuring a proxy for clinical concern that existed only where staffing made it possible.

**And the validation could only confirm.** The team had tested the model against the question they expected to matter: does it predict sepsis in held-out patients? It does. Nobody had asked the inverse — what would we observe if this model had learned something local rather than something clinical — and then gone looking for it.

The investigator noted that the check was cheap and available throughout. Ranking feature importance would have surfaced the observation-interval dependency in an afternoon. A single external validation cohort, which two collaborating hospitals had offered and which was declined on timeline grounds, would have surfaced the whole problem before publication.

## The aftermath
The model was rebuilt with observation-interval features removed, trained across four institutions of differing type, and validated externally on two more.

Its AUC at the original centre fell from 0.94 to 0.81. Across the eleven deployment sites it ranged from 0.78 to 0.83.

The clinical lead's summary was that the first model had been better at the benchmark and worse at the job, and that the team had spent two years optimising a number that had been measuring the wrong thing from the first week.

## What the team said about the benchmark
The lead data scientist made a point at the review that the investigator recorded approvingly.

Nothing in the original work had been careless. The team had used a held-out set because that is what the field requires, had checked for leakage because that is the documented failure mode, and had passed peer review because the reviewers applied the same checklist. Every safeguard had been the standard one.

What none of them tested was whether the benchmark itself came from the same place as the training data, which is a question the checklist did not contain and which, once asked, took an afternoon to answer.`,
    answer: {
      summary:
        'The model was trained and validated entirely within one tertiary referral centre with three times the sepsis prevalence, a different case mix, and 40 percent more frequent nursing observations — a held-out set from the same institution tests generalisation across patients, not across hospitals. Its strongest feature turned out to be the interval between observations, so it had learned to detect nurses worrying, which is a fact about staffing rather than physiology and carried no information where rounds were fixed. And validation only ever asked whether it predicted sepsis, never what would be observed if it had learned something local.',
      per_model: {
        sampling:
          'Conclusions hold only for the population the data was drawn from, and a held-out split from one institution cannot speak to eight others. The three-fold prevalence difference and the divergent case mix were knowable in advance, and two collaborating hospitals had offered external cohorts that were declined on timeline grounds.',
        the_map_is_not_the_territory:
          'The model was a representation that had quietly stopped corresponding to the thing it was meant to describe. Its 0.94 was accurate about what it measured — a proxy for clinical concern generated by a particular staffing pattern — while the territory it was believed to describe was the physiology of sepsis.',
        falsification_confirmation_bias:
          'The validation asked whether the model predicts sepsis and found that it does. Nobody asked what would be true if it had learned something institutional, then went to look. The investigator\'s point is decisive: a feature-importance ranking would have exposed it in an afternoon, so the evidence was cheap and simply never sought.',
      },
      common_mistake:
        'The natural single answer is that the training data was unrepresentative, which covers the first mechanism and stops there. It does not explain what the model actually learned — a staffing artefact rather than a clinical signal — nor why nobody caught it, which was a validation strategy incapable of disconfirming. A pure sampling diagnosis leads you to gather more data from more sites while keeping a feature set that encodes local practice, which would have reduced the problem without locating it.',
      transfer:
        'The same three combine in hiring models trained on one company\'s historical decisions, credit scoring exported to a new market, a physical model calibrated on one test rig, and any system whose benchmark comes from the same source as its training data. Ask who is in the data and who will be in production, what the strongest feature is actually measuring, and what evidence would exist if the model had learned the wrong thing.',
    },
  },

  {
    code: 'MM-H-009',
    title: 'The Merger That Kept Two Companies',
    level: 'hard',
    domain: 'Post-merger integration',
    setting: 'Industrial services · 2017-2021',
    models: ['self_preservation', 'hierarchical_organization', 'inertia'],
    distractors: [
      'commitment_consistency_bias',
      'bias_from_incentives',
      'denial',
      'trust',
      'ecosystems',
      'interdependence',
      'alloying',
    ],
    brief: `The merger was completed in 2017 and the integration was declared finished in 2019. An operational review in 2021 found that the two businesses had never merged in any meaningful sense.

## What the review found
The combined company had one board, one brand, one set of accounts, and one share price.

It also had two enterprise resource planning systems, two procurement functions buying the same categories from overlapping suppliers on different terms, two dispatch operations covering the same geography, two sets of safety procedures for identical work, and two engineering standards whose incompatibility meant a crew from one legacy side could not service equipment installed by the other.

Of 41 announced synergies worth 90 million pounds, 11 had been realised.

## The three mechanisms
**Each function protected itself.** Integration design had been delegated to joint working groups, each co-chaired by the incumbent function heads from both legacy businesses. Of 41 working groups, 34 had recommended retaining both systems or processes "pending further analysis", and the further analysis had in most cases never been commissioned.

None of this required bad faith, and the review found little. Each co-chair sincerely believed their own system was better, had more knowledge of it than anyone else in the room, and could produce detailed evidence. Two heads of a function, each arguing for their own, in a group with no mechanism for deciding between them, reliably produced a recommendation to keep both — which also happened to be the only outcome in which neither lost their function.

**The layers multiplied rather than merged.** Rather than choosing one reporting structure, the integration had created coordination roles between the two: a Head of Combined Procurement above two procurement directors, a Group Engineering Standards function above two engineering functions. Each new layer was justified as a transitional bridge.

By 2021 the company had eleven executives where the two predecessors had had nine between them. Every cross-cutting decision now traversed more levels than before the merger, and decisions that spanned the two legacy structures had no owner below the chief executive, because no single role contained both.

**Nothing ever forced a conclusion.** The review could not identify a single decision point at which retaining both systems had been chosen. Each working group had recommended deferral, each deferral had extended the status quo, and after twenty-four months the status quo had accumulated its own defenders: staff trained on one system, customers on one contract template, and two years of data that would be expensive to migrate.

The integration was declared complete in 2019 on the basis that the working groups had concluded, which they had. Nobody had checked what they had concluded.

## The 2021 intervention
The chief executive did three things.

Every remaining dual system was given a decision date and a single named decider drawn from neither legacy business — in most cases an external hire or an executive from an unrelated division.

The coordination layers were removed and replaced with single function heads, and eleven of the fourteen executives whose roles disappeared were offered divisional operating roles.

And a standing rule was adopted that any paper proposing further analysis had to state what specific question the analysis would answer, who would answer it, by when, and what decision would follow either result.

Twenty-eight of the thirty remaining dual systems were consolidated within fourteen months. Realised synergies reached 71 million pounds.

## What the 2019 declaration actually meant
The integration had been declared complete on a milestone definition that read: all workstreams have reported final recommendations.

They had. Thirty-four of them had recommended keeping both systems, and the milestone made no distinction between a workstream that had decided something and one that had decided to decide later. The programme office closed the integration, released its budget, and disbanded the governance that would have been needed to revisit any of it.

The review observed that this was the single cheapest failure to have prevented: a completion criterion phrased as consolidation achieved rather than recommendations received would have kept the programme open and the money available.`,
    answer: {
      summary:
        'Integration was delegated to working groups co-chaired by the two incumbent function heads, and 34 of 41 recommended keeping both systems pending analysis that was never commissioned — the only outcome in which neither chair lost their function, reached without bad faith by people who each genuinely knew their own system best. Coordination roles were then added above both structures rather than replacing them, so the merged company had eleven executives where two predecessors had nine and cross-cutting decisions had no owner below the chief executive. And no decision to keep both was ever taken; deferral simply extended the status quo until it acquired its own defenders.',
      per_model: {
        self_preservation:
          'Entities act to ensure their own continuation most effectively when the drive is invisible to the actor. The structural detail is decisive: two function heads, each sincerely advocating their own system, in a group with no tie-breaking mechanism, reliably produce the one recommendation under which both survive. The fix was giving the decision to someone from neither legacy business.',
        hierarchical_organization:
          'Layering produces characteristic behaviour regardless of whether any level is justified. Coordination roles added above two parallel structures lengthened every cross-cutting path, and decisions spanning both had no owner because no role below the chief executive contained both — the signature of a decision that falls between levels.',
        inertia:
          'The dual state continued because nothing acted to end it. The review found no decision point at which keeping both was chosen; each deferral extended the default, and after two years the default had accumulated trained staff, contract templates, and migration cost that made stopping harder than it had been at the start.',
      },
      common_mistake:
        'Reading this as misaligned incentives — executives protecting headcount and status — is the obvious call and the review found little evidence for it. No bonus attached to retaining a system, and several co-chairs accepted divisional roles without complaint once the decision was taken from them. An incentive diagnosis suggests changing compensation, whereas what worked was removing the decision from people with something at stake and forcing a dated conclusion.',
      transfer:
        'The same three sustain government departments that never merge after machinery-of-government changes, university faculties running parallel administrations, two codebases maintained indefinitely after an acquisition, and any consolidation delegated to the people being consolidated. The counters are structural: a named decider with nothing at stake, a date, and a rule that further analysis must name the decision it will produce.',
    },
  },

  {
    code: 'MM-H-010',
    title: 'The Standard That Won Without Being Better',
    level: 'hard',
    domain: 'Technology standards',
    setting: 'Industrial protocol · 2011-2019',
    models: ['critical_mass', 'ecosystems', 'replication'],
    distractors: [
      'monopoly_and_competition',
      'evolution_part_one_natural_selection_and_extinction',
      'creative_destruction',
      'niches',
      'cooperation',
      'social_proof_safety_in_numbers',
      'feedback_loops',
    ],
    brief: `Two communication protocols for factory automation competed between 2011 and 2019. The one that lost was, by the assessment of most engineers who used both, technically superior on latency, determinism, and diagnostics.

## The two
**Protocol A** was developed by a consortium of four large automation vendors. Its specification was 1,400 pages, required a paid membership to access, and certification cost around 40,000 dollars per device family with an eighteen-month process.

**Protocol B** came out of a research institute. It was less capable — higher jitter, a weaker diagnostic model, and a maximum node count roughly a third of A's. Its specification was 300 pages, published openly, with a permissively licensed reference implementation, a free conformance test suite that ran on a laptop, and a certification process that cost nothing and took a fortnight.

## What happened between 2011 and 2015
Neither achieved much. Both had a handful of committed vendors and installed bases in the low thousands of nodes. Integrators avoided both because the tooling was immature and because committing to a protocol that failed would strand a customer.

## 2016
Protocol B crossed something. The review that a trade body later commissioned identified no single cause, but a sequence.

A mid-sized drive manufacturer implemented B in a fortnight using the reference implementation, and published the work. Two sensor vendors followed within a quarter, because implementing was now a known quantity rather than a project. A German integrator released an open configuration tool. A university teaching automation began using B in its curriculum, because the free test suite ran on student laptops.

By late 2016 roughly 400 device types supported B. At that density an integrator specifying B could find every component a line needed from multiple sources, which meant specifying B stopped being a risk. Specifications drove volume, volume attracted vendors, vendors raised the device count further.

## Why A could not respond
A's consortium reduced certification cost to 12,000 dollars in 2017 and opened its specification in 2018. Both moves were correct and both were far too late.

**The cost of copying was the whole difference.** A vendor implementing B copied a working reference and ran a free test suite. A vendor implementing A read 1,400 pages, built from scratch, and entered an eighteen-month certification queue. The protocols were competing on how cheaply and faithfully an implementation could be reproduced, and on that dimension the gap was roughly two orders of magnitude.

**And what grew around B was not the protocol.** By 2018 B had open tooling, three books, a conference, university courses, a labour market of engineers who already knew it, and a body of forum answers to questions a vendor would otherwise have had to solve alone. None of that was in the specification, none of it belonged to the institute, and none of it could be replicated by A cutting a certification fee — because the thing A needed was not a cheaper process but eight years of accumulated surrounding infrastructure it had given people no reason to build.

## Where it ended
By 2019 B held about 70 percent of new installations. The consortium adopted B as a transport layer beneath A's application model in 2020, which the trade body's review described as a surrender with good manners.

The review's closing observation was that A's engineers had been right about the technology for eight years and that it had not mattered once, because nobody had ever been choosing between two protocols — they had been choosing between two futures, and one of them had more people in it.

## What the institute did not do
The research institute that produced Protocol B never formed a consortium, never ran a certification business, and made no money from the protocol at all.

Its director said in a 2019 interview that this had been deliberate and had been contested internally for years, because a licensing model was available and would have funded the institute comfortably. The argument that won was that any revenue mechanism requires a gate, and a gate is exactly what makes copying expensive.

The institute's own funding came instead from consultancy to firms adopting the protocol, which only existed because adoption was free.`,
    answer: {
      summary:
        'The weaker protocol won on how cheaply and faithfully an implementation could be reproduced — a fortnight with a reference implementation and free test suite against 1,400 pages, 40,000 dollars, and an eighteen-month certification queue. That cheap copying built device density, and past roughly 400 device types specifying it stopped being a risk, which drove volume, which attracted vendors. By then the surrounding infrastructure — tooling, books, courses, a labour market, forum answers — was eight years deep, belonged to nobody, and could not be recreated by cutting a certification fee.',
      per_model: {
        critical_mass:
          'Five years of near-nothing followed by self-sustaining growth, with the threshold identifiable: at roughly 400 device types an integrator could source every component from multiple vendors, so specifying it stopped carrying risk. Nothing about the protocol changed at that point; the density did.',
        ecosystems:
          'What competed was not two specifications but two surrounding webs of tooling, education, labour, and accumulated answers. A\'s consortium could change its own terms and could not conjure eight years of infrastructure it had given nobody a reason to build, which is why correct moves in 2017 and 2018 changed nothing.',
        replication:
          'The decisive property was how cheaply and faithfully an implementation could be copied — a permissive reference and a laptop test suite against a from-scratch build and a certification queue. That two-orders-of-magnitude gap in reproduction cost is what generated the density everything else followed from.',
      },
      common_mistake:
        'This reads naturally as a network-effects market tipping to a winner, which describes the outcome without naming any of the three mechanisms. It does not say what generated the early adoption that made tipping possible — cheap faithful copying — nor why the incumbent\'s correct late corrections failed, which was the accumulated surrounding infrastructure rather than the protocol terms. A tipping story tells you it was inevitable in hindsight and gives you nothing to act on.',
      transfer:
        'The same three decided VHS against Betamax, Linux in the data centre, Python\'s scientific stack, and the Android device market. The practical questions for any standard, platform, or internal framework: how cheaply can someone copy a working example, what threshold makes adoption stop being risky, and what is growing around it that you do not own and could not rebuild.',
    },
  },

  {
    code: 'MM-H-011',
    title: 'The Recall That Came Four Years Late',
    level: 'hard',
    domain: 'Product safety',
    setting: 'Consumer appliances · 2015-2019',
    models: ['denial', 'sampling', 'tendency_to_want_to_do_something_fight_flight_intervention_demonstration_of_value_etc'],
    distractors: [
      'falsification_confirmation_bias',
      'self_preservation',
      'bias_from_incentives',
      'availability_heuristic',
      'hierarchical_organization',
      'failure_to_account_for_base_rates',
      'first_conclusion_bias',
    ],
    brief: `The tumble dryer fault caused 214 recorded fires before the recall, of which 173 occurred after the manufacturer first had sufficient information to act.

## What was known and when
**2015.** Nineteen fire reports reached the safety team. A root cause investigation identified a lint accumulation path adjacent to a heating element, present in a design used across four model ranges. The engineering assessment was that the geometry made accumulation likely over time and that ignition was possible.

The safety committee's decision was to monitor. The stated reasoning was that nineteen incidents against an installed base of 3.1 million units represented a rate well below the industry threshold at which a recall was mandated.

**2016.** Forty-one further reports. The committee commissioned a field study: engineers examined 340 units returned for unrelated service, and found lint accumulation consistent with the hypothesis in 4 percent.

The committee read 4 percent as reassuring. The review later identified the defect in this reasoning as the most consequential of the whole episode. Units returned for unrelated service are disproportionately newer — a dryer returned for a door seal at eighteen months has had eighteen months to accumulate lint. The failing population was units at six to nine years. The study had measured accumulation in a sample structurally incapable of containing the condition it was looking for, and the 4 percent figure was then cited in every subsequent paper as evidence that the problem was rare.

**2017.** Eighty-three further reports, now including two serious injuries. The committee's response was a customer communication campaign advising owners to clean the lint filter after every use, with a leaflet mailed to registered owners and a press release.

The review was direct about this. Filter cleaning had no effect on the accumulation path, which was downstream of the filter and unreachable by any user. Engineering had said so in 2015, in writing, and the document was in the committee's own pack. The campaign was visible, fast, inexpensive, and produced a demonstrable record of action, and it addressed nothing.

**2018.** The committee received a revised engineering assessment recommending recall. It commissioned a second field study drawn from units matched to the age profile of the failing population. The study confirmed accumulation in 31 percent of units over six years old.

The recall was announced in 2019.

## The review's account
Each of the three mechanisms would have been recoverable alone.

The study-design defect produced a number that was wrong in the direction of comfort, and it was never re-examined because it was the only quantitative evidence the committee had and it said what everybody hoped.

The interpretation of every subsequent report ran through that number. Fires were absorbed as unfortunate individual events rather than accumulated as a pattern, because a 4 percent accumulation rate made 83 fires look like a coincidence of misuse. The review found that three papers used the phrase "consistent with consumer maintenance failure" in describing incidents the engineering team had already attributed to the design.

And the pressure to respond in 2017 was met with the fastest available action rather than the effective one. The review noted that a recall would have taken nine months to organise and that the leaflet campaign took five weeks, and that the committee minute recorded satisfaction at how quickly the company had responded.

## The cost of the four years
The recall covered 3.1 million units and cost roughly 310 million pounds, against an estimated 140 million had it been run in 2015 on a smaller installed base with more of the fleet still under warranty.

The regulator's enforcement finding did not allege concealment and did not find that the committee had acted in bad faith at any point. It found that the company had possessed the information required to act in 2015, had commissioned a study incapable of testing it in 2016, had responded to mounting evidence with a measure its own engineers had ruled out in 2017, and had acted correctly in 2018 when a properly constructed study was finally run.`,
    answer: {
      summary:
        'A field study drawn from units returned for unrelated service could not contain the failure mode, because those units are disproportionately newer and the fault developed over six to nine years — producing a 4 percent figure that was wrong in the direction of comfort and was then cited in every later paper. Incident reports were reinterpreted through that number as consumer misuse, despite engineering having attributed them to the design in writing. And when pressure demanded action in 2017, the committee chose a five-week leaflet campaign about a filter that engineering had already stated was irrelevant to the accumulation path.',
      per_model: {
        denial:
          'Evidence that would compel an unwelcome conclusion was reinterpreted rather than rejected. Nothing was concealed — engineering\'s 2015 assessment sat in the committee\'s own pack — and 83 fires were absorbed as "consistent with consumer maintenance failure" while the design attribution was available throughout.',
        sampling:
          'The study population was structurally incapable of exhibiting the condition. Units returned at eighteen months cannot show six-year accumulation, so a correct measurement of the wrong frame produced 4 percent, and correcting the frame produced 31 percent — the single number that changed the decision.',
        tendency_to_want_to_do_something_fight_flight_intervention_demonstration_of_value_etc:
          'Under pressure the committee chose the fastest visible action over the effective one. The leaflet campaign was five weeks against a nine-month recall, addressed a filter engineering had ruled out in 2015, and the minute records satisfaction at the speed of response rather than at any expected effect.',
      },
      common_mistake:
        'The obvious single answer is that the company suppressed evidence to avoid recall cost. The review found no suppression: the engineering assessments were circulated, the fire reports were logged, and the 2018 recommendation was acted on. Treating this as concealment points at whistleblowing and disclosure controls, when the failures were a sampling frame nobody re-examined, a comfortable number that reframed everything after it, and a preference for fast visible action — all of which survive full transparency.',
      transfer:
        'The same three combine in drug safety signals dismissed on an unrepresentative cohort, infrastructure inspections sampling accessible rather than exposed sections, financial risk models validated on benign periods, and any organisation that responds to pressure with the intervention it can start soonest. Ask whether the sample could contain the thing you are looking for, what the comfortable number is doing to every later interpretation, and whether the chosen action would work or merely show.',
    },
  },

  {
    code: 'MM-H-012',
    title: 'The Grant Panel That Funded Its Own Reflection',
    level: 'hard',
    domain: 'Research funding',
    setting: 'National science council · 2016-2021',
    models: ['tendency_to_stereotype', 'social_proof_safety_in_numbers', 'survivorship_bias'],
    distractors: [
      'tendency_to_distort_due_to_liking_loving_or_disliking_hating',
      'representativeness_heuristic',
      'bias_from_incentives',
      'sampling',
      'commitment_consistency_bias',
      'hierarchical_organization',
      'falsification_confirmation_bias',
    ],
    brief: `An audit of five years of grant decisions found that the panel had been unusually consistent and unusually unproductive.

## The pattern
Across 2,100 applications and 310 awards, the funded set was strikingly homogeneous: 71 percent from eleven institutions, 78 percent from applicants whose doctorate came from one of nine departments, and 84 percent proposing work within three methodological traditions.

The council's own measure of programme success — citations, follow-on funding, and translation into practice at seven years — placed the portfolio in the bottom third of comparable national schemes.

## The three mechanisms the audit separated
**Judgement ran on category membership.** Scoring guidance listed criteria on significance, feasibility, and approach. Panel deliberation transcripts showed a different operative filter.

The audit coded 640 hours of transcript and found that the most frequent justification for a low feasibility score was an assessment of the applicant's environment rather than the proposal — whether the institution had a track record in the area, whether the group was established, whether the applicant had trained somewhere that did this kind of work.

These are not unreasonable proxies and each is genuinely correlated with success. They are also category judgements applied to individuals, and the audit found they were applied asymmetrically: an applicant from a leading department with a thin proposal received the benefit of their environment, while an applicant from a less established one with a strong proposal was marked down for an environment that the proposal itself was designed to build.

**The panel converged before it deliberated.** Scores were collected in the room rather than in advance. The audit found that the first two scores spoken aloud predicted the final panel score with a correlation of 0.81, and that panel members who had submitted written pre-scores privately changed them toward the room average in 64 percent of cases where they differed by more than two points.

Members interviewed did not describe feeling pressure. They described the discussion as informative, which it sometimes was — and the convergence occurred at the same rate on applications where no new information had been introduced.

**And the panel's evidence about what works came only from what it had funded.** Every retrospective the council ran examined funded projects. Successful ones were used to characterise what good applications look like, and those characteristics — the institutions, the traditions, the training lineages — were fed back into guidance.

Nothing in five years had examined the 1,790 rejected applications. Many had been funded elsewhere, and the audit traced 340 of them. That cohort's seven-year outcomes were, on the council's own measures, slightly better than the funded portfolio's.

The council had been learning what success looks like from a set that its own criteria had selected, which could only ever confirm the criteria.

## The changes
Written scores were required before the meeting and locked. Deliberation began with the lowest scorer rather than the chair. Institutional and training information was removed from the first-stage assessment. And the council began a standing programme tracking a random sample of rejected applications alongside funded ones.

Three years on, the institutional concentration had fallen from 71 to 48 percent, and the first cohort assessed under the new process sits in the top half of comparable schemes.

## The objection the panel raised
Several panel members objected strongly to removing institutional information, on the grounds that research environment genuinely affects whether a project can be delivered and that ignoring it would fund proposals that then failed.

The audit accepted the premise and disputed the conclusion. Environment does predict delivery, which is why it was retained at the second stage, applied to shortlisted proposals with an explicit written justification required.

What the change removed was environment as a first-stage filter, where it had been operating before anyone had formed a view on the science, and where it had therefore determined which proposals were ever read carefully at all.`,
    answer: {
      summary:
        'Three mechanisms produced a homogeneous, underperforming portfolio. Feasibility judgements ran on category membership — institution, group standing, training lineage — applied asymmetrically, so an environment excused a thin proposal in one direction and penalised a strong one in the other. Scores spoken aloud in the room drove convergence, with the first two predicting the final at 0.81 and private pre-scores moving toward the room in 64 percent of divergent cases, at the same rate whether or not new information appeared. And every retrospective examined only funded work, so the criteria could only ever be confirmed — while 340 traced rejects outperformed the funded portfolio.',
      per_model: {
        tendency_to_stereotype:
          'Individuals were assessed by the properties of categories they belonged to rather than by their own proposal. The proxies are genuinely correlated with success, which is what makes them so durable, and the asymmetry is the tell: the same environmental information raised one applicant and lowered another in opposite directions to the proposal quality.',
        social_proof_safety_in_numbers:
          'Judgements converged on what others had already said, with 0.81 predictive power from the first two scores and 64 percent private-score revision. The decisive control is that convergence occurred at the same rate when no new information had been introduced, which separates it from legitimate persuasion.',
        survivorship_bias:
          'The council learned what good looks like exclusively from applications it had funded — a set defined by the criteria being validated — so the retrospectives could only confirm. Correcting it required deliberately tracking rejected applications, which had never been done in five years and which reversed the conclusion.',
      },
      common_mistake:
        'The tempting single answer is that panellists favoured people like themselves, which describes the outcome and merges three separable failures with three separate remedies. Removing institutional information addresses only the first; pre-locked scores and starting with the lowest scorer address only the second; tracking rejects addresses only the third. A generic bias diagnosis leads to unconscious-bias training, which would not have touched the 0.81 convergence or the closed evidence loop.',
      transfer:
        'The same three operate in hiring panels, editorial boards, investment committees, medical residency matching, and any repeated selection process that measures its own success only among those it selected. Ask what category information is in the room, whether opinions are collected before they are voiced, and whether anyone has ever looked at what happened to the people you turned down.',
    },
  },

  {
    code: 'MM-H-013',
    title: 'The Discount That Taught Customers to Wait',
    level: 'hard',
    domain: 'Retail pricing',
    setting: 'Furniture retail · 2014-2020',
    models: ['pavlovian_association', 'incentives', 'equilibrium'],
    distractors: [
      'supply_and_demand',
      'feedback_loops',
      'contrast',
      'second_order_thinking',
      'social_proof_safety_in_numbers',
      'churn',
      'bubbles',
    ],
    brief: `The chain ran its first clearance event in 2014 to move discontinued stock. By 2020 it sold 81 percent of its volume during promotional periods and had not made a full-margin sale of a sofa in four years.

## How it developed
**2014.** A genuine clearance: ageing inventory, 30 percent off, eleven days, advertised locally. It worked, cleared the stock, and produced a good quarter.

**2015.** Two events. The second was not clearance — it was a January sale created because the quarter needed volume. Discount 25 percent, advertised nationally.

**2016.** Five events. Volume during them was strong and volume between them was noticeably weaker than the prior year, which the commercial team read as a soft market.

**2018.** Fourteen events. By now the calendar was effectively continuous: a sale, a short gap, a bank holiday event, a mid-season clearance. Gross margin had fallen 11 points. Volume had not risen.

**2020.** Nineteen events, 81 percent of volume promotional.

## The three things the review identified
**Customers had learned the pattern.** The review's most striking evidence came from the customer research team. Shoppers asked why they had waited before purchasing did not describe a calculation about price. They said, in various forms, that there is always a sale on.

A sofa is a considered purchase with a flexible timeline. Six years of events at intervals never longer than five weeks had established an expectation so reliable that waiting required no thought — the association between wanting a sofa and waiting for a sale had become automatic, and shoppers reported it as a fact about the retailer rather than as a decision they made.

**The commercial team was rewarded for exactly this.** Buyers and category managers were measured on volume against plan, assessed quarterly. A promotion reliably moves volume into the current quarter. It also moves volume out of the following one, but that became the next quarter's problem, addressed with another promotion.

The review found no one gaming anything. Each promotional decision was defensible on its own quarter's numbers, approved through proper process, and delivered what it forecast. The mechanism was that the measurement horizon was shorter than the effect, so borrowing from the future always looked like performance.

**And the market adjusted around it.** The chain's two main competitors matched the cadence within eighteen months, because a competitor running a sale while you are not takes your volume.

By 2018 all three ran near-continuous promotions, all three had lost roughly comparable margin, and relative market shares were within a point of their 2014 values. The entire sector had moved to a lower-margin state in which no participant could unilaterally exit: the first to stop would lose volume immediately to two rivals still promoting, and would need to survive the gap while customers unlearned a six-year expectation.

## The attempted exit
In 2021 the chain announced permanently lower everyday prices and withdrew from promotional events.

Volume fell 34 percent in the first two quarters. The research team found the explanation in the customer verbatims: shoppers did not perceive lower prices, they perceived the absence of a sale, and continued waiting for one.

The policy was reversed after nine months. The chief executive's note recorded that the company had spent six years teaching its customers something and had budgeted nine months to unteach it.

## What the buyers had been telling themselves
The review interviewed eleven current and former category managers, and their accounts were consistent and unembarrassed.

Each described the promotional calendar as a response to market conditions rather than a cause of them. Volume between events was weak, so an event was needed; the market had simply become promotional, and the company was reacting to customer expectations it had not created.

The review noted that this account was chronologically impossible — the expectations post-dated the events by two years and were measurable in the customer research from 2016 — and that not one of the eleven had ever seen that research, because it was commissioned by a different function and circulated to a different distribution list.`,
    answer: {
      summary:
        'Six years of events at intervals never longer than five weeks built an automatic association between wanting a sofa and waiting — shoppers reported it as a fact about the retailer rather than a calculation. The commercial team was measured quarterly while a promotion borrows volume from the next quarter, so every individually defensible decision looked like performance and created the deficit the next promotion answered. Competitors matched within eighteen months, and the sector settled at lower margin with shares unchanged and no participant able to exit alone — as the 34 percent volume fall on withdrawal demonstrated.',
      per_model: {
        pavlovian_association:
          'Repeated reliable pairing produced an automatic response that bypassed deliberation. The customer verbatims are the evidence: shoppers did not describe weighing price against waiting, they described "there is always a sale on" as a property of the retailer, and on withdrawal they perceived the absence of a sale rather than a lower price.',
        incentives:
          'Quarterly volume targets reward pulling demand forward, and the effect horizon is longer than the measurement horizon, so borrowing from next quarter always reads as this quarter\'s performance. The review found no gaming — each decision was properly approved and delivered its forecast, which is what makes the structure rather than the people the cause.',
        equilibrium:
          'Competitors adjusted until the system settled in a new balance: all three promoting continuously, all three at lower margin, relative shares within a point of 2014. The state is stable because unilateral exit is punished immediately, which the attempted 2021 withdrawal confirmed within two quarters.',
      },
      common_mistake:
        'Reading this as a reinforcing loop — promotions beget promotions — captures the escalation and misses what makes it durable and unexitable. A loop would predict that stopping breaks it, but the chain did stop and lost 34 percent of volume, because two separate things held it in place: a learned customer response that persists without any promotion running, and a competitive balance that penalises the first mover to leave. Neither is a property of the loop itself.',
      transfer:
        'The same three lock in airline fare sales, software discounting at quarter end, university tuition discounting, pharmaceutical rebating, and any market where a tactical move became an expectation. Before repeating anything that works, ask what customers will learn from the repetition, whether your measurement horizon is shorter than the effect, and what happens when competitors match.',
    },
  },

  {
    code: 'MM-H-014',
    title: 'The Safety Case That Assumed Itself',
    level: 'hard',
    domain: 'Engineering assurance',
    setting: 'Offshore installation · 2013-2019',
    models: ['irreducibility', 'multiply_by_zero', 'hierarchical_organization'],
    distractors: [
      'margin_of_safety',
      'bottlenecks',
      'interdependence',
      'trust',
      'probabilistic_thinking',
      'denial',
      'second_order_thinking',
    ],
    brief: `The quantitative risk assessment gave the platform a major accident frequency of 1 in 14,000 years. The near-miss in 2019 was assessed afterwards as having come within about four minutes of the event the assessment described.

## How the number was built
The assessment was a fault tree of considerable sophistication. Roughly 4,000 basic events combined through AND and OR gates into top-level outcomes, each basic event carrying a failure probability from industry databases or manufacturer data.

The arithmetic was checked and correct. The structure had been reviewed by two independent bodies.

## The three failures the investigation found
**One assumption could not be decomposed and had been treated as though it could.** The tree contained a node for successful isolation of the process train, which branched into valve reliability, actuator reliability, control signal availability, and operator action — each with its own probability, multiplied together to yield a comfortingly small number.

All four branches depended on the same thing: that the emergency shutdown logic solver correctly identified which train to isolate. That identification was a single step with no redundancy, no alternative path, and no way to decompose it further. It either happened or it did not.

The tree had no representation for a step like this. Its structure assumed that any node could be broken into contributing causes whose probabilities multiply, and a step that is atomic cannot be modelled that way without inventing sub-events that do not exist. What had been entered was a nominal figure taken from a generic logic solver database, applied to a bespoke configuration for which no such figure was meaningful.

**And that node made everything downstream irrelevant.** The investigation's central finding was that the logic solver's correct identification was not one contributor among 4,000 — it was a condition on whether any of the isolation branches meant anything at all.

In the 2019 event the solver identified the wrong train. Every valve worked. Every actuator worked. The control signals arrived. The operators acted correctly and promptly. All four branches succeeded, and the process train that needed isolating was not isolated, because the instruction had gone to the wrong one.

Four successes multiplied by a misdirected instruction is not a reduced risk. The tree's structure could only add and multiply contributions, and had no way to express a factor whose failure annihilates the rest.

**No level of the organisation contained the question.** The logic solver configuration was owned by the control systems group. The fault tree was owned by the safety engineering group. The process train layout was owned by process engineering.

Each group signed for its own scope and each signature was correct. The question of whether the solver's train identification was a single point of failure spanned all three and sat inside none, and the investigation could not find any forum in six years at which a person with visibility of all three had been asked.

The two independent reviews had each been scoped to the fault tree as constructed, which is to say to the work of one group.

## Afterwards
The operator introduced three changes: a mandatory register of atomic assumptions that cannot be decomposed, listed separately from the fault tree with their evidence stated; a requirement that any factor whose failure invalidates downstream branches be identified as a condition rather than a contributor; and a cross-discipline challenge session with a chair drawn from outside all owning groups.

The rebuilt assessment gave a major accident frequency of 1 in 900 years. The platform was modified.

## Why the number had been believed
The investigation spent some time on why a figure of 1 in 14,000 years had gone unchallenged for six years by people who were, individually, extremely competent.

Its conclusion was that the precision was doing the work. A number derived from 4,000 basic events through a reviewed structure with checked arithmetic carries an authority that a rougher estimate does not, and the authority attaches to the whole rather than to any part.

Nobody had disbelieved the 1 in 14,000 because disbelieving it would have required identifying which of 4,000 inputs was wrong — and the defect was not in any input. It was in what the structure could not express.`,
    answer: {
      summary:
        'The emergency shutdown logic solver\'s train identification was a single atomic step with no redundancy and no sub-causes, and the fault tree had no way to represent it — a nominal generic figure was entered for a bespoke configuration where it meant nothing. Worse, that step was a condition on the whole isolation branch rather than a contributor to it: in 2019 every valve, actuator, signal, and operator action succeeded and the wrong train was isolated. And the question spanned control systems, safety engineering, and process engineering while sitting inside none of them, with both independent reviews scoped to one group\'s work.',
      per_model: {
        irreducibility:
          'Some steps have no decomposition — they happen or they do not — and a method built on breaking events into contributing causes cannot represent them without inventing sub-events. The nominal database figure applied to a bespoke configuration is what that invention looks like in practice.',
        multiply_by_zero:
          'The identification was not one factor among 4,000 but a condition on whether the other branches counted at all. The 2019 event is the cleanest possible demonstration: four independent successes and a total isolation failure, because everything downstream ran through a step the tree had modelled as an addend.',
        hierarchical_organization:
          'The decisive question spanned three owning groups and belonged to none, so no correct signature could catch it. Both independent reviews were scoped to the fault tree as constructed — one group\'s artefact — which is why external assurance confirmed rather than challenged, and why the remedy was a chair drawn from outside all three.',
      },
      common_mistake:
        'The obvious single answer is insufficient safety margin, and the platform was indeed less safe than believed. But a margin diagnosis implies degrees — more redundancy, more conservatism — and would have added another branch to a tree whose structure was the problem. Nothing about a larger buffer addresses a step that cannot be decomposed, a factor that annihilates rather than reduces, or a question no level of the organisation owns.',
      transfer:
        'The same three combine in financial models with a correlation assumption entered as a parameter, security architectures where every control depends on one identity service, clinical pathways gated by a single triage decision, and any assurance process scoped to a single team\'s artefact. Ask which assumptions cannot be broken down, which factors annihilate rather than reduce, and which questions span every level and belong to none.',
    },
  },

  {
    code: 'MM-H-015',
    title: 'The Language That Stopped Being Spoken at Home',
    level: 'hard',
    domain: 'Cultural policy',
    setting: 'Regional language revival · 1995-2020',
    models: ['critical_mass', 'niches', 'replication'],
    distractors: [
      'evolution_part_one_natural_selection_and_extinction',
      'churn',
      'ecosystems',
      'inertia',
      'scale',
      'cooperation',
      'creative_destruction',
    ],
    brief: `Two regional languages in neighbouring valleys were in comparable decline in 1995. By 2020 one had 31,000 speakers and rising; the other had 900 and falling. The policies applied to them had been broadly similar in ambition and funding.

## The one that failed
Valley A's programme was substantial: bilingual road signage, a subsidised literary prize, a weekly radio hour, grant-funded translation of classic works, and language lessons available as an optional subject in secondary school.

Every element was well executed. The literary prize produced genuinely good books. Two decades on, the language had a respectable body of contemporary literature, visible public signage, and 900 speakers with a median age of 71.

## The one that worked
Valley B's programme concentrated almost its entire budget on three things, and refused several tempting alternatives to do so.

**It made transmission the objective.** Rather than teaching the language as a subject, Valley B converted six primary schools to full immersion, where every subject was taught in the language from age four. The measure of success was not examination performance but whether children used it in the playground unsupervised, which was surveyed termly.

The reasoning was that a language survives by being copied from one speaker to the next in ordinary use, and that a language people can read but do not acquire as children has no route to the next generation. Literature, signage, and broadcast do not transmit; they require someone to already have the language. The programme director's phrase was that Valley A was building a library for a population that would not exist.

**It made the language necessary somewhere.** The programme deliberately created bounded domains where the language was the only practical medium: local government proceedings, the agricultural cooperative's meetings and paperwork, and a network of preschools staffed entirely by speakers.

These were chosen because they were small enough to be dominated and valuable enough that participation mattered. Nobody was required to use the language anywhere else, and the programme explicitly declined to push for it in retail or general broadcast, on the reasoning that a language competing with the majority tongue in an open domain loses and the attempt consumes the budget.

**It concentrated to reach a threshold.** The immersion schools were placed in three adjacent parishes rather than distributed across the region.

This was politically difficult and was contested for years. The reasoning was that a child in an immersion school whose friends, neighbours, and shopkeepers do not speak the language reverts at the school gate, and that the language needed enough density in one place that a child could live in it. Below that density the schooling produces competent students who do not become speakers.

By 2009 the three parishes crossed something. Household surveys showed the language being used between children outside school, then between young couples, then to infants. The first generation of native speakers born to two immersion-educated parents arrived around 2012.

## The comparison
Valley A produced literature and signage and lost its speakers. Valley B produced comparatively little written culture in its first fifteen years and is now generating it naturally, because there are people to write for.

A linguist reviewing both wrote that the difference was not effort or money but what each programme had treated as the unit of survival. One had preserved the artefacts of a language. The other had rebuilt the mechanism by which a language makes more of itself.

## What Valley A did next
Valley A's programme was substantially redesigned in 2016 along Valley B's lines: two immersion primaries in adjacent villages, the language made the working medium of the parish council, and the literary prize discontinued to fund it.

The linguist reviewing both was asked whether it would work and gave a carefully hedged answer. The design was now correct. The remaining question was whether 900 speakers with a median age of 71 included enough fluent adults of working age to staff two immersion schools and a parish administration.

Her estimate was that Valley A had been above that threshold until roughly 2008 and was now probably below it, and that the twenty years of literature and signage had been purchased with exactly the window in which the other approach could still have worked.`,
    answer: {
      summary:
        'Valley A funded artefacts — literature, signage, broadcast — all of which require a speaker to already exist and none of which transmit the language to anyone. Valley B made child acquisition the objective, measured by unsupervised playground use, because copying from speaker to speaker is the only route to a next generation. It created small bounded domains where the language was the only practical medium rather than competing in open ones it would lose. And it concentrated immersion schools in three adjacent parishes so children could live in the language rather than reverting at the school gate.',
      per_model: {
        critical_mass:
          'Concentration in three adjacent parishes rather than regional distribution was the contested decision that mattered. Below a density threshold, immersion produces competent students who do not become speakers because they revert outside school; above it, the 2009 surveys show use spreading to playgrounds, then couples, then infants — self-sustaining rather than programme-driven.',
        niches:
          'Bounded domains chosen for being small enough to dominate and valuable enough to matter — local government, the agricultural cooperative, preschools. The programme explicitly declined retail and general broadcast on the reasoning that an open domain contest against the majority language is lost and consumes the budget.',
        replication:
          'A language survives by being copied faithfully from one speaker to the next, which makes child acquisition the unit of survival and literature an output rather than a mechanism. Valley A\'s books and signage cannot reproduce the language in anyone; the linguist\'s closing distinction between preserving artefacts and rebuilding the copying mechanism is exactly this.',
      },
      common_mistake:
        'The natural reading is differential survival — one language adapted to changed conditions and the other did not. That describes the outcome and supplies no mechanism, and it is misleading about agency: both valleys intervened deliberately and with similar resources, so this was not selection acting on what each happened to possess. What separated them was three specific design choices, each of which could have been made either way.',
      transfer:
        'The same three govern open-source projects that need contributors rather than users, craft skills preserved in museums versus apprenticeships, religious practice, internal engineering standards, and any culture where documenting the artefact is mistaken for sustaining the practice. Ask what actually copies the thing to the next holder, where it can be the only option, and whether you are concentrated enough anywhere for that to take hold.',
    },
  },
];
