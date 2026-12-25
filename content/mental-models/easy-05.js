/* Easy cases 031-040 — Systems Thinking.
   One model each. The brief must never name its own answer. */

module.exports = [
  {
    code: 'MM-E-031',
    title: 'The Thermostat That Fought Itself',
    level: 'easy',
    domain: 'Workforce management',
    setting: 'Contact centre staffing · 2019',
    models: ['feedback_loops'],
    distractors: [
      'equilibrium',
      'bias_from_incentives',
      'second_order_thinking',
      'bottlenecks',
      'churn',
      'critical_mass',
      'law_of_diminishing_returns',
      'optimization',
      'emergence',
    ],
    brief: `The staffing model at Wren Telecom's customer service centre was built on a sensible principle: match headcount to demand. Every month, the operations planner took the previous month's contact volume and average handle time, applied a service-level target, and set the following month's rota.

For six years it worked acceptably. Then, over fourteen months, it produced an outcome nobody had designed and nobody could stop.

## The sequence
It began with an unremarkable event. A billing system change in March generated a wave of confused customers and contact volume rose 9 percent for one month. The planner, following the model, increased April's staffing accordingly.

Then finance intervened. The cost per contact had risen — more staff, and the March spike had not repeated at the same level — so a hiring freeze was applied in May.

What happened next is where the mechanism took over.

**May:** Slightly understaffed against a still-elevated volume. Queue times rose from 40 seconds to about two minutes.

**June:** Longer queues produced a new category of contact. Customers who had waited and hung up called back — sometimes twice. Contacts rose 6 percent, entirely from repeat attempts on issues that had not been resolved. The model read this as genuine demand growth.

**July:** More staff were authorised against the higher volume, but hiring takes eleven weeks and training six more. Meanwhile queue times rose again. Agents under pressure began closing contacts faster to clear the queue, and first-contact resolution fell from 78 percent to 71 percent. Every unresolved contact generated, on average, 1.4 further contacts within a fortnight.

**September:** Volume was now 23 percent above the March baseline, of which the planner's own analysis later attributed roughly 17 points to repeat and unresolved contacts the centre had generated itself. Agent attrition, which had been running at 19 percent, reached 34 percent as the work became unpleasant. Each departure removed an experienced agent and eventually replaced them with a trainee who resolved fewer contacts on first attempt.

**December:** The centre had 31 percent more staff than in February and worse service than at any point in its history.

## The diagnosis
The consultant brought in over the winter drew the mechanism on a whiteboard as a circle rather than a line, and that was the whole of her contribution.

Queue time raised repeat contacts. Repeat contacts raised volume. Volume raised queue time. Separately, pressure lowered resolution quality, unresolved contacts raised volume, and volume raised pressure. Attrition fed both. Each additional turn of the circle made the next turn worse, and because the planning model read the centre's own output as external demand, every measurement confirmed that more staff were needed.

The centre had not been hit by rising demand. It had been manufacturing its own.

## The intervention
The fix was counterintuitive and was resisted for two months. Instead of adding staff, the centre pulled 12 percent of agents off the queue entirely and put them on a dedicated resolution team handling only the issue types with the worst first-contact resolution, with no handle-time target.

Queue times worsened for three weeks, then began falling. By month four, total contact volume had dropped 19 percent, because the circle was now turning the other way: better resolution meant fewer repeats, fewer repeats meant shorter queues, shorter queues meant less pressure, less pressure meant better resolution.

The centre ended the following year with 14 percent fewer staff than it had started with and the best service metrics it had ever recorded.

The planner's model was rebuilt to distinguish first contacts from repeat contacts, a separation that had not existed anywhere in six years of reporting and without which the centre had no way of telling demand from its own echo.`,
    answer: {
      summary:
        'The centre generated most of its own demand. Longer queues produced abandoned calls that became repeat contacts; time pressure lowered first-contact resolution, and each unresolved contact produced 1.4 more; attrition removed experienced agents and made both worse. Because the planning model read this self-generated volume as external demand, every measurement argued for adding staff, which arrived too late to break the circuit and too inexperienced to resolve anything. The fix worked by reversing the direction of the same loop rather than by adding capacity to it.',
      per_model: {
        feedback_loops:
          'An output that returns as an input creates self-reinforcing behaviour that no single step explains. The consultant\'s entire contribution was drawing a circle instead of a line — once the causal chain closes on itself, the compounding becomes visible and so does the leverage. Note that the same loop ran in both directions: it amplified the problem for fourteen months and then amplified the recovery, which is the signature of a reinforcing circuit rather than a one-way chain of consequences.',
      },
      common_mistake:
        'It is tempting to read this as second-order effects — the planner modelled the first consequence of each decision and missed what followed. That is true of any individual step, but it understates the structure. Second-order thinking traces a chain forward: A causes B causes C. Here C caused A again, and kept doing so, which is why the situation compounded over fourteen months rather than settling after one or two knock-on effects. A forward chain does not explain acceleration.',
      transfer:
        'The same circuit shape appears in a codebase where deadline pressure produces defects that consume the time needed to prevent defects, in debt where interest raises the balance that generates interest, in a struggling school that loses the teachers who would fix it, and in bank runs. The diagnostic question: does the output of this process return as one of its inputs — and if so, which direction is it currently turning?',
    },
  },

  {
    code: 'MM-E-032',
    title: 'The Discount That Changed Nothing',
    level: 'easy',
    domain: 'Pricing',
    setting: 'Ride-hailing market · 2018',
    models: ['equilibrium'],
    distractors: [
      'supply_and_demand',
      'evolution_part_two_adaptation_and_the_red_queen_effect',
      'feedback_loops',
      'monopoly_and_competition',
      'optimization',
      'trade_offs',
      'law_of_diminishing_returns',
      'bubbles',
      'creative_destruction',
    ],
    brief: `The city had two ride-hailing operators of roughly comparable size, and in April one of them launched a 20 percent fare reduction supported by a substantial marketing budget.

## Week one
It worked exactly as modelled. Rides on the discounting platform rose 34 percent. Market share moved from 48 to 61 percent. The growth team's dashboard was, for about nine days, the most-watched screen in the building.

## Week three
The competitor matched the discount. Not approximately — exactly, within 48 hours, having clearly prepared for this.

Share moved back to 50 percent within two weeks. It then moved to 49 percent, where it had been in March.

Both platforms were now carrying a 20 percent lower fare. Total rides across the city were up about 7 percent, because some people genuinely took more trips at the lower price, which was the one durable effect of the whole episode.

## What the rest of the system did
The interesting part was what happened on the other side of the market over the following three months, and neither operator had modelled it.

Drivers earned less per ride. The most mobile drivers — those with other options, typically the ones with newer vehicles and the best ratings — reduced their hours or left. Supply fell about 11 percent over the quarter.

Fewer drivers meant longer pickup waits. Average wait went from 4.1 to 6.8 minutes. Longer waits suppressed exactly the demand the lower fares had created, particularly short trips where a seven-minute wait for a six-minute journey is unattractive.

By August, total rides across the city were 2 percent above the March level rather than 7. Both operators held approximately their March share. Both were earning roughly 20 percent less per ride. Driver earnings per hour had partially recovered, because the remaining drivers were busier, which had begun pulling some supply back.

## The strategy review
The analysis presented in September made the point that the April decision had been assessed against a static picture of the market: hold everything else constant, cut price, gain share. Every element of that picture was accurate at the moment the decision was made and none of it survived contact with a system that adjusted.

The competitor adjusted in 48 hours. Drivers adjusted over weeks. Riders adjusted to wait times over months. Each adjustment moved the system back toward a configuration where the relative positions were much as before — not because anyone intended that outcome, but because every participant responded to the new conditions in ways that offset the change.

The review's recommendation was not that price moves never work. It was that the only changes which had held were the ones a competitor could not match within 48 hours, and that the company should stop evaluating moves against a frozen picture of the market and start asking what each participant does in response, and how long each takes to do it.

The one durable gain — roughly 2 percent more total rides in the city — had been bought at a permanent 20 percent reduction in fare, and had been shared equally with the competitor.

The head of growth, who had proposed the April cut, made the fairest summary of it at the review. She had not been wrong that lower fares would attract riders, because they did. She had been wrong to treat the other participants in the market as scenery rather than as players who would each move in response, on their own schedule, until the arrangement settled somewhere very close to where it had started.

Both operators held the lower fare for two years. Neither could raise it first.`,
    answer: {
      summary:
        'Every participant adjusted to the price cut, and the adjustments collectively restored something close to the prior configuration: the competitor matched within 48 hours, drivers withdrew supply over weeks, and riders responded to longer waits over months. Share returned to 49 percent, total rides settled 2 percent up rather than 7, and both operators earned 20 percent less per ride. The April decision had been evaluated against a static picture that was accurate only at the instant it was made.',
      per_model: {
        equilibrium:
          'A system of adjusting participants tends toward a balance point, and disturbing one variable sets off compensating responses elsewhere that pull back toward balance. The case shows the characteristic feature that makes this hard to see in advance: the adjustments ran on completely different timescales — 48 hours for the competitor, weeks for drivers, months for riders — so the move looked like a durable win for most of a quarter before the slower responses arrived.',
      },
      common_mistake:
        'The obvious label is supply and demand, and the case is full of both. But that model describes how price and quantity relate in a market; it does not by itself predict that a deliberate price move gets fully offset and the system returns to its starting configuration. What is doing the explanatory work here is the tendency of the whole arrangement — two competitors, drivers, riders — to settle back toward balance after a disturbance, which is a property of the system rather than of the price mechanism.',
      transfer:
        'The same restoring behaviour appears when a lane is added to a congested motorway and traffic expands to fill it, when a safety feature encourages riskier behaviour, when a tax change is absorbed by offsetting adjustments, and when one team\'s productivity gain is consumed by neighbouring teams sending more work. Before acting, ask who adjusts in response, in which direction, and how fast.',
    },
  },

  {
    code: 'MM-E-033',
    title: 'The Machine They Kept Buying',
    level: 'easy',
    domain: 'Manufacturing',
    setting: 'Injection moulding · 2016',
    models: ['bottlenecks'],
    distractors: [
      'leverage',
      'scale',
      'efficiency',
      'optimization',
      'law_of_diminishing_returns',
      'hierarchical_organization',
      'global_and_local_maxima',
      'feedback_loops',
      'critical_mass',
    ],
    brief: `Halvard Plastics had spent four years and roughly 6 million euros trying to raise output, and output had risen 3 percent.

## The pattern of investment
The plant ran a five-stage process: material drying, moulding, cooling and de-gating, finishing, and packing.

Each year the capital request came from whichever department could build the strongest case, and each year the case was well made. Moulding got two additional presses in 2013 because press utilisation was 94 percent and the team could show queues. Finishing got an automated trim cell in 2014 because manual trimming was labour-intensive and the payback model was strong. Packing got a new line in 2015 because packing had the oldest equipment in the plant. Drying capacity was doubled in 2016.

Every one of these investments delivered what it promised. Moulding capacity rose. Trimming labour fell 40 percent. Packing throughput doubled. Drying was no longer a concern.

Plant output rose 3 percent across the four years.

## What the new operations manager did
He spent a fortnight doing something the plant had never systematically done: he measured the actual throughput rate of each stage in parts per hour, under real conditions, with real changeovers and real downtime, rather than nameplate capacity.

Drying: 4,100 parts/hour. Moulding: 3,800. **Cooling and de-gating: 1,950.** Finishing: 3,400. Packing: 5,200.

The plant's output was 1,950 parts per hour, because that is what the cooling and de-gating stage could pass, and nothing downstream could process parts that had not arrived.

Cooling had never received a capital request. It had no queue visible to anyone, because a stage that limits the line is never starved — work piles up in front of it, which everyone read as evidence that the stages before it were working hard. It had no labour intensity, because it was mostly a fixed cycle time on a conveyor. It had no obvious inefficiency. It was simply, quietly, the slowest thing in the building, and it had been slowest the entire four years.

Meanwhile the two presses bought in 2013 ran at reduced duty because running them fully would have piled more parts in front of cooling. The automated trim cell sat idle roughly 40 percent of the time. The packing line, capable of 5,200, handled 1,950.

## The correction
The fix cost 280,000 euros: an extended cooling conveyor and a redesigned de-gating station that handled two parts per cycle instead of one.

Cooling went to 3,500 parts per hour. Plant output went from 1,950 to 3,400 — a 74 percent increase — at which point moulding became the limiting stage at 3,800 under real conditions, and the next investment was obvious for the first time in the plant's history.

The operations manager's note to the board observed that the plant had spent 6 million euros adding capacity to stages that already had more than they could use, and that every one of those decisions had been justified by a local measurement that was accurate and irrelevant.

The plant had also, for four years, been running a weekly meeting in which each department reported its own utilisation figures. Every one of those figures had been accurate. Moulding really was at 94 percent, and finishing really had cut labour by 40 percent, and packing really had doubled. A department measured against its own capacity has no way of discovering that its capacity was never the thing limiting the plant, which is why the reporting system had reinforced the error rather than revealing it.

The weekly reporting format was replaced with a single line: plant output, and the name of the stage that had limited it that week.`,
    answer: {
      summary:
        'The plant\'s output was set entirely by its slowest stage — cooling at 1,950 parts per hour — so 6 million euros spent improving other stages bought almost nothing, because those stages already had more capacity than the line could feed them. Cooling attracted no investment precisely because it was limiting: work piled up in front of it, which read as evidence that upstream was performing, and it was never starved so it never looked short of capacity. Fixing it for 280,000 euros raised output 74 percent, at which point the limit moved elsewhere.',
      per_model: {
        bottlenecks:
          'Throughput of a sequential system equals the throughput of its narrowest point, and improvements anywhere else yield nothing until that point is relieved. The case includes the crucial follow-on that the model predicts: once cooling was fixed the constraint relocated to moulding. The limit always exists somewhere, so the work is continuous identification rather than a one-time fix — and the reason it hid for four years is that a limiting stage is the one place that never appears starved.',
      },
      common_mistake:
        'This looks like a high-leverage intervention: 280,000 euros producing a 74 percent gain against 6 million producing 3 percent. The ratio is real, but leverage describes a point where small force yields large effect for reasons that may vary. Here the reason is specific and structural — cooling governed the flow rate of a sequential line, so every other improvement was necessarily inert until it moved. That specificity is what makes the diagnosis reproducible: measure each stage\'s real rate and find the smallest.',
      transfer:
        'The same arithmetic governs a hiring pipeline where interview capacity caps offers regardless of applicant volume, a deployment process gated by one manual approval, a hospital discharge rate limited by pharmacy, and a build limited by one slow test suite. The method never changes: measure actual throughput per stage under real conditions, improve only the smallest, then re-measure, because it will have moved.',
    },
  },

  {
    code: 'MM-E-034',
    title: 'What Worked for Forty Restaurants',
    level: 'easy',
    domain: 'Operations',
    setting: 'Restaurant group · 2021',
    models: ['scale'],
    distractors: [
      'replication',
      'critical_mass',
      'law_of_diminishing_returns',
      'emergence',
      'hierarchical_organization',
      'efficiency',
      'bottlenecks',
      'irreducibility',
      'specialization',
    ],
    brief: `The group's central kitchen model had been the foundation of its success. One production facility prepared sauces, stocks, and prepped components, and distributed them nightly to restaurants within a two-hour drive. It guaranteed consistency, removed skilled prep labour from each site, and cut food cost by about four points.

It worked beautifully at 40 restaurants. The board approved the same model for the expansion to 200.

## Where it stopped working
The problems did not appear gradually. Several appeared suddenly, at thresholds nobody had identified in advance.

**The distribution radius.** At 40 sites within two hours of one facility, nightly delivery worked. At 200 sites the geography no longer fit inside one radius, so the group built three more facilities. Each needed its own head of production, its own quality system, and its own supplier relationships — and consistency between the four facilities immediately became a problem that had not existed when there was one. The thing the model existed to guarantee was the first thing it lost.

**The vehicle arithmetic.** A nightly delivery run serving 40 sites was 11 vehicles. Serving 200 was not 55 vehicles, because route density changed the calculation in both directions: denser urban clusters improved efficiency, but the outlying sites that made the network reach its footprint required dedicated runs for two or three restaurants. Cost per delivered kilogram rose 31 percent.

**The failure mode changed character.** With one facility serving 40 sites, a production failure was a bad night. The group had lived through three and absorbed them. With one facility serving 60 sites in a denser network, a failure in 2021 closed 60 restaurants for a day, which was a different kind of event entirely: it made the national press, and it triggered a review by two large landlords about covenant compliance.

**Coordination stopped being free.** At 40 sites the production director knew every restaurant manager and could resolve a problem by phone. At 200 this was impossible, so a regional layer was created, then a standards function to keep the regions aligned, then a weekly cross-regional forum. None of these roles existed in the 40-site business and together they cost more than the food-cost saving the model had been built to capture.

## The review
The chief operating officer's paper to the board made a point she had not expected to be making. The central kitchen model had not been a mistake at 40 sites — it had been the right model, and the numbers proving it were sound.

What the board had done was assume that a model which worked at 40 would work at 200 with five times the resources. The paper's central argument was that the model's properties were not constant across size: at 40 it produced consistency, and at 200 the same structure produced four inconsistent facilities. At 40 a failure was survivable, and at 60 it was a national news event. Quantities that had been negligible — coordination, route density, concentration risk — became the dominant terms.

The group moved to a hybrid: two large facilities for shelf-stable components where consistency mattered most and concentration risk was low, and restored on-site preparation for fresh items. Food cost rose about a point. Everything else improved.

## The question the board added
Every subsequent expansion paper had to carry a section identifying which relationships in the existing model were assumed to hold at the proposed size, and what evidence supported each assumption.

The first paper written under the new requirement was for a loyalty programme. Its author found that the economics depended on a redemption rate observed across 40 sites in one city, and that nothing in the data said whether that rate was a property of the programme or a property of that city.`,
    answer: {
      summary:
        'A model that was correct at 40 restaurants produced different and worse properties at 200, not because it was executed badly but because the relationships governing it did not hold constant across size. Distribution no longer fitted one radius so consistency — the model\'s entire purpose — fragmented across four facilities; vehicle cost per kilogram rose 31 percent rather than staying flat; a production failure changed from a bad night into a national news event; and coordination costs that had been free at 40 exceeded the saving the model existed to capture.',
      per_model: {
        scale:
          'How a system behaves depends on its size, and properties do not carry over when size changes by an order of magnitude — some quantities grow faster than others, and terms that were negligible become dominant. The case shows each variety: a geometric constraint that broke at a threshold, a cost that grew superlinearly, a risk whose character changed rather than its magnitude, and a coordination cost that was zero at 40 and decisive at 200.',
      },
      common_mistake:
        'The natural label is faithful copying — the group tried to reproduce its model and failed to reproduce it well. But the group did reproduce it faithfully; the four facilities ran the same processes the original had. That is exactly the problem. The model was copied correctly and still produced different outcomes, because what changed was not fidelity but the size of the system the model was operating in.',
      transfer:
        'The same discontinuities appear when a team of 8 becomes 80 and informal coordination collapses, when a query that is fast at a million rows fails at a billion, when a city doubles and its water system needs a different architecture rather than more pipes, and when an animal cannot simply be made larger because strength scales with area and mass with volume. The question before any expansion: which relationships in this model are assumed constant, and which of them actually are?',
    },
  },

  {
    code: 'MM-E-035',
    title: 'The Bridge Built for Twice the Load',
    level: 'easy',
    domain: 'Engineering',
    setting: 'Civil infrastructure · 2003-2019',
    models: ['margin_of_safety'],
    distractors: [
      'probabilistic_thinking',
      'thermodynamics',
      'trade_offs',
      'efficiency',
      'optimization',
      'randomness',
      'failure_to_account_for_base_rates',
      'second_order_thinking',
      'irreducibility',
    ],
    brief: `Two road bridges of similar span were built in the same region four years apart, by two different authorities with different design philosophies. Their divergent histories over the following sixteen years make an unusually direct comparison.

## The optimised bridge
The 2003 structure was designed to the letter of the code. The code specified a load factor, a set of design vehicles, a fatigue life, and environmental assumptions for a temperate coastal climate. The design team's brief was to meet the code at lowest capital cost, which they did with some elegance, coming in 11 percent under the regional benchmark cost per square metre.

The structure was not under-designed. Everything about it complied. It had been optimised so that its capacity sat close to the code's requirement, on the reasonable view that capacity beyond the requirement was money spent on nothing.

## The conservative bridge
The 2007 structure was designed by an engineer who added capacity beyond the code in three specific places: deck reinforcement roughly 40 percent above requirement, bearings rated for a substantially wider temperature range than the regional climate data suggested, and a drainage system sized for a rainfall intensity well above the design storm.

It cost 19 percent more per square metre. The business case for the extra was weak on paper and was approved largely because the engineer was senior and insisted.

## What the sixteen years brought
Three things happened that neither design had anticipated, because nobody had.

**Freight loading changed.** A regional logistics hub opened in 2011 and heavy goods traffic on both routes roughly tripled, with a shift toward six-axle vehicles at the upper end of legal weight. The 2003 bridge went onto a weight restriction in 2014 and required a 4.1 million euro strengthening programme in 2016, with eleven months of lane closures. The 2007 bridge absorbed the change with no intervention.

**The climate assumptions moved.** Two storm events in 2015 and 2018 exceeded the design storm the 2003 drainage was sized for. Water backed up onto the deck, accelerating corrosion at joints. The 2007 drainage handled both without incident.

**A construction defect surfaced.** In 2012 an inspection found that a run of deck reinforcement on the 2007 bridge had been installed with insufficient cover — a genuine error made during construction, reducing effective capacity by an estimated 15 percent. On the 2007 bridge this consumed part of the extra and the structure remained above code. Had the identical error occurred on the 2003 bridge, it would have put the structure below its required capacity, and the remediation would have been immediate and expensive.

## The accounting
Over sixteen years the 2003 bridge cost, in present-value terms, roughly 3.2 million euros more than it saved, before counting eleven months of disruption to a route carrying 22,000 vehicles a day.

The regional authority's review drew the conclusion carefully. The 2003 design had not been negligent and had not miscalculated anything. It had been correct about every input it was given. Its vulnerability was that it had no capacity for those inputs being wrong — and over sixteen years, three of them were, in ways nobody could have specified in advance.

## The disagreement that was never settled
The 2003 designers, asked to comment on the review, made an argument the authority recorded without endorsing. Had the region built twenty bridges to the 2007 standard, they said, the extra capital across all twenty would have exceeded the cost of strengthening the two or three that eventually needed it.

The authority's engineer accepted the arithmetic and rejected the conclusion, on the grounds that it assumed you could identify in advance which two or three — and that the whole difficulty is that you cannot.`,
    answer: {
      summary:
        'The optimised bridge was correct about every input it was given and had no capacity for those inputs being wrong. Three of them were, in ways nobody could have forecast: freight loading tripled, storms exceeded the design event, and a construction defect cut capacity 15 percent. The conservative bridge absorbed all three without intervention. The extra 19 percent of capital was not a bet on any specific forecast; it was capacity for being wrong in an unspecified way, which is why the defect discovered in 2012 was survivable on one structure and would have been critical on the other.',
      per_model: {
        margin_of_safety:
          'The model is building in capacity beyond the expected requirement, precisely because expectations about load, conditions, and one\'s own execution are all fallible. The case isolates what the margin actually bought: not protection against a predicted event, since none of the three were predicted, but tolerance for the inputs themselves being wrong. The construction defect is the cleanest illustration — the margin absorbed an error in the builder\'s own work, which no amount of better forecasting could have covered.',
      },
      common_mistake:
        'It is tempting to read this as good probabilistic reasoning — the 2007 engineer correctly judged tail risks that the 2003 team underweighted. But there is no evidence she forecast a logistics hub, changing storm intensity, or a rebar error, and the case is explicit that nobody anticipated them. A probability diagnosis implies the fix is better forecasting, whereas what worked was capacity that did not depend on forecasting anything correctly.',
      transfer:
        'The same principle governs keeping six months of runway rather than two, sizing a database for more than peak, not borrowing to your maximum affordability, leaving slack in a schedule with no named risk attached to it, and buying an asset well below your estimate of its worth. The question is never only "what do I expect?" but "how wrong can I be and still be fine?"',
    },
  },

  {
    code: 'MM-E-036',
    title: 'The Leaking Bucket',
    level: 'easy',
    domain: 'Subscription business',
    setting: 'Software company · 2020',
    models: ['churn'],
    distractors: [
      'feedback_loops',
      'critical_mass',
      'equilibrium',
      'law_of_diminishing_returns',
      'bottlenecks',
      'scale',
      'efficiency',
      'evolution_part_two_adaptation_and_the_red_queen_effect',
      'bubbles',
    ],
    brief: `The board deck opened with the number the company had led with for three years: new customers acquired. It had grown every quarter — 340, then 410, then 520, then 610.

Total customers over the same period: 2,900, then 3,050, then 3,160, then 3,190.

## The arithmetic nobody had put on a slide
The new CFO built the table in her first fortnight and it took four lines.

At a monthly loss rate of 5.8 percent, the company was losing about 185 customers a month out of 3,190, or 555 a quarter. It was acquiring 610. Net growth: 55 a quarter, on a sales and marketing spend that had tripled.

She then ran the projection forward. Holding the loss rate constant, the company's maximum sustainable size was the point at which losses equalled acquisitions. At 610 new customers a quarter and 5.8 percent monthly loss, that ceiling sat at roughly 3,500 customers. The company was already at 91 percent of a ceiling nobody had calculated, and every additional euro of sales spend was working against an outflow that scaled with the size of the base.

The implication that landed hardest: to reach 6,000 customers by the current route, the company would need to acquire roughly 1,150 per quarter indefinitely, because the bigger the base, the more it loses each month.

## What was actually leaving
The loss was not uniform, and disaggregating it changed the conversation.

Customers who had been through onboarding with a named specialist left at 2.1 percent a month. Self-serve customers left at 9.4 percent. Onboarding capacity had been capped for two years because it was a cost centre and headcount was scrutinised.

Customers who had connected at least two integrations left at 1.8 percent. Those with none left at 11 percent. Nearly half the base had none.

Customers on annual contracts left at 1.1 percent. Monthly, at 7.9 percent. Sales compensation paid identically on both, so representatives sold whichever closed faster.

## The reallocation
The company cut acquisition spend by 30 percent and moved it into three things: onboarding capacity sufficient to cover every new customer, an integration setup service delivered in the first fortnight, and a sales compensation change paying 1.4 times on annual contracts.

New customer acquisition fell to 430 a quarter, and the growth team was, for two quarters, extremely unhappy about it.

The monthly loss rate fell to 2.4 percent. At 430 acquisitions a quarter and 2.4 percent monthly, the sustainable ceiling moved from roughly 3,500 to roughly 6,000. Total customers reached 4,400 within eighteen months on lower total spend, having barely moved in the preceding three years on triple the spend.

The CFO's line in the board paper was that the company had spent three years measuring how fast it was pouring and never once measuring the hole.

The change was not popular while it was happening. The growth team's quarterly numbers went backwards for two consecutive reporting periods, and two of its senior people left. The CFO's view, expressed privately at the time, was that the company had built three years of culture around a number that could rise indefinitely while the business stood still, and that no amount of explanation would make the first two quarters of the correction feel like progress to the people whose work was being measured by it.

## The number that replaced it
The board deck now opened with a different figure: net customer additions, alongside the monthly departure rate by cohort and the implied ceiling at current rates.

The CFO's argument for putting the ceiling on the slide was that it was the only number on the page that could not be improved by working harder at the thing the company was already doing.`,
    answer: {
      summary:
        'Acquisition had grown every quarter while total customers barely moved, because the rate of loss scaled with the size of the base: at 5.8 percent monthly, 3,190 customers lose 555 a quarter against 610 acquired. That arithmetic imposes a hard ceiling — around 3,500 — that no amount of acquisition spend can pass, and the company was already at 91 percent of it. Reducing the loss rate to 2.4 percent moved the ceiling to roughly 6,000 and produced more growth on 30 percent less acquisition spend.',
      per_model: {
        churn:
          'The rate at which members of a population leave determines both the effort required to stay level and the maximum size reachable at any given intake. The decisive feature is that the outflow is proportional to the base, so it grows as you succeed — which is why acquisition spend delivered less each quarter and why the ceiling existed at all. Disaggregating the rate by cohort is what made it actionable: the average of 5.8 percent concealed populations leaving at 1.1 and at 11.',
      },
      common_mistake:
        'This looks like a balance point — inflow and outflow converging on a stable population, which is a fair description of the ceiling at 3,500. But calling it equilibrium describes the resting state without explaining what sets it, and offers no guidance on where to intervene. The operative variable is the departure rate, which is why halving it moved the ceiling from 3,500 to 6,000 while the balance-point framing would only note that a new balance was reached.',
      transfer:
        'The same arithmetic governs staff attrition against recruitment, a fitness programme against dropout, a newsletter against unsubscribes, a language you forget faster than you learn, and a sales pipeline with leaking stages. Whenever growth stalls despite rising input, measure the outflow rate first, then disaggregate it — the average almost always hides populations behaving completely differently.',
    },
  },

  {
    code: 'MM-E-037',
    title: 'The Rule That Replaced a Committee',
    level: 'easy',
    domain: 'Credit',
    setting: 'Microfinance lending · 2014',
    models: ['algorithms'],
    distractors: [
      'representativeness_heuristic',
      'sampling',
      'probabilistic_thinking',
      'failure_to_account_for_base_rates',
      'replication',
      'efficiency',
      'equivalence',
      'optimization',
      'first_conclusion_bias',
    ],
    brief: `The lender made small working-capital loans to market traders, typically 200 to 2,000 dollars over six to twelve months. Each application went to a branch credit committee: three staff, a thirty-minute discussion, a vote.

The committees were staffed by experienced people who knew the markets they lent into. They were also slow — a decision took nine days on average — and inconsistent in ways that were hard to defend.

## The inconsistency study
The head of risk ran an exercise in which the same 60 applications, with identifying details changed, were sent to four different branch committees.

The four committees agreed on 31 of 60. On the remaining 29 they split, sometimes three to one. Twelve applications were approved by two committees and declined by two.

Worse, the pattern in the disagreements was legible. Approval rates were measurably higher for applications discussed before lunch than after. They were higher when the applicant's trade matched a trade a committee member had personal experience of. They fell for every application following a decline, as though the committee were managing a quota nobody had set.

None of these were things any committee member would have endorsed as a lending criterion.

## The replacement
The risk team built a decision procedure from the lender's own history: 41,000 loans with known outcomes. It used six inputs — months trading, stall location category, existing loan performance, a cash-flow ratio from the application, whether the applicant held a market association membership, and prior borrowing history with the lender. The procedure was a set of weights and a cutoff. It fitted on one page and a branch officer could compute it by hand in four minutes.

It was not sophisticated. The head of risk was explicit that a committee with a full afternoon and a site visit would out-predict it on any individual case where the committee happened to know something the six inputs did not capture.

## What happened
Default rates fell from 7.4 percent to 5.1 percent. Decision time went from nine days to under one. Approval rates rose slightly, because the procedure approved a category of applicant — young traders with short histories but strong cash-flow ratios — that committees had been reflexively declining.

The reason it won was not that it was cleverer. It was that it applied the same weights to the same inputs every time, in the afternoon as in the morning, for a trade the officer knew and one they did not, after a decline as after an approval. Its judgement on any single case was mediocre and its judgement across 41,000 cases was better, because it did not vary.

## The part that was kept
The lender retained an override: an officer could escalate any application to a committee with a written reason. Overrides ran at about 6 percent.

Tracked over two years, overrides that reversed a decline performed slightly worse than the procedure's decisions. Overrides that reversed an approval performed slightly better. The lender kept the override for the second kind and required a second signature for the first.

The most instructive detail, the head of risk thought, was the category of applicant the committees had been declining: young traders with short histories but strong cash-flow ratios. No committee member had a rule against them. Each had simply felt, case by case, that the file was thin — and because the feeling arrived independently in every branch, the pattern had been invisible to everyone and had cost the lender several thousand good loans a year for a decade.

Branch officers also became measurably better, over two years, at judging which cases were worth escalating — having by then seen the procedure's reasoning applied several hundred times.`,
    answer: {
      summary:
        'A one-page procedure of six weighted inputs and a cutoff outperformed experienced committees, cutting defaults from 7.4 to 5.1 percent and decisions from nine days to one — not by being cleverer on any individual case, where a committee with local knowledge was better, but by applying identical rules to identical inputs every time. The inconsistency study is the evidence: four committees agreed on 31 of 60 cases, and their disagreements tracked time of day, personal familiarity with a trade, and what they had decided immediately before.',
      per_model: {
        algorithms:
          'A defined, repeatable procedure applied consistently to inputs produces outcomes that human judgement struggles to match at volume, because the procedure\'s central virtue is invariance rather than insight. The case is careful about where the advantage lies: the head of risk concedes the committee wins on individual cases with extra information, and the procedure still wins across 41,000, because it does not drift with lunch, familiarity, or the previous decision.',
      },
      common_mistake:
        'The tempting reading is that committees relied on resemblance — judging applicants by how closely they matched a mental picture of a good borrower, which the familiarity effect certainly suggests. But that would not explain time-of-day effects or the sequence dependence after a decline, and it predicts a consistent bias rather than the scattered disagreement actually observed. What the procedure fixed was variance across decisions, not a systematic distortion within them.',
      transfer:
        'The same advantage shows up in clinical checklists that beat unaided judgement, structured interviews that outperform unstructured ones, pre-committed investment rules that beat discretionary timing, and standardised handovers in hospitals. The signature that a defined procedure will help: experts who disagree with each other, and with themselves on different days, about the same case.',
    },
  },

  {
    code: 'MM-E-038',
    title: 'Nothing, Nothing, Then Everything',
    level: 'easy',
    domain: 'Platform business',
    setting: 'Marketplace launch · 2017-2019',
    models: ['critical_mass'],
    distractors: [
      'feedback_loops',
      'emergence',
      'social_proof_safety_in_numbers',
      'activation_energy',
      'scale',
      'bubbles',
      'churn',
      'niches',
      'cooperation',
    ],
    brief: `The marketplace connected independent equipment-hire businesses with contractors who needed short-term plant. The team launched in six cities simultaneously in early 2017 with identical budgets, identical product, and identical launch playbooks.

## Twenty months of almost nothing
By late 2018 the results across the six cities were dismal and, importantly, dismal in roughly the same way. Transactions per month ranged from 40 to 90. The unit economics did not work at those volumes. The board had scheduled a decision meeting for January 2019, and the expected outcome was closure.

The team had spent twenty months in what they called the grinding phase. A contractor opening the app in any of the six cities would typically find four or five pieces of equipment within a useful radius, often none of the specific item wanted, and would go back to phoning the two hire firms they already knew. A hire firm listing equipment would get an enquiry every few weeks, which did not justify keeping listings current, so listings went stale, which made the app worse for contractors.

Every one of the six cities sat in that state. The team tried price incentives, supply subsidies, direct sales to hire firms, and contractor discounts. Each intervention produced a small bump that decayed within weeks.

## What happened in Manchester
In November 2018, Manchester crossed something.

There was no single cause anyone could isolate afterwards. A mid-sized hire firm with 140 items joined in September. A large contractor put three sites onto the platform in October. Two competing hire firms joined in the same fortnight, apparently in response to the first.

By December, Manchester had roughly 400 listed items within the city. At that density, a contractor searching for a specific item found it most of the time. Finding it most of the time meant contractors checked the app first rather than last. Contractors checking first meant enquiry volume per listing rose sharply. Rising enquiries meant hire firms kept listings current and added stock. Adding stock raised density further.

Manchester went from 70 transactions in October to 340 in January, 900 in March, and 2,100 in June, on *less* marketing spend than the preceding year, because the thing driving growth was no longer marketing.

## What the team learned from it
The board meeting was cancelled. The team's post-hoc analysis identified a threshold at roughly 250 to 300 listed items within a city, below which the platform decayed and above which it sustained itself. Nothing about the product changed at that point. What changed was that the density became sufficient for a search to usually succeed, and a platform where search usually succeeds behaves completely differently from one where it usually fails.

The strategy for the remaining five cities was rewritten. Instead of spreading budget evenly, the team concentrated everything on one city at a time, buying supply density aggressively — including paying hire firms to list — with the explicit goal of getting past 300 items as fast as possible and then stopping.

Leeds crossed in fourteen weeks. Birmingham in eleven. The two smallest cities were closed, on the analysis that their total addressable supply could not reach the threshold at any spend.

## The cost of the twenty months
The team's own assessment afterwards was that the six-city launch had been close to the worst possible allocation of the same money. Six cities each spent twenty months below the threshold, decaying, when a single city funded at six times the rate would have crossed inside the first year.

The reason they had done it was ordinary and would be hard to avoid again: launching in six cities looked like ambition to the board, and launching in one looked like caution.`,
    answer: {
      summary:
        'The platform had a threshold at roughly 250 to 300 listed items per city. Below it, searches usually failed, contractors did not return, enquiry volume did not justify maintaining listings, and the whole thing decayed regardless of marketing. Above it, searches usually succeeded and the platform sustained and accelerated itself on less spend. Nothing about the product changed at the crossing point — twenty months of flat results in six cities, then a self-sustaining reaction in one — and the revised strategy followed directly: concentrate everything on one city, cross the threshold, stop, move on.',
      per_model: {
        critical_mass:
          'Some systems do nothing until a quantity passes a threshold, then behave in a fundamentally different and self-sustaining way. The case shows both the flatness before — twenty months of interventions that decayed within weeks — and the qualitative change after, with growth continuing on reduced spend. The strategic implication is the distinctive one: spreading resources evenly across six cities guaranteed that none of them crossed, which is worse than concentrating on one.',
      },
      common_mistake:
        'A reinforcing circuit is clearly present — more listings, better search, more contractors, more listings — and that loop is real. But a loop alone predicts gradual compounding from any starting point, and the six cities showed twenty months of no compounding whatsoever despite the same loop being available. What explains the data is a threshold below which the loop runs in reverse and above which it runs forward, and it is the threshold, not the loop, that dictated concentrating spend on one city.',
      transfer:
        'The same threshold behaviour governs vaccination coverage and herd immunity, a social network that is useless until your friends are on it, a language that survives only above a speaker count, a strike that fails below a participation rate, and a standard that becomes inevitable past a certain adoption. The strategic question is always: what is the threshold, and is our resource enough to cross it somewhere if we stop spreading it?',
    },
  },

  {
    code: 'MM-E-039',
    title: 'Nobody Designed the Traffic Jam',
    level: 'easy',
    domain: 'Urban systems',
    setting: 'Traffic modelling · 2018',
    models: ['emergence'],
    distractors: [
      'feedback_loops',
      'critical_mass',
      'equilibrium',
      'irreducibility',
      'hierarchical_organization',
      'randomness',
      'bottlenecks',
      'scale',
      'second_order_thinking',
    ],
    brief: `The transport authority had a recurring congestion problem on a twelve-kilometre stretch of motorway, and after four years of investigation it had no cause.

## What was ruled out
The jams formed on weekday mornings between roughly 7.40 and 9.10, at a location that moved — sometimes at kilometre 4, sometimes at kilometre 7 — and they dissolved on their own.

There was no junction at the recurring locations. No accident. No roadworks. No lane reduction. No gradient of any significance. Sensor data showed no vehicle stopping or braking hard before the jam formed. Total traffic volume on jam days was, on average, within 2 percent of volume on free-flowing days.

The authority had replaced three sensor arrays, suspecting instrumentation error, and inspected the carriageway for surface defects. Nothing.

## The simulation
A research group modelled the stretch with individual vehicles rather than aggregate flow. Each simulated driver followed three simple rules: maintain a target speed, keep a following distance proportional to speed, and brake if the gap closes.

No driver in the model was aggressive, distracted, or erratic. No obstacle was placed on the road. The rules were identical for every vehicle.

Below about 1,650 vehicles per lane per hour, the simulated traffic flowed freely and indefinitely.

Above that density, something appeared. A single driver making a small speed adjustment — a 3 km/h reduction, well within normal behaviour — caused the driver behind to brake slightly harder, because reaction time means the correction is always slightly late and therefore slightly larger. That driver's correction was larger again, and by six or seven vehicles back the amplification produced a full stop. The stopped cluster then propagated backwards along the carriageway at a consistent 15 to 20 kilometres per hour, while the vehicles inside it accelerated away at the front.

The jam was a wave travelling backwards through traffic moving forwards. It had no location in the sense the authority had been looking for, which is why no cause was ever found at any location. It was not caused by any vehicle, any driver, or any feature of the road. It was a property of a large number of vehicles interacting under simple rules above a density threshold.

## The response
Nothing at any specific point on the carriageway could fix something that existed at no specific point. What the authority installed instead was variable speed limits across the whole stretch, dropping to 80 km/h as density approached the threshold.

The counterintuitive result, which took considerable public explanation, was that limiting everyone to 80 got everyone through faster. A lower uniform speed increased following distances relative to reaction time and damped the amplification before it could build. Journey times across the stretch fell 14 percent. The jams largely stopped forming.

The engineer who led the work made the point that four years had been spent looking for a cause inside the system, when the behaviour was not inside any part of it. No single car contains a traffic jam.

The authority's four years had not been wasted in the sense of being careless. The investigation had been thorough and every technique it applied was appropriate to the kind of problem it assumed it had. Replacing sensors, inspecting the surface, and checking for junctions are the right moves when something is wrong at a place. They are guaranteed to fail when the thing you are chasing does not have a place, and nothing in the data announced which sort of problem this was.

The variable limits were unpopular for roughly two years, on the widely expressed grounds that slowing people down could not possibly speed them up, and then stopped being remarked upon.`,
    answer: {
      summary:
        'The jams had no cause at any location because they were not produced by any component. Above a density threshold, ordinary vehicles following ordinary rules amplified small speed corrections through reaction-time lag until a stop propagated backwards as a wave — a phenomenon belonging to the interacting collection rather than to any driver, vehicle, or stretch of road. Four years of searching for a local cause failed because there was none, and the fix that worked operated on the whole system at once by damping the amplification.',
      per_model: {
        emergence:
          'Properties can arise from the interaction of many components that none of the components possesses and that cannot be found by examining them. The engineer\'s closing line states it exactly: no single car contains a traffic jam. The case also shows the practical consequence — component-level investigation is guaranteed to fail, and intervention has to operate on the conditions of interaction, which is why a uniform speed limit worked where inspecting kilometre 4 could not.',
      },
      common_mistake:
        'The amplification is clearly a reinforcing circuit — each driver\'s correction enlarging the next — and that mechanism is correctly identified. But a circuit explains how the wave builds once started, not why four years of looking for a cause found nothing. The distinctive fact here is that the jam existed at the level of the collection and nowhere in any part, which is what made it invisible to every component-level investigation the authority ran.',
      transfer:
        'The same phenomenon covers market crashes with no triggering news, flocking behaviour with no leader, consciousness arising from neurons, culture arising from individuals, and a team with a personality none of its members has. The diagnostic: when repeated examination of the parts finds nothing wrong and the behaviour persists, stop looking inside the parts and look at the rules of interaction and the density at which they operate.',
    },
  },

  {
    code: 'MM-E-040',
    title: 'Nine Women, One Month',
    level: 'easy',
    domain: 'Project management',
    setting: 'Drug development · 2019',
    models: ['irreducibility'],
    distractors: [
      'bottlenecks',
      'law_of_diminishing_returns',
      'scale',
      'trade_offs',
      'critical_mass',
      'optimization',
      'emergence',
      'margin_of_safety',
      'efficiency',
    ],
    brief: `The programme was eleven months behind and the board wanted it accelerated. The chief executive's instruction to the development director was to come back with what it would take, in money and people, to recover six months.

## What the director found
He split the remaining programme into its components and examined each for compressibility.

**Some things compressed well.** Manufacturing scale-up for the clinical supply could be accelerated by running two production campaigns in parallel at different sites, at a cost of about 4 million dollars. Regulatory document preparation could be compressed by hiring three contract medical writers. Site initiation for the trial could go faster with more clinical research associates: 40 sites over eight weeks instead of twelve. Data management could be parallelised almost arbitrarily.

Taken together, these bought four months for around 11 million dollars. The director was confident in every one of them.

**One thing did not compress at all.** The trial's primary endpoint was disease progression measured at 52 weeks. Every enrolled patient had to be on treatment for 52 weeks before their primary endpoint existed.

No amount of money changed this. Doubling the number of patients did not shorten it — it made recruitment faster but each patient still needed 52 weeks. Doubling the number of sites did not shorten it. Doubling the monitoring staff did not shorten it. The 52 weeks was not a queue, a resource constraint, or an inefficiency. It was the time the biology took, and the endpoint did not exist until it had passed.

## The proposals that were examined and rejected
The programme team worked through the alternatives properly, because the pressure from the board was serious.

An interim analysis at 26 weeks was considered. The statistician's assessment was that a 26-week readout would not support the regulatory claim, because the therapeutic effect in this disease was known to separate from placebo after roughly 30 weeks. A 26-week analysis would likely show nothing and would spend alpha, weakening the final analysis.

A surrogate endpoint was considered. No validated biomarker existed for this indication, and using an unvalidated one would have meant running the 52-week endpoint anyway as a confirmatory measure.

Enrolling faster was considered and was genuinely useful, but only moved the start of the clock, not its duration.

## What was presented
The director's paper separated the programme into two categories: time that could be bought, and time that could not. Four months were available for 11 million dollars. The remaining seven months were not available at any price, because they consisted of a single 52-week interval that no resource could subdivide.

The board's initial reaction was to ask for options, which the chief executive declined to request, on the grounds that a fifth proposal would consume two weeks and produce the same answer.

The programme was replanned around a 52-week endpoint starting as early as enrolment allowed. It delivered four months early against the eleven-month slip, and the remaining delay was accepted as a fact about the disease rather than a failure of management.

The director kept one line in the paper that the chief executive had wanted removed. It read that the programme could be finished in eleven months or in seven years, and that no version of it could be finished in six, and that the difference between a delay and an impossibility was worth the board's attention because only one of them responds to pressure.

## The board's second question
The chairman asked whether a competitor facing the same disease could move faster, which was the right question and had a clean answer: no. Any competitor would confront the identical interval, and two of them were already in trials with the same endpoint.

That reframed the delay from a company failure into a feature of the field, and it changed what the programme was actually competing on — not speed through the 52 weeks, which was fixed for everyone, but how early the clock started and how ready everything downstream was when it stopped.`,
    answer: {
      summary:
        'The programme split cleanly into time that could be bought and time that could not. Manufacturing, writing, site initiation, and data management all compressed with money and people, buying four months for 11 million dollars. The 52-week endpoint compressed by nothing at any price, because it was not a queue or a resource shortage but the duration the biology required, and the result did not exist until it elapsed. Adding patients, sites, or staff shortened the approach to the interval without shortening the interval itself.',
      per_model: {
        irreducibility:
          'Some things have a minimum below which they cannot be decomposed, parallelised, or compressed — a floor that is a property of the thing rather than of the resources applied to it. The case is valuable because it shows the floor sitting alongside genuinely compressible work: most of the programme responded to money exactly as expected, which is what made the one component that did not respond so easy to miss and so important to name.',
      },
      common_mistake:
        'This reads like a constraint on throughput — the 52-week endpoint as the limiting step gating everything downstream. But a constraint is relieved by adding capacity at that point, and the entire lesson here is that no capacity relieves it: more patients, sites, and staff all leave the 52 weeks untouched. A constraint diagnosis leads you to invest in the limiting step, which is exactly the four rejected proposals.',
      transfer:
        'The same floor exists in concrete curing, fermentation, a hiring notice period, the time for a court to hear a case, the weeks an injury takes to heal, and the learning that cannot be parallelised across a team. Before accepting any acceleration plan, separate the work that responds to resources from the intervals that do not, and be explicit that the second category is a fact rather than a negotiating position.',
    },
  },
];
