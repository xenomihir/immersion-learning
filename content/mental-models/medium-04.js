/* Medium cases 026-034 — two interacting models each.
   The brief must never name either answer. */

module.exports = [
  {
    code: 'MM-M-026',
    title: 'The Partner Who Said Thirty Percent',
    level: 'medium',
    domain: 'Venture investing',
    setting: 'Early-stage fund · 2012-2021',
    models: ['circle_of_competence', 'probabilistic_thinking'],
    distractors: [
      'survivorship_bias',
      'specialization',
      'randomness',
      'regression_to_the_mean',
      'trust',
      'niches',
      'falsification_confirmation_bias',
      'margin_of_safety',
    ],
    brief: `A small venture fund had four partners. Three of them were described by founders as brilliant. The fourth, Ingeborg Dahlin, was usually described as "careful," and this was not always meant kindly. When the fund's first ten years were added up, she had produced 61 percent of its profits with 22 percent of its money.

## In the room
Her colleagues' recommendations had a certain ring to them. "This will be enormous." "I'd bet my house on her." Dahlin, by contrast, would say things like, "I think there's a 30 percent chance that this returns the fund's money, a 5 percent chance that it's very large, and otherwise it's nothing. At this price, that's worth doing."

Founders who heard about this were sometimes offended. One had asked her what was wrong with the other 65 percent.

She wrote her figures in a notebook, with the date. When something new was learned, she would cross the old figure out and put in another. She might go from 30 to 45 because a large customer had renewed, or down to 20 because a second engineer had left. A colleague teased her that she never seemed to have an opinion for more than a month. She said that she had one all the time, but that it moved.

## What she turned down
The other thing people noticed was how often she declined to say anything at all.

Dahlin had spent 14 years running warehouses and freight before she became an investor. If a company moved physical goods, she would talk about it for hours. She knew what a pallet cost to touch. She could tell from a floor plan if a founder had ever worked a night shift.

In 2014, the partners were discussing a company that made a new kind of cancer test. The founder was impressive, and the round was filling fast. Everybody gave a view. When it came to Dahlin, she said that she did not have a number. Pressed for one, she said that it wasn't modesty. She could make one up, but it would come from how much she had liked the founder's manner, and she had no way of telling a good answer from a bad one in that field. If they wanted to invest, they should do it without her vote.

She did the same with a social network, a games studio and a bank. In ten years, she abstained on 71 percent of what came before the partnership. Not all of these were failures. The games studio returned nine times what had been put into it. She was asked at the annual dinner if she regretted it. She said that she still did not understand why it had worked, so she supposed that she would have been right by accident.

## The notebook
In 2021, a new analyst asked to borrow the notebook. He took all 164 of the forecasts that she had made about companies in freight, storage and delivery, and sorted them by what she had said. Of the ones where she had said around 30 percent, 29 percent had come off. Where she had said 60, it was 57.

He then found eleven forecasts from her first two years at the fund that concerned other fields, before she had got into the habit of declining. There, the things to which she had given a 60 percent chance had happened twice out of eleven.

He could not do the same for the other three partners. They had been quite sure about nearly everything they invested in, and nothing had been written down. Two of them were very able. One had backed the games studio. The same partner, the following year, had put twice as much into a chain of robot-operated laundries, with the same certainty and for rather similar reasons.

## The question of credit
The partners discussed whether the others should be asked to use numbers as well. One objected that it was false precision, since nobody could really know if a thing was 30 percent likely or 35. Dahlin agreed. She said that the difference between 30 and 35 did not matter much. What mattered was the difference between 30 and "I'd bet my house," because it changed how much you put in, and what you did when the second engineer left.

But she did not think that it would work by itself. A number was only as good as the ground it stood on. If she started giving percentages about cancer tests, they would look just the same in the notebook, and they would be worthless.`,
    answer: {
      summary:
        'Dahlin did two separate things. She spoke only where 14 years of experience let her tell a good answer from a bad one, and within that area she expressed her views as odds, sized her bets by them and revised them as news came in. Her eleven early forecasts outside freight show that the odds alone were worth nothing.',
      per_model: {
        circle_of_competence:
          'She knew the edge of what she understood and treated it as a real boundary, abstaining on 71 percent of deals. The test she applied was not whether she had an opinion but whether she could tell if it was any good. Declining the games studio cost her nothing she regretted, because a win there would have taught her nothing repeatable.',
        probabilistic_thinking:
          'Inside the boundary she replaced certainty with calibrated likelihoods. That let her invest in things that would probably fail, if the price was right, and change her mind without embarrassment. The notebook shows it working: things she called 30 percent happened 29 percent of the time.',
      },
      common_mistake:
        'Specialization describes her career, and it helped. But the partner who backs only one sector can still be overconfident in it, and a specialist may wander outside it without noticing. What the evidence picks out is her awareness of the limit, shown by "I do not have a number," and the way she expressed uncertainty within it.',
      transfer:
        'Before your next forecast, ask first whether you have any basis for telling a good answer from a bad one. If not, abstain and say so. If you do, give a number and a date, and write it down. The order matters: a percentage given outside your competence is still a guess, only better dressed.',
    },
  },

  {
    code: 'MM-M-027',
    title: 'The Museum That Robbed Itself',
    level: 'medium',
    domain: 'Security planning',
    setting: 'Art museum · 2016',
    models: ['thought_experiment', 'inversion'],
    distractors: [
      'surface_area',
      'margin_of_safety',
      'seeing_the_front',
      'second_order_thinking',
      'asymmetric_warfare',
      'probabilistic_thinking',
      'falsification_confirmation_bias',
      'narrative_instinct',
    ],
    brief: `The museum was about to borrow a gold funeral mask valued at 80 million euros. The insurers wanted to know that it would be safe. The museum's director of security, Bruno Castellani, had a budget for a rehearsal, but there was a difficulty: nobody could steal the mask to see if it was possible.

## The usual way
The museum already had a security plan of 140 pages. It had been drawn up by asking what would make the collection safer, and it had grown over the years as good ideas were added. There were 96 cameras, two guards on every floor, and glass that could resist a sledgehammer for eleven minutes. When Castellani asked his team how it might be improved for the mask, they suggested more cameras, a third guard and thicker glass.

He could not say that any of this was wrong. But he had no idea if it was enough, and neither did they. How would they know?

## Four afternoons
Instead of testing the plan, he shut himself in a room for four afternoons with six people. They were the night guard who had been there longest, a cleaner, an electrician, the woman who ran the cafe, the registrar and an actor he knew. There was a floor plan on the table, and a chocolate coin to represent the mask.

They were not allowed to discuss how to protect it. He told them that it was the third of October, at nine in the morning, and that the mask had gone. The case was empty. It had not been a supernatural event. Their job was to tell him how they had done it.

There was some giggling at first. Then the cafe manager said that she would never have come at night. All those cameras were for the night. She would have come at half past eleven on a school day, when there were 400 children in the building and the guards were looking for a lost one.

The electrician said that he would have caused a small fault on the Monday, and come back with a ladder on the Tuesday, in overalls. No one had ever asked him for his papers on a second visit. The cleaner said that they had all got the wrong end of the building. Why would you break glass that lasts eleven minutes? The mask would have to come in, and go out again. For about forty minutes, on the way from the lorry to the gallery, it would be in a wooden box on a trolley in a corridor, next to the bins.

Castellani made them go through it minute by minute. If you had the box, where did you go then? The actor walked it, in his mind, out past the bins and round the corner, and was stopped by a locked gate. Who had the key? The bakery did, it turned out, for the morning delivery.

They found nine ways of doing it. Not one of them involved a sledgehammer. The 140-page plan was relevant to two.

## What the exercise could not do
The registrar was uneasy about it. They had just made it all up, she said. They did not have any evidence that a thief would think like the cafe manager.

He agreed that it proved nothing about what a thief would do. It was not a prediction. But when the cleaner had wheeled her imaginary box into the corridor, there really was a corridor, and there really were bins. They had followed what would have to be true, one step after another, in a building that they knew extremely well. It had cost four afternoons and a chocolate coin. The other way of finding out was to wait and see.

And he doubted that they would have come to the corridor by the usual road. He had been asking for years how to keep things safe, and people had always told him about cases and cameras, because that is where one looks when one thinks of safety. Nobody had ever told him about the bakery.

## The changes
The third guard was not hired, and the glass was not replaced. The mask arrived at a door on the other side of the building, at a time known to four people. Contractors needed a new pass for each visit. The bakery was given a different gate. During school visits, one guard was told not to help look for lost children, whatever happened. The total cost was 9,000 euros.

The insurers' own expert came to inspect. He had a checklist, and gave the museum full marks for its cameras. Castellani asked him how he would have stolen the mask. The expert laughed, and then stopped, and asked if he could see the corridor.`,
    answer: {
      summary:
        'Two moves were combined. The question was turned round, from "how do we keep it safe?" to "it has gone, so how was it done?" Then the group worked through the consequences step by step in their heads, because the real test could not be run. Together they found nine routes, seven of which the 140-page plan did not touch.',
      per_model: {
        thought_experiment:
          'Castellani could not stage a real theft of an 80 million euro object, so he ran one in the imagination, under strict rules and in a real building. Walking it minute by minute forced hidden facts out, such as who held the key to the gate. It is disciplined simulation, not speculation, because each step had to be possible.',
        inversion:
          'Asked how to be safe, people named cameras and glass. Asked how they had already failed, the same kind of people named ladders, school parties and a trolley beside the bins. Starting from the outcome to be avoided and working backwards exposed what the forward question had hidden for years.',
      },
      common_mistake:
        'Seeing the front is attractive because the cleaner and the electrician supply the insights. Their knowledge mattered, but they had been there all along and nobody had learned of the corridor from them. What drew it out was the reversed question and the imagined walk-through. Asked the usual question, the staff suggested thicker glass.',
      transfer:
        'Use the pair before a product launch, a wedding or a fundraise. Set the date just after it, announce that it has failed, and have each person say how, minute by minute. Include the people who take out the bins. Then fix the cheap things on the list before you buy any more cameras.',
    },
  },

  {
    code: 'MM-M-028',
    title: 'The Sabotage on Line Four',
    level: 'medium',
    domain: 'Industrial relations',
    setting: 'Biscuit factory · 2013',
    models: ['occam_s_razor', 'hanlon_s_razor'],
    distractors: [
      'falsification_confirmation_bias',
      'narrative_instinct',
      'trust',
      'first_conclusion_bias',
      'tendency_to_stereotype',
      'randomness',
      'incentives',
      'influence_of_stress_including_breaking_points',
    ],
    brief: `During the pay dispute at the Fennimore biscuit factory, Line Four stopped eleven times in three weeks, always on the late shift. The plant manager, Douglas Irvine, had no doubt that it was sabotage. He had hired a private investigator before anyone had looked inside the control cabinet.

## The theory
There was a good deal to support it. Relations were dreadful. The union had balloted for a strike, and the result had been close. The stoppages had begun four days after management withdrew an offer. The late shift was led by a man called Terry Boyle, who was the union's branch secretary and who had once told Irvine, in front of witnesses, that he would "see this place grind to a halt."

The investigator spent two weeks on it and produced a theory that covered everything. Boyle, or somebody acting for him, had obtained the engineer's password. They were using it to trip the line, and wiping the log afterwards, which was why the log did not show anyone signing in. Since the stoppages also happened on two nights when Boyle was off sick, there must be an accomplice. Because the canteen camera showed all of the late shift eating together at the time of the fourth stoppage, the accomplice must have been using a timer.

Irvine had a dismissal letter ready. He had also found out that the maintenance supervisor, Agnes Okoro, had failed to report the first three stoppages for a week. He thought that she might be protecting somebody.

## Another pair of eyes
The company's solicitor had seen a number of these cases go to a tribunal, and she asked for an engineer from another site to look at it first. He was called Piotr Zielinski, and he had no idea who Boyle was.

He asked what was different about the evenings. It was not a trick question. Somebody told him that the packing hall was hosed down at about nine. He asked when the stoppages had started, and went to look at the calendar. In the same week, the cleaning contractor had changed to a new pressure washer.

There was a cable gland at the bottom of the cabinet with a perished rubber seal. When the floor was hosed, a little water got in. It took about twenty minutes to reach a sensor, and the sensor did as it was designed to, and stopped the line. By the morning it was dry.

The log had no record of anybody signing in because nobody had.

Zielinski changed the seal. It cost less than two pounds. Then, because he was thorough, he put the old one back and hosed the floor. After 22 minutes, Line Four stopped.

## Irvine's list
The solicitor went through the matter with Irvine that afternoon. She wrote the investigator's explanation on one side of a page. It needed a stolen password, someone who was able to wipe the log, an accomplice, a timer, and the silence of 26 people. Then she wrote the engineer's on the other side. It needed a wet floor. Each accounted for all eleven stoppages. She asked which he would rather explain to a judge.

He accepted that. But he brought up Okoro, who had sat on three stoppages for a week. That was not a rubber seal, he said. That was a choice.

The solicitor had asked her about it. Okoro had been covering two jobs since the spring, when a vacancy had been frozen. The forms had been on her desk, under some other forms. She had been mortified when she found them. The solicitor had seen the desk, and she believed her.

Irvine said that it seemed very convenient that everyone turned out to be innocent.

She replied that she did not know if everybody was innocent. Boyle might be capable of anything. But a person who was trying to hide something would hardly have filed the forms a week late, with the correct dates on them. That was what it looked like when somebody had too much to do. In 20 years, she said, she had met perhaps four real saboteurs. She had met a very large number of people who were behind with their paperwork.

## Aftermath
The letter to Boyle was not sent. He heard about it anyway, and it took a year for him to be able to speak to Irvine without mentioning it.

The pay dispute was settled in the autumn. Okoro's vacancy was unfrozen. The invoice from the investigator came to 14,300 pounds, and Irvine kept it in the same drawer as the old rubber seal.`,
    answer: {
      summary:
        'Irvine made two errors of the same family. For the stoppages he preferred a theory that needed a password, a log-wiper, an accomplice and a timer to one that needed a wet floor. For Okoro\'s late forms he assumed intent where overwork was enough. One is about how many assumptions an explanation needs, the other about what we assume of people.',
      per_model: {
        occam_s_razor:
          'Each awkward fact, the empty log, Boyle\'s sick nights, the canteen film, forced the sabotage theory to add another part. The perished seal explained all of it with one ordinary cause, and could be tested with a hose. When two accounts cover the same facts, begin with the one that asks you to believe fewer things.',
        hanlon_s_razor:
          'The late forms looked like a cover-up to somebody already expecting one. A frozen vacancy and a buried pile of paper explained them fully, and the correct dates told against concealment. Do not attribute to malice what carelessness, overload or confusion will explain, because those are so very much more common.',
      },
      common_mistake:
        'Confirmation bias is present, as Irvine saw only what fitted. But that names how he became stuck, and not how the solicitor and the engineer got out. They used two rules of preference, for the simpler cause and for the less hostile motive. If you picked only one of the razors, look again: the seal had no motive, and the forms needed no complicated theory.',
      transfer:
        'When a client goes silent, a colleague leaves you off an email, or the numbers will not reconcile, make the two lists. Which explanation needs the fewest things to be true, and which assumes the least about people? Check that one first, since it is usually quick. Hire the investigator afterwards.',
    },
  },

  {
    code: 'MM-M-029',
    title: 'The Fastest Team in the Building',
    level: 'medium',
    domain: 'Technology management',
    setting: 'Bank software division · 2019',
    models: ['relativity', 'velocity'],
    distractors: [
      'incentives',
      'the_map_is_not_the_territory',
      'framing',
      'bias_from_incentives',
      'hierarchical_organization',
      'relative_satisfaction_misery_tendencies',
      'global_and_local_maxima',
      'optimization',
    ],
    brief: `The payments team and the compliance team at a large bank had been building the same system for 14 months, and gave completely different accounts of how it was going. The new head of technology, Farah Siddiqui, was told by each that the other was the problem. Both had figures.

## Two reports
The payments team, led by Marcus Thiele, had delivered 212 pieces of work in the past year. It was the highest figure in the building. They worked late, and they were proud of it. In Thiele's report, the project was racing ahead but was being held up by compliance, who took weeks to approve things and kept changing their minds.

The compliance team, led by Ottoline Reyes, reported that the project was stable and well controlled, but that payments was in constant upheaval. Hardly had they finished reviewing one design than it was replaced by another. As for changing their minds, their rules had not altered in three years. They had them printed and framed.

Siddiqui spent a week with each. She was struck by the fact that no one was lying. Sitting with payments, she could feel it herself. The team was moving, and compliance looked like a wall that kept shifting. Each time they turned round, it seemed to be in a different place. Then she sat with compliance, and it was compliance that was standing still, while payments flew past the window in one direction and then in another.

It reminded her of being on a train, when the one alongside begins to pull out.

## Finding something to measure against
She needed some point that was attached to neither of them. She found it in a letter from the regulator, written before the project started. It listed nine things that the bank had to be able to do by the following June. A payment had to be traceable from end to end. A blocked payment had to be explained to the customer within an hour. There were seven others.

She pinned the nine sentences to the wall, and asked both teams to go through the last twelve months and mark where the system had stood on each, month by month.

After three months, the bank had been able to do two of the nine. After six, it was able to do four. After nine months it was back to three. Now, after 14, it was still three, although they were not the same three.

Thiele could not believe it, and they went through the 212 pieces of work together. They were all real, and most of them were good. In February, the team had built a way of storing payment records. In May, they had rebuilt it, to make it faster. In August they had moved it to a new supplier, and in November they had moved it back. That made 64 pieces of work. The records were now stored, near enough, as they had been in February.

He said quietly that he had thought of those as four achievements.

## The other side of the wall
Reyes had been following this with some satisfaction. Siddiqui turned to her, and asked how it had looked from the other desk.

It was true that the rules had not changed. But the compliance team had answered 80 questions from payments in the past year, and Siddiqui had read the answers. To the people who wrote them, they were consistent: each one applied the same rule to a different design. To those who received them, they said "yes" in March, "no" in June and "only if" in September. Nobody at compliance had noticed this, because from where they sat nothing had moved. It had not occurred to them that a person who can see only the answers cannot see the rule.

## What changed
The weekly report from payments no longer says how much has been done. It has nine lines, and on each there is a small arrow, which points towards the letter, or away from it, or sideways. The first few of these were painful to look at.

The teams were not merged, as some had proposed. But for one week in every month, one person from each sits on the other side. Thiele went first. He came back and said that he had seen his own team go past, and that it had made him feel slightly sick.

In the next five months payments completed 58 pieces of work, which was the lowest figure in the building. By June, the bank could do all nine.`,
    answer: {
      summary:
        'There were two confusions. Each team judged motion from its own seat, and so each honestly saw the other as the one that kept shifting. And payments was measuring how much it moved without asking which way, so 64 pieces of work brought it back to where it had been in February. The regulator\'s letter gave both of them a fixed point.',
      per_model: {
        relativity:
          'What you observe depends on where you are standing. Unchanging rules looked erratic to those who saw only the answers, and busy progress looked like upheaval to those reviewing it. No one was lying. Siddiqui had to sit in both seats, and then find a reference point that belonged to neither.',
        velocity:
          'Speed is how fast you move, and this model adds direction. Two hundred and twelve deliveries with no net movement towards the nine requirements is great speed and almost no progress. The arrows on the new report capture this. Later, 58 pieces of work pointing the same way achieved what 212 had not.',
      },
      common_mistake:
        'Incentives is a reasonable suspicion, as teams often chase whatever is counted. But nobody was rewarded for the 212, and Thiele was sincerely shocked by the arrows. The figure misled him because it lacked a direction. It also leaves the other half unexplained, which is how two honest teams could each see the other one moving.',
      transfer:
        'When two departments each report that the other keeps changing, assume both are describing their view correctly, and go and look from each window. Then find something outside both to measure against. Do the same for yourself: at the end of a busy month, ask not how much you did but how much nearer you are, and to what.',
    },
  },

  {
    code: 'MM-M-030',
    title: 'The Handbook Nobody Could Trust',
    level: 'medium',
    domain: 'Knowledge management',
    setting: 'Engineering consultancy · 2020',
    models: ['thermodynamics', 'friction_and_viscosity'],
    distractors: [
      'inertia',
      'activation_energy',
      'incentives',
      'churn',
      'debt',
      'critical_mass',
      'tendency_to_minimize_energy_output_mental_and_physical',
      'cooperation',
    ],
    brief: `An engineering consultancy of 900 people had spent a year and 1.2 million dollars on writing down everything it knew. The online handbook was finished in January 2018. It was beautifully organised. By the summer of 2020 it was so unreliable that a junior engineer had used it to specify a bolt that had been withdrawn from sale, and the managing partner wanted to know who had let this happen.

## The year of the handbook
The project had been run by a dedicated team of eight. They had interviewed every specialist, removed duplicates, agreed on a structure, and written 3,100 pages. On the day it went live, a sample was checked and 98 percent of the pages were correct. There was a party. The team was then disbanded, because the job was done.

The managing partner's assumption was that something must have gone wrong afterwards. Perhaps somebody had been careless, or had made unauthorised changes. She asked an operations manager, Leocadia Brandt, to investigate.

## What Brandt found
She could not find any event. She took a sample of pages from the backups at three-month intervals and checked how many were still right. After three months, it was 94 percent. After six, it was 89. By the thirtieth month, it was 61.

No one had damaged anything. A supplier had changed a part number. A standard had been revised. An office had moved, and three people whose names were given as contacts had left. In most cases the page itself had not been touched since the day of the party. The world had gone on, and the pages had not. Brandt remarked that a garden does not need a vandal.

She worked out what it would take to keep pace. About 13 pages a week were going out of date, simply through the passage of time. Unless 13 pages a week were being put right by somebody, the handbook would get worse. It was not a matter of whether, but of how fast. The budget for this, since January 2018, had been zero.

## The second question
That explained why it was decaying. But Brandt was puzzled by something else. The firm was full of conscientious people who used the handbook daily. They noticed the mistakes. She asked 40 of them, and 37 were able to name a page that they knew was wrong. The junior engineer's own supervisor had known about the bolt.

Why had nobody corrected it?

She asked the supervisor to show her how. He opened the page. There was no way to edit it, so he had to find a link at the bottom which led to a form. The form wanted a page number, which was not shown on the page. It asked for a category, from a list of 46, a reason, and the name of an approver. He did not know who the approver was. There was a directory, but it was in the handbook, and the entry was out of date. She timed him. It took 26 minutes, and he was interrupted by two telephone calls. The correction would then take around five weeks to be approved.

He said that he had done it twice, in the first year. He was not lazy, and he certainly cared about bolts. But there was always something on his desk that could be finished in less than 26 minutes.

In the thirty months there had been 208 corrections. That was less than two a week, against 13.

## The two remedies
Brandt's first proposal was a small permanent team to look after it: two people, whose job would never be finished. The partners were reluctant, since they had already paid for the handbook once. She told them that they had paid to have it built. They had not paid to have it stay built, and nothing did that by itself.

Two people could manage perhaps five pages a week. The rest would have to come from the 900. So the form was abolished. Each page was given a button that said "This is wrong." Anyone could press it, type a sentence, and go back to work. It took 20 seconds on average. The correction went straight on to the page, marked as unconfirmed, and one of the two looked at it within a day.

In the first month, there were 340 corrections. After that it settled at around 14 a week. In a year, accuracy was back to 91 percent, and it stayed there. It did not stay there in the way that a stone stays on the ground, Brandt told the partners. It stayed there in the way that a plate stays up on a juggler's stick.

They asked her when the project would be complete.`,
    answer: {
      summary:
        'The handbook declined for no reason other than time: 13 pages a week went stale while the budget for upkeep was zero. People who would gladly have repaired it were stopped by a 26-minute form. It needed a steady input of effort, and a path clear enough for that effort to get through.',
      per_model: {
        thermodynamics:
          'Order does not maintain itself. Without a continual supply of energy, any organised thing drifts towards disorder, and no culprit is required. The partners looked for an event and there was none, only a smooth slide from 98 percent to 61. Building order is one cost, and keeping it is another that never ends.',
        friction_and_viscosity:
          'The will to correct pages was there, in 37 people out of 40. The form, the 46 categories and the unknown approver resisted every attempt to act on it, until people stopped trying. Nothing was added to push them harder. Removing the resistance raised corrections from under two a week to about 14.',
      },
      common_mistake:
        'Activation energy is the closest alternative, as the form was a hurdle to be got over. But that describes a one-time threshold, after which a process runs by itself. Here the drag applied to every single correction, for thirty months, and there was no point after which it became easy. Resistance that never goes away is friction.',
      transfer:
        'A CRM, a codebase, a friendship and a filing system all go stale at some weekly rate. Estimate the rate, and see whether anybody is supplying that much repair. If good people notice faults and do not fix them, time how long it takes to fix one. Then shorten that before you ask them to care more.',
    },
  },

  {
    code: 'MM-M-031',
    title: 'Nine Hundred Doors',
    level: 'medium',
    domain: 'Information security',
    setting: 'University IT department · 2021',
    models: ['surface_area', 'leverage'],
    distractors: [
      'bottlenecks',
      'specialization',
      'margin_of_safety',
      'asymmetric_warfare',
      'algorithms',
      'interdependence',
      'efficiency',
      'counterinsurgency',
    ],
    brief: `The university's security team consisted of two people, and in 2020 it had been breached seven times. The vice-chancellor asked its head, Ruaridh Kemp, how many more staff he would need to stop it happening. He asked for a month to think. When he came back, he said that he did not want any more staff. He wanted permission to switch things off.

## The estate
The university had grown for 30 years without anybody minding. Every department ran its own systems. Kemp and his colleague, Imani Farouk, drew up a list of everything that could be reached from the internet. They had expected about 200 entries. There were 912.

There were course websites for courses that were no longer taught. There was a booking system for a squash court that had been demolished. Fourteen separate departments had their own way for staff to sign in. A printer in the chemistry department, for reasons that nobody could remember, could be contacted from anywhere in the world.

They went back over the seven breaches. Six had come in through something that hardly anybody used. The most serious had begun with a website for a conference on medieval drainage, held in 2009.

The team had been spending its time putting locks on things. When a weakness was announced, they would work through the list, updating whatever was affected. With two people they could manage about 15 a week. It took them over a year to go round, and by then the first ones needed doing again.

## The first half
Kemp showed the vice-chancellor a sketch of a castle, with a wall round it and 912 doors. Every new member of staff, he said, would be able to guard another few doors. He would prefer to brick them up.

An attacker needed only one. It hardly mattered how strong the front gate was, if there was a squash court round the back. What counted was how much of the university was exposed to the outside. Each thing that was exposed was a chance for somebody, whether or not it was any use to anyone inside.

They wrote to the owner of each system, and asked if it was still needed. If there was no reply within a month, it was disconnected, and kept for a year in case anyone complained. There were 11 complaints. By the end of the year, the number of systems that could be reached from the outside was down from 912 to 130. The printer went on printing, but only for chemists.

## The second half
This left 130, which was still a great deal for two people. Kemp and Farouk could not have looked after them well one at a time. So they looked for a place where a small amount of effort would move a lot of them at once.

They found it in the 14 ways of signing in. In five of the seven breaches, whatever door had been used, the attackers had gone on to use a stolen password. The two of them spent eleven weeks doing nothing except building a single way to sign in, with a code sent to a telephone, and then connecting the 130 systems to it.

After that, a change made in one place took effect in all 130. When it was found that a certain kind of telephone code could be intercepted, Farouk replaced it on a Tuesday afternoon, by herself, in about two hours, for 41,000 people. In the past it would have meant 14 separate projects, and she reckoned that they would have finished some time in 2023.

She was also clear about the risk of this. The long arm worked in both directions. If someone got hold of the single sign-in, they would have the lot. So it was given a good half of the team's attention, permanently, and nobody could alter it alone.

## The result
There was one breach in 2021, and it was found within the hour. The neighbouring university, which was about the same size, had seven people in its security team and had been breached five times that year. Its head came to see how it was done, and asked Kemp what software he was using.

Kemp showed him the list of the 782 things that they no longer had. The visitor studied it politely, and asked what they had replaced them with.`,
    answer: {
      summary:
        'Two people could not guard 912 exposed systems, so they first reduced how much there was to attack, from 912 to 130. Then they found the one point, sign-in, where eleven weeks of work would act on everything that remained. The first step shrank the problem, and the second multiplied their effort on what was left of it.',
      per_model: {
        surface_area:
          'The more of something is exposed to the outside, the more chances there are for the outside to act on it. Six of the seven breaches came through things that almost nobody used, so exposure was pure cost. Bricking up doors did more than guarding them would have, because an attacker needs only one.',
        leverage:
          'A small force applied at the right point moves a large load. The single sign-in let one person change the protection of 41,000 people in two hours. Farouk\'s warning is part of the model: the same arm that multiplies your effort multiplies an attacker\'s, and so the point itself must be guarded most heavily.',
      },
      common_mistake:
        'Efficiency sounds right, as two people outperformed seven. But they did not get faster at locking doors. At 15 a week, even a doubling of speed would have left them months behind. They changed how many doors there were and where they stood. Efficiency describes how the result looks and does not say how it was done.',
      transfer:
        'It suits any small team facing a large area. A startup supporting nine products for forty customers should first cut the products, and then look for the one fix that would remove half of the tickets. Do it in that order. There is no sense in building a long lever to move things that you could simply have thrown away.',
    },
  },

  {
    code: 'MM-M-032',
    title: 'The Clinic Down the Road',
    level: 'medium',
    domain: 'Primary healthcare',
    setting: 'Rural clinics · 2018',
    models: ['activation_energy', 'catalysts'],
    distractors: [
      'social_proof_safety_in_numbers',
      'incentives',
      'critical_mass',
      'friction_and_viscosity',
      'leverage',
      'inertia',
      'replication',
      'feedback_loops',
    ],
    brief: `Everyone agreed that the 46 rural clinics should stop using paper. The health ministry had supplied tablets, software and training, and two years later 44 of them were still using paper. The two that had changed were next door to each other, and were delighted with it.

## The two that worked
Dr Salome Mwangi was sent to find out what was special about them. She found that they had no more staff than the others, and no better electricity. The nurse in charge of the first clinic, Eunice Wafula, told her that the new system saved her about two hours a day. She would not go back to paper if she were paid.

Mwangi asked if it had been easy to begin with. Wafula laughed. It had been the worst three weeks of her life. All of the 4,000 patient records had to be typed in. During that time, both systems had to be used at once, because half of the patients were in one and half in the other. The queues had gone out of the door, and people had shouted at her. In the second week, she had very nearly put the tablets back in the box. By the fourth week it was simply quicker, and it had looked after itself ever since.

What had kept her going? A cousin of hers, who was good with computers, had been staying with her at the time.

## The others
Mwangi visited 20 of the 44. She had expected to find resistance, or ignorance, and there was very little of either. Almost all of them believed that the new system would be better. Eleven of them had actually started. They had got through four days, or eight, or in one case 15, and had then fallen back on paper, as Wafula nearly had. One nurse had been within about 600 records of the end.

It was no use telling them that the system would save two hours a day. They knew that. The two hours were on the far side of something, and they had not been able to get over it.

The ministry had been thinking of it as a slope, and had been trying to make people want to climb it. It had offered bonuses. It had sent posters. But the clinics had not failed for lack of wanting. What was needed was a large amount of effort, all in one go, at the beginning, and any smaller amount achieved nothing. If you pushed for two weeks and then stopped, you did not get two-thirds of the benefit. You rolled back down to where you had started.

## Wambui's motorbike
Mwangi asked the ministry for two people and a motorbike. The two were called Grace Wambui and Kevin Otieno. They would go to one clinic, stay for five days, and then go on to the next.

They did not do anything that the clinics could not have done for themselves. On the first evening they brought in six secondary school pupils, who typed in records at a fixed rate per hundred. By the third day, all of them were entered. Wambui stood beside the nurse for the first two mornings, and Otieno managed the queue. On the fourth day they mostly drank tea. On the fifth, they packed their things and left.

What had taken Wafula three weeks now took three days, and with far less shouting. The hill had not gone away. It was only a good deal lower when they were in the room.

There was a discussion at the ministry about whether they should stay longer, or if each clinic should be given someone of its own. Mwangi said that there was no need. She pointed out that Wambui and Otieno left behind nothing except a clinic that worked. They were not a part of it. Nor were they used up by it. They arrived at the twentieth clinic just as they had been when they arrived at the first, apart from being rather better at tea.

## The count
In eleven months, the two of them went to all 44 clinics. Forty-three were still using the tablets a year later. In the one that was not, the roof had come off.

The bonuses had cost 38 million shillings and had moved nobody. The two people, with their pupils and their petrol, had cost six.

Wafula met Wambui at a training day and told her that she could have done with her two years ago. Then she thought about it, and said that in fact she had had one. He had been sleeping on her floor.`,
    answer: {
      summary:
        'The change paid for itself, but only after an intense burst of effort that most clinics could not sustain. Eleven began and slid back. Wambui and Otieno did not add motivation or stay on as staff. They lowered the initial hump from three weeks to three days, and then moved on, unchanged, to the next clinic.',
      per_model: {
        activation_energy:
          'Some changes need a minimum push before they will go at all, and then they sustain themselves. Stopping at eight days, or with 600 records to go, left nothing behind. That is why the bonuses failed: the clinics already wanted the result. They could not get over the barrier in front of it.',
        catalysts:
          'A catalyst speeds up a change by lowering what is needed to start it, and is not consumed in the process. The two visitors fit exactly. The clinics ended up where they would have been anyway if they had got over the hump, and the pair arrived at the twentieth as able as they had been at the first. So had Wafula\'s cousin been.',
      },
      common_mistake:
        'Friction and viscosity is the near miss. But friction drags on something for as long as it moves, and here there was no difficulty at all after the fourth week. The effort was concentrated at the beginning, and vanished once it had been overcome. If the obstacle had been friction, then the clinics would have needed permanent help. They needed five days.',
      transfer:
        'Changing accounting software, starting to exercise and opening in a second city have the same shape. Do not spread the effort thinly, since half a push gives you nothing. Clear a few days, bring in somebody who has done it before, get over the top, and let them go. A borrowed expert for a week is often better than a new employee.',
    },
  },

  {
    code: 'MM-M-033',
    title: 'The Reporters and the Statisticians',
    level: 'medium',
    domain: 'Journalism',
    setting: 'Regional newspaper · 2014-2018',
    models: ['alloying', 'specialization'],
    distractors: [
      'cooperation',
      'ecosystems',
      'trade_offs',
      'critical_mass',
      'interdependence',
      'evolution_part_two_adaptation_and_the_red_queen_effect',
      'circle_of_competence',
      'emergence',
    ],
    brief: `In 2018, a regional newspaper with 60 journalists won the national prize for investigative reporting, ahead of papers ten times its size. Its editor, Caoimhe Brennan, had failed at the same thing twice before. She said that she had learned more from the failures.

## The first attempt
In 2014, Brennan had wanted her paper to be good at stories hidden in public records. She sent all 60 of her journalists on a course in data analysis. They were bright, and most of them enjoyed it.

A year later, she had 60 people who could make a chart. None of them could have found the error in a hospital's mortality statistics, and a couple of them had printed one. At the same time, her crime reporter had not had time to sit in the back of the magistrates' court, which was where her stories came from. The paper was slightly better at one thing and slightly worse at everything else. Brennan had asked everybody to be able to do everything, and had got a good deal of competent work that nobody would remember.

## The second attempt
In 2015 she did the opposite. She recruited three real statisticians, and let her reporters go back to reporting. Each now did only what they were best at, and within months the quality of both was obvious. The crime reporter broke two stories. The statisticians, who worked in a quiet room on the third floor, produced a paper on ambulance response times that was, according to a professor who read it, good enough for a journal.

It was published on page 19. Nobody read it. It contained a truly shocking fact, in the second appendix, in the form of a coefficient. The statisticians had not realised that it was shocking, because they had never waited for an ambulance on the Ballyroan estate. The reporter who covered Ballyroan had not realised that it was there, because she had not got beyond the abstract.

Now Brennan had two excellent departments, and each of them was missing what the other had. She had been to university in a steel town, and it made her think of the works there. If you put a bar of iron next to a heap of carbon, she said, you do not have steel. You have a bar of iron and a heap.

## The third attempt
In 2016 she moved the statisticians down to the newsroom. She did not do this so that people might chat. She made up pairs. One statistician and one reporter were given a single desk, a single story, and a single byline, for three months at a time.

It was hot work at first. In the first pair, Ruth Adeyinka, the crime reporter, and a statistician named Mikael Sund barely spoke for a week. He thought that she jumped to conclusions. She thought that he would rather be correct than useful. But each of them stayed what they were. He did not learn to doorstep a councillor, and she did not learn what a hazard ratio was. Brennan had been quite firm about it. She did not want two people who were each half of something.

In the fifth week, Sund mentioned that the figures for one coroner's district were slightly too tidy. It was a curiosity to him, and he was about to move on. Adeyinka asked which district it was. She knew the coroner's clerk. She knew that he had bought a boat.

That was the story that won the prize. Neither of them could have found it alone, as the judges remarked, and that is commonly said of any partnership. Brennan thought that there was more to it. She did not believe that the whole of the paper's resources, laid end to end, contained that story anywhere. Sund did not have a part of it, and nor did Adeyinka. It existed only when the tidy numbers and the boat were at the same desk.

## The proportions
Other editors came to see how it worked. Several went home and hired a great many statisticians. Brennan advised against it. She had tried a pair with two statisticians and one reporter, and it had turned into the third floor again. Two reporters and one statistician had argued him into submission. She had settled on three pairs, out of 60 people. The rest of the paper carried on as it had before.

One visitor asked if she would not find it cheaper to hire people who could do both. She said that she had once had 60 of them.`,
    answer: {
      summary:
        'Brennan needed two things in the right order. Making everyone a generalist gave weak metal, so she let people be excellent at one thing. But excellence kept on separate floors stayed separate. Only when unlike experts were fused, in pairs and in the right proportion, did a strength appear that neither of them had.',
      per_model: {
        alloying:
          'Combining different elements can give a material stronger than any of its ingredients, but only if they are properly joined and in the right ratio. The third floor was iron beside carbon. One desk, one byline and three months of heat made steel, and the failed trios show that the proportions mattered as much as the ingredients.',
        specialization:
          'Concentrating on one thing brings a depth that spreading out cannot. The course for 60 people produced charts and cost the paper its crime stories. Brennan protected depth even inside the pairs, by refusing to let Sund become half a reporter. Without two real experts there would have been nothing worth fusing.',
      },
      common_mistake:
        'Cooperation is what most readers see, since two people worked together. But the third-floor statisticians were perfectly cooperative, and it achieved nothing. Willingness was never lacking. What made the difference was the joining of unlike capabilities so closely that a tidy number and a boat could meet, which is a claim about composition and not about goodwill.',
      transfer:
        'A founding team of three salespeople and a team of three who can each do a bit of everything are both weak metals. Hire for real depth, and then force the depths together on one problem with one name on it. Watch the ratio. And do not mistake having both departments in the building for having the alloy.',
    },
  },

  {
    code: 'MM-M-034',
    title: 'The Field Where Nothing Died',
    level: 'medium',
    domain: 'Agriculture',
    setting: 'Cotton district · 2008-2017',
    models: ['evolution_part_one_natural_selection_and_extinction', 'second_order_thinking'],
    distractors: [
      'evolution_part_two_adaptation_and_the_red_queen_effect',
      'law_of_diminishing_returns',
      'incentives',
      'feedback_loops',
      'regression_to_the_mean',
      'efficiency',
      'denial',
      'randomness',
    ],
    brief: `In 2009, the cotton farmers of the Vellar district were sold a spray that killed 99.5 percent of bollworms. By 2016 it was killing about a third. The manufacturer tested the product and found that nothing in the bottle had changed.

## The good years
The first season had been a wonder. Farmers who had been losing a quarter of their crop lost almost nothing. The agricultural officer for the district, Kaveri Raman, had recommended the spray herself.

She had only one reservation, and it was about the instructions. The manufacturer's leaflet said that one part of every field in five should be left unsprayed. It did not explain why. The farmers thought that it was a strange thing to put in a leaflet. Why would anybody leave a fifth of his crop for the worms to eat? The dealer said that it was a legal formality. A farmer called Selvam, who was a careful man, left his fifth in the first year. The worms ate it. His neighbours lost nothing, and had a good laugh about it. The next year he sprayed it all, like everybody else.

By 2010, every field in the district was being sprayed from edge to edge. It was the obvious thing to do, and for anyone looking at one season it was also right.

## What was left
Raman did not understand what had happened until she had a visit from an entomologist called Dr Philip Oduya, in 2015. He asked her what happened to the other half of one percent.

She said that there were hardly any.

He agreed that there were hardly any. But who were they? They had not survived by being lucky, or at least not all of them had. Among many millions of worms, a very few had happened to be born with some small difference that made the spray less deadly to them. It had been there before the spray was invented. It had been no use to them at all, and had probably been a slight disadvantage. Then one summer, everybody else died.

In the following spring, all of the moths in the district were looking for mates. In an ordinary year, one of the odd ones would have met a normal one, since there were millions of those, and the difference would have been diluted. But now there were no normal ones. There was not a single unsprayed corner for them to have grown up in. So the odd ones met each other.

The farmers had not taught the worms anything, he said. No worm had learned to put up with the spray. They had just removed, very thoroughly and at their own expense, every worm that couldn't.

## The fifth part
Raman got out the old leaflet and looked at it again.

The unsprayed fifth had never been for the farmer's benefit that season. It was there to keep a crowd of ordinary moths alive, so that whatever came out of the sprayed part would find ordinary partners. It was a nursery for the kind of worm that could still be killed. The cost was plain, and fell due in the first year. The benefit would come in the seventh, and it would look like nothing happening.

Nobody had asked, she said later, "And then what?" She had not asked it either. She had seen that the leaflet looked odd, and had passed on. It would have taken one paragraph to explain, and nobody had thought to write it, possibly because it would have made the product harder to sell.

Selvam was rather bitter about it. He had done the right thing for one year, and it had been of no use. Oduya was obliged to tell him that this was true. A nursery on one farm in 1,100 would have made no difference.

## Starting again
A new spray, with a different action, came on the market in 2017. The price was higher. The dealer had a poster that said "Kills 99.8%."

Raman held 31 village meetings before a single bottle was sold. She did not talk about the 99.8. She talked about the other 0.2, and drew them on the blackboard. The farmers knew a great deal about breeding, as it happened, since all of them kept cattle, and it did not take long. An old man at the back said, "So we have been keeping the bad bulls."

They agreed that the unsprayed fifth would be marked out by the village, and not by the farmer, in blocks at the edge, and that everybody would share the loss. In the first year it came to about four percent of the crop.

The spray was still killing 99 percent in the sixth season. People sometimes ask Raman what the result of the scheme has been, and she finds it quite hard to put into words.`,
    answer: {
      summary:
        'The spray did not weaken. It removed every worm that it could kill and left the few it could not, which then bred with one another because no ordinary partners remained. The unsprayed fifth existed to prevent this, but its cost came in the first year and its benefit in the seventh, and nobody asked what would follow a perfect season.',
      per_model: {
        evolution_part_one_natural_selection_and_extinction:
          'Variation already existed, the spray decided which variants survived, and the survivors passed on what had saved them. No worm adapted or learned. Oduya\'s point about removing those that could not cope is the mechanism precisely, and the old man\'s "keeping the bad bulls" is the same insight from the cattle yard.',
        second_order_thinking:
          'Spraying everything was right for one season and ruinous over seven. The leaflet contained the longer view without explaining it, so a sensible-looking instruction to lose a fifth of the crop was dropped. "And then what?" is the question that nobody asked, and Raman built the second campaign around asking it first.',
      },
      common_mistake:
        'The Red Queen effect is the trap. That is an arms race, in which each side responds to the other and both must keep running. Until 2017 only one thing happened here: a filter was applied to a population. Nobody at the company was improving the spray in reply. If you chose it, you were probably thinking of the second spray, but the lesson there was how not to begin a race.',
      transfer:
        'Any strong filter breeds whatever gets through it. Harsh exams select for people who are good at exams, and strict spam rules leave the cleverest spam. When you remove 99 percent of a problem, look hard at what is left, and ask what the world will be like when it is made up entirely of that.',
    },
  },
];
