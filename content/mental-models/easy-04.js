/* Easy cases 021-030 — Physics, Chemistry & Biology (second half).
   One model each. The brief must never name its own answer. */

module.exports = [
  {
    code: 'MM-E-021',
    title: 'The Catalogue That Stopped Selling',
    level: 'easy',
    domain: 'Retail',
    setting: 'Mail order · 1998-2012',
    models: ['evolution_part_one_natural_selection_and_extinction'],
    distractors: [
      'creative_destruction',
      'inertia',
      'denial',
      'churn',
      'monopoly_and_competition',
      'evolution_part_two_adaptation_and_the_red_queen_effect',
      'niches',
      'law_of_diminishing_returns',
      'first_conclusion_bias',
    ],
    brief: `In 1998 there were roughly 340 general-merchandise mail-order catalogue companies operating in the country. By 2012 there were eleven. The eleven were not, in the main, the largest of the 340, and this is the part of the story that the trade press consistently got wrong.

## The environment that made them
The catalogue business had been built for a specific set of conditions that held for about eighty years. Households were hard to reach. Physical retail was limited by geography. Printing and postage were cheap relative to the cost of a shopfront. Under those conditions, a company that was good at photography, copywriting, list management, and warehouse picking could reach a national market that no single store could.

Every one of the 340 was, in its own way, well adapted to that environment. They had refined the catalogue over decades — page densities, seasonal timing, the arithmetic of which customers to mail and how often. Some of them were extraordinarily good at it.

## What changed
Between 1998 and 2008 the conditions moved, and they moved in a direction that made the specific things these firms were excellent at worth progressively less.

Reaching households became nearly free. The cost advantage of print over a shopfront became irrelevant once the shopfront was a web page. The skill of deciding which 40,000 customers to mail a 200-page catalogue to — genuinely difficult, and a source of real competitive advantage — lost most of its value when the marginal cost of showing someone a product fell to almost nothing. Postage, meanwhile, rose.

Nothing in that list was a mistake by anyone. The trait that had made these companies successful — deep, refined capability in reaching customers through expensive printed mail — was not a bad trait. It had been an excellent trait. It simply stopped paying in the new conditions, and the more refined it was, the more of the company's structure and cost base was committed to it.

## Which ones came through
The eleven survivors shared something, and it was not size or foresight in any dramatic sense.

Three had been niche specialists — outdoor equipment, workwear — whose customers valued deep product knowledge and curation that a search box did not replace. Two had large existing warehouse and returns operations that turned out to be the hard part of selling online, and they had built those for catalogue reasons.

Four were small enough that the transition cost them relatively little to attempt, having less committed to printing and mailing infrastructure.

Two were simply slow to invest in print expansion in the mid-1990s for unrelated internal reasons, and therefore had less to strand.

Meanwhile several of the largest and best-run firms — companies with the finest photography, the sharpest list analytics, the most efficient print buying — went under, and went under faster than mediocre competitors, because the things they had optimised hardest were the things the environment stopped rewarding, and their fixed commitments to those things were proportionally larger.

## The retrospective
A trade association history published in 2015 framed the collapse as a failure of management vision, which is the framing the survivors themselves tended to prefer.

The more uncomfortable reading, which a few of the survivors privately offered, was that the environment had changed the criteria for what counted as fit, that firms were selected against on traits they could not have known would become liabilities, and that a good deal of who came through was a matter of what each firm happened to already have when the conditions shifted.

The trade association's own membership list, read backwards from 2012, is the clearest surviving record of the process: three hundred and twenty-nine firms that were each, in their own year, doing the sensible thing.`,
    answer: {
      summary:
        'The catalogue firms were not badly run; they were well adapted to conditions that ceased to exist. When the cost of reaching a household collapsed, the very capabilities that had made them successful — refined list analytics, print buying, mailing infrastructure — stopped paying, and the firms most committed to those capabilities died fastest. Survival correlated not with quality or foresight but with what each firm happened to possess when the criteria changed: a defensible niche, a warehouse operation that turned out to matter, or simply less committed to the old way.',
      per_model: {
        evolution_part_one_natural_selection_and_extinction:
          'Fitness is defined relative to an environment, not in the abstract, and when the environment shifts, traits that were advantages become liabilities without anyone doing anything wrong. The case shows both halves: differential survival based on traits the firms already had, and extinction of the most highly specialised when conditions moved. The detail that the best-optimised firms died fastest is the signature — optimisation deepens the commitment to a particular environment.',
      },
      common_mistake:
        'The tempting label is creative destruction — a new technology displacing an incumbent industry, which is accurate at the level of description. But that model centres the arrival of the new entrant and the innovation doing the displacing, whereas this account contains almost nothing about who won online. What it examines is the selection process among the 340: why these eleven and not those, with survival tracking pre-existing traits rather than anyone\'s response. That is a question about differential fitness under changed conditions, not about the disruptor.',
      transfer:
        'The same logic governs why highly specialised species fail first in a changing habitat, why the most tuned strategy for one market regime is most exposed when the regime turns, and why the deepest expertise in a dying technology is the hardest position to leave. The practical question for any capability: what conditions make this valuable, and how confident am I that those conditions persist?',
    },
  },

  {
    code: 'MM-E-022',
    title: 'Running to Stand Still',
    level: 'easy',
    domain: 'Consumer technology',
    setting: 'Smartphone market · 2014-2020',
    models: ['evolution_part_two_adaptation_and_the_red_queen_effect'],
    distractors: [
      'monopoly_and_competition',
      'law_of_diminishing_returns',
      'equilibrium',
      'evolution_part_one_natural_selection_and_extinction',
      'churn',
      'creative_destruction',
      'optimization',
      'trade_offs',
      'efficiency',
    ],
    brief: `The strategy review covered six years of camera development, and its central finding was one the hardware director had suspected and never been able to demonstrate.

## The investment
Between 2014 and 2020, the company's camera programme grew from 40 engineers to 310. Cumulative spend across the period was in the region of 1.9 billion dollars. The technical results were not in question: sensor sensitivity improved by a factor of roughly four, optical stabilisation went from absent to best in class, computational processing that did not exist in 2014 became the core of the product, and the company won more independent imaging awards than any competitor over the period.

By any absolute measure, the 2020 camera was enormously better than the 2014 one. It was not close.

## The finding
The review pulled six years of consumer research, asking buyers to rank the leading handsets on camera quality without knowing the brands.

In 2014, the company's handset ranked second of five, with 21 percent of respondents placing it first.

In 2020, after 1.9 billion dollars and a fourfold improvement in every measurable dimension, it ranked second of five, with 23 percent placing it first.

Market share attributable to camera preference, as best it could be isolated, had moved by less than a percentage point.

## Why
The three main competitors had done exactly the same thing over exactly the same period, in roughly the same amounts, with roughly the same results. Every handset on the market in 2020 had a camera four or five times better than its 2014 equivalent. Consumers assessed cameras by comparing the handsets available to them at the time of purchase, not against handsets from six years earlier, so the entire industry's improvement was invisible in relative terms.

The review put the uncomfortable question directly: what would have happened had the company spent nothing?

The answer was not that it would have saved 1.9 billion dollars. A 2014-class camera sold against 2020 competitors would have been unsellable — the handset would have been visibly, obviously worse in every store comparison, and the review's modelling put the share loss somewhere between eight and fourteen points, which would have been catastrophic.

So the 1.9 billion dollars had bought something real. It had bought *staying in the same place*. It was not a growth investment and had never been one, despite being funded, justified, and reported as one for six years.

## What the company did with that
The finding did not lead to cuts, because the alternative to spending was not a smaller camera programme but exit from the premium segment.

What changed was how the spend was classified and argued for. The camera programme moved from the growth portfolio, where it had been competing for funding against things that could actually change the company's position, to a separate category the CFO called cost of participation — spend required to remain viable, assessed on whether it kept pace rather than on whether it moved anything.

Two consequences followed. Camera funding became less volatile, because it stopped being cut in lean quarters on the grounds that it was not delivering growth. And roughly 200 million dollars that had been going into a marginal camera feature was redirected into a battery programme, on the reasoning that if everyone was going to spend themselves to a standstill on imaging, the company might as well find a dimension where standing still was not yet mandatory.

## The one dimension that was still open
Battery life, at that point, had improved perhaps 30 percent across the industry in six years, against the camera's four hundred. Nobody had committed to it seriously because it was unglamorous, physically hard, and invisible in a side-by-side store comparison.

That combination was exactly why it remained available.`,
    answer: {
      summary:
        'The company improved its camera fourfold over six years and its relative standing did not move, because all three competitors improved by the same amount over the same period, and buyers judge relatively rather than against the past. The spend was not wasted — modelling showed that not spending would have cost eight to fourteen points of share — but it bought position maintenance rather than advance. The sharp insight is that continuous heavy investment was required simply to stay in place, because the competitive environment itself was improving at the same rate.',
      per_model: {
        evolution_part_two_adaptation_and_the_red_queen_effect:
          'When competitors adapt at the same rate you do, sustained improvement yields no relative gain — you must keep running to hold your position. The case supplies the crucial counterfactual that makes this more than a complaint about competition: stopping would have meant a rapid eight-to-fourteen point collapse, so the running was genuinely necessary. That asymmetry, where effort is mandatory and yields nothing, is the specific signature of this dynamic.',
      },
      common_mistake:
        'This reads naturally as diminishing returns — a fourfold improvement moving perceived quality by two percentage points looks like a classic flattening curve. But diminishing returns would show up as the company\'s own later dollars buying less than its earlier dollars, and the review found nothing of the kind; each year\'s improvement was substantial in absolute terms. The returns did not diminish, they were competed away by rivals moving in parallel, which is a different mechanism with a different remedy.',
      transfer:
        'The same trap operates in pharmaceutical marketing spend, university facilities arms races, defence procurement, security investment against adapting attackers, and any salary escalation where competitors match every raise. The strategic response is rarely to stop running — it is to identify which dimensions are already locked in this dynamic and find one that is not.',
    },
  },

  {
    code: 'MM-E-023',
    title: 'The Supplier They Squeezed',
    level: 'easy',
    domain: 'Supply chain',
    setting: 'Automotive components · 2019',
    models: ['ecosystems'],
    distractors: [
      'interdependence',
      'cooperation',
      'bottlenecks',
      'second_order_thinking',
      'margin_of_safety',
      'monopoly_and_competition',
      'feedback_loops',
      'scarcity',
      'trade_offs',
    ],
    brief: `The procurement transformation was, on its own terms, a triumph. Over four years the new chief procurement officer had taken 11 percent out of the direct materials cost base — roughly 340 million euros a year — through aggressive supplier consolidation, reverse auctions, and extended payment terms that went from 45 days to 120.

Then, in a single quarter, the plant lost 31 production days.

## What broke
The proximate cause was a fire at a plant in Slovakia belonging to a second-tier supplier nobody at headquarters had heard of. That supplier made a particular grade of stamped bracket, and it turned out to be the only remaining source for it.

The investigation that followed found that this was not bad luck. It was the predictable result of the preceding four years, and it had happened in a way that no individual procurement decision had ever contemplated.

**Consolidation had removed redundancy.** Reducing from four bracket suppliers to one had produced 8 percent unit savings, correctly forecast and correctly delivered. What the business case had not modelled was that the three displaced suppliers did not sit idle waiting to be recalled. Two exited the segment entirely and repurposed their presses. One went into administration. The capacity did not remain available at a price; it ceased to exist.

**The survivors changed shape.** With volume concentrated and margins compressed, the remaining supplier had itself consolidated its own supply base to survive, buying from a single sub-supplier where it had previously used three. The same logic the manufacturer had applied to its tier one had propagated down to tier two, where nobody was watching. The fragility had not been removed by consolidation; it had been pushed one level further away and out of sight.

**Payment terms had drained the reserves.** Moving to 120 days had transferred roughly 190 million euros of working capital from suppliers to the manufacturer. For the manufacturer this was a balance sheet improvement. For a mid-sized supplier it meant operating on borrowed money at a rate several times the manufacturer's own cost of capital, which came straight out of whatever that supplier might otherwise have spent on maintenance, dual-siting, or inventory buffers. Three of the suppliers who failed during the crisis had been financially healthy in 2015.

**The buffers had been treated as waste.** A programme to eliminate supplier-held safety stock had removed what the manufacturer classified as inefficiency. Those buffers had been the shock absorber for exactly this event.

## The accounting
The review put total cost of the 31 lost days at approximately 1.2 billion euros, against four years of savings totalling roughly 1.4 billion.

The more disquieting finding was structural. Every individual decision had been sound in isolation, properly analysed, and had delivered the savings it promised. Each had been evaluated on its effect on the manufacturer's own costs. None had asked what it did to the health of the wider network the manufacturer depended on, because no part of the organisation owned that question, and the network was not on anyone's balance sheet.

The chief procurement officer had left for another company eighteen months before the fire, with the 340 million euro saving as the headline achievement on his record. Nothing in that record was false. The savings had been real, delivered, and audited. They had simply been booked against a cost the organisation had no account for.

## The metric that was added
The board asked for a single indicator it could look at quarterly. What it got was a composite of supplier financial health, single-source counts by part category, and average days payable weighted by supplier size — deliberately constructed so that improving the manufacturer's own working capital at a supplier's expense would move it in the wrong direction.`,
    answer: {
      summary:
        'Four years of individually sound procurement decisions degraded the network the manufacturer depended on: consolidation destroyed alternative capacity rather than parking it, margin pressure pushed suppliers to consolidate their own suppliers so fragility relocated one tier out of sight, 120-day terms drained the reserves suppliers needed to stay resilient, and buffer elimination removed the shock absorber. Each decision was evaluated only against the manufacturer\'s own cost line, because the health of the surrounding web of organisms was nobody\'s metric and appeared on no balance sheet.',
      per_model: {
        ecosystems:
          'A firm does not operate alone; it sits inside a web of interdependent participants whose collective health determines what is possible for any of them. The case demonstrates the characteristic failure — optimising one participant at the expense of the system it depends on — and the characteristic delay, four years of apparent success before the cost arrived. The detail about fragility propagating to tier two is the clearest marker: effects travelled through the network to places the optimiser could not see.',
      },
      common_mistake:
        'The obvious reading is interdependence — the manufacturer discovered it was more reliant on its suppliers than it had recognised. True, but that model describes mutual reliance between parties and would predict the manufacturer simply being exposed to a supplier\'s bad luck. What actually happened is more specific: the manufacturer\'s own actions degraded the viability of the surrounding network over years, including firms it had stopped buying from and firms it had never heard of. The dependency was not merely discovered, it was actively damaged.',
      transfer:
        'The same dynamic runs through a platform that extracts margin until its developers leave, a fishery optimised to the limit of a single stock, an employer that offloads training costs until the regional skill pool thins, and open-source infrastructure everyone depends on and nobody funds. The question that would have caught it: what is the state of the system we depend on, and who in this organisation is accountable for it?',
    },
  },

  {
    code: 'MM-E-024',
    title: 'The Magazine That Refused to Grow',
    level: 'easy',
    domain: 'Media',
    setting: 'Specialist publishing · 2010-2021',
    models: ['niches'],
    distractors: [
      'scale',
      'specialization',
      'monopoly_and_competition',
      'audience',
      'circle_of_competence',
      'ecosystems',
      'law_of_diminishing_returns',
      'genre',
      'churn',
    ],
    brief: `*Ridgeline* was a print quarterly about long-distance walking in Britain. It had 11,400 subscribers in 2010 and 12,900 in 2021. In the same period, every general outdoor title in the market either closed, was absorbed, or moved to a free advertising-funded web model with a fraction of its former staff.

*Ridgeline* remained profitable throughout, employed six people, and paid its founding editor a good salary.

## The offers
Three times over the decade, the magazine was approached with proposals to grow.

A private equity buyer in 2013 modelled a path to 80,000 subscribers by broadening the editorial remit to cover cycling, climbing, and general outdoor lifestyle, adding a digital edition, and increasing frequency to monthly.

A media group in 2017 proposed a licensing deal that would have put *Ridgeline* branded content into a national newspaper supplement.

A venture-backed platform in 2019 offered to acquire the title and fold its content into a subscription app covering forty outdoor activities.

The editor turned all three down. She kept a two-page memo explaining why, and updated it each time.

## Her reasoning
Her argument was that the magazine's economics did not work the way its would-be acquirers assumed, and that the thing making it profitable would be destroyed by the thing making it larger.

*Ridgeline* had a renewal rate of 91 percent, against an industry norm in the high sixties. It charged 48 pounds a year, roughly three times the cover price of a general outdoor title. Its advertisers — boot makers, small pack manufacturers, three guidebook publishers, a handful of guesthouses along particular routes — paid rates per thousand readers that were roughly five times what a general title could command, and renewed almost automatically.

None of that came from being good in a general sense. It came from being the only publication in the country that assumed its reader had already walked the Pennine Way and wanted to read eight thousand words on the drainage history of Kinder Scout. That assumption excluded the overwhelming majority of people interested in the outdoors. It also meant that for the few thousand who wanted exactly that, there was no substitute at any price — and for an advertiser selling a 240-pound pair of boots, an audience of 12,900 people who walk 500 miles a year was worth more than 200,000 people who own a fleece.

Broadening the remit would have meant competing with well-funded general titles on their terms, with a wider audience that renewed worse and advertisers who paid less. The memo's central line was that the boundaries excluding most readers were not a limitation on the business; they were the business.

## The decade after
Two of the three suitors no longer existed by 2022. The app that offered to acquire the title in 2019 raised 40 million dollars, reached 90,000 subscribers at 9 dollars a month, spent more acquiring each one than it recovered, and closed.

*Ridgeline* published its 48th consecutive profitable year in 2021.

The memo's final paragraph, added after the 2019 approach, made a point the editor thought was generally missed. Every suitor had described the magazine's readership as a ceiling — twelve thousand people, and what a shame there were not more. She had come to see it as a floor. Twelve thousand people who would not accept a substitute was a more durable asset than a hundred thousand who would, and the arithmetic of the business had been telling her so for forty-eight consecutive years.

## A number the suitors never asked for
None of the three approaches had requested the renewal rate broken down by tenure. Had they done so, they would have found that subscribers past their fifth year renewed at 97 percent, and that the magazine's oldest cohort — some three thousand readers — had been continuously subscribed since the 1990s.`,
    answer: {
      summary:
        'Ridgeline thrived by occupying a narrowly bounded space that almost nobody else wanted and serving it more completely than any generalist could. The exclusions were the source of the economics, not a constraint on them: 91 percent renewal, three times the cover price, and five times the advertising rate all came from assuming a reader who had already walked the Pennine Way. Every growth proposal would have traded a defensible position with no substitutes for a contested one with many — which is precisely what happened to the suitors.',
      per_model: {
        niches:
          'A niche is a bounded space whose particular conditions a specialist fits better than any generalist can, and where competitive pressure is low precisely because the space is unattractive to others. The editor\'s memo identifies the mechanism exactly — the boundaries that excluded most readers were what made the remaining ones so valuable, since for them there was no substitute at any price. Note that abandoning the niche does not scale the advantage, it dissolves it.',
      },
      common_mistake:
        'The natural label is specialisation — the magazine concentrated on one thing and became excellent at it. That is true but describes the firm\'s internal focus, whereas the case is really about the position it occupied in a competitive environment: no rival wanted that ground, substitutes did not exist for its readers, and advertisers could reach that specific population nowhere else. Specialisation is a strategy many firms pursue inside crowded markets; what protected Ridgeline was the emptiness of the space it sat in.',
      transfer:
        'The same logic explains the machine shop that only makes parts for one obsolete engine family, the consultancy serving a single regulated sector, the plant thriving on serpentine soil that nothing else tolerates, and the software vendor with 200 customers and no competitors. The test: if we doubled our addressable audience, would our renewal rate and pricing power survive it?',
    },
  },

  {
    code: 'MM-E-025',
    title: 'The Reorganisation That Kept Everyone',
    level: 'easy',
    domain: 'Corporate governance',
    setting: 'Restructuring programme · 2018',
    models: ['self_preservation'],
    distractors: [
      'bias_from_incentives',
      'hierarchical_organization',
      'denial',
      'commitment_consistency_bias',
      'inertia',
      'trust',
      'sensitivity_to_fairness',
      'tendency_to_want_to_do_something_fight_flight_intervention_demonstration_of_value_etc',
      'first_conclusion_bias',
    ],
    brief: `The board's instruction was unambiguous: remove a layer of management, reduce the corporate centre by 25 percent, and report back in twelve weeks.

The design work was delegated to a committee of nine, chaired by the chief operating officer and composed of the heads of the corporate functions. Each member led a department that was in scope.

## The proposal that came back
The committee's recommendation was 180 pages and described a substantial restructuring. It moved four departments under new parent functions, renamed three, created a shared services organisation, introduced two new coordinating roles at director level, and eliminated 31 positions.

Read closely, the following was also true of it.

Every one of the nine committee members retained a role of equal or greater seniority. Two gained reporting lines. The layer of management the board had asked to be removed was, in the proposal, removed in two of eleven divisions and replaced in the other nine by a differently named layer with a similar span of control. Of the 31 eliminated positions, 19 were already vacant. Of the remaining 12, nine sat in the two departments whose heads had left the company during the twelve weeks and were represented on the committee by interim stand-ins.

The corporate centre's headcount fell by 6 percent, not 25. Its cost fell by 2 percent, because the two new director-level coordinating roles were expensive.

## What the committee believed
The most striking feature of the review that followed was that nobody had behaved cynically, and the interviews made this reasonably clear.

Each committee member had argued, sincerely and often persuasively, that their own function was the one where cuts would be most damaging. The head of risk explained the regulatory exposure. The head of technology explained the transformation programme in flight. The head of HR explained that the restructuring itself would require HR capacity. Every argument was individually reasonable, was supported by real evidence, and was made by someone with more knowledge of their own function than anyone else in the room.

The committee had no mechanism for weighing nine such arguments against each other, so in practice each was accepted, and the cuts went where no one was arguing — vacant roles and departments whose heads had departed.

## The second attempt
The board replaced the process rather than the people. The redesign was given to a three-person group: one divisional managing director whose unit was out of scope, one external adviser, and one recently retired former executive of the company. None of the three had a role in the corporate centre.

They were given the same brief, the same data, and six weeks.

Their proposal removed the management layer in nine of eleven divisions, eliminated 94 positions, and reduced corporate centre cost by 24 percent. Four of the nine original committee members were among the roles eliminated.

The chief operating officer's comment in his exit interview was that he did not believe he had protected himself, that he had genuinely thought his function was essential, and that he still half believed it.

The external adviser's note on the process made one further observation. The nine-person committee had produced a document four times longer than the three-person group's, containing far more analysis, far more supporting evidence, and far more careful reasoning. Sophistication of argument had been no defence at all — if anything it had been the mechanism, because the most knowledgeable person about any function is also the one best equipped to explain why it cannot be cut.

The board's standing instruction thereafter was brief: no restructuring design would be produced by anyone whose own role sat inside its scope.`,
    answer: {
      summary:
        'Nine people were asked to design a restructuring that would decide their own futures, and produced a plan in which every one of them survived and the cuts fell on vacant roles and absent colleagues. The review found no cynicism — each argued sincerely for their own function\'s necessity, with real evidence and genuine expertise. That is what makes the case instructive: the drive to persist operates below the level of deliberate calculation and reliably reshapes what people find convincing about their own indispensability. The same brief given to three people with nothing at stake produced a 24 percent reduction.',
      per_model: {
        self_preservation:
          'Any entity — a person, a department, an institution — tends to act to ensure its own continuation, and it does so most effectively when the drive is invisible to the actor. The controlled comparison here is unusually clean: same brief, same data, different exposure, results differing by a factor of four. The COO\'s exit remark that he still half believed his function was essential is the point exactly, because a drive that announced itself would be easy to correct for.',
      },
      common_mistake:
        'The obvious label is bad incentives — people rewarded for protecting their turf will protect it. But no incentive scheme was in play here: no bonus attached to headcount, and the committee members risked board disapproval by underdelivering. An incentive diagnosis implies you could fix it by changing the payoffs, whereas the second attempt worked by changing who was exposed to the outcome at all, and the COO\'s sincerity suggests his judgement was bent before any calculation of reward occurred.',
      transfer:
        'The same force explains agencies that never recommend their own dissolution, committees that extend their mandates, a project team that discovers more phases as the project nears completion, legacy software teams that find reasons the rewrite must be incremental, and immune responses that damage the host. The structural remedy is the one the board found: do not ask the organ to decide whether the body needs it.',
    },
  },

  {
    code: 'MM-E-026',
    title: 'The Recipe That Travelled',
    level: 'easy',
    domain: 'Franchising',
    setting: 'Restaurant expansion · 2015-2022',
    models: ['replication'],
    distractors: [
      'algorithms',
      'scale',
      'critical_mass',
      'specialization',
      'equivalence',
      'emergence',
      'irreducibility',
      'representation',
      'genre',
    ],
    brief: `Two restaurant groups set out to grow from one location to fifty over roughly the same period, and the difference between them came down to something neither would have described as strategy.

## Casa Poveda
Poveda's original restaurant in Valencia was exceptional and widely reviewed as such. The chef-owner cooked with what the market had that morning, changed the menu daily, trained his cooks by working beside them, and made every hiring decision himself. Quality control was his palate.

The expansion plan was to open in eight cities over three years, with the chef spending a fortnight in each opening, and a trusted senior cook installed as head chef at each site.

By year four there were eleven restaurants. Three were very good. Four were mediocre. Four were bad enough that the group closed them. The chef was flying 140,000 kilometres a year and had not cooked a full service in his original restaurant in eighteen months, which had itself declined. Reviews across the group ranged from two to five stars, and a customer in one city had no way of predicting which they would get.

The group stopped at eleven and later contracted to six.

## Brindle & Co
Brindle's original restaurant was, by most assessments, a fair bit less interesting than Poveda's. It was good. It was not remarkable.

What the founders spent their first two years on was not the food. It was building a version of the restaurant that could be produced again without them.

Every dish had a specification with weights rather than descriptions, a photograph of the finished plate, and a defined tolerance. Suppliers were selected for consistency rather than peak quality, and every ingredient had a named substitute pre-approved for when the first was unavailable. Staff training was a documented eleven-day programme with written assessments. The kitchen layout was fixed to the centimetre so that a cook trained in one site could work a station in any other on their first shift. Opening a site was itself a documented 94-step process with named owners and a defined sequence.

The founders described the product they were building as the restaurant-making process, and the restaurants as its output.

By year seven Brindle had 63 locations. Customer-rated consistency was the group's strongest metric. No site had closed. Neither founder had cooked a service in four years, and the seventeenth restaurant was indistinguishable from the third.

## The comparison
An industry analyst who covered both made the observation that Poveda had a better restaurant and Brindle had a better business, and that these were not the same achievement in different degrees but different achievements entirely.

Poveda's quality lived in one person and could not be transmitted faster than he could physically travel. Brindle's lived in documents, layouts, specifications, and training, all of which could be copied at negligible cost and executed by people who had never met the founders.

The analyst noted that Brindle's food would probably never be as good as Poveda's at its best, and that this had turned out not to matter, because Poveda's best was available in one room and Brindle's good was available in sixty-three.

## What Poveda did next
The chef closed five of his eleven sites and kept six, all within ninety minutes of Valencia, all of which he could reach in a day. He hired a general manager for the group and went back to cooking four services a week.

By most accounts the six restaurants are now better than the original was at its peak. He has said in interviews that he does not consider the expansion a failure so much as an experiment that returned a very clear result about what his particular product was made of, and that he wishes he had run it at three sites rather than eleven.`,
    answer: {
      summary:
        'Poveda\'s quality was embodied in one person and could only be transmitted at the speed he could travel, so the group degraded as it grew and contracted back. Brindle spent two years building something that could be produced again without its originators — specifications with weights, pre-approved substitutes, a documented training programme, a fixed layout, a 94-step opening sequence — and that copyable artefact, not the food, was the actual product. The result was sixty-three consistent locations from founders who had not cooked in four years.',
      per_model: {
        replication:
          'The model concerns whether a thing can produce further copies of itself faithfully and cheaply, which is a property of its encoding rather than of its quality. Poveda had high quality with no mechanism for faithful copying; Brindle had lower peak quality encoded in a form — documents, layouts, tolerances, training — that reproduced accurately at near-zero marginal cost. The analyst\'s closing observation captures the trade: the best available in one room loses to the good available in sixty-three.',
      },
      common_mistake:
        'This looks like a story about scale — one group grew and the other could not. But scale describes the outcome, not the mechanism, and offers no explanation for why Poveda failed at eleven sites while Brindle succeeded at sixty-three with a worse product. The distinguishing variable was whether the thing being grown was encoded in a form that could be copied faithfully without its originator, which is a question about transmissibility rather than about size.',
      transfer:
        'The same property separates a consultancy that sells partner hours from one that sells a methodology, a research finding that reproduces from one that does not, a teacher whose results end with them from one who writes a curriculum, and a codebase with documented setup from one only its author can run. Ask: if I disappeared, could this be produced again by someone who has never met me?',
    },
  },

  {
    code: 'MM-E-027',
    title: 'The Fishermen Who Set Their Own Limits',
    level: 'easy',
    domain: 'Resource management',
    setting: 'Coastal fishery · 1996-2016',
    models: ['cooperation'],
    distractors: [
      'ecosystems',
      'trust',
      'sensitivity_to_fairness',
      'mutually_assured_destruction',
      'equilibrium',
      'scarcity',
      'reciprocity',
      'interdependence',
      'feedback_loops',
    ],
    brief: `The inshore lobster grounds off the peninsula had been fished by roughly ninety boats for generations, and by 1996 the stock was in visible decline. Catch per trap had fallen by more than half in fifteen years.

## The structure of the problem
Every skipper understood the arithmetic and none of them could act on it alone.

If a skipper voluntarily set fewer traps, the lobsters he left would be taken by someone else. His restraint cost him income and produced no benefit to the stock, because the constraint was total effort across all ninety boats, not his effort. The rational individual move was to fish harder, and as the stock declined the pressure to do so increased — a skipper with a falling catch needed more traps to make the same living.

Two attempts at government-imposed quotas had failed. Enforcement across a long coastline with dozens of landing points was impractical, and compliance was low enough that skippers who did comply were straightforwardly penalised for it, which destroyed support for the rules among exactly the people who had initially favoured them.

## What the harbour associations built
Between 1996 and 2000 the seven harbour associations along the peninsula constructed an arrangement among themselves, with no statutory basis whatsoever.

Each harbour agreed a trap limit per boat and, critically, a boundary within which its members fished. The boundaries roughly matched customary fishing areas that had existed informally for a century. Members of one harbour did not fish another's ground.

Monitoring was mutual and continuous. Traps are marked with buoys bearing the owner's colours and are visible from any boat working the same water. A skipper exceeding his trap limit was seen doing so by a dozen neighbours within a day. There was no inspector, because ninety skippers in daily visual contact with each other's gear made one unnecessary.

Enforcement was social and graduated. A first excess drew a conversation. Persistent violation drew the loss of things that could not be obtained elsewhere: help when an engine failed twelve miles out, information about where the lobsters were running, crew when a hand was sick, a berth in bad weather. These were not sanctions anyone had written down, and they were more effective than fines because the offender needed the people imposing them.

The arrangement also handled its own hard cases. Two harbours disputed a boundary in 2003 and the other five arbitrated. A skipper who lost his gear in a storm was allowed temporary excess to recover his season, by agreement.

## The outcome
By 2016 catch per trap had recovered to roughly 1980 levels. Average boat income was materially higher than in 1996 on fewer traps and less fuel. The scheme had no legal force throughout and was never enforced by any authority.

A researcher who studied it noted that the arrangement worked for reasons that would have been hard to design from outside: the participants were a stable group who expected to deal with each other indefinitely, they could observe each other's behaviour cheaply, and the things they could withhold from a defector were things only they could supply.

He also noted what the arrangement did not require. It did not require the skippers to be unusually public-spirited, to like each other, or to understand the biology of the stock in any detail. Several of the most reliable participants were, by common account, difficult men who disliked most of their neighbours. What the structure asked of them was only that defection be visible and that the people who would see it had something worth keeping.

He also noted that the arrangement had no written constitution of any kind, and that every attempt he knew of to codify a similar scheme elsewhere had produced a document and no compliance.`,
    answer: {
      summary:
        'Ninety skippers, each individually better off taking more, sustained voluntary restraint for twenty years with no legal force and no inspector. The arrangement worked because of three structural conditions: a stable group expecting to deal with each other indefinitely, near-zero monitoring cost from marked gear visible to every neighbour, and the ability to withhold genuinely valuable things — help at sea, crew, information — that no outside party could supply. That combination converted a situation where defection paid into one where it did not.',
      per_model: {
        cooperation:
          'Mutual restraint can outperform individual optimisation when the conditions support it, and the case lays those conditions out explicitly: repeated interaction among a stable population, cheap observation of each other\'s behaviour, and graduated sanctions the group can actually impose. The contrast with the failed government quotas is the proof — the same rules without those conditions produced non-compliance, and compliance without them penalised the compliant.',
      },
      common_mistake:
        'The natural label is trust — a tight-knit community of people who knew each other and behaved honourably. Trust was certainly present, but it was an output of the structure rather than the explanation for it. The researcher\'s summary is careful about this: the arrangement held because monitoring was cheap and sanctions were available, not because these skippers were more trustworthy than the ones who ignored the government quota, who were in fact the same people.',
      transfer:
        'The same conditions determine whether shared infrastructure survives, whether a code review culture holds without a manager, whether an industry standard is honoured, whether shared grazing land is sustained, and whether a flatshare cleaning rota lasts. Where interaction is one-shot, behaviour is unobservable, or the group has nothing to withhold, expect defection regardless of anyone\'s character.',
    },
  },

  {
    code: 'MM-E-028',
    title: 'Eleven Approvals for a Hinge',
    level: 'easy',
    domain: 'Manufacturing',
    setting: 'Aerospace supplier · 2020',
    models: ['hierarchical_organization'],
    distractors: [
      'bottlenecks',
      'friction_and_viscosity',
      'law_of_diminishing_returns',
      'self_preservation',
      'inertia',
      'seeing_the_front',
      'efficiency',
      'trust',
      'irreducibility',
    ],
    brief: `The change was trivial. A cabin locker hinge needed its corner radius increased from 1.5 to 2.0 millimetres to stop a tooling issue that was cracking roughly one part in forty. The engineer who identified it worked out the fix in an afternoon. It required no material change, no weight change, and no effect on any interface.

It took fourteen months to approve.

## The path
The change passed through eleven approval points. The consultant brought in to map the process found that each one existed for a reason that was, on inspection, defensible.

Design engineering verified the geometry. Stress verified the load path. Materials confirmed no process change. Manufacturing engineering confirmed tooling. Quality confirmed the inspection method still applied. The configuration board recorded it. The customer's engineering liaison reviewed it, because the contract required customer visibility of all part-level changes. The airworthiness function assessed whether it was a minor or major change under the regulation. Procurement confirmed the supplier could produce it. Programme management scheduled the cut-in. Finance approved the tooling spend of 4,000 euros.

Remove any one and you could construct a plausible failure scenario. The airworthiness assessment was legally required. The customer review was contractual. The stress check had caught a genuine problem on a different change two years earlier.

## What the mapping showed
The consultant's finding was not that any approval was unnecessary. It was about how the structure itself behaved.

Of the fourteen months, roughly eleven days were spent doing work. The remaining time was queueing: each approval point had its own backlog, its own meeting cadence, and its own definition of a complete submission. Six of the eleven required a different document format, so the same information was reassembled six times.

More consequentially, the levels were serial. Each stage waited for the previous stage's formal sign-off before beginning, because accepting work that might change was how earlier reorganisations had defined rework. Eight of the eleven could have run in parallel with no loss of rigour, since they assessed independent properties. The serial arrangement was not required by anything — it was simply what a chain of levels does by default when each is accountable for its own output.

The structure also had no path for proportionality. The eleven-step route applied identically to a corner radius and to a primary structural redesign, because the process had been written around the worst case and the organisation had no mechanism for classifying a change as small. Creating one would have required agreement across all eleven functions about who could make that call, which was itself a decision with no owner.

## The change
The company kept every approval and changed only how they were arranged. Eight moved to parallel, on a single shared submission format. A proportionality classification was introduced, with the airworthiness function owning the call. A standing weekly slot replaced individual queueing.

Median change cycle time went from eleven months to nineteen days. Nothing was removed. No level lost its authority.

The consultant's report closed on the point that the company had spent years trying to solve this by asking people to be faster, and that the request had been incoherent. Nobody in the chain had been slow. Every individual approver had responded promptly to complete submissions. The fourteen months had existed in the spaces between them, which was precisely where no one's performance was measured and no one's authority reached.

## The change that was rejected
One proposal in the consultant's report was declined: reducing the eleven approvals to six by merging related checks. The engineering director's objection was that each of the eleven represented a distinct competence, and merging them would mean somebody signing for an assessment they were not qualified to make.

He was right, and the nineteen-day result was achieved without it.`,
    answer: {
      summary:
        'Eleven defensible approvals, each justified and several legally required, produced a fourteen-month cycle containing eleven days of work. The delay came from the arrangement of the levels rather than from their existence: each stage waited for the previous one\'s formal sign-off even where the checks were independent, each held its own queue and document format, and no level had authority to classify a change as small because that decision spanned all of them. Rearranging the same levels — parallel where independent, one shared submission, a named owner for proportionality — cut the cycle from eleven months to nineteen days with nothing removed.',
      per_model: {
        hierarchical_organization:
          'Systems organise into levels, each with its own scope and accountability, and that layering produces characteristic behaviour independent of whether any individual level is justified. The signatures are all present: serial dependency arising by default from each level owning its own output, information reformatted at every boundary, and decisions that span levels having no owner because no level contains them. The fix left every level intact and changed only the relations between them.',
      },
      common_mistake:
        'The obvious label is a constraint on throughput — eleven approval points as the bottleneck slowing the line. But a constraint is a single limiting step you relieve by adding capacity there, and no individual approval here was overloaded; each did its eleven days of work promptly. The cost came from the serial structure and the boundaries between levels, which is a property of the arrangement rather than of any one stage\'s capacity.',
      transfer:
        'The same structural effects appear in military command layers, university committees, clinical governance, biological regulation, and any codebase with layered abstractions where a simple change touches every layer. The diagnostic that worked here transfers directly: measure work time against total elapsed time, and ask which dependencies between levels are real and which are merely the default.',
    },
  },

  {
    code: 'MM-E-029',
    title: 'The Bonus That Emptied the Shelves',
    level: 'easy',
    domain: 'Retail management',
    setting: 'Grocery chain · 2017',
    models: ['incentives'],
    distractors: [
      'second_order_thinking',
      'feedback_loops',
      'bias_from_incentives',
      'optimization',
      'the_map_is_not_the_territory',
      'churn',
      'trade_offs',
      'equilibrium',
      'commitment_consistency_bias',
    ],
    brief: `The chain's working capital was tied up in stock and the finance director had a straightforward plan to release it. From April, store managers would receive a quarterly bonus of up to 18 percent of salary, calculated on the reduction in average inventory value held at their store against the prior year.

The measure was chosen because it was clean, could not be disputed, and came straight off a system report nobody could influence.

## The first two quarters
It worked immediately and enormously. Group inventory fell 23 percent in six months, releasing about 190 million pounds of working capital. The finance director presented the results in October and the scheme was extended to regional managers.

## What was happening in the stores
The sales director's own numbers started diverging from the plan in the same period, and it took until January to connect the two.

Store managers had done precisely what they were asked. They had reduced inventory. The methods they used had not been specified, and they had found more of them than the scheme's designers had imagined.

The simplest was to stop reordering slow-moving lines. This is defensible in principle and was what the scheme intended. In practice, managers reduced the range, and the lines they dropped were disproportionately the ones with low turnover and high margin — specialist ingredients, larger pack sizes, the items that brought in the customers who filled the largest baskets. A shopper who could no longer get one specific item began doing the whole weekly shop elsewhere.

The second was more damaging and entirely invisible to the measure. Managers reduced safety stock on fast-moving staples, because staples carry the most inventory value. Out-of-stock rates on the top 200 lines rose from 2.1 percent to 7.4 percent. Nothing in the bonus calculation registered a lost sale, because the metric counted stock held, not stock sold.

The third was pure timing. Because the measure was taken as an average over the quarter with a heavy weighting at quarter end, several managers ran deliberate stock-outs in the final fortnight, then reordered in the first week of the following quarter. The measure improved; the stores were empty in the last two weeks of every quarter, including Christmas.

## The accounting
Like-for-like sales fell 4.1 percent across the year against a market that grew 1.2 percent. The customer research team recorded a nine-point drop in the proportion of shoppers who said they could reliably find what they came for.

The estimated gross profit forgone was around 240 million pounds against 190 million pounds of working capital released, of which a substantial part reversed once the scheme was withdrawn.

The review's finding was blunt: no manager had cheated, none had misunderstood the scheme, and every one of them had been doing their job well as their job had been defined for them.

The scheme was withdrawn in March of the following year and replaced with a measure combining inventory turns with on-shelf availability, so that reducing stock at the cost of a lost sale no longer paid. Inventory rose 9 percent from its trough and settled roughly 14 percent below where it had started. The finance director's observation afterwards was that the original measure had not been wrong about what the company wanted. It had been wrong about what it would get.

## The detail that convinced the board
The finance director had, in defending the scheme, argued that store managers simply needed better guidance about which stock to reduce. The review tested this directly by examining the eleven stores that had received exactly that guidance in a pilot the previous autumn.

Their inventory reduction had been slightly smaller and their out-of-stock deterioration almost identical.`,
    answer: {
      summary:
        'Managers were paid on a single clean measure — inventory value held — and optimised it exactly as instructed, using methods the designers never considered: dropping high-margin slow movers, thinning safety stock on staples, and running deliberate quarter-end stock-outs. The measure never registered a lost sale, so none of this appeared as failure. The scheme released 190 million pounds and forgave roughly 240 million in gross profit, without a single person cheating or misunderstanding what they had been asked to do.',
      per_model: {
        incentives:
          'People respond powerfully to what they are actually rewarded for, which is rarely identical to what was intended. The case is a clean demonstration because the response was immediate, large, rational, and honest — the review explicitly found no cheating. The decisive design flaw is that the measure was one-sided: it counted the cost being reduced and was structurally blind to the value being destroyed, so every path to the bonus ran through damage the metric could not see.',
      },
      common_mistake:
        'This is easily read as a failure to think through consequences — the designers modelled the first effect and missed what came next. That is true as far as it goes, but it misses why the consequences were so large and so fast. They were not accidental side effects that emerged over time; they were the direct, deliberate, immediate actions of ninety managers being paid 18 percent of salary to produce them. Reward was the engine, not merely an overlooked factor.',
      transfer:
        'The same mechanism produces surgeons declining difficult cases under mortality scorecards, call centres closing tickets fast rather than well, sales teams discounting to hit volume targets, and bug counts that fall because bugs get reclassified. Before launching any measure, ask what the cheapest way to move it is, assume a motivated person will find it, and check whether the metric can see the damage that path causes.',
    },
  },

  {
    code: 'MM-E-030',
    title: 'The Default Nobody Changed',
    level: 'easy',
    domain: 'Behavioural policy',
    setting: 'Pension enrolment · 2012',
    models: ['tendency_to_minimize_energy_output_mental_and_physical'],
    distractors: [
      'inertia',
      'activation_energy',
      'friction_and_viscosity',
      'first_conclusion_bias',
      'social_proof_safety_in_numbers',
      'commitment_consistency_bias',
      'trust',
      'denial',
      'scarcity',
    ],
    brief: `The employer ran two subsidiaries with almost identical workforces — same sector, similar pay distributions, similar age profiles, recruited from the same regional labour market. In 2012 it operated a different pension enrolment process in each, initially for administrative reasons that had nothing to do with policy.

## The two designs
In **Subsidiary A**, new employees received a pension pack in week one. To join the scheme they completed a two-page form and returned it. The default was not enrolled.

In **Subsidiary B**, new employees were enrolled automatically at a 4 percent contribution. To leave, they completed a two-page form and returned it. The default was enrolled.

The schemes were otherwise identical: same provider, same fund choices, same employer match of 5 percent, same fees, same communications, same two-page form, same effort to act.

## The results
Participation in Subsidiary A: **38 percent**.
Participation in Subsidiary B: **91 percent**.

The employer match was worth, for a median employee, about 1,900 pounds a year. In Subsidiary A, roughly six hundred people were declining that by not returning a form.

## The explanations that were tested and failed
A survey asked employees in both subsidiaries whether saving for retirement was important. Ninety-four percent in A and ninety-three percent in B said yes. Financial literacy scores were indistinguishable. Neither group differed measurably in stated intention to save.

When A's non-participants were asked directly why they had not joined, the dominant answer was not disagreement with the scheme. The most common responses were that they had intended to and had not got round to it, that they had meant to read the pack properly first, and that they were not sure which fund to choose so had left it.

That last answer appeared repeatedly and is worth noting: the pack offered eleven fund options, and choosing required reading a comparison table. The default fund in Subsidiary B was the same balanced fund that most of A's participants eventually selected anyway.

## The follow-up
The employer ran two variants in Subsidiary A over the following year.

Raising the match from 5 percent to 7 percent — a substantial increase in the value of joining — moved participation from 38 percent to 43 percent.

Switching the default to enrolled, with no change to the match, moved participation from 38 percent to 89 percent.

The pension consultant's summary was the one the board found hardest to accept: for the great majority of these employees the decision had never been made in either direction. The amount of money at stake had almost no bearing on whether the form came back, because the form coming back was not the output of a calculation about money. It was the output of whether anything had to be done at all.

The board's difficulty with the finding was, the consultant thought, a moral one rather than an empirical one. Accepting it meant accepting that six hundred people had forgone nineteen hundred pounds a year not through poverty, ignorance, or considered preference, but because a form sat in a drawer. That is an uncomfortable thing to believe about colleagues. It is also, the follow-up experiment suggested, simply what happened.

## What the employer did
Subsidiary A was switched to automatic enrolment the following April, and the two subsidiaries were brought onto one scheme with the same default fund.

The communications budget was cut by about 70 percent, which the head of reward described as the only marketing decision of her career that improved the outcome it was meant to influence. The remaining spend went on a single annual statement showing each employee what their pot was worth, which had no measurable effect on participation and a substantial effect on contribution rates above the default.`,
    answer: {
      summary:
        'Two identical workforces, identical schemes, identical two-page forms, and a 53-point gap in participation determined entirely by which outcome required no action. The follow-up isolates the mechanism decisively: raising the match by two percentage points — a large increase in the value of acting — moved participation five points, while flipping the default moved it fifty-one. Most employees never made a decision in either direction; they simply did not expend the effort, and the effort required, not the money available, is what determined the outcome.',
      per_model: {
        tendency_to_minimize_energy_output_mental_and_physical:
          'People conserve effort, mental as much as physical, and will accept substantial costs to avoid expending it. Both kinds are visible here: the physical effort of returning a form and — probably more important — the cognitive effort of choosing among eleven funds, which several non-participants named as the thing that stalled them. The clinching evidence is that money moved behaviour barely at all while removing the need to act moved it enormously.',
      },
      common_mistake:
        'The close call is a barrier at the start — an upfront cost that must be paid before anything happens, which the eleven-fund comparison table certainly resembles. But that model predicts the barrier\'s size drives the outcome, and here the two groups faced an identical two-page form and identical fund choice, differing only in which direction required using it. When the effort is held constant and only the default changes, what is being measured is the disposition to avoid expending effort at all.',
      transfer:
        'The same tendency governs organ donation rates across opt-in and opt-out countries, privacy settings, cookie banners, subscription renewals, which configuration a team ships with, and which of eleven menu options gets ordered. The practical lever: whatever you want to happen, make it the thing that requires nobody to do anything.',
    },
  },
];
