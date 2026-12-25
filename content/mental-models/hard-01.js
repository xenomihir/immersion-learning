/* Hard cases 001-006 — three compounding models each.
   The brief must never name any answer. Target 800-1000 words. */

module.exports = [
  {
    code: 'MM-H-001',
    title: 'The Auditor Who Signed for Nine Years',
    level: 'hard',
    domain: 'Professional services',
    setting: 'Statutory audit · 2011-2020',
    models: ['trust', 'bias_from_incentives', 'falsification_confirmation_bias'],
    distractors: [
      'denial',
      'commitment_consistency_bias',
      'self_preservation',
      'first_conclusion_bias',
      'hierarchical_organization',
      'tendency_to_distort_due_to_liking_loving_or_disliking_hating',
      'social_proof_safety_in_numbers',
    ],
    brief: `The collapse wiped out 1.4 billion pounds and the inquiry spent most of its time on a single question: how nine consecutive clean audit opinions had been issued on accounts that were, by the administrator's reconstruction, materially misstated from at least 2014.

## The structure of the relationship
The audit firm had held the engagement since 2011. Over that period the audit fee grew from 340,000 pounds to 890,000. Over the same period the firm's non-audit revenue from the same client — tax structuring, systems advisory, transaction support — grew from 210,000 pounds to 4.6 million.

The engagement partner had been in post for seven years against a rotation guideline of five, with two extensions granted on grounds of client continuity during a period of acquisitions.

The inquiry was careful to record that no evidence of dishonesty was found in relation to any individual. Nobody was bribed and nobody knowingly signed a false opinion.

## The mechanism the inquiry described
Three things operated together, and the inquiry's central argument was that any one of them alone would probably have been caught.

**The whole apparatus rested on taking management's word for things.** An audit cannot independently verify everything; it samples, tests controls, and for a large number of judgements relies on written representations from the people being audited. That reliance is not a weakness in the design — it is the design, and it works when the representations are sound. The critical estimates in this case were the recoverability of amounts due on long-term contracts, which depended entirely on management's assessment of how those contracts would perform. There was no external source for that view.

**The firm's commercial position made one answer far more comfortable than the other.** Challenging the contract estimates meant a qualified opinion, which meant a covenant breach, which meant the client would very likely move the engagement — taking 5.5 million pounds of annual revenue with it, most of it from the advisory side that the partner's own performance assessment was weighted toward. Nobody instructed him to weigh this. The inquiry found no memo, no conversation, and no policy connecting the advisory relationship to the audit judgement. It simply sat there, structurally, on one side of every marginal call.

**And the testing had become directional.** This is where the inquiry found its clearest documentary evidence.

The audit file for 2016 contained a schedule of twelve long-term contracts. The team had tested four of them. All four were contracts where the client's estimate had proved conservative, and the file recorded this as corroborating management's approach. The inquiry established that the four had been selected by the client's finance team in response to a request for illustrative examples.

In 2017 an assistant manager raised a query on a fifth contract where the recorded estimate looked unsupportable. The file showed the query raised, a meeting held with the client's contract director, and the query closed with a note that additional context had been provided. The additional context was not documented. The assistant manager left the firm the following year and told the inquiry that she had raised it, had been told the client had explained it, and had not felt able to press further given her seniority.

In 2019 an internal quality review flagged the contract estimates as an area of elevated risk. The engagement team's response was a four-page memo setting out why the estimates were reasonable. The memo cited the 2016 testing.

## What the inquiry concluded
Its finding was that the file did not show an absence of scepticism. It showed scepticism operating in one direction.

The team had asked, repeatedly and with genuine effort, whether the evidence was consistent with management's position, and had found that it was. It had never asked what evidence would exist if management's position were wrong, and then gone to look for that. Those two questions feel identical from inside the work and produce entirely different audits, and the sample selected by the client's own finance team is the sharpest illustration: it could only ever have confirmed.

The inquiry's recommendation on the fee structure was the one the profession resisted most. It argued that the reliance on management representations is unavoidable and must therefore be compensated for structurally, because a judgement that rests on someone's word should not be made by a person whose livelihood depends on that person's goodwill. The commercial arrangement had not corrupted anyone. It had simply ensured that on every one of nine marginal calls, the comfortable answer and the profitable answer were the same answer.`,
    answer: {
      summary:
        'Three mechanisms compounded. The audit necessarily rested on management representations for the one judgement that mattered — contract recoverability — with no external source available. The firm\'s commercial position placed 5.5 million pounds of mostly advisory revenue on one side of every marginal call, with no instruction, memo, or policy connecting the two. And the testing ran in one direction: a sample chosen by the client\'s own finance team, a query closed on undocumented context, and a 2019 memo citing the 2016 testing as support. The inquiry found no dishonesty, which is what makes the combination instructive.',
      per_model: {
        trust:
          'The audit was built on reliance on the word of the people being examined, which is the design rather than a defect — and which means the design has no independent check at exactly the point where the critical estimate sat. The inquiry\'s recommendation follows directly: where a judgement must rest on someone\'s representation, the person making it should not depend on that someone\'s goodwill.',
        bias_from_incentives:
          'The engagement partner\'s livelihood, weighted toward advisory revenue, sat structurally on one side of every marginal judgement. The absence of any memo or conversation connecting the two is the point rather than a mitigation: the effect does not require anyone to notice it, and nine consecutive marginal calls all landing the same way is what it looks like from outside.',
        falsification_confirmation_bias:
          'The team tested whether evidence was consistent with management\'s position and never asked what evidence would exist if that position were wrong. The client-selected sample of four contracts could only confirm; the 2017 query was closed rather than pursued; and the 2019 memo cited the compromised 2016 work as support. Scepticism was present and pointed in one direction.',
      },
      common_mistake:
        'The tempting single answer is denial — a team that could not face an unwelcome conclusion. But denial describes evidence arriving and being reinterpreted, and the decisive feature here is that the disconfirming evidence was never generated. The sample was chosen so it could not appear, and the one query that produced it was closed on undocumented grounds. That is a failure of search rather than of acceptance, and it points to a different remedy: mandate the sample and the disconfirming test, rather than exhorting people to face facts.',
      transfer:
        'The same three operate together in credit rating agencies paid by issuers, clinical trials run by the sponsor, internal investigations commissioned by the people under investigation, and performance reviews written by a manager whose own rating depends on the team. The structural questions: what rests on someone\'s word, whose income depends on the answer, and what evidence would exist if the comfortable answer were wrong — and has anyone been sent to find it?',
    },
  },

  {
    code: 'MM-H-002',
    title: 'The Feature Demo That Convinced Nobody',
    level: 'hard',
    domain: 'Product marketing',
    setting: 'Developer tools · 2022',
    models: ['character', 'setting', 'plot'],
    distractors: [
      'audience',
      'framing',
      'narrative_instinct',
      'representation',
      'genre',
      'contrast',
      'performance',
    ],
    brief: `The company had built something genuinely useful and could not get anyone to care about it.

## The product
It was a debugging tool for distributed systems. It reconstructed the full causal path of a request across services, including the branches that had not been taken, so that an engineer looking at a failure could see not only what happened but which decision points had led there.

It was, by the assessment of the four engineers who had used it in beta, the most useful thing they had installed in years. Two of them said unprompted that it had turned a class of multi-day investigation into a twenty-minute one.

## The demo
The standard demo ran eleven minutes. It opened with an architecture diagram showing the tool's collector, its storage layer, and its query engine. It then showed the query language, with three examples of increasing sophistication. It closed with the performance characteristics: ingestion rate, storage compression, query latency at p99.

Every claim in it was true and every capability shown was real. Conversion from demo to trial was 4 percent.

## What the new product marketer changed
She watched fourteen demos, then rebuilt it without adding or removing a single capability.

**She gave it a person.** The demo now opened on a named engineer — Priya, on call, 2am — rather than on an architecture diagram. Everything subsequently shown happened to her and was framed by what she could and could not see. The four beta users had all described the product in exactly these terms when talking among themselves, and nobody had thought to put it in the demo, because the demo had been written by people who thought of the product as a system rather than as something that happens to someone.

**She put it somewhere specific.** The original demo existed in no particular place: a generic service topology, synthetic data, a clean environment. The new one used a concrete situation — a checkout failure affecting 3 percent of transactions, intermittent, appearing only under load, with a service mesh in the path and two teams already disagreeing about whose problem it was. Viewers could locate themselves in that circumstance because they had been in it. The abstraction of the original had made the product harder to evaluate, not easier, because there was nothing for a viewer to measure it against.

**She gave it a shape over time.** The original had been an inventory: here is a capability, here is another, here is a third. The new one had a complication that got worse before it got better. Priya checks the obvious service and it is healthy. She checks the next and it is healthy too. The tool shows her that the request took a branch nobody knew existed, added in a config change three weeks earlier. The resolution arrives at minute seven and lands because the preceding six minutes built the difficulty.

Nothing was invented. The intermittent checkout failure was a real support case. The unknown branch was a real finding. The original demo had contained the same facts in a different arrangement — capability, capability, capability — and the arrangement was doing all the work.

## What happened
Demo-to-trial conversion went from 4 percent to 23 percent. Demo length went to fourteen minutes, and average watch time went from 3.1 minutes to 11.4.

The engineering team's initial reaction was that the new demo was less informative, which was true in one sense: it showed fewer capabilities. The marketer's argument was that the original had shown more and communicated less, because a list of eleven things a viewer cannot situate produces no memory and no decision, and one difficulty followed to its resolution produces both.

Her note to the team ended with the observation that the four beta users had been explaining the product correctly to each other for a year — with a person, a situation, and a difficulty — while the company had been explaining it as a set of components, and that nobody had noticed the two were different.`,
    answer: {
      summary:
        'The original demo showed every capability truthfully and converted at 4 percent. The rebuild added and removed nothing, and changed three things: it gave the product a specific person it happened to, placed it in a concrete recognisable circumstance rather than a generic environment, and arranged the material as a difficulty that deepens before it resolves rather than as an inventory of features. Conversion went to 23 percent and watch time nearly quadrupled. The facts were identical; the arrangement was doing all the work.',
      per_model: {
        character:
          'Someone the audience can occupy makes abstract capability legible. Priya on call at 2am is not decoration — everything the demo shows is framed by what she can and cannot see, which is how a viewer evaluates whether the tool would help them. The beta users had been describing it this way to each other for a year.',
        setting:
          'A specific circumstance gives the audience something to measure against. The original\'s generic topology and synthetic data made evaluation harder, not easier, because there was nothing to locate yourself in. An intermittent 3 percent checkout failure under load with two teams arguing is recognisable, and recognition is what lets a viewer judge relevance.',
        plot:
          'Events arranged so that a difficulty deepens before resolving produce attention and memory that a list cannot. The original was capability, capability, capability; the rebuild withholds the resolution until minute seven and earns it with two dead ends. The watch time figures — 3.1 minutes against 11.4 — measure exactly this.',
      },
      common_mistake:
        'The natural single answer is that the company told a story rather than listing features, which is true and too coarse to be useful. The case separates three distinct ingredients that were each missing and were each fixed independently: a person to occupy, a circumstance to recognise, and an arrangement over time. A demo could have any one without the others — a named engineer in a generic environment reciting features would still convert badly — and knowing which one is absent is what makes the diagnosis actionable.',
      transfer:
        'The same three govern a research paper that buries its finding in a methods list, a funding pitch with no protagonist, a case study that describes a product instead of a predicament, and a bug report nobody prioritises because it contains no person and no situation. When something true and useful fails to land, check each of the three separately before concluding the audience is wrong.',
    },
  },

  {
    code: 'MM-H-003',
    title: 'The Enforcement Campaign That Recruited',
    level: 'hard',
    domain: 'Public safety',
    setting: 'Urban policing · 2016-2021',
    models: ['counterinsurgency', 'tendency_to_want_to_do_something_fight_flight_intervention_demonstration_of_value_etc', 'tendency_to_stereotype'],
    distractors: [
      'asymmetric_warfare',
      'feedback_loops',
      'bias_from_incentives',
      'second_order_thinking',
      'seeing_the_front',
      'trust',
      'social_proof_safety_in_numbers',
    ],
    brief: `Knife offences in the borough rose 61 percent over three years of intensive enforcement and fell 34 percent over the two years after the approach changed.

## The campaign
After a fatal stabbing that received national coverage, the force committed to visible action within a fortnight. The programme that emerged had three components: greatly expanded stop and search in four designated zones, a dispersal power allowing officers to break up groups of two or more, and a publicised operation name with weekly arrest figures released to media.

The political and public pressure to act was intense and entirely genuine. The borough commander told the later review that the question in every meeting had been what they were going to do, that a plan involving eighteen months of relationship work would have been unsurvivable, and that the programme had been assembled substantially because it could begin on Monday and be seen to be happening.

## What was measured and what was not
Stop and search volume rose from 2,100 to 14,800 annually. Arrest figures rose. Both were reported weekly and both were real.

The find rate — the proportion of searches recovering a weapon — was 1.4 percent. This was in the published data and was not discussed at any level above inspector.

## The targeting
Searches were directed by a profile assembled from previous offender data: young, male, specific postcodes, certain clothing, groups of three or more. The profile described a large fraction of the young male population of those postcodes and a very small fraction of weapon carriers.

The review's analysis found that the features driving 80 percent of searches had almost no predictive power for weapon carriage. The genuinely predictive signals — a specific recent dispute, association with a named individual, a particular pattern of movement — required knowing something about the person, and the volume approach made that impossible. An officer conducting eleven searches an hour cannot know anything about anyone.

So the searches ran on resemblance. A young man in a tracksuit outside a chicken shop in Zone 2 matched the picture. He was searched, on average across the campaign, 3.4 times a year. Roughly one in seventy of those searches found anything.

## What it did to the population
The review's central finding concerned the group whose cooperation the whole effort depended on.

Almost all useful intelligence about weapon carriage comes from people who live in the affected area: family members, youth workers, shopkeepers, and above all the young men themselves. By 2019 that flow had largely stopped. Reported willingness to give information to police among 16-to-24 year olds in the four zones fell from 41 percent to 9 percent.

A youth worker quoted in the review put it in terms the commander later said had changed his mind: the boys who would have told you something have been searched eleven times for nothing, in front of their friends, and now they will not tell you if they see a man with a machete.

Meanwhile the campaign was supplying the recruitment argument for the groups it was targeting. Several young men interviewed described joining a group specifically for protection from the police rather than from rivals. The dispersal power, applied to any two people, had made ordinary gathering an offence, which removed the incoherent middle ground where most young people had previously existed and pushed them toward one side or the other.

## The change
The new approach cut searches by 80 percent and made the remainder intelligence-led, with a find rate that rose to 18 percent. It funded four youth organisations that had no reporting relationship to the police, placed two officers in each school full time on a non-enforcement basis, and instructed that dispersal be used only where a specific disorder was occurring.

Offences fell 34 percent over two years. The review noted that the new approach would have been politically impossible in 2016 and remained fragile, because it produced no weekly figure, and because its first six months looked from the outside exactly like doing nothing.`,
    answer: {
      summary:
        'Three mechanisms compounded. The campaign was built to be visibly underway within a fortnight under intense pressure to act, which selected for what could start on Monday rather than what would work. Its targeting ran on resemblance to a profile that described most young men in those postcodes and almost no weapon carriers, producing a 1.4 percent find rate and 3.4 searches per person per year. And that alienated the population whose cooperation supplies nearly all useful intelligence — willingness to inform fell from 41 percent to 9 percent — while supplying the recruitment argument for the groups being targeted.',
      per_model: {
        counterinsurgency:
          'Where a small hostile element is embedded in a wider population, success depends on the population\'s cooperation, and force applied indiscriminately converts neutrals into opponents. The 41-to-9 percent collapse in willingness to inform is the central measure, and the young men who described joining groups for protection from police rather than rivals are the recruitment effect stated directly.',
        tendency_to_want_to_do_something_fight_flight_intervention_demonstration_of_value_etc:
          'Under pressure, visible action is chosen over effective action, and the commander states the mechanism plainly — an eighteen-month relationship programme was unsurvivable, and the campaign was assembled substantially because it could begin immediately and be seen. The weekly arrest figures existed to demonstrate activity, and the 1.4 percent find rate was never discussed above inspector.',
        tendency_to_stereotype:
          'Searching on broad category resemblance rather than individual predictive signal. The profile described a large share of the local young male population and a tiny share of weapon carriers; the genuinely predictive signals required knowing something about a person, which eleven searches an hour makes impossible.',
      },
      common_mistake:
        'A reinforcing loop is clearly present — enforcement produces alienation produces less intelligence produces more enforcement — and it is real. But a loop framing explains the acceleration while leaving out why any of it started and why the targeting was so unproductive. The pressure to be seen acting selected the approach before any loop existed, and the resemblance-based profile is what made 98.6 percent of searches futile. Naming only the loop points you at breaking a cycle rather than at the two independent errors feeding it.',
      transfer:
        'The same three combine in content moderation that bans broadly and radicalises moderates, tax enforcement targeting a demographic rather than a behaviour, school discipline policies that push marginal pupils out, and corporate security that treats all employees as suspects. The questions: whose cooperation do we actually need, what is our hit rate, and was this chosen because it works or because it can start on Monday?',
    },
  },

  {
    code: 'MM-H-004',
    title: 'The Restaurant That Was Reviewed as the Wrong Thing',
    level: 'hard',
    domain: 'Hospitality',
    setting: 'Restaurant launch · 2019',
    models: ['genre', 'representation', 'performance'],
    distractors: [
      'audience',
      'framing',
      'contrast',
      'setting',
      'character',
      'niches',
      'social_proof_safety_in_numbers',
    ],
    brief: `The restaurant closed after fourteen months with food that two of its harshest critics privately described as among the best in the city.

## What it was
The chef had trained in Kyoto and then in Lyon, and the cooking was a serious attempt to work in both traditions at once — not fusion in the 1990s sense, but dishes built on Japanese technique and French structure, each plate reasoned through carefully.

## The problem the reviews revealed
The first major review appeared six weeks in. It ran under the heading of Japanese dining and assessed the restaurant accordingly: it noted the absence of sushi, described the sauces as heavy, and questioned why a Japanese restaurant would serve a reduction. The score was mediocre.

The second review, three weeks later, treated it as French. It found the portions small, the plating austere, and the absence of bread eccentric.

Neither critic was incompetent and neither disliked the food. Both were applying the standards of a category, and the restaurant had given them no category to apply. Diners did the same. The comment cards showed people arriving with an expectation drawn from whichever description they had encountered, and then measuring the meal against that expectation rather than against itself. A dish that was excellent by its own logic read as a failure of the thing the diner had come for.

## The second thing the restaurant got wrong
The menu described dishes with technical precision: cure times, the name of the vinegar, the exact cut, the temperature. The chef regarded this as honesty, and it was.

What it did in practice was give the diner an image of the dish before it arrived. A guest reading "eight-hour dashi, aged duck breast, black vinegar" constructed something in their head, and the plate that came out was then compared against that construction rather than encountered directly. Where the construction was wrong — which it usually was, since these combinations had no precedent — the dish disappointed even when it was better than what the diner had imagined.

The front-of-house manager, who had come from a restaurant with a tasting menu and no written descriptions, raised this twice. Her argument was that the menu was doing the diner's imagining for them and setting up a comparison the kitchen could only lose.

## The third thing
The room itself was silent and the service was extremely formal. Plates were placed without comment. The chef's view was that the food should speak for itself and that explanation was a crutch.

The consequence was that a diner encountering an unfamiliar combination had nothing to tell them how to receive it. In a restaurant of a known category, the room does that work invisibly — you know how to sit, how long to take, what the pauses mean. Here the room supplied no such instruction, and the formality read to many guests as coldness rather than as an invitation to pay attention.

A consultant brought in at month ten watched eleven services and made the observation that the restaurant was asking diners to do something difficult and had removed every cue that would have helped them do it. The same food, she argued, presented by someone who spent forty seconds explaining what was on the plate and why the two traditions were in conversation, would land completely differently — not because the explanation added information but because it told the diner what kind of attention to bring.

## What was tried
Three changes were made in month eleven: the restaurant renamed itself around the idea of the two traditions rather than either one, the menu moved to dish names with no technical description, and each course was introduced briefly at the table.

Covers rose 40 percent over two months, which was not enough and came too late. The chef's assessment afterwards was that he had made something people had no way to receive, and had then removed the three things that would have taught them how.`,
    answer: {
      summary:
        'The food was excellent and the restaurant gave nobody any way to receive it. Reviewers and diners assigned it to an existing category and judged it by that category\'s standards, so it failed as Japanese and failed as French while being neither. The menu\'s technical descriptions built an image in the diner\'s head before the plate arrived, setting up a comparison against an imagined dish that the kitchen could only lose. And the silent formal room supplied none of the cues that tell a guest what kind of attention to bring, which a known category normally provides invisibly.',
      per_model: {
        genre:
          'Work is received through the conventions of a category, and an audience with no category to apply will assign one anyway and judge by its rules. Both reviews are the mechanism in action: neither critic disliked the food, and each measured it against a set of expectations the restaurant had not chosen and could not meet.',
        representation:
          'A description stands in for the thing and is encountered first, so the diner compares the plate against their own construction rather than experiencing it directly. Removing the technical detail did not reduce honesty; it stopped the menu from pre-building an image the food would then be measured against.',
        performance:
          'How something is delivered is part of what is delivered. The silent room and unexplained plates were a deliberate choice that removed every cue about how to receive unfamiliar work, and forty seconds of introduction changed reception without changing the food — which is what makes the delivery separable from the substance.',
      },
      common_mistake:
        'The obvious single answer is that the restaurant failed to understand its market, which collapses three separable failures into a truism. Each was independently fixable and each had a distinct remedy: naming the category, removing the descriptions, and introducing the courses. A restaurant could have solved any one and still failed on the other two — and the chef\'s own final assessment separates them exactly that way.',
      transfer:
        'The same three govern a novel shelved in the wrong section, a research paper submitted to a journal whose reviewers apply different standards, a product page whose specification sets up an expectation the product cannot meet, and a presentation whose delivery tells the room to stop listening. Ask what category the audience will assign, what image your description builds before the thing arrives, and what your delivery is instructing them to do.',
    },
  },

  {
    code: 'MM-H-005',
    title: 'The Vendor Everybody Liked',
    level: 'hard',
    domain: 'Procurement',
    setting: 'Enterprise selection · 2020',
    models: ['tendency_to_distort_due_to_liking_loving_or_disliking_hating', 'pavlovian_association', 'tendency_to_feel_envy_jealousy'],
    distractors: [
      'trust',
      'social_proof_safety_in_numbers',
      'bias_from_incentives',
      'first_conclusion_bias',
      'falsification_confirmation_bias',
      'reciprocity',
      'commitment_consistency_bias',
    ],
    brief: `The selection committee scored two finalists and chose the one that lost on every weighted criterion.

## The scoring
The evaluation was properly constructed. Eleven criteria, agreed and weighted before any vendor was seen, scored independently by seven committee members, with scores collected before discussion.

Vendor A scored 7.4 out of 10 on the weighted total. Vendor B scored 8.1.

The committee selected Vendor A unanimously after a two-hour discussion.

## The reconstruction
A procurement governance review, conducted because the implementation went badly, reconstructed the discussion from notes and interviews. It identified three distinct influences, none of which had appeared in any score.

**The relationship.** Vendor A's account team had worked with four of the seven committee members at previous employers. Two described the lead salesperson as a friend. The review found no impropriety — no gifts beyond ordinary hospitality, no undisclosed interest — and it found that the friendliness had done its work on the substance rather than around it.

Where Vendor A's answers were vague, committee members supplied the charitable interpretation themselves. Where Vendor B's answers were vague, the vagueness was recorded as a concern. The review found four instances in the notes where materially similar responses from the two vendors had been read in opposite directions. Nobody was aware of doing this; the discussion transcript shows the interpretations offered spontaneously and accepted without objection.

**The building.** Vendor A's final presentation was held at its own offices: a converted warehouse with exceptional light, good coffee, a well-run lunch, and a demonstration space that had clearly been expensively designed. Vendor B presented in a windowless room at the client's own site, at 4pm, after a difficult morning, with a projector that failed twice.

The review noted that none of this bore on the software. It also noted that three committee members, when interviewed, used words describing Vendor A's product that more accurately described the room — modern, well-organised, thought through — and that the evaluation of B was consistently described in interviews in terms that matched the afternoon rather than the demonstration.

**The rival firm.** The third influence surfaced only in interviews and appeared in no note.

Vendor B's flagship reference customer was a direct competitor of the client, and a competitor that had recently and publicly outperformed them. Two committee members acknowledged, when asked directly, that adopting the same platform would have felt like conceding something. One said he had found himself looking for reasons B would not suit them, and had found several, and still believed those reasons were real.

The review was careful here: the reasons he found might well have been real. What it observed was that he had gone looking, and had not gone looking with the same energy at Vendor A.

## The outcome
Vendor A's implementation ran nineteen months against a nine-month plan and required 2.8 million pounds of additional services. The two capability gaps that caused most of the overrun were the two where B had scored highest and where A's answers had been vague.

## The change
The review's recommendations were entirely structural, on the reasoning that none of the three influences had been visible to the people experiencing them.

Final presentations moved to a neutral venue with identical conditions and a fixed time slot. Written responses were anonymised for scoring, with vendor identity revealed only after scores were locked. Any committee member with a prior working relationship with a bidder was required to declare it and had their score weighted but not excluded. And where a committee's selection differed from its weighted scoring, the chair was required to record in writing what had changed and why.

The review's final line noted that the committee had not been captured, lobbied, or misled, and that every one of the three influences would have operated just as strongly on people who were determined to resist them.`,
    answer: {
      summary:
        'Three influences none of the committee could see produced a unanimous choice of the lower-scoring vendor. Personal warmth toward Vendor A\'s team meant identical vagueness was read charitably for one and as a concern for the other, in four documented instances. The physical circumstances of the two presentations — a well-designed warehouse with good coffee against a windowless 4pm room with a failing projector — attached themselves to judgements of the software, with interviewees describing the product in words that actually described the room. And Vendor B\'s flagship reference was a recently outperforming competitor, which led at least one member to go looking for reasons against B and not at A.',
      per_model: {
        tendency_to_distort_due_to_liking_loving_or_disliking_hating:
          'Affection for people distorts assessment of what they are offering, and it operates on the substance rather than around it. The four documented instances of materially similar answers read in opposite directions are the evidence, and the spontaneity of the charitable interpretations in the transcript shows nobody was aware of doing it.',
        pavlovian_association:
          'Qualities of the surrounding circumstances attach themselves to the thing being evaluated. Good light, good coffee, and a well-designed room transferred to the software; a failing projector at 4pm transferred to Vendor B. The interviews make this unusually visible, with committee members describing the product in language that accurately described the venue.',
        tendency_to_feel_envy_jealousy:
          'Comparison against a rival who has outperformed you distorts judgement about anything associated with them. Adopting the competitor\'s platform felt like conceding, and one member describes going looking for reasons against B — with the review noting carefully that the reasons found may have been real, and that he had not searched Vendor A with the same energy.',
      },
      common_mistake:
        'The single obvious label is misaligned incentives, which the review explicitly rules out: there were no gifts beyond ordinary hospitality, no undisclosed interests, and nothing anyone stood to gain. An incentive diagnosis leads to conflict-of-interest declarations, which would have caught only the first influence and would not have touched the venue effect or the competitor reaction. All three operated below the level at which any declaration would help, which is why every remedy adopted was structural.',
      transfer:
        'The same three operate in hiring panels, grant review, medical device selection, academic peer review, and any decision made after meeting people in a place. The structural counters are the ones that worked here: neutral and identical conditions, anonymised scoring locked before identity is revealed, declared relationships, and a written justification whenever the decision departs from the scores.',
    },
  },

  {
    code: 'MM-H-006',
    title: 'Three Interviews and a Theory',
    level: 'hard',
    domain: 'User research',
    setting: 'Product discovery · 2021',
    models: ['curiosity_instinct', 'language_instinct', 'tendency_to_overgeneralize_from_small_samples'],
    distractors: [
      'sampling',
      'availability_heuristic',
      'representativeness_heuristic',
      'narrative_instinct',
      'first_conclusion_bias',
      'falsification_confirmation_bias',
      'failure_to_account_for_base_rates',
    ],
    brief: `The roadmap for the following year was substantially set by three conversations conducted in a single afternoon.

## What happened
The product team ran discovery interviews with three customers of its scheduling software. All three, independently, raised difficulty with recurring shift patterns. Two used almost the same phrase: that the system made them think in weeks when their business ran in cycles.

The team found this genuinely thrilling. The research lead described the afternoon afterwards as the moment the year made sense, and the energy in the debrief was, by several accounts, the highest the team had experienced. Within a fortnight a concept had been sketched, and within six weeks a cycle-based scheduling engine was the largest item on the roadmap at an estimated nine months of engineering.

## The three things the later review identified
A year on, with the feature shipped and used by 4 percent of accounts, the head of product commissioned a review of how the decision had been made.

**The first was about what the discovery had done to the team.** The review noted that the afternoon had been intensely satisfying in a specific way: an unexplained frustration had suddenly acquired a shape. That satisfaction is what makes discovery work worth doing and is also, the reviewer argued, the point at which it becomes most dangerous, because the reward arrives on finding an explanation rather than on finding a correct one. The team had experienced the pleasure of understanding and had treated it as evidence of having understood. Nothing in the process distinguished the two, and the strength of the feeling made further investigation feel unnecessary rather than urgent.

**The second was about the phrase.** Two customers had used nearly identical wording about thinking in weeks versus cycles, and the review found that this coincidence had carried more weight in the debrief than any other single fact.

A crisper formulation feels like a deeper insight. The team had treated the elegance of the phrasing as a signal about the underlying problem's importance, when it was a fact about language — a vivid, quotable sentence is memorable and repeatable and travels through an organisation intact, which is exactly why it dominated six weeks of subsequent discussion. The review found the phrase quoted in eleven internal documents, in four of which it had become the entire justification for the project.

It also found that the third customer had described something materially different and had not used the phrase. The debrief notes recorded all three as having raised the same issue.

**The third was about the arithmetic.** Three customers, selected by an account manager on the basis of availability and willingness, out of 1,900.

The team had not claimed the three were representative. What it had done was proceed as though the question did not arise. When the review asked why no validation had followed, the research lead said that the signal had been so strong and so consistent that it had not seemed necessary — and the review observed that a consistent signal across three availability-selected accounts is exactly what you would expect to find for a great many possible problems, and carries almost no information about how common any of them is.

## What the validation eventually showed
A survey of 600 accounts run after the feature shipped found cycle-based scheduling relevant to about 6 percent, concentrated in one industry vertical. The most frequently reported difficulty, mentioned by 38 percent, was something no discovery interview had surfaced: reconciling schedules against payroll cut-off dates.

## The change
The team kept discovery interviews and added two rules. Any theme emerging from fewer than twelve interviews requires quantitative validation before entering the roadmap. And the debrief must record, for each theme, the exact wording each participant used, separately, rather than a synthesis — on the grounds that a synthesis is where three different accounts silently become one.`,
    answer: {
      summary:
        'Three availability-selected customers out of 1,900 set a nine-month roadmap item that reached 4 percent adoption. Three mechanisms compounded: the intense satisfaction of an unexplained frustration acquiring a shape was treated as evidence that the explanation was correct; a vivid, quotable phrase used by two participants travelled through eleven internal documents and became the justification in four, with its elegance standing in for the problem\'s importance; and nobody asked what three accounts could establish about a population, with the strength of the signal itself taken as the reason validation was unnecessary. A later survey found the real top issue had never come up.',
      per_model: {
        curiosity_instinct:
          'The drive to understand is rewarding in itself, and the reward arrives on finding an explanation rather than a correct one. The review identifies this precisely — the afternoon was the most satisfying the team had experienced, and that satisfaction made further investigation feel unnecessary rather than urgent, which is the specific danger of a drive that pays out at the moment of apparent insight.',
        language_instinct:
          'A crisp formulation feels like a deep insight and travels intact through an organisation in a way that a messy accurate account cannot. The phrase about weeks versus cycles appeared in eleven documents and became the entire justification in four, and its memorability — a fact about the sentence — was read as a signal about the problem.',
        tendency_to_overgeneralize_from_small_samples:
          'Three availability-selected accounts out of 1,900 were treated as establishing a population-level need. The research lead\'s own explanation is the tell: the signal seemed too strong to need validation, when a consistent signal across three such accounts is what you would expect for a great many candidate problems and says almost nothing about prevalence.',
      },
      common_mistake:
        'The natural single answer is a sampling failure — three convenience-selected customers cannot represent 1,900. That is genuine and is one of the three, but it leaves the other two unexplained. It does not account for why nobody sought validation despite everyone knowing three is few, and it does not account for a single phrase carrying a nine-month commitment through eleven documents while a third participant\'s different account was silently merged into it. The sample size was the opportunity; the other two are why it was taken.',
      transfer:
        'The same three combine in a founder who pivots on two customer calls, a journalist who builds a trend on three interviews, a manager who rewrites policy after one vivid complaint, and any memorable phrase that becomes a strategy. The counters are procedural: separate the pleasure of explanation from the test of it, record each participant\'s own words rather than a synthesis, and set a threshold below which no theme reaches a roadmap without quantitative support.',
    },
  },
];
