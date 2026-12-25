/* Hard cases 021-025 — three compounding models each.
   The brief must never name any answer. */

module.exports = [
  {
    code: 'MM-H-021',
    title: 'The Seven Villages and the Tank',
    level: 'hard',
    domain: 'Resource governance',
    setting: 'Irrigation reservoir · 2002-2005',
    models: ['scarcity', 'cooperation', 'sensitivity_to_fairness'],
    distractors: [
      'reciprocity',
      'supply_and_demand',
      'mutually_assured_destruction',
      'interdependence',
      'incentives',
      'trust',
      'self_preservation',
    ],
    brief: `The tank at Melur was a lake that had been built by a king, and seven villages drew water from it. For 200 years nobody had taken much notice of how it was shared. In 2002 the rains failed, and by February a man had been killed over a sluice gate.

## Plenty, and then not
The irrigation department sent an engineer, Revathi Sundaram. She started with the figures. In an ordinary year the tank held 90 units of water, and the seven villages used 70. The other 20 flowed over the weir. There were rules about whose turn it was, painted on a wall in 1911, but the paint had worn off and nobody had missed it. When there was enough for all, a gate that had been left open overnight was not worth getting out of bed for.

In 2002 the tank held 41.

It changed everything about how people behaved, she noticed, and not only how much they used. A farmer who had never measured anything in his life now knew to the hour how long his neighbour's gate had been open. Men slept in the fields. Paddy land near the head of the canal, which had always been worth the same as any other, was suddenly worth three times as much. People who had wasted water for years without a thought now found that they could not think about anything else.

They were also using more of it. That was what puzzled her. Each village took whatever it could, whenever it could, because what it left would be taken by the next one. Fields were flooded in January that did not need it until March. Half of this sank into the ground. The 41 units were going to be gone by the middle of February, and the crop needed water until April.

## The sum
Sundaram did some arithmetic, and it surprised her. If the seven villages gave up paddy for one season, and grew millet, and if the gates were opened only at night and in turn, then 41 units would be enough. No one would do well, but no one would lose his crop.

It could be done only if all of them did it. If six villages held back and one did not, that one would have a splendid harvest, and the six would have nothing. Everyone could see this. So each of them, quite sensibly, was making sure of not being one of the six.

She called the seven headmen together and showed them the sum. They were not fools, and they agreed with every line of it. Between them, they had enough. Separately, they did not. They agreed to meet again in order to settle the shares.

## The shares
She had brought a proposal, and she was rather pleased with it. A computer at the department had worked out the division that would produce the greatest total harvest. The three villages at the head of the canal had the best soil, and lost the least on the way. They would get 60 percent. The two at the tail end would get 9 percent, and be paid compensation in cash, which would leave them better off than they would have been with a crop.

The two tail-end headmen got up and left. That night, someone broke the main sluice, and four units ran away into the river. It was water that the tail-enders needed more than anyone did.

Sundaram went to see one of them, Karuppan. She was angry. She pointed out that under her plan, his people would have had more money than in a normal year. He did not dispute it. He asked her who had decided that they were the ones who should be paid to sit still. Was it their fault that the king had put them at the end? His grandfather had dug the same mud out of the same tank as the others' grandfathers.

"We can be poor," he said. "Everyone's going to be poor this year. We aren't going to be poor by ourselves."

She threw the computer's plan away, and asked the seven headmen to make one of their own. It took them three days, with a great deal of shouting. In the end, they agreed that every household in all seven villages would have water for one acre, whether it owned one acre or twenty. The tail end would go first, since the water had further to go. The big landowners at the head lost the most by it, and grumbled, but one of them admitted that he could think of nothing to say against it.

It would produce about 14 percent less grain than the computer's plan would have done. It had the one advantage that people would do it.

Then they appointed watchmen. It was arranged that the head villages' gates would be watched by men from the tail, and the other way round. The penalty for opening a gate out of turn was to clean the tank for a week, in front of everybody. It was imposed four times, and one of the four was a headman's son.

## April
The last of the water was let out on the 9th of April. The crop was poor, and nobody lost it.

It rained well in 2003. The tank went over the weir, and before long somebody left a gate open all night. But the headmen had the rules painted on the wall again. Karuppan told Sundaram that they would not be needed for a while. It was so that when they were needed nobody would have to be killed first.`,
    answer: {
      summary:
        'When 90 units fell to 41, a shared lake became a contest, and the contest wasted what was left. Joint restraint could stretch it to April, but only if all seven joined. The efficient plan failed because the tail-enders would sooner lose everything than accept a division that singled them out. One acre for each household was less productive and held.',
      per_model: {
        scarcity:
          'When there is less than people want, value and attention change abruptly. Gates left open for a century became worth killing for, and land at the head trebled in price. It also narrowed minds, since fear of running out led to flooding in January and wasting half. In 2003, with the tank full, the gates were open again.',
        cooperation:
          'Together the villages had enough, and separately they did not. The gain was available only if everyone held back, and each feared being the one who did so alone. What made it possible was a common rule, cross-watching by those with most to lose, and light but certain penalties that reached even a headman\'s son.',
        sensitivity_to_fairness:
          'The computer\'s plan offered the tail end more money than a normal year, and they broke the sluice, at their own cost. They were rejecting the principle and not the amount. The same people accepted hardship on equal terms. Nobody could say anything against one acre for each household, and that was worth more than 14 percent of the grain.',
      },
      common_mistake:
        'Incentives was the department\'s approach, and cash compensation is its purest form. It made matters worse. Trust is a natural guess for what the villages needed, but there was hardly any, even at the end. That is why each end\'s gates were watched by men from the other. They managed to work together without it, because the rule was seen to be just.',
      transfer:
        'When budgets are cut, watch for the January flood: teams spending early in case it is taken from them. Show everybody the joint sum, and then let those affected draw up the split. The mathematically best division may be the one that gets the sluice broken. An even hardship that people will keep to is better than a clever one that they will not.',
    },
  },

  {
    code: 'MM-H-022',
    title: 'The Hundred-Year Flood',
    level: 'hard',
    domain: 'Risk communication',
    setting: 'River town · 2009-2015',
    models: ['audience', 'framing', 'representation'],
    distractors: [
      'probabilistic_thinking',
      'denial',
      'availability_heuristic',
      'randomness',
      'language_instinct',
      'the_map_is_not_the_territory',
      'failure_to_account_for_base_rates',
    ],
    brief: `The river authority had told the 6,000 people of Ambleford that their houses would probably flood. It had told them clearly, in writing, with a map. When the river came through the town in 2012, nine houses in ten had no insurance, and people were seen running back for their photographs. The authority wanted to know why it had been ignored.

## The document
It was called the Flood Risk Assessment, and it had been delivered to every house in 2009. It was 44 pages long. A hydrologist, Dr Conrad Whyte, had written it, and other hydrologists thought highly of it. It gave the return period, the peak discharge in cubic metres per second, and the confidence intervals. It had been reviewed by three universities and the Treasury.

After the flood, the authority asked a former newspaper editor called Marguerite Osei to talk to the town. She took a copy of the document with her, and began by asking people what it had said.

Almost everybody had kept it. A man took it out of a drawer to show her. He was a butcher, 58 years old, who had lived next to the river since he was born. He had read as far as page three. "It's for the council, isn't it?" he said. She turned the pages with him. On page 31 there was a table that gave the expected depth in his street, which was 1.4 metres. He looked at this for a long time. He said, "Why didn't they put that on the front?"

It turned out that Whyte had never supposed that a butcher would read it. When Osei asked him whom he had been thinking of as he wrote, he said, "The reviewers, I suppose."

## The phrase
A few people had read further. They had found the most important sentence, which was on page six. It said that Ambleford was exposed to a hundred-year flood.

Osei asked 60 of them what this meant. Forty-one told her that it was a flood that came once in a hundred years. There had been a big one in 1947, a woman explained, and so the next would be in about 2047. She had found it quite a comfort. Two families had bought houses there because of it.

To Whyte, the phrase stood for something else entirely. It was a way of writing down a flood that had one chance in a hundred of happening in any year, no matter what had happened in the year before. It could come twice in one week. The words "hundred-year" were just a label for that, and all his colleagues knew what they pointed to. In Ambleford they pointed to a calendar.

It was the same thing with the map. The area at risk was coloured blue, as was customary. A schoolgirl had thought that it showed where the river was. Others had seen the edge of the blue, which went down the middle of Tanner Street, and had taken it that those on the one side would be flooded, and those on the other would not. The line was where the chance dropped below one in a hundred. No water had ever been told about it.

## The way in
Osei thought that they had better simply say it in plain words: "Each year, there is a 1 percent chance that your house will flood." She tried this out on 50 people. All of them understood it perfectly. Forty-six said that they would not do anything about it. One percent was nearly nothing.

It was accurate, and it was in plain English. But it invited them to think about this year, and this year would very probably be fine.

She asked Whyte what the chance was for somebody who stayed in the house as long as it took to pay off a mortgage. He worked it out. Over 30 years, it was 26 percent.

She wrote on another card: "If you live here for the length of a mortgage, there is a one in four chance that the river will come into your house." It was the same river. She showed it to a different 50 people. Thirty-four asked her what they ought to do.

Whyte was uneasy. He wondered if it was not a kind of trick. She asked him which of the two was false. Neither was, he said. Which of them was nearer to the decision that people really had to make? They weren't renting the house for a year.

## The post
The new version was one sheet, addressed to the house by its number. It said how deep the water would be in that street, and the one in four, and three things to do. There was no blue on it.

The authority also put up posts. On every corner in the lower town there was a wooden post, with a brass line on it at the height that the water would reach. There were no figures. Osei had been careful with these. She had first asked 20 people what they thought the brass line was, and when two of them said that it was for measuring children, she had a small wave cut into it.

The butcher's post came up to his chest. He had walked past it for a week, he told her, before he went in and rang the insurers.

In the winter of 2015 the river came up again. It reached the brass on Tanner Street, on both sides of the road. Seventy-eight percent of the houses were insured, and the photographs were all upstairs. In his report on it, Whyte described it as a hundred-year flood, the second in three years, and added a footnote for the general reader. Osei crossed out the footnote, and then she crossed out the phrase.`,
    answer: {
      summary:
        'Three separate failures lay on top of one another. The document was written for reviewers and not for a butcher. Its key terms, "hundred-year" and the blue edge, stood for one thing to hydrologists and another to residents. And even the plain version, 1 percent a year, directed attention to the wrong period. All three had to be put right before anyone rang the insurers.',
      per_model: {
        audience:
          'Whyte had the reviewers in mind, and served them well. The depth in the butcher\'s street was on page 31 because no reader who lived in a street had been imagined. "It\'s for the council, isn\'t it?" was a correct reading of whom the document was addressing. One sheet with the house number on it was addressed to somebody else.',
        framing:
          'One percent this year and one in four over a mortgage are the same risk. The first led four people in 50 to act, and the second 34. Both are true, and both direct the eye. Osei\'s test for choosing was not which was neutral, but which was nearer to the decision that people really faced.',
        representation:
          'A term or a colour stands in for something, and works only when both sides share the link. "Hundred-year" pointed hydrologists to a probability and residents to 2047. The blue edge was a threshold to one and a wall to the other. She checked the brass line on 20 strangers first, and learned that it might be for measuring children.',
      },
      common_mistake:
        'Probabilistic thinking is the obvious label, as residents did misread the odds. But with the plain 1 percent, all 50 understood it perfectly, and 46 still did nothing. Denial is even more tempting, and less fair. People had not turned away from the truth. It had been sent to the wrong address, in a private code, about the wrong year.',
      transfer:
        'A term sheet, a medical result and a risk report can each fail in these three ways, and fixing one of them hides the others. Ask who will hold it, what each symbol will mean to that person if nobody explains it, and which version of the fact sits closest to the choice they have to make. Then show it to a butcher.',
    },
  },

  {
    code: 'MM-H-023',
    title: 'Everything Was a Priority',
    level: 'hard',
    domain: 'Startup strategy',
    setting: 'Payments startup · 2021-2022',
    models: ['velocity', 'two_front_war', 'trade_offs'],
    distractors: [
      'optimization',
      'bottlenecks',
      'commitment_consistency_bias',
      'circle_of_competence',
      'scale',
      'critical_mass',
      'debt',
    ],
    brief: `At the start of 2021 Zippay had 70 employees, 19 months of money, and the hardest-working team that its investors had ever seen. Its founder, Aditi Rangan, used to say that they would outrun everybody. In March 2022, with five months of money left, she asked a former operator named Lukas Brandt to tell her why they had not got anywhere.

## The board on the wall
Zippay made a payments app for small shops. In January 2021 there had been two possible directions. They could go deeper with the shops, by adding loans and stock control. Or they could turn round, and sell to the shoppers, with a wallet and rewards. Both were good markets. The board had debated it at length, and Rangan had settled the question with a sentence that was afterwards printed on T-shirts: "Why not both?"

Brandt asked the board for the paper on which the decision was based. It was 30 pages long. There was a section on the advantages of shops, and a section on the advantages of shoppers. He looked for a section on what they would be giving up. It was not there. When he asked Rangan about it, she said that they had not wanted to be negative.

He asked it in another way. If they did the wallet, what would not get done? She said that nothing would not get done. They would just have to be faster.

## Fourteen months
They had certainly been fast. The team had released something every single week. Brandt went through all of it, and it was impressive.

He took a large sheet of paper, and drew two lines on it, at right angles to each other. One of them led to a company that shops could not do without, and the other to one that shoppers loved. Then he plotted the releases one by one, as steps.

In February they had built loans for shops, which was four steps up. In March a rival brought out a wallet, and they had built one too, which was five steps to the right. In May the shops complained that shoppers were being offered rewards at the shops' expense. So they had taken out the rewards, and gone three steps back to the left. In July they had put them in again in a different form. In September the loans had to be rewritten so that they would work with the wallet. By the end he had put in 61 steps. He measured the distance from the first dot to the last, in a straight line. It came to seven.

"You've walked 61 miles," he told her. "You're seven miles from home. And I couldn't tell you which way you were going."

She looked at the drawing for a while. She said that every one of those weeks had felt like progress.

## The two rivals
He then asked her whom they were up against. There were two, she said. In shops there was Tillwise, which had 60 people. With shoppers it was Pocketly, which also had 60 or so.

So you are bigger than either of them, said Brandt.

She had often made that point to investors. But each of those companies had all of its people facing the one way. When Tillwise brought out a new card reader, Zippay had 35 people to answer it with, and by the time that they had, Pocketly had cut its fees. Then everybody had to be moved across. He had seen from the rota that 22 of the best people had been moved from one side to the other five times. After each move they needed about three weeks to pick up the threads. Rangan herself had been in one meeting about shoppers and then in one about shops on almost every day of the year. In October, both rivals had attacked in the same week. There had been one head of engineering, and she had resigned.

It was not that each side got half of the company, he said. Each side had got a good deal less than half. The rest had been spent on the road between them.

And the two did not simply compete for people. Every success on one side had made the other harder. The better the wallet did, the less the shops trusted them.

## The list
He declined to tell her which way to go. He thought that either would have done, 14 months ago, and that either might do now. But he asked her to write two pages before the board met. On the first she was to write what they would do. On the second, which had to be just as long, she was to write what they would lose by it, by name.

She found the first page easy. The second took her four days. She wrote that they would close the wallet. That meant that 210,000 people would be told that it was over. Pocketly would win, and would say so in public. Eighteen people would lose their jobs, and she put down who they were. One of the investors had come in because of the wallet, and he would be furious. If shoppers turned out to be the better market after all, they would have missed it for good.

At the end she wrote: "And I still think we should do it." It was the first time in a year, she told Brandt, that she had known what she was choosing.

## The other half
All of the remaining 52 people went to the shops. For the first two months, they released very little. The investors rang up to ask if something was wrong, as they had been used to something every week.

When Tillwise cut its prices in June, there were 52 people to answer, and nobody else to worry about. By November, 9,000 shops were using the loans. They had taken 14 steps since March. Brandt got out his sheet of paper and drew them in. They went up, in very nearly a straight line, and were 13 miles long.

The T-shirts were still being worn around the office. Someone had crossed out the last word.`,
    answer: {
      summary:
        'The board never said what "both" would cost. As a result, a company larger than either rival met each with less than half its strength, dragged its best people back and forth, and let each side undermine the other. All the motion cancelled out: 61 steps, seven miles. Naming the losses made a choice possible, and one direction turned 14 steps into 13 miles.',
      per_model: {
        velocity:
          'Speed is how fast you move, and this includes where to. Weekly releases felt like progress, but steps up, right, left and back again added up to almost nothing. After March the company did far less and got almost twice as far. Investors who had been watching the pace thought at first that something was wrong.',
        two_front_war:
          'Zippay, with 70, was bigger than each of its rivals and weaker than both, because each had all of its people facing one way. The cost was more than division by two. Moving 22 people five times, a founder in both sets of meetings and an October with two attacks in one week used up strength on the road between.',
        trade_offs:
          'Every choice means giving something up, and "Why not both?" concealed that and did not avoid it. The board paper had no section on losses. Rangan\'s second page, with 210,000 users, 18 names and an angry investor on it, was four days\' work because it was the actual decision. The first page had only been a wish.',
      },
      common_mistake:
        'Bottleneck is a fair remark about the head of engineering, but another one would not have helped, as she would have been pulled in two directions as well. Optimization suggests that there was some better split between the two. Brandt\'s sheet shows why there was not. Any split would have left both sides outnumbered and working against each other.',
      transfer:
        'Look at your own quarter. Draw the steps, and measure the straight line. If it is short, count the fronts. Then write the second page: what will you lose, by name, if you choose? If that page is empty you have not made a decision, however good the first one sounds, and working harder will only make the scribble darker.',
    },
  },

  {
    code: 'MM-H-024',
    title: 'The Two-Million-Dollar Textbook',
    level: 'hard',
    domain: 'Online marketplaces',
    setting: 'Automated pricing · 2019-2021',
    models: ['algorithms', 'feedback_loops', 'emergence'],
    distractors: [
      'bubbles',
      'interdependence',
      'monopoly_and_competition',
      'randomness',
      'hanlon_s_razor',
      'supply_and_demand',
      'equilibrium',
    ],
    brief: `In April 2019 a used textbook about the anatomy of flies was on sale for 2.3 million dollars. There were two copies, from two sellers. By the time that the marketplace's investigator, Dr Samir Haddad, had finished with the case, he was much less worried about the textbook than he was about garden hoses.

## The textbook
Neither of the sellers had known anything about it. Each had 60,000 titles, and nobody could put a price on 60,000 titles by hand, so each of them had bought a small program.

Haddad asked to see the programs. They were very short. The first one said: once a day, look up the highest price that anyone else is asking for this book, and set ours at 0.998 of it. It was a sensible rule, for it kept that seller just below its competitor. The second said: once a day, look up the price that anyone else is asking, and set ours at 1.27 times that. This seller did not actually have the book. If somebody ordered it, he would buy the other copy and send it on, and so he had to ask for more.

Each program had been given clear steps, and each had followed them perfectly. There was no error in either. They had not been told to notice whether a price was absurd, and so they had not noticed.

He then put them side by side. On the first day, the price was 40 dollars. The second seller asked for 1.27 times that. The next day, the first one asked for 0.998 of the new price. The second looked at this and multiplied it by 1.27. Each one's answer was the other one's question. Every time that they went round, the price was multiplied by about 1.267, and there was nothing anywhere in the circle to push it down. It took 47 days.

Somebody noticed, and a person typed in 106 dollars. A week later it was at 500.

It was reported in the newspapers as a story about stupid robots. Haddad thought that this was not quite right. Either of them, on its own, would have been fine for ever.

## The hoses
Because of the textbook, he had been given access to the prices of everything. He began to look around, and in 2020 he came across the garden hoses.

There were 31 sellers, and all of them used programs. These were much better ones, from several different companies. They didn't use a fixed multiple. Each was told to try small changes in price, see what happened to its profits, and do more of whatever had worked. None had been told anything about the others, and they had no means of communicating.

In January, a hose cost around 24 dollars, and the prices were all over the place, with people undercutting each other every hour. By June, a pattern had formed. The price was 38 dollars nearly everywhere, and it was very steady. Now and then, one seller would go down to 35. Within a few hours, all of the others would go down to 26 and stay there for about three days. Then they all climbed back up together, over the course of a week, to 38.

It looked exactly like an agreement. There was a price, there was a punishment for cheating, and there was forgiveness.

Haddad was a lawyer as well as an economist, and he knew what to look for. He read the code of all of the programs. He looked for a line about punishment, and there was none. No program contained the number 38. None of them knew that there were 31 sellers. He interviewed the people who had written them, and they were as interested as he was. Each had made something that tried things out and remembered what paid.

He asked one of them where the rule was, then. She thought about it. She said that she did not think it was anywhere. It was like asking which bird was in charge of the shape of the flock.

He was able to work out how it had come about. A program that had cut its price had found that it did well for an hour, and then badly for three days, since the others had reacted. So it learned to cut less often. That made prices steadier, and this made it easier for the others to learn that a high price paid. The more they learned it the more steady it became, and the steadier it became the faster they learned. From the outside it was a conspiracy. From the inside, there was no one there.

## The hearing
Customers had paid about 90 million dollars too much, and the regulator wished to charge someone. Its counsel asked Haddad which of the sellers was responsible. He said that he had taken them out, one at a time, in a simulation. If any one of them was removed, then the other 30 arrived at the same place, more or less. If you took out 25, it stopped.

Which line of the code would he forbid? He could not find one. Counsel asked with some irritation whether he was saying that nothing could be done.

He said that a good deal could be done, but not to the parts. He had tried various things. If each program was only allowed to change its price once a day, at an hour chosen by lot, then the reaction came too late for the lesson to be learned, and the pattern never formed. The price of hoses stayed at around 25. It was the going round that had to be slowed down.

For the textbooks, he recommended a ceiling, and that somebody should look at it now and then.

The rule about once a day was introduced in 2021. Haddad kept a copy of the fly book in his office. It had cost him 31 dollars. When visitors asked him what it was about, he told them that it was about how very small creatures, with practically nothing in their heads, manage to do such complicated things.`,
    answer: {
      summary:
        'Each program followed a simple rule faultlessly. Each one\'s output became another\'s input, so small effects were multiplied on every pass. With two sellers, that produced a runaway price. With 31 that could learn, it produced something new: a stable price, punishment and forgiveness, which nobody had written and which could not be found in any one of them.',
      per_model: {
        algorithms:
          'A set of defined steps does precisely what it says, every time, and nothing that it does not say. Multiply by 1.27; try a change and keep what pays. That reliability is why sellers with 60,000 titles use them, and why none of them noticed 2.3 million dollars. Reading each one showed no fault, because there was none to be found.',
        feedback_loops:
          'Each answer was the next one\'s question. The textbook is a pure reinforcing loop, 1.267 a day with nothing to push back. In the hoses, steadiness made learning easier, and learning made prices steadier. Haddad\'s remedy acts on the loop and not on its parts: once a day, at random hours, breaks the timing on which it depends.',
        emergence:
          'The hose cartel had a price, a penalty and a pardon, and no line of code contained any of them. Removing any one seller changed nothing, and removing 25 ended it. It was a property of the whole, like the shape of a flock. This is why counsel\'s questions, which seller and which line, had no answer.',
      },
      common_mistake:
        'Monopoly and competition describes the effect, since 31 rivals ended up pricing as one. But it says nothing about how, and the usual cause, an agreement, was looked for and was not there. Bubble is tempting for the textbook. Nobody was hoping to sell it on at a higher price, however. Nobody was hoping for anything at all.',
      transfer:
        'Your bidding tool responds to a rival\'s bidding tool, and your forecast to a forecast that has read yours. When a system behaves as if someone had planned it, check whether anyone did. If not, do not search for a culprit or a bad line. Find where outputs become inputs, and slow it down, cap it, or put a person in the circle.',
    },
  },

  {
    code: 'MM-H-025',
    title: 'The Third Officer\'s Question',
    level: 'hard',
    domain: 'Maritime safety',
    setting: 'Tanker grounding · 2007',
    models: ['influence_of_stress_including_breaking_points', 'hierarchical_organization', 'language_instinct'],
    distractors: [
      'tendency_to_overestimate_consistency_of_behavior_fundamental_attribution_error',
      'denial',
      'first_conclusion_bias',
      'trust',
      'framing',
      'commitment_consistency_bias',
      'social_proof_safety_in_numbers',
    ],
    brief: `At 4.12 in the morning, in clear weather, the tanker Halcyon Bay ran on to a reef that was marked on all of her charts. There were four people on the bridge. The voice recorder showed that three of them had known, for between four and nine minutes, that it was going to happen.

## The captain
Captain Bertil Strand had 26 years in command and an excellent record. The investigator, Pilar Echeverria, was told by several people that he must have been drunk. He had not been. He had been on the bridge for 19 hours.

There had been a storm in the strait, then a fault in the steering, and then the owners, who telephoned four times about a berth that would be lost if they did not get in by six. The early part of the recording was a pleasure to listen to. In the storm, he was quick, calm and even funny. But as the night went on, his sentences became shorter. By two o'clock, he was not answering some of the questions that he was asked. By half past three, he spoke about only one thing, which was a fishing boat on the port side. It was a real boat, and a small hazard. He mentioned it 14 times in 40 minutes.

There were two alarms from the depth sounder. He switched them both off without a remark. When he was asked about it later, he said that there had been no alarms. Echeverria played him the tape. He listened with his mouth slightly open, and said that he would not have believed it.

He had not made a wrong decision about the reef, she thought. The reef had not got in. Whatever it is that looks up from one thing to see if there are any others had stopped working at some time after three.

## The bridge
That was one man. A ship does not depend on one man, and that is why there were four on the bridge.

There was a great deal of order on the Halcyon Bay. The captain gave orders to the first officer, and he gave them to the third officer, and the third officer to the helmsman. In a storm it is a very good arrangement. Everyone knows who decides, and nothing has to be discussed. Orders came down it instantly. In 19 hours, Echeverria counted 206 of them, and there was not one that had been misunderstood.

She then counted what had gone up. There were eleven items, all of them answers to questions.

The helmsman, Joselito Ramos, had seen white water ahead at 4.03. He did not report it to the captain, as a helmsman reported to the third officer. He told her. The third officer, Anneliese Voigt, was 24, and it was her second voyage. She saw it on the radar. She did not tell the captain either. She told the first officer, who was at the chart table. The first officer looked at the chart, and saw that she was right. He had sailed with Strand for nine years, and had never known him to miss a thing like that. He supposed that the captain had seen it and had something in mind.

Each of them had passed it to the right person. It had taken five minutes, and it had come to a stop one step below the only man who could turn the ship.

## The words
What interested Echeverria most, though, were the sentences. She wrote them all out on a sheet of paper.

Ramos had said, in English, which was the third language of both of them: "Ma'am, there is some white."

Voigt had said to the first officer: "Are we happy with this heading?"

And at 4.08, the first officer did speak to the captain. She had been told that he had not, but it was there on the tape. He said, "The reef's quite well marked on this chart, isn't it, sir?"

The captain said, "Very good." He was looking at the fishing boat.

She asked the first officer what he had meant. He had meant that they were about to hit it. He had been quite sure that this was what he was saying. She asked Voigt what she would have said, if she had been sure that nobody would mind. "Turn the ship," she answered. Why had she not said so? She had looked for a way of putting it. There were words for a captain to use to an officer, and she knew all of them. There were none for the other direction. Everything that she could think of was either a question or a mutiny.

To someone who was rested, "Are we happy with this heading?" might have been enough. He would have heard what was underneath it. But a tired man hears only what is on the surface, and on the surface there was a remark about a chart.

## The recommendation
The owners proposed to dismiss Strand and to give all officers a course in assertiveness. Echeverria thought that this would probably produce the same accident with a different captain.

She made three recommendations, and asked that they should not be separated. Nobody was to be in command for more than twelve hours, however good he or she was, and the clock would decide it. Anyone on the bridge who saw a danger to the ship was to speak directly to whoever was steering her, whatever their rank. And they were to be given something to say.

It was four words long: "Captain, I am concerned." After that came the reason, and then what should be done. It was to be used in exactly that form, in English, by everybody. A captain who heard it had to stop and reply. It was practised every week, and captains were required to practise it as well, by being wrong on purpose.

Six years later, a third officer on another of the company's ships said it to a captain at three in the morning. He told her that he had seen the buoy, and thanked her. He really had seen it. She wrote to Echeverria that she had felt a complete fool. Echeverria wrote back that this was the best report she had ever received.`,
    answer: {
      summary:
        'Nineteen hours had narrowed an excellent captain to a single fishing boat. The chain of command that carried 206 orders down perfectly had no way of carrying a warning up, so it stopped one step short. And what did reach him came as a polite question, since nobody had words for anything between a query and a mutiny. Each failure would have been caught if the other two had not been there.',
      per_model: {
        influence_of_stress_including_breaking_points:
          'Strand was at his best in the storm, declined through the night, and then stopped taking in anything but one hazard. Two alarms were silenced without being noticed. Prolonged strain narrows attention until judgement gives way, and the person cannot feel it happen. That is why the remedy is a clock and not a request to be careful.',
        hierarchical_organization:
          'Ranks make fast, clear action possible, which is just what a storm needs. But the same structure sends information along fixed steps, and each step has a reason to wait. Ramos, Voigt and the first officer each told the correct person. The new rule keeps the ranks for orders and lets a danger jump over them.',
        language_instinct:
          'We think and act through the words available to us. Voigt knew what was wrong and could find only a question or a mutiny. So "we are about to hit it" became "quite well marked, isn\'t it, sir?" A fixed phrase, practised by all, gave the crew a new thing that they were able to say, and captains a thing that they were bound to hear.',
      },
      common_mistake:
        'The fundamental attribution error is what the owners committed when they blamed Strand, and it is a good warning about them. But it does not explain the grounding. Trust in the captain is mentioned by the first officer, and played a part for one of the three. Ramos and Voigt had no such faith in him. They had a rank and no words.',
      transfer:
        'It happens in operating theatres, on deal teams at three in the morning, and in startups where the founder has not slept. Do not rely on brave juniors. Limit the hours, let a serious concern skip levels, and agree on the exact sentence in advance. Then practise it when nothing is wrong, and thank whoever turns out to be mistaken.',
    },
  },
];
