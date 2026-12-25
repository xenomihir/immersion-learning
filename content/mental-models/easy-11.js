/* Easy cases 091-100 — one model each, completing human nature.
   The brief must never name the answer. */

module.exports = [
  {
    code: 'MM-E-091',
    title: 'The Valuation Written in Pencil',
    level: 'easy',
    domain: 'Property valuation',
    setting: 'Surveying firm · 2014',
    models: ['first_conclusion_bias'],
    distractors: [
      'commitment_consistency_bias',
      'falsification_confirmation_bias',
      'bias_from_incentives',
      'social_proof_safety_in_numbers',
      'circle_of_competence',
      'framing',
      'availability_heuristic',
      'inertia',
      'randomness',
    ],
    brief: `Before a surveyor at Pemberton & Rowe visited a building, he or she was handed a brown folder. It held the plans, the title documents and a sheet of recent sales nearby. In 2014, a partner called Gillian Marsh found that something in the folder was worth, on average, about 90,000 pounds.

## The complaint
A client had asked for two valuations of the same small office block, eight months apart, for tax reasons. Two different surveyors from the firm had gone. One had said 1.15 million and the other 1.34. The market had not moved. Both reports were careful and well argued, and Marsh could not fault either.

She put the two folders side by side. They were the same, except for one detail. The clerk who prepared the folders, a helpful man named Clive, was in the habit of making a rough guess and jotting it in pencil on the inside of the cover. He did it for his own amusement. On the first folder he had written "1.1?" and on the second, having forgotten the earlier one, "1.4?"

Clive had no training. He had never seen the building.

## What the surveyors said
Marsh asked both if they had noticed the pencil marks. One had not. The other said that he had, and that he had naturally ignored it. He was a chartered surveyor with 20 years' experience, and he did not take his figures from Clive.

She went through 300 old folders. In 140 of them, a pencil note could still be read. She compared Clive's guess with the surveyor's final figure, and with the price that the property had fetched, if it had been sold. Clive was not a bad guesser, but not a good one either. When he was too high, the surveyors were too high as well, by about two-fifths as much. When he was too low, so were they.

## The test
She then arranged a trial. Sixteen surveyors, eight of her own and eight from another firm, were taken to look at the same vacant shop. They had two hours and identical folders. In half of the folders there was a pencil note on the cover that said "480?" In the other half it said "690?" At the end, each one gave a figure and explained how it had been arrived at.

The average in the first group was 545,000 and in the second 632,000.

It was their working that interested her most. All sixteen had used the same sheet of nine comparable sales, but they had not used it in the same way. Those in the low group had put most weight on three sales in a side street, and had mentioned the damp. Those in the high group had put most weight on two sales in the high street, and had mentioned the new railway station. Everyone had found plenty of good evidence. They had simply begun looking for it from two different places, and each had stopped when the figure seemed reasonable.

None of the sixteen said that the note had played any part. Three were rather offended. One of them asked, quite fairly, why he would do two hours' work if he had already made up his mind. Marsh said that she did not think he had made it up. She thought that a number had got in before he had started, and that everything that came later had had to push against it.

## What was changed
She did not ask people to try to ignore pencil marks, because all of them believed that they had. Clive was asked to stop writing them. He was quite upset to learn what he had been doing, and worked out that over the years he had been responsible for about 30 million pounds.

The firm made one more rule. Before opening the folder, a surveyor would walk around the building, write down a range on a slip of paper, and seal it. After the work had been done, he or she had to write a paragraph arguing for the opposite end of that range. This was unpopular, and it took a quarter of an hour. Differences between pairs of surveyors on the same building fell from an average of 11 percent to 4.

Marsh noticed that she was not immune herself. When a colleague asked what she thought the firm's own building might be worth, she gave a figure at once. She was halfway through explaining it when she realised that it was the one she had been told at her interview, in 1996.`,
    answer: {
      summary:
        'A clerk\'s idle guess, seen for a moment and consciously dismissed, moved expert valuations by almost 90,000 pounds. The surveyors did two hours of honest work, but began it from different places and stopped when the evidence seemed to fit. Removing the early number worked, where warning them about it would not have.',
      per_model: {
        first_conclusion_bias:
          'The first idea to enter the mind takes a position, and later evidence has to dislodge it rather than being weighed on equal terms. Marsh\'s phrase describes it exactly: a number got in before he started. The cures work on order. Keep the early figure out, or force a second full argument that starts from the other end.',
      },
      common_mistake:
        'Commitment and consistency would need the surveyors to have adopted the figure and to be defending it. None had. It was somebody else\'s guess, they had made no public statement, and most said they had paid it no attention. The number did not work through pride or loyalty. It worked simply by being there first.',
      transfer:
        'The first salary mentioned, the first diagnosis in the notes and the first person to speak in a meeting all leave a pencil mark. Write your own estimate before you look at anyone else\'s, and have the most junior person speak first. When you reach a conclusion quickly, begin once more from the far end.',
    },
  },

  {
    code: 'MM-E-092',
    title: 'Four Good Weeks in Pune',
    level: 'easy',
    domain: 'Food delivery',
    setting: 'Startup expansion · 2019',
    models: ['tendency_to_overgeneralize_from_small_samples'],
    distractors: [
      'survivorship_bias',
      'narrative_instinct',
      'regression_to_the_mean',
      'velocity',
      'incentives',
      'scale',
      'denial',
      'social_proof_safety_in_numbers',
      'failure_to_see_false_conjunctions',
    ],
    brief: `The breakfast service had been the founders' favourite idea for a year, and when they finally tested it, it worked. They spent 11 crore rupees on the strength of that test. Their data scientist, Ishaan Verma, had been on leave when the decision was made, and has often wondered since what he would have said.

## The test
Tiffinwala delivered home-cooked lunches in six cities. The idea was to add breakfast, by subscription, before eight in the morning. To find out if people wanted it, the team offered it to customers in one neighbourhood of Pune for four weeks.

Of the 40 households that were offered it, nine subscribed. That was 23 percent, and the business plan had needed 15. Of the nine, eight were still subscribing at the end of the month. The team telephoned all of them, and the comments were lovely. "It has changed our mornings," said one.

The founders were careful people, and they went through it all again. The households had been chosen fairly, by drawing lots from the customer list. The prices were the real ones. Nobody had been given a discount, and nobody had been pressed. The numbers had been added up correctly.

The slide for the board said: "Indian households want breakfast delivered: 23% conversion, 89% retention." The board agreed to open in all six cities at once. They signed leases on nine kitchens and hired 160 people.

## The rollout
In the first two months, breakfast was offered to 52,000 households. Eleven percent subscribed, and at the end of a month about half of those were left.

There was a search for what had gone wrong. It might have been the marketing. In Chennai it might have been the menu, and in Delhi, the winter. The operations team was asked why it had not been able to repeat what the pilot had achieved. The Pune manager was sent round to the other cities to explain how she had done it. She was rather at a loss, as she had not done anything in particular. In Pune itself, across the whole city, the figure was 12 percent.

They closed breakfast in the eleventh month.

## What Verma found
Verma did something very simple when he came back. He took the 52,000 households, where the true rate was now known to be 11 percent, and had a computer draw 40 of them by lot, over and over again, ten thousand times. He wanted to see what the original test might have shown.

It was all over the place. In a good many of the draws, only one or two households out of 40 had subscribed, and in others there were seven or eight. About one draw in forty was as good as the one they had had, or better. That was quite rare. But he then remembered that the Pune neighbourhood had been one of 26 small tests that the company had run that year, on everything from desserts to dog food. Each had been about the same size. They had gone ahead with the one that had the best result.

He made a second chart, which showed how widely the answer jumped about at different sizes. With 40 households, a true rate of 11 percent could easily look like 3 or like 20. With 400, it would nearly always be between 8 and 14. With 2,000, it would be very close to 11. A test of 2,000 households would have cost them about 9 lakh.

One founder looked at this for a while. He said that they had believed the 40 because each of them was so real. They knew their names. He could still remember the woman whose mornings had been changed.

She was real, said Verma. So were the other eight. They were just not India.

## Afterwards
The company runs its tests differently now. Each proposal has to state in advance how many households will be asked, and what result would mean no. On the wall by the door is a sheet of paper with 40 dots on it, nine of them coloured in. New employees are asked what it proves. The best answer that anyone has given so far came from an intern in the kitchens, who said that it proved that nine people had wanted breakfast.`,
    answer: {
      summary:
        'Nine subscribers out of 40 became a claim about Indian households. At that size, a true rate of 11 percent can easily look like 3 or 20, and the team had picked the best of 26 small tests. The hunt for what went wrong in the rollout was misplaced, because nothing had. The pilot was the odd result.',
      per_model: {
        tendency_to_overgeneralize_from_small_samples:
          'Small groups produce extreme results by chance, and we read them as though they were portraits of the whole. The method was honest: a fair draw, real prices and correct sums. There were just too few. The vividness of each case made it worse, since nine people whose names you know feel like more evidence than they are.',
      },
      common_mistake:
        'Regression to the mean does describe what the figures did next: an extreme first result was followed by an ordinary one. But it explains the drop, not the 11 crore. The decision error came earlier, when 40 households were taken to speak for six cities. Had the board noticed the size of the test, there would have been no drop to explain.',
      transfer:
        'Two great hires from one college, three customers asking for the same feature, or one good quarter in a new market will each feel like a pattern. Before acting, ask how different the answer could have been with another forty. If you cannot say, the next step is a bigger test and not a bigger cheque.',
    },
  },

  {
    code: 'MM-E-093',
    title: 'The Upgrade That Cost a Holiday',
    level: 'easy',
    domain: 'Travel and hospitality',
    setting: 'Cruise line · 2016',
    models: ['relative_satisfaction_misery_tendencies'],
    distractors: [
      'sensitivity_to_fairness',
      'law_of_diminishing_returns',
      'scarcity',
      'supply_and_demand',
      'contrast',
      'pavlovian_association',
      'equilibrium',
      'incentives',
      'availability_heuristic',
    ],
    brief: `The cruise line had never spent more on its passengers, and they had never been less pleased. The satisfaction scores for its two ships, the Aurora and the Solveig, had puzzled the head office for a year, because the Solveig was better in every way that could be listed.

## The two ships
The Aurora was the older. All 410 cabins were much the same: rather small, with a porthole, and a shower that you had to be careful with. There was one dining room and one deck with chairs. The food was good.

The Solveig had been rebuilt in 2015. Its ordinary cabins, 360 of them, were a third larger than those on the Aurora, with real windows and new bathrooms. There were two dining rooms. On the top deck, it also had 50 suites, with balconies and a private lounge. The suites had been an excellent idea commercially, and brought in a fifth of the ship's revenue.

Both ships did the same nine-day trip along the same fjords, and an ordinary cabin cost the same on either.

Passengers in ordinary cabins gave the Aurora 8.7 out of 10. On the Solveig, they gave their larger and lighter cabins 7.1.

## What people wrote
The guest relations manager, Kjersti Dahl, read the comment cards. On the Aurora, people wrote about waterfalls. On the Solveig, they wrote about the ship. "Our cabin was all right but nothing special." "The view from the main deck is limited." "Would have been nice to have a balcony."

She found the last comment interesting, since the Aurora had no balconies at all, and in three years nobody had ever remarked on it.

There was one sailing on which it was particularly plain. For a week in June, the lift on the Solveig had broken down, and passengers going to dinner had been sent up a staircase that passed the glass doors of the private lounge. It was the same ship, with the same crew and unusually good weather. The score from the ordinary cabins that week was 6.2.

Dahl had also tried asking people directly. She asked 80 passengers on the Solveig, on the second day, what they thought of their cabin. They were generally rather pleased. When she asked the same people on the eighth day, the average had fallen by a point and a half. The cabin had not changed, but by then they had met the people from the top deck on the excursions.

## Theories
The finance director thought that it was a question of price. Perhaps people felt that they were paying too much for what they got. But when Dahl asked, almost no one said that the cruise was poor value, or that they had been cheated. The brochure had shown the suites clearly. Everyone knew that those in the suites had paid three times as much, and nobody thought it unjust. A retired judge told her that it was entirely proper. He then added that it had rather spoiled the trip.

The chief executive suggested improving the ordinary cabins again. Dahl did not think that would help. They were already the best ordinary cabins on the coast. People were not asking themselves how good the cabin was. There was no way to answer that. They were asking how it compared, and on the Aurora there had been nothing to compare it with, except the neighbours' cabin, which was the same.

## The change
Nothing was done to the cabins. The next winter, the suites were given their own gangway, their own stairs, and their own excursion boats. The glass doors of the lounge were replaced with wooden ones, with no sign. In the brochure, the ordinary cabins appeared first, beside a picture of an ordinary cabin in 1960.

The score from the ordinary cabins on the Solveig rose to 8.4. The suites went up too, from 8.9 to 9.0, although Dahl admitted that she had braced herself for a fall. She had thought that some of those passengers might miss the staircase.

Head office asked her to draw up a list of improvements for the Aurora, which was now looking its age. She wrote back that the most important thing was on no account to improve part of it.`,
    answer: {
      summary:
        'Passengers rated larger, lighter cabins lower because there was something better upstairs. On the Aurora everyone had the same, so they looked at waterfalls. The staircase week and the fall between day two and day eight show it was seeing the suites, and not the cabins, that set the score.',
      per_model: {
        relative_satisfaction_misery_tendencies:
          'We judge how well off we are by comparison, with those around us or with our own past, and not on any absolute scale. That is why a plain upgrade could reduce contentment. The fix altered no cabin. It only removed the unfavourable comparison, and supplied a favourable one from 1960.',
      },
      common_mistake:
        'Sensitivity to fairness is the closest option, and the retired judge disposes of it. He thought the arrangement entirely proper, and it still spoiled his trip. Nobody felt cheated, since the price difference was open and accepted. A sense of injustice needs a broken rule. This discomfort needed only a glass door.',
      transfer:
        'A 12 percent rise delights until you hear that the next desk got 14. A good school feels poor beside a better one. Before spending to improve something in absolute terms, find out what people are comparing it with, since changing the comparison may cost less and do more. It is worth trying on yourself, too.',
    },
  },

  {
    code: 'MM-E-094',
    title: 'The Survey Before the Donation',
    level: 'easy',
    domain: 'Fundraising',
    setting: 'Housing charity · 2015',
    models: ['commitment_consistency_bias'],
    distractors: [
      'reciprocity',
      'social_proof_safety_in_numbers',
      'incentives',
      'activation_energy',
      'framing',
      'trust',
      'pavlovian_association',
      'inertia',
      'sensitivity_to_fairness',
    ],
    brief: `A housing charity wanted people in a prosperous suburb to allow small signs in their front gardens, supporting a new hostel for homeless families. The first time it asked, 17 percent agreed. The second time, in the neighbouring suburb, 61 percent did. The campaign director, Hamish Orr, was sure that he had simply found a nicer suburb, and was annoyed to be proved wrong.

## The first suburb
The volunteers in Eastfield had been well prepared. They had a photograph of the sign, which was tasteful. They explained why the hostel was needed, and answered questions. They were friendly, and left a leaflet whatever the answer was. Of 600 households, 102 said yes.

## The second suburb
In Westfield, there had been a muddle. Two weeks before the request about the signs, a different team, doing unrelated research for the charity, had visited the same streets. They had not asked for anything. They had a clipboard with one question on it. "Do you agree that every child should have a safe place to sleep?" If the person said yes, which almost everybody did, the volunteer asked if they would mind writing their first name on a list of residents who thought so. It took about 20 seconds. Nobody was given anything, and there was no mention of a sign, a hostel, or money.

When the second team came with the photograph, 366 of 600 households agreed.

## The disagreement
Orr thought that Westfield must be more generous. A volunteer coordinator called Precious Dube thought it might have been the clipboard, and suggested that they should find out.

They chose a third suburb, Northfield, and split it by tossing a coin for each street. In half of the streets, the clipboard team went first. In the other half, nobody did. The same volunteers then went to all of them with the photograph, without knowing which was which.

In the streets without the clipboard, 19 percent agreed to a sign, and in the streets with it, 57 percent did.

Dube went back and spoke to some of the people who had said yes. She asked them why. They hardly ever mentioned the clipboard. Mostly, they talked about themselves. "Well, I'm somebody who cares about this sort of thing." "We've always been that kind of family." She asked one man if he had done anything of the sort before. He thought about it, and seemed slightly surprised. He said that he could not actually think of an example, before this month.

There was also a small group who had talked to the clipboard volunteer but had not been asked to write their names, because the pen had run out. They had agreed with the statement out loud, on their own doorstep, just like the rest. Only 34 percent of them had taken a sign.

## A step too far
The fundraising manager was excited, and saw no reason to stop there. She proposed that the people who had accepted signs should now be asked for a monthly donation, and then to volunteer, and then to leave something in their wills. Each request would follow from the one before.

Dube said that it would very probably work, and that this was what worried her. She had met a couple in Northfield who had been against the hostel. They had said so to her quite clearly, over the garden gate. But they had put their names on the list, and so they had taken the sign, and now that they had the sign, they had begun to tell their neighbours why the hostel was a good idea. She did not believe that anyone had persuaded them. They had looked at what they had done, and had worked out what they must think.

She was in favour of the hostel, and so was glad that they had come round to it. But she could imagine someone going from door to door with another sort of clipboard.

The charity kept the question, and added a line underneath: "We may come back and ask you for help with this." Agreement to the signs fell slightly, to 52 percent. Orr thought that it was worth it.

The hostel opened in 2017. On the first day, the couple from Northfield brought a cake.`,
    answer: {
      summary:
        'Writing a first name on a list took 20 seconds and cost nothing, and it tripled agreement to a far larger request two weeks later. People had acted as someone who cares about this, and then went on behaving like that person. The couple who had opposed the hostel ended up arguing for it.',
      per_model: {
        commitment_consistency_bias:
          'Once we have taken a position, especially in writing and in front of someone, we feel pressure to act in line with it, and we adjust our beliefs to suit. The pen that ran out is the tell-tale: spoken agreement gave 34 percent and a signature 57. Small, voluntary and visible steps bind us more than arguments do.',
      },
      common_mistake:
        'Reciprocity is the usual wrong answer, since a small friendly contact came before a request. But it requires that something be given, creating a debt. The clipboard team gave nothing at all. If anything they had taken 20 seconds. Residents said yes because of what they themselves had done, and not because of what had been done for them.',
      transfer:
        'Free trials that begin with setting your goal, and negotiators who start with "you would agree that," are asking you for a signature. Use it on yourself, by writing down a plan and showing it to someone. Guard against it by asking: if I had not already said yes to the small thing, would I say yes to this?',
    },
  },

  {
    code: 'MM-E-095',
    title: 'The Engineer Who Should Have Known',
    level: 'easy',
    domain: 'Dam safety',
    setting: 'Public inquiry · 2011',
    models: ['hindsight_bias'],
    distractors: [
      'failure_to_account_for_base_rates',
      'denial',
      'probabilistic_thinking',
      'commitment_consistency_bias',
      'bias_from_incentives',
      'margin_of_safety',
      'tendency_to_overestimate_consistency_of_behavior_fundamental_attribution_error',
      'influence_of_stress_including_breaking_points',
      'circle_of_competence',
    ],
    brief: `After the spillway at Corran Dam failed and flooded two villages, there was a public inquiry. The chair was a retired judge, Eleanor Whitcombe. She began by being quite certain that the duty engineer, Alan Pryce, had been negligent, and ended by writing the least popular report of her career.

## The case against Pryce
It was a strong one. In the 60 hours before the failure, there had been six warning signs. A seepage meter had given a high reading. A walker had reported discoloured water. A drain had been running faster than normal. There was a small crack in a concrete apron, a pump had cut out twice, and an email from a contractor had mentioned "some movement" near the east wall.

All six were in the log. Barristers for the villagers set them out on a large board, one under another, with a red arrow leading from each to the next. By the end, it was hard to look at the board without a kind of horror. Anyone could see what was coming. An expert witness testified that the pattern was "unmistakable."

Pryce said that he had not seen a pattern. He was not believed.

## The rest of the log
Whitcombe asked for something that nobody had put in evidence. She wanted the whole of the log for those 60 hours, and not just the six entries.

It had 1,143 entries. Forty-one of them were abnormal readings of some kind. There were alarms on instruments that were known to be faulty, a report of a trespasser, a blocked road, and a high reading on another meter, on the west side, which was later found to have had a spider in it. The six that mattered were scattered among these over three days and four shifts. They had not been marked in red.

She then asked for the logs from the same week in each of the previous ten years. In seven of them, there had been at least five warnings of the same kinds. In 2006 there had been eight. No spillway had failed in any of those years, and nobody had given them another thought.

## The experiment
She did one more thing, which the lawyers on both sides objected to. She recruited 90 experienced dam engineers from other countries who had not heard of Corran. All of them were given the same file, which contained the full log up to four hours before the failure. Half were told nothing more, and were asked how likely it was that there would be a serious failure in the next day. The other half were told that the spillway had failed. They were asked to put that out of their minds, and to say how likely it would have seemed to a competent engineer at the time.

In the first group, the average answer was 4 percent. Three of the 45 would have ordered an evacuation.

In the second group the average was 57 percent. Thirty-four of the 45 said that any competent engineer would have ordered one. Most of them added that they had made full allowance for knowing the outcome.

She told the hearing that she had taken the test herself, in effect, on the first morning, when she had looked at the board. She had known how it ended. Everything on the board had seemed to be pointing at that end, and it had not occurred to her that the arrows had been drawn afterwards.

## The report
Whitcombe did not say that nothing had gone wrong. The design of the spillway was poor, and 41 abnormal readings in 60 hours was itself a scandal, because it had taught everybody to live with them. She recommended that the faulty instruments be replaced, so that a real warning would stand out, and that engineers should record their estimates of risk at the time, in numbers, so that a future inquiry would be able to see what had been thought and not have to guess.

But she declined to find that Pryce had been negligent. The question was not whether she could see it now, she wrote. It was whether he could have seen it then, with what he had in front of him, and the honest answer was that 42 out of 45 of his peers could not.

A newspaper printed the six entries, with the arrows, on its front page, and asked how the judge could possibly have missed it.`,
    answer: {
      summary:
        'Six entries with arrows looked unmistakable. In the live log they were scattered among 1,143, and similar clusters had come to nothing in seven of the previous ten years. Engineers who were not told the outcome put the risk at 4 percent; those who knew it said 57, and were sure that they had made allowance.',
      per_model: {
        hindsight_bias:
          'Once we know how something ended, we overestimate how predictable it was, and cannot easily recover the uncertainty that came before. Telling people to disregard the outcome does not work, as the second group shows. Whitcombe\'s remedies do: rebuild everything that was known at the time, and have people write down their odds in advance.',
      },
      common_mistake:
        'The fundamental attribution error fits the urge to blame Pryce as a person and not his circumstances. But the inquiry\'s first mistake was about foresight and not character. The 90 engineers were asked nothing about him. They were asked how likely the failure had looked, and knowing the result was enough to move the answer from 4 to 57.',
      transfer:
        'After a deal goes bad, everyone remembers having had doubts. Keep a decision journal with your probability and your reasons, dated. When you review somebody else\'s failure, ask for the whole log and not the six lines, and find out how often the same signs turned out to mean nothing.',
    },
  },

  {
    code: 'MM-E-096',
    title: 'The Tip Jar Rebellion',
    level: 'easy',
    domain: 'Restaurant operations',
    setting: 'Cafe group · 2017',
    models: ['sensitivity_to_fairness'],
    distractors: [
      'incentives',
      'relative_satisfaction_misery_tendencies',
      'tendency_to_feel_envy_jealousy',
      'reciprocity',
      'self_preservation',
      'inertia',
      'cooperation',
      'supply_and_demand',
      'hierarchical_organization',
    ],
    brief: `The owner of a group of five cafes, Theo Vassilakis, changed how tips were shared. Under the new system every member of staff would be better off. In the first week, eleven people resigned.

## The old system
There had been a jar on each counter. At closing time, whoever was there tipped it out on a table and divided it up equally. It took a few minutes, and there was a certain amount of joking. It worked out at around 64 pounds a week each. Nobody had ever complained. It was not especially logical, since a person who had worked on a quiet Tuesday got as much per shift as one who had worked on a frantic Saturday. When Vassilakis had once pointed this out, the staff had shrugged.

## The new system
By 2017, most customers were paying by card and the jars were half empty. Vassilakis bought a new payment system that suggested a tip on the screen. Tips more than doubled. The system cost money, though, and somebody had to run it. He decided that the company would keep 15 percent to cover this, and the rest would be paid out through the payroll.

He did the sums. After the deduction, the average member of staff would get 118 pounds a week, up from 64. He put this in a cheerful email. He had expected to be thanked.

The email said: "To cover our costs, the company will retain 15% of tips."

By that evening it had been photographed and sent to everybody. A barista called Rosa, who had worked for him for six years, asked him what the company had done to earn them. He told her about the cost of the machines. She said that customers were not tipping the machines. He showed her the figures for her own pay, which would go up by 54 pounds a week. She said that she understood the figures.

She gave notice on the Friday. So did ten others. Seven of them went to a competitor, which had an old-fashioned jar on the counter, and where they were making about 70 pounds a week in tips. Two of the eleven had no other job to go to.

## The inquest
Vassilakis was hurt, and he was baffled. He asked his sister Despina, who taught economics, how people could turn down free money. She asked how much the 15 percent came to. It was about 1,900 pounds a week, for all five cafes. She asked if it had really been the cost of the system. He admitted that the system cost about 700. He had rounded it up a bit, for the trouble.

Had he told them that? He had not. But somehow they all seemed to know.

She told him about an experiment that she did every year with her students. One student is given ten pounds, and has to offer some of it to another. If the second student accepts, they both keep the money. If not, neither gets anything. The second student ought to accept any offer at all, because a pound is better than nothing. But when they are offered one pound out of the ten, most of them refuse. They give up a pound in order that the other one should not have nine. They are not poor at arithmetic, she said. They are telling the other one something.

## The second email
He did not go back to the jar. He called a meeting at each cafe, and put the invoice for the payment system on the table. It was 700 pounds. He asked them what they thought should be done about it. After some discussion, they decided that the company should pay half, since it benefited from the quicker queues, and that half should come out of the tips. They elected two people to check the figures every month. Every penny of the rest would go to staff.

It worked out at 134 pounds a week each. That was more than the 118, naturally. But he noticed that they were still talking about it weeks afterwards, and it was hardly ever the amount that they mentioned. It was the invoice.

Rosa came back in the spring. She told him that she would have stayed if he had offered them 90 pounds a week, and shown them the bill.

He asked Despina if she thought that was true. She said that every year, there were always a few students who would accept three pounds out of the ten quite happily, if the other one said that he was sorry, but he had had to spend some of it on the bus.`,
    answer: {
      summary:
        'Staff gave up an extra 54 pounds a week, and in two cases a job, rather than accept a cut they thought the company had no right to. The amount was never the issue. It was who was entitled to the tips, and the hidden 1,200 pounds. When the invoice was put on the table and the split was agreed, the anger went.',
      per_model: {
        sensitivity_to_fairness:
          'People will pay a real price to refuse or punish a division they think unjust, even when accepting would leave them better off. The process counts as much as the share: an open invoice, a joint decision and elected checkers made a deduction from tips acceptable. Rosa\'s 90 pounds with the bill beats 118 without it.',
      },
      common_mistake:
        'Relative satisfaction suggests that they were unhappy because somebody else had more. But staff were all treated alike, and each was far better off than before. They were not looking sideways at a luckier colleague. They were looking at a rule, that tips belong to the person who earned them, and at somebody who had broken it quietly.',
      transfer:
        'A co-founder who takes an extra two percent without mentioning it, or a landlord who adds an unexplained fee, will lose far more than the sum involved. If you need to take a share, show the bill before you are asked for it, and let those who are paying have a say in the split.',
    },
  },

  {
    code: 'MM-E-097',
    title: 'The Rude Ward',
    level: 'easy',
    domain: 'Hospital management',
    setting: 'General hospital · 2016',
    models: ['tendency_to_overestimate_consistency_of_behavior_fundamental_attribution_error'],
    distractors: [
      'hanlon_s_razor',
      'influence_of_stress_including_breaking_points',
      'incentives',
      'tendency_to_stereotype',
      'trust',
      'tendency_to_distort_due_to_liking_loving_or_disliking_hating',
      'inertia',
      'social_proof_safety_in_numbers',
      'first_conclusion_bias',
    ],
    brief: `Of the 14 wards in the hospital, Ward 9 had by far the most complaints about the manner of its nurses. They were described as abrupt, cold and unhelpful. Two managers in succession had concluded that the ward had a personality problem, and had set about changing the personalities.

## The first two managers
The first one had sent the whole team on a course in compassionate communication. Complaints went down for three weeks. The second had looked at individuals. She identified four nurses who had been named in the most complaints, and wrote that they were "not naturally caring people." Two were moved to other wards, and one resigned. They were replaced by four nurses who had been chosen for their warmth. One of them, Bernadette Osei, had won an award for kindness at her last hospital.

A year later, the ward was still at the top of the list. Osei had been named in nine complaints. The second manager wrote in her handover note that it was disappointing, and that she had obviously interviewed well.

## The third manager
The third was a man called Lorenzo Fabbri. He was interested in the two nurses who had been moved. He looked them up. One was now on Ward 3 and the other on Ward 12. Neither had been the subject of a single complaint since the day she had left. One of them had received a letter of thanks, which mentioned her patience.

He thought that this was odd. According to the file, she was not naturally patient.

He spent four days on Ward 9, just walking about behind people. He counted things. The ward had been laid out in 1974, with the drug store at one end, and the telephone, which had never been moved, at the other. Nurses on Ward 9 walked about eleven kilometres on every shift, compared with six elsewhere. It was the ward to which visitors came first when they were lost, because it was opposite the lifts. In one afternoon, Osei was stopped 31 times to be asked the way to somewhere else.

He timed how long it was, on average, before someone interrupted what a nurse was doing. On the other wards it was about nine minutes. On Ward 9 it was two and a half.

He watched a visitor stop Osei as she was carrying a tray with four people's medicines on it, and ask her where the toilets were. She said, "Down there, left," and did not slow down. The visitor said to his wife, "Well, she's a charmer."

Fabbri had been standing right behind her. He knew that it was the thirty-first time, and what was on the tray. The visitor had seen a woman being short with him, and had drawn the natural conclusion about what sort of woman she was.

## A trial
He asked for 4,000 pounds. It paid for a sign by the lifts, a volunteer at a desk under the sign, a second drug cupboard, a cordless telephone, and red tabards for nurses who were giving out medicines, which said "Please do not interrupt."

He made no changes at all to the staff, and gave no talks.

In the next six months, complaints about the manner of nurses on Ward 9 fell from 47 to six, which was slightly below the average for the hospital. Osei got her first letter of thanks. So did a nurse who had been on the ward for eleven years, and who had been referred to, in the notes of both of the previous managers, as "difficult."

## The conversation
Fabbri met the second manager at a conference and told her about it, as tactfully as he could. She was a fair-minded person, and she was upset. She said that she had simply gone by what the nurses did. She had seen them being curt, over and over, with her own eyes.

He said that he had too. But she had seen them only on Ward 9. It had not been possible to see from there what they were like anywhere else.

She thought about this. Then she apologised for having been late for his talk that morning, and explained that there had been terrible traffic. The man who had come in after her, she had noticed, was just disorganised.`,
    answer: {
      summary:
        'Two managers read curt behaviour as curt people. But the nurses who were moved became patient overnight, and the award-winner brought in to replace them became curt. The ward had them walking eleven kilometres and being interrupted every two and a half minutes. Changing that, and nobody\'s personality, cut complaints from 47 to six.',
      per_model: {
        tendency_to_overestimate_consistency_of_behavior_fundamental_attribution_error:
          'We explain what other people do by what they are like, and overlook what their situation is doing to them. Our own lapses we put down to the traffic. The evidence against character is the same people behaving differently in different places, which Fabbri found by looking up the two nurses who had left.',
      },
      common_mistake:
        'The influence of stress is truly present on Ward 9. But it explains the nurses\' behaviour, and the case turns on the managers\' judgement of it. Two of them saw the curtness, named it as temperament, and moved people about for years. Neither asked what the ward was doing. The costly error was in the explanation, not in the strain.',
      transfer:
        'When a new hire who was excellent elsewhere struggles with you, look at the job before the person. If three people in a row have failed in a role, it is the role. A useful check is the one Fabbri made: find out how the same person behaves somewhere else, and what it would take for you to act as they did.',
    },
  },

  {
    code: 'MM-E-098',
    title: 'The Trader at Hour Twenty-One',
    level: 'easy',
    domain: 'Financial markets',
    setting: 'Currency desk · 2015',
    models: ['influence_of_stress_including_breaking_points'],
    distractors: [
      'tendency_to_want_to_do_something_fight_flight_intervention_demonstration_of_value_etc',
      'incentives',
      'denial',
      'randomness',
      'leverage',
      'hindsight_bias',
      'circle_of_competence',
      'commitment_consistency_bias',
      'law_of_diminishing_returns',
    ],
    brief: `Everyone on the desk agreed that Karin Wolff was the last person who would do such a thing. In eleven years as a currency trader, she had never once broken a limit. On a Friday in January 2015, at about four in the morning, she broke three, and lost her bank 23 million francs in nine minutes.

## The week
On the Thursday, with no warning, a central bank had abandoned the ceiling that it had set on its currency. The price moved by nearly 30 percent in a few minutes. Screens froze. Several smaller brokers were bankrupt by lunchtime.

Wolff was the senior trader on the desk, and she handled it superbly. The recordings of that morning are now used for training. She closed the riskiest positions first, talked quietly, and made a joke at one point to steady a junior colleague. Her manager told head office that she had saved them at least 40 million. By all accounts she was sharper than usual that day. She said afterwards that everything had seemed very clear and rather slow.

She did not go home. At six in the evening there was still a good deal to be sorted out, and Asia was about to open. Nobody told her to stay. Her manager did ask if she was all right, and she said that she was fine.

## The night
The desk's systems recorded everything, so that the bank's head of risk, Anders Nyberg, was later able to follow the night almost minute by minute.

Until about ten, she was still working well. After that there were small changes. She usually checked the size of an order twice before sending it. At eleven o'clock she had started checking once. By one in the morning, she was asking people to repeat things. At two, she had a dispute with a colleague in Singapore over a price, and was plainly in the wrong. It was a kind of dispute that she had never been known to have. She ate nothing after a sandwich at three in the afternoon.

At 3.40 a price moved against her by a small amount, nothing remotely like the movements of the day before. She doubled the position. Her limit did not allow it. She typed in an override code, for which she had to give a reason, and the reason she gave was "ok." The price moved again. She doubled it again, and then a third time.

A junior who was sitting beside her said that he had thought about saying something. She was staring at one screen out of the six in front of her. A headline on another one, in red, explained exactly what was happening. When it was shown to her later, she was certain that it had not been there.

She had been on the desk for 21 hours.

## The hearing
At the disciplinary hearing, a member of the panel said that if she had been capable of such good judgement on Thursday morning, then she had obviously been capable of it on Friday, and had chosen not to use it. A second one wondered about gambling debts. Her bonus had nothing to do with it, as the year's figures had already been closed.

Nyberg asked them to look at a chart. He had marked every decision that she had made over the 21 hours, good or bad. For the first few hours, under a pressure that would have flattened most people, the line went up. Then it levelled off. Through the evening it sloped gently down. At about half past three in the morning it did not slope any more. It fell off a cliff.

He asked them what they would have said if it had been a cable on a lift, and they were being shown the load.

People had a mistaken idea of strong characters, he said. They supposed that a strong person bends less. She did bend less. That was why nobody had been watching. The weak ones on the desk had all been sent home by midnight.

## The rule
Wolff was not dismissed. She went back to the desk in March, and as far as anyone knows she has not broken a limit since.

The bank did not introduce resilience training. It introduced a clock. After 14 hours, a trader's access to the system is cut off, whoever it is. There is no override. The first person to be caught by it was Nyberg himself, who was trying to finish a report on the importance of not making exceptions.`,
    answer: {
      summary:
        'The same trader was at her best at hour two and unrecognisable at hour 21. Pressure sharpened her at first, then wore her down, and then she failed all at once: tunnel vision, irritability, checks dropped, an override with the reason "ok." The cause was load over time, and it called for a limit and not for a verdict on her character.',
      per_model: {
        influence_of_stress_including_breaking_points:
          'Moderate pressure improves performance, sustained pressure erodes it, and past a certain point judgement gives way suddenly and not gradually. Nyberg\'s chart shows all three stages. The person at the edge cannot tell, as "I\'m fine" and the unseen red headline show, which is why the control has to be a clock and not a question.',
      },
      common_mistake:
        'The urge to do something explains the look of those nine minutes: doubling and doubling again. But she had felt that urge on Thursday, in far more violent markets, and had mastered it. What needs explaining is why it won on Friday. The answer is the twenty hours in between, which wore out what had held it in check.',
      transfer:
        'Closing a deal at four in the morning, a surgeon\'s second consecutive night and the last week of a fundraise all sit on this curve. Reliable people are the most exposed, because no one checks on them. Set the stopping point in advance, while you are rested, and do not ask the tired person if they are all right.',
    },
  },

  {
    code: 'MM-E-099',
    title: 'The Gardener Who Was Paid to Wait',
    level: 'easy',
    domain: 'Estate management',
    setting: 'Historic orchard · 2018',
    models: ['tendency_to_want_to_do_something_fight_flight_intervention_demonstration_of_value_etc'],
    distractors: [
      'incentives',
      'inversion',
      'equilibrium',
      'first_conclusion_bias',
      'feedback_loops',
      'second_order_thinking',
      'regression_to_the_mean',
      'trust',
      'law_of_diminishing_returns',
    ],
    brief: `The walled orchard at Ashcombe had been producing pears for 240 years. In the spring of 2015, the leaves on about a third of the trees turned yellow. By 2018 the orchard was nearly dead, and the trust that owned the estate had asked a tree pathologist, Dr Wen Li Tan, to find out what had killed it.

## Three years of care
She was given a thick file. It was clear that nobody had neglected the trees.

In May 2015, the head gardener, a conscientious man of thirty called Robert Ames, had noticed the yellowing. He was new to the post. He reported it to the trustees, and they asked him what he was going to do. He had the soil tested, which showed that it was a little low in iron, and he applied iron. A month later there was no improvement. The trustees, who were worried, came to see for themselves, and one of them asked if that was all that was being done. Ames brought in a contractor to loosen the soil around the roots.

In July some of the trees dropped their fruit. He pruned them hard, to reduce the strain. In August they put out weak new growth, which was attacked by aphids, and so he sprayed. The spray killed the aphids and also the insects that ate the mites, so that in September there were mites. He sprayed for those.

Over the winter he put in drainage. In 2016 he changed the fertiliser twice, and in 2017 he had eleven of the trees dug up and replanted in fresh soil. Nine of them died. Each month's report to the trustees had a heading, "Action taken," and there was always something underneath it. The minutes regularly thanked him for his energy.

## The pathologist's findings
Dr Tan could not find a disease. She examined roots, bark and soil. She found trees that had been cut, dug around, drained, soaked, starved, overfed and poisoned, and that had died of it.

As for the yellowing in 2015, she had a fairly good idea of what it had been. There had been a very cold, wet April that year. Pears on old rootstock cannot take up iron from cold, wet soil, and the leaves go yellow. It looks alarming. When the soil warms up, they go green again, usually by July. It does no lasting harm.

She asked if there were older records. There was a gardener's diary in the estate office, which went back to 1887. She found the entry that she was looking for in 1923. "Pears very yellow. Cold spring. Left them." In August of that year there was another. "Pears well." There were similar entries in 1941, 1956 and 1979.

Ames had known about the diary. He had even read the entry for 1979. He said, unhappily, that he had thought about it. But he had been in the job for four months. A third of the trees were yellow, and the trustees were standing there. He could not very well have told them that he was going to do nothing.

One of the trustees, a retired general, said that no one would have thought the worse of him. Then he was silent for a moment, and said that in fact he believed he would have.

## The recommendation
Forty-one trees were still alive. The trustees asked what Dr Tan would advise. She said that they should be left alone for three years. The grass should be cut, and any dead wood removed in winter. That was all.

There was an uneasy pause. Someone asked if there might be some sort of treatment that could be given in the meantime. She said that this was the treatment.

She suggested one alteration to the monthly report. Next to "Action taken," there should be a second heading: "Decided not to act, and why." An entry there would need as much thought as the other sort, and ought to be thanked for just as warmly. In her experience, a good gardener would have something to put in it most months.

By 2021, 38 of the 41 were bearing fruit. Ames had stayed on. That April was cold and wet, and in May the leaves turned yellow. He wrote four lines about it in the second column. It took him, he told Dr Tan, the whole of a Sunday, and he had walked round the orchard eleven times with his hands in his pockets.`,
    answer: {
      summary:
        'The yellowing was harmless and would have cleared by July, as it had in 1923, 1941, 1956 and 1979. Ames had read the diary. With a new job and worried trustees in front of him, he could not bring himself to be seen doing nothing, and each treatment produced the next problem.',
      per_model: {
        tendency_to_want_to_do_something_fight_flight_intervention_demonstration_of_value_etc:
          'Faced with a worry, we feel a strong pull to act, both to relieve our own discomfort and to show others that we are useful, even when waiting is better. The report had a space for action and none for restraint. The general\'s confession shows that observers share the pull. Dr Tan\'s second column makes inaction a decision that can be seen.',
      },
      common_mistake:
        'Second-order thinking describes what Ames failed to do once he had started: the spray that killed the predators, the pruning that brought the aphids. But better foresight about each treatment is not what was needed. The question came earlier, which was why he treated at all when he had read "Left them." The answer is the need to be doing something.',
      transfer:
        'New executives reorganise, investors trade in a falling market, and patients ask for antibiotics for a cold. When the pressure to act is strong, write down what would happen if you waited a month, and who would mind. If the honest answer is only that it would look bad, keep your hands in your pockets.',
    },
  },

  {
    code: 'MM-E-100',
    title: 'The Detective\'s Eighteen Witnesses',
    level: 'easy',
    domain: 'Criminal investigation',
    setting: 'Cold case review · 2013',
    models: ['falsification_confirmation_bias'],
    distractors: [
      'first_conclusion_bias',
      'sampling',
      'narrative_instinct',
      'social_proof_safety_in_numbers',
      'tendency_to_stereotype',
      'hindsight_bias',
      'commitment_consistency_bias',
      'occam_s_razor',
      'failure_to_account_for_base_rates',
    ],
    brief: `The case against Peter Lunn for setting fire to the Marlowe warehouse had 18 witnesses and filled nine boxes. It had taken two years to build. When a review officer, Nasreen Akhtar, was asked to look at it before the trial, it took her two days to show that he had been somewhere else.

## The investigation
The original team had been thorough, and there was no suggestion that they had done anything improper. The lead detective, Colin Reeve, had had four possible suspects in the first week. Lunn, a former employee who had been dismissed, had seemed the likeliest, and it was quite reasonable to start with him.

Reeve's team had then set out to test the theory. They asked former colleagues if Lunn had been angry about his dismissal, and eleven said that he had. They asked if he knew the layout of the building, and he did. They asked a garage if he had ever bought petrol in a can. He had, in the summer. They showed his photograph to people who lived near the warehouse, and asked if they had seen this man in the area. Three thought that they might have. They looked for matches at his house, and found some.

By the end of the second month there were nine such facts, and by the end of the second year there were more than sixty. Every new one made the team more certain. Reeve told Akhtar that he had never known a case in which everything pointed so clearly in the same direction.

## Akhtar's two days
Akhtar did not reread the boxes, at least not at first. She took a clean sheet of paper, and wrote at the top: "If Lunn did not do it, what would I expect to find?" She made a short list. He would have been somewhere else. His phone would have been somewhere else. The petrol would not match. Somebody else would have had a reason.

Then she went down the list, looking for each of them.

The telephone company still had the records. Nobody had asked for them. At the time of the fire, Lunn's phone had been in a town 70 kilometres away. A phone can be left behind, of course, so she looked for something else. He had mentioned in his first interview that he had been at his niece's school play. It was in the transcript, on page four. Nobody had followed it up. The officer had written "says at niece's play" in the margin, and the next question had been about matches.

She rang the school. They had a film of the performance. He was in the third row, on the aisle. At one point he waved.

She asked the laboratory about the petrol. It had come from a different company from the one that supplied the garage. The laboratory had put that in its report two years before, in a sentence that began, "It should be noted."

## Reeve
Reeve was a decent man, and he was appalled. He went over it with her several times. What he could not understand was how there could be sixty facts, all of them true, and all of them wrong.

She said that they were not wrong. They were just facts that would have been true anyway. Lunn had been angry, and he did own some matches. So did half of the people that the company had ever dismissed. She asked him to go through the sixty, and to say of each one how it would have come out differently if Lunn had been innocent. He got as far as twenty, and he had not found one.

"We tested it every day for two years," he said.

She did not think so. They had asked every day if there was something else that fitted, and there always was. They had never asked a question that Lunn could have passed.

## Afterwards
The fire turned out to have been started by the owner's business partner, who had been one of the original four. There was a good deal of evidence against him. Most of it was already in the nine boxes.

The force now requires that a second officer be appointed to every major case after the first month. He or she has one task, which is to try as hard as possible to prove that the suspect did not do it, and to report on how the attempt has gone. Reeve asked to be the first. He says that it is a much more restful way to become certain of something. In his first year, he cleared two people, and failed with six. He was able to go to court about those six without having to count the witnesses.`,
    answer: {
      summary:
        'Sixty true facts supported the theory, and not one of them could have come out against it. The disproof was already to hand: a note in a margin, a laboratory sentence and phone records that nobody had asked for. Akhtar began from what would be true if Lunn were innocent and found it in two days.',
      per_model: {
        falsification_confirmation_bias:
          'We look for evidence that fits what we believe, and can always find some. A theory is only tested by looking for what would prove it wrong. "They had never asked a question that Lunn could have passed" is the whole model. The new second officer builds that search into the process, since individuals rarely do it unprompted.',
      },
      common_mistake:
        'First-conclusion bias explains why Lunn was the starting point, and Reeve did settle on him early. But starting with the likeliest suspect was reasonable. The damage was done over the next two years by the kind of question asked. With a proper attempt at disproof, the first conclusion would have lasted for about two days.',
      transfer:
        'Customer interviews that ask "would you find this useful?" and due diligence that calls the references supplied by the founder are both collecting matches. Write down what you would expect to see if you were wrong, and go and look for that first. It is quicker, and when it fails you have something worth relying on.',
    },
  },
];
