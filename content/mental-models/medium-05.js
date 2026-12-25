/* Medium cases 035-042 — two interacting models each.
   The brief must never name either answer. */

module.exports = [
  {
    code: 'MM-M-035',
    title: 'The Town of Coaching Classes',
    level: 'medium',
    domain: 'Education',
    setting: 'Entrance examinations · 2000-2020',
    models: ['scarcity', 'evolution_part_two_adaptation_and_the_red_queen_effect'],
    distractors: [
      'social_proof_safety_in_numbers',
      'law_of_diminishing_returns',
      'bubbles',
      'incentives',
      'relative_satisfaction_misery_tendencies',
      'supply_and_demand',
      'feedback_loops',
      'mutually_assured_destruction',
    ],
    brief: `In 2000, a student preparing for the engineering entrance examination studied for about four months after finishing school. In 2020, the typical candidate had begun at 13, in a town given over entirely to preparing for it. The candidates were better prepared than any generation before them. Almost exactly as many of them got in.

## The town
Anirudh Pillai had taught physics in the town for all of that time. When a researcher called Nandini Rao came to interview him, he took her up to the roof. In every direction there were hostels, and on each hostel there was a hoarding with rows of small photographs on it: last year's successes, with their ranks.

He told her how it had come about. In 1999, one teacher had started a six-month course, and 40 percent of his pupils were admitted. The national rate was about four. It was a very good course. Naturally other people opened six-month courses, and within three years, most of the serious candidates were taking one.

At that point, the course no longer gave anybody an advantage. It only meant that you were not behind. So the first teacher had introduced a course that lasted for a year. That had worked beautifully, for about two years.

After that it was two years, then four. Then there were weekend tests, then daily tests, and then a special class for solving the test papers of the other classes. Every one of these, when it was new, had helped the pupils who had it. Pillai had invented a few of them himself.

## The number
Rao asked how much better the candidates had become. He had kept every paper. In 2003, he had given his best class the examination from 1995, and the average mark was 61 percent. In 2019 he did it again with an ordinary class, and the average was 88. The 2019 class would have walked into any college in the country, he said, if only they had been able to sit the 1995 examination in 1995.

But the examiners had noticed too. Their task was to choose, and they could not choose among people who all scored 88. So the paper became harder each year. The candidates got ready for the harder paper. In 2020, they were running about as fast as human beings could, and were standing where their parents had stood.

She asked why nobody stopped. Pillai said that he had once advised a pupil to stop. She was exhausted, and he had sent her home for three months to play badminton. She was a brilliant girl, and she missed admission by two marks. He had not given that advice again.

## The other number
Rao had been looking at the town, but she kept going back to a different figure, in a government report. In 2000, there had been 9,800 places. In 2020, there were 11,300. Over the same period, the number of candidates had gone from 200,000 to 1.1 million.

She thought about that for some time. Whatever happened in the town, on any day of any of those years, there would be 11,300 successes and more than a million failures. Not one hour of all that study had created a place. If every candidate had studied half as much, the same number would have got in, and very probably they would have been the same people.

The places were what everything else followed from. If there had been room for all who were able enough, there would have been no reason to be better than the person in the next bed. It would have been enough to be good. And the fewer places there were for each candidate, the more it was worth paying to be one step ahead, and the more certain it was that the others would take the same step.

## Two proposals
The ministry was considering two measures. One was to limit coaching to three hours a day. Pillai thought that it would lead to a flourishing trade in private tutors with the curtains drawn. The other was to change the examination completely, so that coaching would be useless. He gave that one 18 months. He already had an idea of what sort of class he would start.

Rao's report recommended neither. She wrote that each of them was addressed to the runners. She proposed that the good colleges should be made larger, and the second-best ones made much better, until there were 60,000 places that a sensible family would be glad of. It would take 15 years, and she admitted that it would be extremely expensive.

A journalist asked her what effect it would have on the town. She said that she hoped the hoardings would come down, because no one would bother to look up.`,
    answer: {
      summary:
        'A nearly fixed number of places meant that only relative position counted. Each advance in preparation helped until rivals copied it and examiners adjusted, and then it became the new minimum. Twenty years of escalation raised the standard enormously, and changed neither the number admitted nor, probably, who they were.',
      per_model: {
        scarcity:
          'Eleven thousand places for over a million candidates is the source of the pressure. Limited supply of something badly wanted makes people pay almost any price for a small edge. Rao\'s proposal acts on this directly, since no quantity of study adds a place, and where there is room for all who qualify there is no need to outrun anyone.',
        evolution_part_two_adaptation_and_the_red_queen_effect:
          'When rivals adapt to one another, everyone must keep improving simply to stay where they are. The six-month course, the year, the four years and the harder papers are successive rounds. The girl who paused for three months and missed by two marks shows why no single runner can stop, even though all would benefit if everyone did.',
      },
      common_mistake:
        'Diminishing returns seems to fit so much extra study for so little gain. But the study was still producing learning, with scores on the 1995 paper rising from 61 to 88. The returns to knowledge were good. What had vanished was the return in position, because everyone else had gained as well. That is a race, not a flattening curve.',
      transfer:
        'Consulting interview preparation, marketing spend between two rivals and ever-longer CVs all work like this. When everyone is improving and nobody is getting ahead, look for the fixed prize. Then decide whether to enlarge it, find another one, or keep running with your eyes open. Banning running shoes will not help.',
    },
  },

  {
    code: 'MM-M-036',
    title: 'The Linemen from Two States Away',
    level: 'medium',
    domain: 'Utilities',
    setting: 'Electricity networks · 1990s-2017',
    models: ['cooperation', 'reciprocity'],
    distractors: [
      'incentives',
      'scale',
      'trust',
      'social_proof_safety_in_numbers',
      'margin_of_safety',
      'interdependence',
      'mutually_assured_destruction',
      'efficiency',
    ],
    brief: `Two days after the hurricane, 340 trucks from eleven other electricity companies were parked in a stadium in the city of Port Renn. A new finance director, Colette Dumas, wanted to see the contract under which they had come. There was a contract. It was two pages long and it did not oblige anybody to do anything.

## The sum
Dumas's company, Renn Power, had 220 line workers. In a normal week they were enough. After a storm on that scale, with 900,000 homes in the dark, they would have needed five months. With the visitors, it took 16 days.

She looked into what it would have cost to be able to manage alone. They would have had to keep 1,900 more line workers and their trucks, every day, for the sake of about two weeks in every ten years. No company could have afforded it. Hers had not needed to. The eleven others did not have the extra workers either. Each had a crew that was about right for a normal week. But storms are not everywhere at once, and so, between the twelve of them, there were nearly always enough people who were having a normal week.

None of them had more than it needed. Together, they had something that none of them could have bought.

## The puzzle
This made it clear why the arrangement was a good one. It did not explain to her why it held. Dumas had spent her career with contracts, and it seemed to her that the sensible course for any one company was obvious. When Renn was in trouble, accept the help. When somebody else was in trouble, be unavoidably detained. It would save money, and in any single year no one could prove a thing.

She put this to the head of operations, Walter Szabo, who had been there for 31 years. He thought about it as if it were a question about the tides.

He showed her a map on his wall with a lot of pins in it. In 1998, after the ice storm, Renn had sent 60 crews north to Haldane Electric. They had been there for three weeks, over Christmas. In 2004, Haldane had been the first to arrive after the flood. In 2011, there was a fire in the west, and Renn had sent 40 crews, although it had been a bad year for them and the board had grumbled. Among the trucks now in the stadium there were 52 from the west. Their foreman had been a trainee in 2011. He had told Szabo that Renn's people had brought their own food, so as not to be a burden, and that his own crews had been told to do the same.

No one kept accounts, exactly. But no one forgot.

## The one that did not come
Dumas counted the pins, and asked about a company that was quite near and that had none.

That was Corvane, Szabo said. In 2006, they had been sent help twice in one season. The following spring they were asked for crews, and said that they were very sorry, but that they had a maintenance programme. The next year it was a reorganisation. Nobody had said anything to them about it. There had been no meeting. In 2013 a tornado went through the middle of Corvane's area. They telephoned round, and it had turned out that everyone had a maintenance programme.

It had taken them 41 days. Since then, there had been a change of management. Last year, Corvane had sent 20 crews to a very small storm down the coast, where they were not really required. They were first to arrive, and they stayed until the end.

There were eight of their trucks in the stadium. Szabo had given them breakfast himself.

## The proposal
Dumas's predecessor had left a plan on her desk for making the arrangement more businesslike. There would be a central agency, a published rate per crew per hour, and a quarterly settlement. It was all quite fair, and she had meant to put it forward.

She took it to Szabo, who read it all the way through. He said that he could see the point of it. But if he had been paid by the hour for the Christmas of 1998, he would have gone home on Christmas Eve.

She did not submit the plan. In the next year's budget she put in a line for helping other people, of about the size of Renn's usual contribution, and labelled it "storm insurance." The board asked who the insurer was. She said that it was rather hard to explain, but that she could show them the map.`,
    answer: {
      summary:
        'Pooling twelve ordinary workforces gave each company a storm capacity that none could afford alone. That is the gain. What held it together, with no enforceable contract, was a long memory of help given and returned. Corvane took and did not give, and found out in 2013 what the map was for.',
      per_model: {
        cooperation:
          'By working together, the companies created something beyond the reach of any member: 1,900 extra workers, available when needed and costing almost nothing in between. The arithmetic depends on storms striking different places at different times. It is a joint gain, and not a transfer from one to another.',
        reciprocity:
          'People return what they are given, in kind and often with interest. The western foreman bringing his own food, six years later, is an example. It also runs the other way, as Corvane discovered. This is what made it unwise to be a free rider, and an hourly rate would have replaced the obligation with an invoice.',
      },
      common_mistake:
        'Trust is certainly there, but it is the residue of the process and not the engine. The companies trusted Haldane because of 2004. Corvane, after losing it, did not win it back by promises, but by turning up early for a small storm and staying late. If you chose trust, ask what had created it, and how a company that had none was able to rebuild it.',
      transfer:
        'Founders who introduce each other to investors, and firms that lend each other analysts in the busy season, run on this. Give early, when it is cheap for you and dear to them, and do not send a bill. If you have fallen behind, do not explain. Turn up first for somebody\'s small storm, and bring your own food.',
    },
  },

  {
    code: 'MM-M-037',
    title: 'The Green Tick',
    level: 'medium',
    domain: 'Hospital operations',
    setting: 'Emergency department · 2022',
    models: ['algorithms', 'tendency_to_minimize_energy_output_mental_and_physical'],
    distractors: [
      'social_proof_safety_in_numbers',
      'the_map_is_not_the_territory',
      'trust',
      'incentives',
      'influence_of_stress_including_breaking_points',
      'commitment_consistency_bias',
      'optimization',
      'pavlovian_association',
    ],
    brief: `The new triage system at St Brannock's was better than the nurses at deciding who should be seen first. This had been shown in a careful trial. The combination of the system and the nurses was supposed to be better still. After a year, it had turned out to be worse than either of them.

## The rule
Before the system, each triage nurse had used his or her judgement, and they varied. Two nurses who saw the same patient would agree on the level of urgency about 68 percent of the time. On a Friday night it was lower. A patient with chest pain might be put in the first group by one and in the third by another.

The new system replaced this with a fixed set of steps. The nurse entered eleven items, such as age, pulse, temperature and main complaint. A series of questions followed, each depending on the answer to the last, and at the end came a level from one to five. It did not get tired. It did the same on Friday night as on Tuesday morning, and the same for a quiet patient as for a noisy one. Given the same eleven items, it always gave the same answer. In the trial, it had matched the verdict of a panel of consultants 86 percent of the time, and the nurses alone had managed 79.

It was known where the other 14 percent came from. The eleven items did not include everything. It could not see that a man was grey, or that a mother kept saying that her child was not himself. The hospital had thought about this. The nurse would be shown the recommended level, and would then look at the patient and either accept it or change it. In principle, the machine would provide consistency, and the nurse would catch the exceptions.

To accept it, one pressed a green tick. To change it, one pressed a grey arrow, chose a new level, selected a reason, and typed a sentence.

## The year
Dr Yewande Bello, who had helped to bring the system in, looked at the figures after twelve months. In the first month, nurses had altered the level for 13 percent of patients, which was almost exactly what one would have hoped for. By the third month it was 6 percent. By the twelfth, it was 0.8.

The system had not improved. The proportion of patients whom it misjudged was the same as ever. It was just that nobody was now telling it so.

She sat behind the desk for a week. She noticed that the nurses had stopped looking up at the moment when the level appeared. They used to look at the screen, then at the patient, then at the screen. Now they looked at the green tick. The average time between the level being shown and the tick being pressed was 1.1 seconds.

They were good nurses. She asked one of them, Tobias Renner, about a patient from that morning, a woman with a sore back who had been given a four. Did he think that it was right? He thought back. He said, slowly, that now that she asked, the woman had been sweating. It had been a cold morning. He had seen it. He had not put it together with anything. He went to find her, and she was moved to the front.

He was very much shaken. He said that it had not felt like deciding not to think. It had just felt as though it had been taken care of.

## What was wrong
The managers proposed a training day on staying alert. Bello was not hopeful. There was nothing the matter with the nurses' knowledge or with their motives, or with the rule either, which was doing exactly what a rule does. The trouble was the place where the two of them met. The hospital had put a sensible answer in front of a busy person, and had made agreeing with it take one second, and disagreeing take 40. Then it had asked them, 90 times a shift, to please do the harder thing if they thought it necessary. Water would have had more character, she said.

The hospital changed the order. The nurse now looks at the patient first, and enters a level before the system will show its own. If the two agree, nothing more is required. If they differ, both appear side by side, and there are two buttons of the same size. Neither is green.

It takes six seconds longer for each patient. In the year that followed, the combined judgement matched the consultants' 93 percent of the time.

Renner told her that he preferred it, although he was more tired at the end of the day. He said that for about a year he had been going home feeling quite fresh, and that he ought to have wondered why.`,
    answer: {
      summary:
        'The step-by-step rule brought consistency that human judgement lacked, with a known blind spot that nurses were meant to cover. But accepting took a second and objecting took 40, and minds given a ready answer stop working on the question. Overrides fell from 13 percent to 0.8, and the blind spot went uncovered.',
      per_model: {
        algorithms:
          'A defined sequence of steps gives the same output for the same input, whoever is on duty and however late it is. That is why it beat the nurses, 86 to 79. It is also why it had limits: it acts only on what it is given, and a grey face was not among the eleven items. It did its job, and so needed something alongside it that did another.',
        tendency_to_minimize_energy_output_mental_and_physical:
          'We take the path that uses the least effort, and thinking is effort. Renner did not choose to stop looking. It felt as if it had been taken care of. Bello\'s redesign accepts this as a fact of nature. By asking for the nurse\'s view first, and making the buttons equal, she removed the easy way round.',
      },
      common_mistake:
        'The map and the territory fits the system\'s eleven items, which do leave things out. But the hospital knew that from the start, and planned for it. The failure was in the safeguard. What needs to be explained is why nurses who could see the sweat stopped using what they saw, and that is about the economy of effort.',
      transfer:
        'It applies whenever people review a machine\'s work: loan approvals, code suggestions, contract summaries. "A human checks it" means little if checking takes 40 seconds and agreeing takes one. Have the person commit to a view first. And if the job has begun to feel restful, find out what you have stopped doing.',
    },
  },

  {
    code: 'MM-M-038',
    title: 'The Forum That Grew Up',
    level: 'medium',
    domain: 'Online communities',
    setting: 'Hobbyist forum · 2009-2016',
    models: ['scale', 'emergence'],
    distractors: [
      'critical_mass',
      'cooperation',
      'churn',
      'gresham_s_law',
      'replication',
      'hierarchical_organization',
      'ecosystems',
      'feedback_loops',
    ],
    brief: `For three years, a website about repairing old radios was one of the kindest places on the internet. It had no rules at all. Then it had 40,000 members, and its founder, Gwilym Price, was thinking of shutting it down.

## Two hundred people
Price had started the forum in 2009. By 2012 it had about 200 regular members, and visitors used to remark on how it worked. A beginner who posted a photograph of a burnt-out set would have three careful answers by the evening. Nobody was rude. People marked their own questions as solved, and left a note for the next person. The older members let newcomers answer the easy ones, so that they could learn.

A sociologist, Dr Hye-jin Paik, had come across it at that time and written to Price to ask how he had designed it. He told her that he had not. He had put up a page where people could type. There had never been a policy on beginners. She studied it for a few weeks, and thought that she could see how it was done. Each member seemed to be following one or two small habits. Answer if you can. Don't answer if somebody has already said it. Thank people by name. None of them had any idea of the whole, and there was nobody in charge of it. But when 200 people did these things at once, the result was a patient and rather wise teacher, who was not any one of them.

She had asked some of the members who it was that made the place so friendly. Each had named somebody else.

## Forty thousand
In 2014 there was a television programme about restoring old radios. In five months, the membership went from 900 to 40,000. Price was proud, and bought a bigger server. As far as the technology went, everything ran perfectly.

By the autumn it was hardly recognisable. Questions went unanswered for days. The same one was asked 30 times in a week. There were quarrels, and somebody was threatened over a capacitor. Price supposed that a worse kind of person had arrived.

Paik, who had kept in touch, doubted it. She compared the new members' first posts with those of the 200, and they were just as polite. She found, besides, that most of the old members were still there and still had the same habits. It was only that the habits had begun to do something different.

"Answer if you can" had worked when there were six questions a day. Now there were 1,100, and the same 50 people were able to answer the difficult ones. "Don't answer if somebody has already said it" had relied on everybody reading everything, which was easy with six. "Thank people by name" had meant something when you were going to meet that name again tomorrow. Among 200 people, somebody who was rude on Monday was talking to the same people on Tuesday. Among 40,000, he would never see them again.

None of the rules had been broken. They had all been the right rules for a village, and no one had noticed that they were rules for a village, because no one had ever noticed that they were rules.

## What Price tried
His first idea was to write down what had made it good. He drew up a code of conduct in 24 points, based on how the 200 had behaved. It was admirable, and had no effect. You could not order 40,000 people to be a village, any more than you could tell a crowd to be a dinner party.

His second was to appoint 60 moderators and be strict. This reduced the quarrels. It also reduced everything else. It was orderly, and nobody learned anything.

Paik suggested that he think about what the small habits had needed in order to work, and not about what they had produced. They had needed people to see everything, and to meet again.

He divided the forum into rooms. A new member was put in a room with around 150 others, according to the make of radio, and saw only that room to begin with. When a room reached 250, it split in two. There was one large hall, for announcements, where nobody could reply. He got rid of the code of conduct.

For some weeks, nothing much happened. Then, in one room after another, something began that he recognised. It was not the same in each. The room for valve sets was rather formal. The one for car radios had a running joke about a goat. But in nearly all of them, a beginner with a photograph would have three answers by the evening.

Price wrote to Paik to say that it had come back. She replied that she thought it was probably new, and that there were 170 of them.`,
    answer: {
      summary:
        'The forum\'s kindness was never designed. It arose from small habits followed by people who read everything and met again daily. Those conditions held at 200 and vanished at 40,000, though the people and the habits were the same. Price could not decree the result, but he could restore the size at which it would arise.',
      per_model: {
        scale:
          'Systems do not simply get bigger. They change in kind, and what works at one size may fail at another. Six questions a day and 1,100 are different problems. Nobody had become worse. Rules that suited a village stopped working in a city, and rooms that split at 250 kept each part at a size where they still did.',
        emergence:
          'The patient, wise teacher was a property of the whole, and could not be found in any member, as each of them pointed to someone else. It came from simple local interactions without a plan. That is why the 24 points failed, since they described the outcome, and why each new room grew its own version, goat included.',
      },
      common_mistake:
        'Critical mass gets the direction backwards. It explains why something begins to work once enough people have joined, and this forum was working beautifully at 200 and broke down as numbers grew. If you were drawn to it, notice that there is an upper limit in this case as well as a lower one, and that it was the upper one that mattered.',
      transfer:
        'Startups mourn the culture they had at 20 people and then write it on a wall at 300. The wall never works. Ask what the old behaviour depended on, such as one room, everyone seeing the same problems and meeting again tomorrow, and rebuild those conditions in small units. Expect each unit to come up with its own goat.',
    },
  },

  {
    code: 'MM-M-039',
    title: 'Four Plans for One Runway',
    level: 'medium',
    domain: 'Infrastructure',
    setting: 'Island airport · 2015',
    models: ['equivalence', 'trade_offs'],
    distractors: [
      'optimization',
      'framing',
      'commitment_consistency_bias',
      'global_and_local_maxima',
      'first_principles_thinking',
      'margin_of_safety',
      'law_of_diminishing_returns',
      'supply_and_demand',
    ],
    brief: `The island of Tesmar needed its airport to handle 50 flights a day in place of 30, and there were four plans. The council had been arguing about them for two years. When a retired bridge engineer, Solveig Aune, was invited to advise, she began by asking the council to stop looking for the best one.

## The four plans
Plan A was to lengthen the runway by 600 metres, into the bay. Plan B was to keep the runway and build a second taxiway, so that aircraft could clear it more quickly. Plan C was to leave the ground alone, and install a landing system that would let planes come in closer together. Plan D was to do no building at all, but to change the prices so that airlines used larger aircraft, and 30 flights would carry as many people as 50.

Each plan had its party. The builders and the harbour people were for A. The pilots liked B. The young liked C, because it was modern. D was supported mainly by an economist. Over two years they had commissioned 14 reports, and each of them set out to show that one of the plans would work and that the others would not.

Aune read all 14. She made a small table with the four plans down one side. In the next column she put the number of passengers who could be handled per year under each. The figures were 1.52 million, 1.49, 1.50 and 1.51.

She told the council that this argument was over. The four plans looked nothing like each other, with one of them made of concrete and one of numbers on a screen. But as far as carrying passengers was concerned, they were the same thing. The council could pick any of them out of a hat, and the island would get its visitors. Anyone who went on claiming that his plan would "work" was telling them something that was true of all four.

There was a certain amount of dismay at this. People had fallen out over it.

## The second table
The mayor, Edvard Lunde, said that in that case he supposed that they should take the cheapest.

Aune said that they could, but she had made another table that she would like them to see. It had the same four plans in it, and seven more columns.

Plan A cost the most, and it would destroy the seagrass where the island's fish bred. But once it was done, it would need hardly any upkeep for 50 years, and larger aircraft would be able to land in an emergency. Plan B took 11 hectares from three farms. It was quick, and it could be done by local firms. Plan C cost very little to begin with. However, it would need specialists from the mainland for ever, and when it broke down the airport would be back to 30 flights until somebody arrived. Plan D cost nothing. But the small airlines would leave, and with them the direct flights to eleven little towns, where many of the islanders had relatives.

"Which one has no drawbacks?" asked a councillor.

None of them had. That was why it had taken two years, she thought. Each party had been waiting for the others to notice that its own plan was the good one. But they had been comparing the four on the one point where there was no difference, and had been treating everything else as an embarrassment, to be mentioned as little as possible. The other seven columns were not flaws in the plans. They were the decision.

## The evening
She asked them to put away the names of the plans, and to talk only about the columns. What would the island least like to lose?

It was a different sort of conversation. A builder who had supported A for two years said that his father had fished the bay. A farmer's daughter said that her family would sell, at a fair price, and had never been asked. The economist asked what the direct flights were for, and an old woman in the public seats told him.

It took one evening. They would give up 11 hectares, and pay the farmers well. They would not give up the bay, or the small airlines, or the ability to mend their own airport. It was Plan B. No one said that it was the best. The minutes record that it was "the one whose cost we would rather bear."

Lunde asked Aune afterwards if she would have made the same choice. She said that she had no idea. She did not live there. On the mainland she would quite possibly have chosen C, and that would have been right too.`,
    answer: {
      summary:
        'The four plans produced the same capacity by utterly different means, so the two-year dispute over which would work was empty. Once that was seen, the real question appeared: each plan gave up something different, and none was free. Naming the losses let the council choose in an evening what 14 reports could not settle.',
      per_model: {
        equivalence:
          'Things that look unlike can be the same in the respect that matters. Concrete, a taxiway, a signal and a price list each deliver about 1.5 million passengers. Seeing this took "it will work" off the table as an argument, freed people from their attachment to one form, and showed where the true differences lay.',
        trade_offs:
          'Choosing one thing means giving up another, and pretending otherwise only delays the choice. Aune\'s seven columns made the sacrifices explicit: a bay, some fields, independence, the direct flights. The minutes have it exactly right. They did not find a plan without a cost. They found the cost that they preferred.',
      },
      common_mistake:
        'Optimization is what the council thought it was doing. That would need one agreed measure on which the plans could be ranked, and on the only agreed measure they tied. Beyond it, the columns could not be added up, since nobody can convert seagrass into spare parts. The task was not to find a peak but to decide what to lose.',
      transfer:
        'Equity against debt, hire against outsource, and two job offers with similar pay are often equal on the headline and opposite in what they cost you. First find the column where they are the same, and cross it out. Then ask of what remains: which of these would I rather live without?',
    },
  },

  {
    code: 'MM-M-040',
    title: 'The Ferry to Skarholm',
    level: 'medium',
    domain: 'Transport economics',
    setting: 'Island ferry route · 2010-2018',
    models: ['monopoly_and_competition', 'supply_and_demand'],
    distractors: [
      'incentives',
      'equilibrium',
      'creative_destruction',
      'mutually_assured_destruction',
      'trust',
      'bias_from_incentives',
      'interdependence',
      'sensitivity_to_fairness',
    ],
    brief: `The price of a car ticket on the ferry to Skarholm was 40 euros in 2010, 95 in 2013, 28 in 2015, and 55 in 2018. The islanders had a story about each of these prices, and in every story there was a villain. A transport economist called Fintan Doyle was asked by the county to find out what had really happened.

## 2010 to 2013
Two companies had run the route until 2011, when one of them bought the other. The remaining operator, Strandline, had put the fare up from 40 euros to 95 over two years. It had also cut the evening sailing, and stopped repainting the lounge.

The islanders said that the new owner was greedy. Doyle met him, and found him much the same as the old one. What had changed was that a family with a car no longer had anywhere else to go. The water was 18 kilometres wide. Before, when either company had thought of charging 95, it had only to look across the harbour. Now there was nobody across the harbour.

But he noticed that Strandline had stopped at 95. It had not gone to 200. Doyle asked why not, and the owner showed him a graph. In the spring they had tried 110 for a month. The islanders had paid it, because they had to, but the summer visitors had gone somewhere else, and the takings were down. A single seller could choose his price, but not how many people would pay it.

## 2015
In 2014, a second operator, Nordkyst, started up with one ship, encouraged by the 95 euros. Within a week Strandline had dropped to 70. Nordkyst went to 60. By the spring of 2015 a ticket was 28 euros, the evening sailing was back, and there was free coffee. The islanders were delighted, and declared that Nordkyst had saved them.

Doyle was not so sure that it was a rescue. He counted the spaces. There were now 640 a day for cars, and on an average day 300 cars that wanted to cross. Each ship was sailing more than half empty. A space that has not been sold when the ramp goes up is worth nothing, so both of the companies were willing to sell the last ones for practically anything. The fare did not say what it cost to run a ship. It said that there were too many spaces.

It couldn't last, and it did not. Nordkyst went bankrupt in the autumn of 2016.

## 2018
What puzzled the islanders was what had happened after that. Strandline was alone again, and they expected 95. The fare went up to 55, and stayed there.

Some said that the owner had learned his lesson. Others thought that he was afraid of the county. Doyle went to look at the harbour. Nordkyst's ship had been sold, but the ramp and the ticket office were still there, and the county, which owned them, had advertised that any licensed operator could use them at a month's notice. Two companies had made enquiries. Strandline's owner knew about them. At 95, he said, one of them would be here by June. At 55 it was not worth their while.

There was only one ferry company, but it was behaving as if there were one and a half.

Doyle had expected that to be the whole of the story. But in August of 2018, the fare for a Friday evening went up to 80, and people wrote to the newspaper to say that the old days had returned. He checked. There had been a music festival. On that Friday, 900 cars had wanted to cross, and there were 320 spaces. No one had become any greedier between the Thursday and the Friday, and nobody had left the harbour. There were more people who wanted to go than there were places for them. On the Tuesday it was 55 again.

## The report
The county had been thinking of fixing the fare at 40 euros by law. Doyle's report was four pages long. He wrote that when a price changed, there were always two questions to ask, and that the islanders had been asking neither. Who else could they buy it from? And how many people wanted it, compared with how much there was?

In 2013, the answer lay in the first one. On the Friday of the festival it lay in the second. A law fixing the fare at 40 would do some good for the first, and on the festival Friday, there would be 900 cars in a queue at 40 euros, and 580 of them would still not get across.

He recommended that the county should keep the ramp in good repair.`,
    answer: {
      summary:
        'Two forces moved the fare. The number of rivals, real or possible, decided how much freedom Strandline had over the price: none in 2010, plenty in 2013, some in 2018. The balance between cars and spaces explained the rest, from 28 euros with half-empty ships to 80 on a festival Friday.',
      per_model: {
        monopoly_and_competition:
          'With no alternative across 18 kilometres of water, the single operator could more than double the fare and let the lounge peel. A rival reversed it within a week. The cleverest detail is 2018, when a usable ramp was enough. The threat of entry held the price at 55 without a second ship, and so Doyle wants the ramp maintained.',
        supply_and_demand:
          'Price reflects how much is wanted against how much is available. Six hundred and forty spaces for 300 cars gave 28 euros, and 320 spaces for 900 cars gave 80. Even the sole seller faced it at 110, when visitors stayed away. The festival case shows that a legal price would not create a single extra space.',
      },
      common_mistake:
        'Fairness and greed fill the islanders\' stories, and their feelings are real. But the owner\'s character was the same throughout, while the fare went from 95 to 28 to 55 to 80. Something that stays constant cannot explain something that moves. Look at what did change: who else was in the harbour, and how many cars were in the queue.',
      transfer:
        'When a supplier, a landlord or a software vendor raises the price, run Doyle\'s two questions before getting angry. If it is the first, find or create a credible alternative, even one that you never use. If it is the second, a second supplier will not help you much. You need to want it on a Tuesday.',
    },
  },

  {
    code: 'MM-M-041',
    title: 'The Best Maps in the World',
    level: 'medium',
    domain: 'Publishing',
    setting: 'Map publisher · 1996-2009',
    models: ['creative_destruction', 'self_preservation'],
    distractors: [
      'denial',
      'inertia',
      'evolution_part_one_natural_selection_and_extinction',
      'commitment_consistency_bias',
      'niches',
      'first_principles_thinking',
      'bias_from_incentives',
      'scale',
    ],
    brief: `Hollis & Crane had been printing road maps for 94 years. In 1997, one of its own employees demonstrated a working version of the thing that would destroy it. The board congratulated her, gave her a prize, and closed the project down. The historian who wrote about the firm, Dr Amadou Sarr, had access to all of the minutes, and he found that nobody in the room had misunderstood what they were seeing.

## The demonstration
The employee was a cartographer called Winifred Lau. She had put the firm's road data on a laptop, attached a satellite receiver to it with tape, and driven three directors round the ring road. A dot moved along the map. When she took a wrong turning on purpose, the screen showed her the way back.

The minutes are quite clear. The sales director said, "This is the end of the paper map." The finance director agreed, and thought that it would take ten years. In fact it took eleven. The chairman said that it was the most remarkable thing he had seen in his career.

## What it would replace
Sarr thought that the usual accounts of such cases missed how total the change was. The new product did not take a share of the old one's market. It took away the reason for it. Everything that Hollis & Crane was good at would be worth nothing: paper that could be folded 400 times without tearing, a printing works with eleven presses, and vans that visited 9,000 petrol stations. Their greatest skill, which was deciding what to leave out so that a page was readable, was of no use at all on a screen that could zoom.

The same thing would create other work. Within 15 years there would be businesses that could not have been imagined in 1997, for bringing dinners, sharing cars and finding lost dogs, all of them growing out of the ground that had been cleared. They would employ perhaps a hundred times as many people as had ever worked in maps. Hardly any of those would be the same people.

## The vote
The board met five weeks later. There were nine people at the table, and Sarr went to some trouble to find out about each one.

The project would need eleven million pounds over four years. The money would have to come from the printing works, which was to be renewed that year. The production director had started there at 16. He was responsible for 340 people, and he had brought most of them in himself. The distribution director ran the vans. The sales director had 60 representatives who knew every petrol station owner by his first name. If Lau's machine succeeded, then every one of those departments would be closed, and it would have been closed by the vote of the person who ran it.

No one said so. The production director said that the technology was not yet mature. The distribution director raised the matter of batteries. The sales director, who five weeks earlier had said that it was the end of the paper map, now said that he thought there would always be a place for paper. The finance director noted that the return on the presses was more certain. These were all reasonable points. They approved the presses, eight votes to one.

Sarr was able to interview the production director in 2008, when he was 80. He asked him if he had believed what he said. The old man replied that he had known quite well what the machine was. "But you were asking me to dig a hole and get into it," he said. "And to take 340 people with me. I don't think I could have done it if you had proved it to me with a slide rule."

The one vote in favour had come from the chairman, who was retiring in the spring.

## The end
Lau left in 1998. She went to work for a firm that made instruments for yachts, which had no presses, vans or representatives, and so had nothing to lose by it. She was in charge of 200 people there by 2004.

Hollis & Crane's best year was 2001. The new presses were magnificent. The firm went into administration in 2009. A maker of telephones bought the road data for a sum that would have paid for Lau's project twice over, and did not want anything else.

Sarr's book was reviewed as a story about lack of vision. He wrote a letter to the journal to correct this. He had counted nine people with excellent vision, he said. The thing that they saw coming was coming for them.`,
    answer: {
      summary:
        'The moving dot did not compete with paper maps so much as abolish the need for them, and it opened up industries that nobody could foresee. The board saw this at once. It voted for the presses because the people round the table would each have had to close their own department, and only the retiring chairman had nothing to protect.',
      per_model: {
        creative_destruction:
          'New ways of doing things grow by making old ones worthless. Folding paper, presses, vans and the art of leaving things out lost their value all together, while dinners, car sharing and lost dogs grew on the cleared ground. Society gained many times over what was lost. The gains and the losses fell on different people.',
        self_preservation:
          'Living things, and the people inside institutions, act to go on existing. The production director knew what the machine was, and could not vote to dig his own hole. The pattern of votes is the evidence: eight people with departments against, one with a retirement date in favour. The arguments about batteries came after the instinct.',
      },
      common_mistake:
        'Denial is the popular reading, and the case is built to rule it out. "This is the end of the paper map" is in the minutes, and at 80 the production director says that he knew perfectly well. In denial, the painful fact is not seen. Here it was seen with great clarity, and voted down, because acting upon it meant voting themselves out of existence.',
      transfer:
        'If you want an incumbent to back what will replace it, do not send better evidence. Look at who votes, and what each of them would lose. Put the new thing in a separate unit with its own budget, and let the person who decides be somebody who will still have a job. Otherwise it will be built by a yacht company.',
    },
  },

  {
    code: 'MM-M-042',
    title: 'The Honey That Disappeared',
    level: 'medium',
    domain: 'Food markets',
    setting: 'Regional honey trade · 2011-2019',
    models: ['gresham_s_law', 'trust'],
    distractors: [
      'supply_and_demand',
      'evolution_part_one_natural_selection_and_extinction',
      'monopoly_and_competition',
      'incentives',
      'social_proof_safety_in_numbers',
      'scarcity',
      'tendency_to_stereotype',
      'equilibrium',
    ],
    brief: `In 2011, the hill honey of the Almora valleys was sold in every market in the region at around 800 rupees a jar. By 2016, one could still buy jars with that label everywhere, at 350. But the honey itself could no longer be found in any of them. The beekeepers were still making it, and had begun giving it to their relatives.

## The syrup
A cooperative officer named Pushpa Bisht had been asked to help them, and she started by finding out what was in the jars. She bought 60 in eleven markets, and sent them to a laboratory. Four were what they said. The rest were between 40 and 90 percent sugar syrup, with a little honey for colour.

It had begun in a small way in 2012. A trader had found that he could stretch one jar into three, and that nobody could tell. It really was very difficult to tell. Bisht had grown up in the valleys, and in a blind test she got five out of ten.

A stretched jar cost 90 rupees to produce. A true one cost about 520, because hill bees are slow and leopards are a nuisance. When both stood on the same shelf, with the same label, a shopper saw two identical jars and took the cheaper one. She was not being careless, because she had no way of knowing that there was any difference.

## The good ones go home
What interested Bisht was what the honest beekeepers had done. They had not gone out of business. They had not lowered their standards either, or at any rate most of them had not. They had simply stopped taking it to market.

An old beekeeper, Kundan Rawat, explained it to her as if it were obvious. The market would give him 350 for a jar, whatever was in it. If he had two jars, and one was honey and the other was syrup, and they both fetched 350, then which would she sell, and which would she keep at home? He had sold some of his neighbour's syrup the year before. His own honey was in the cupboard under the stairs. There were 40 jars.

She went into many houses that winter, and there was a cupboard in nearly every one. The valleys were full of the finest honey in the country. The markets had syrup in them, and the more syrup there was, the lower the price went, and the lower the price went, the more honey went under the stairs. Nobody had driven it out. It had left.

## What the shoppers thought
Bisht then talked to shoppers in the plains. The first ones that she met had been cheated, as they thought, once or twice. But they did not say, "I bought a bad jar." They said, "You can't rely on hill honey." Some of them had stopped buying honey of any kind.

The trouble was not only that there was syrup in the jars. It was that a woman in a shop, holding a jar, had nothing that she could believe. The label meant nothing. The shopkeeper swore that it was pure, but they all swore that. So she would pay only what it was worth to take a chance, and that was 350 at best. In 2011 she had paid 800 without a thought. The difference of 450 rupees had never been for the honey, in a way. It was what it had been worth not to have to wonder.

## Putting it back
The government offered to help with an advertising campaign, with a film star, to say how good hill honey was. Bisht said no. Everybody already knew how good it was. They just did not believe that they were being offered any.

She started with 30 beekeepers. Every jar had a number on the lid. Anybody could send a text message with the number, and be told the beekeeper's name and village, the week when it was taken, and the laboratory's result. One jar in 50 was bought back from shops, without warning, and tested. If one failed, then the numbers of the whole village would stop working for a year. It was the villages that had insisted on that.

They sold in only four shops at first, and never on the same shelf as the others.

The first jars were priced at 700, and moved slowly. In the first year, about one buyer in three sent the text message. By the third year it was one in 40. Bisht was worried by that, until somebody told her what it meant. By then the price was 900.

Rawat brought her a jar when the scheme was four years old. It had been under the stairs since 2013, he said, and it had no number, so that he couldn't sell it. She would just have to take his word for it.`,
    answer: {
      summary:
        'When syrup and honey carried the same label and the same price, sellers passed on the cheap version and kept the good one at home. That emptied the market of honey, and shoppers who could believe nothing would pay only 350. Numbered lids and shared penalties separated the two again and rebuilt belief slowly.',
      per_model: {
        gresham_s_law:
          'When good and bad must pass at the same value, the bad circulates and the good is hoarded. Rawat\'s two jars describe it perfectly. The honey was not beaten on quality or driven out of business. It went under the stairs. The cure is to stop them being treated as equal, by the number, the four shops and the separate shelf.',
        trust:
          'In 2011, shoppers paid 800 because they did not have to wonder. Once the label meant nothing, even true jars could not command their price, and suspicion spread to all honey. It was rebuilt by proof and not by advertising. The fall in text messages from one in three to one in 40 is the sign that it had come back.',
      },
      common_mistake:
        'Natural selection seems to fit, as one kind of jar spread and the other vanished. But selection would have made the honest beekeepers extinct, or turned them into syrup makers. They were still producing the finest honey in the country. It had been withdrawn, not eliminated, which is why it could return within a year once the two could be told apart.',
      transfer:
        'It happens to any label that costs nothing to use: "organic," "AI-powered," "senior engineer." When all claims are priced alike, the best people quietly leave the pool. If you are good and are being paid the average, do not shout louder. Find the thing that a fake cannot copy, and get off the shared shelf.',
    },
  },
];
