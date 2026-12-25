/* Hard cases 016-020 — three compounding models each.
   The brief must never name any answer. */

module.exports = [
  {
    code: 'MM-H-016',
    title: 'The Finest Pumps in the Empire',
    level: 'hard',
    domain: 'Industrial history',
    setting: 'Pump manufacturer · 1890-1974',
    models: ['niches', 'specialization', 'evolution_part_one_natural_selection_and_extinction'],
    distractors: [
      'creative_destruction',
      'inertia',
      'denial',
      'monopoly_and_competition',
      'evolution_part_two_adaptation_and_the_red_queen_effect',
      'circle_of_competence',
      'efficiency',
    ],
    brief: `In 1900 there were 63 firms making water pumps in the county. By 1974 there were four. The most admired of them all, Thackray & Sons, was not among the four, and an economic historian named Judith Amsel wanted to know why the best had died and some quite mediocre ones had lived.

## Where Thackray's stood
In the 1890s, the 63 had all made much the same general-purpose pumps, and had cut each other's throats on price. Josiah Thackray had looked for a place where there was nobody else. He found one in deep tin mines. The water there was acid and hot, and full of grit. An ordinary pump lasted a month. There were only about 200 such mines in the world, too few to interest a large manufacturer, and too difficult for a small one.

He got out of everything else. By 1910, Thackray's had nine-tenths of that trade, and had it in peace. Competitors who tried to enter found that they would need years to learn what he knew, for a market that was barely large enough for one. While the others fought over farms and breweries, Thackray's had no one to fight.

## What they became
A firm that does only one thing can become extraordinarily good at it. By 1930, there were men at Thackray's who had done nothing for 30 years but grind one kind of valve seat. The works had its own foundry, for an alloy that was used for nothing else. The machines had been built for those pumps and could not have made any other. Apprentices were taught to judge the state of a bearing by its sound, underground.

Amsel found figures for the output of each worker. By 1950, Thackray's was producing three times as much for each man as the average for the trade, and with hardly any faults. A mining engineer wrote that they were "less a manufacturer than an organ of the mine."

Each of these improvements had made the next one easier, and each of them had also made something else a little harder. In 1938, an army buyer asked them for a simple pump for draining trenches. The foreman explained to him, with regret, that they were not equipped to make anything so bad.

## The others
What about the four who survived? Amsel had assumed that they must have been far-sighted. She went through their papers, and was disappointed.

Dunmore's made a bit of everything, not very well. They had never been able to decide what they were. Their catalogue from 1935 had 340 items in it, among them a mangle. Pickard's had been too poor to buy proper machines, and had been forced to go on with general ones, which could be turned to anything. The third had a chairman who quarrelled with his customers, and so had always had to look for new ones. The fourth had simply happened to be next to a chemical works.

None of these things had been done with an eye to the future. In 1935 they were weaknesses, and were described as such in the trade press. There had been 63 firms, all different in ways that nobody had planned, and for most of the time the differences did not decide very much.

## 1956
Then tin collapsed. A cheaper metal was found for lining cans, and between 1956 and 1963, 170 of the 200 deep mines were closed. At about the same time, new industries appeared that needed to move acids, milk, and paint.

No one had chosen the firms with this in mind. But now the odd catalogue mattered. Dunmore's found that item 212, which had been a failure since 1927, was nearly right for milk. Pickard's could set up its old general-purpose machines to do almost anything, within a week. The disagreeable chairman already had a man on the road.

Thackray's saw it all quite clearly. The directors' minutes from 1957 are intelligent and rather brave. They tried for six years. But the foundry could only pour the one alloy, and the machines could only cut the one shape, and there were 400 men there who were the best in the world at something that was no longer wanted. To become a maker of milk pumps, they would have had to stop being everything that they were. The other 30 mines kept them going until 1964.

Amsel had begun by asking what the four had done right. She came to think that this was the wrong way to put it. It wasn't that the survivors had adapted. They had been standing in various places, for no very good reason, and the water had risen, and it had not come up as far as where they stood.

She could not even say that Josiah Thackray had been mistaken. In 1895, he had found the only safe place in the county. His firm had had 60 good years in it, when most of the 63 had not had 20. The place had just been exactly the size and shape of the thing that he made, and when it was gone, there was not a pump in the world that fitted anywhere else so badly.`,
    answer: {
      summary:
        'Thackray escaped a price war by occupying a small, protected space, the deep tin mines. Decades of concentrating on one task made the firm superb and unable to do anything else. When the environment changed in 1956, it was the unplanned variety among the 63 that decided who lived, and the most perfectly fitted firm was the least able to survive.',
      per_model: {
        niches:
          'A niche is a space where one can live with little competition because one is suited to it and others are not. Two hundred acid mines, too few for the large firms and too hard for the small, gave Thackray\'s 60 peaceful years. The protection and the danger have one source: it depended entirely on those mines continuing to exist.',
        specialization:
          'Concentration raised output to three times the average, with valve grinders of 30 years\' standing and a foundry for a single alloy. Each step made the next one easier and a different path harder. By 1938 they could not make a simple pump, and by 1957 clear-sighted directors had nothing that they could turn to other uses.',
        evolution_part_one_natural_selection_and_extinction:
          'There was variation among the 63, the environment shifted, and it kept those whose features happened to suit the new conditions. Item 212, the general machines and the quarrelsome chairman had been weaknesses in 1935. Nobody had foresight. Fitness is always fitness to particular surroundings, and the best adapted to the old ones went first.',
      },
      common_mistake:
        'Inertia and denial both tempt, as they are usual in stories of dead companies. But the minutes from 1957 show directors who saw the change and tried for six years. Creative destruction is nearer, since can linings did change. It describes the shock to the tin trade, however, and not why four particular pump makers survived it and the best one did not.',
      transfer:
        'It applies to a career spent on one tax code, and a startup built around a single platform\'s rules. A narrow space is often the right choice, and 60 years is a long time. But know what it depends on, watch that thing and not your competitors, and keep one or two general-purpose machines, even if they embarrass you.',
    },
  },

  {
    code: 'MM-H-017',
    title: 'The Refund Nobody Claimed',
    level: 'hard',
    domain: 'Consumer regulation',
    setting: 'Energy company refunds · 2016-2018',
    models: ['friction_and_viscosity', 'incentives', 'tendency_to_minimize_energy_output_mental_and_physical'],
    distractors: [
      'trust',
      'activation_energy',
      'denial',
      'hanlon_s_razor',
      'bias_from_incentives',
      'audience',
      'framing',
    ],
    brief: `Eastmoor Energy had overcharged 1.3 million households by an average of 84 pounds. The regulator ordered it to pay the money back. Eighteen months later, 9 percent had been refunded, and the company was able to show that it had done everything that had been asked of it.

## The scheme
The order had said that Eastmoor must "make refunds readily available to all affected customers." The company wrote to every one of the 1.3 million, and kept proof of postage. There was a web page and a telephone line. Anybody who applied, and who was entitled to the money, was paid within ten days. There was not one recorded case of a valid claim having been refused.

The regulator's case officer, Tadgh Moran, suspected that people had not understood. He had 2,000 customers telephoned. Most of them had received the letter, and 71 percent could say what it was about. He asked if they wanted the money. Of course they did. One man said that he had been meaning to do it since March. The letter was on the fridge.

## The claim
Moran's own mother was a customer, and he sat beside her while she claimed.

The letter gave the web address, which was 74 characters long. On the page, she needed an account number, which was not in the letter. It was on an old bill. She had to have a password, and to get one, she had to wait for a code to be sent by post. The form had 31 boxes. It asked for meter readings from 2014. At the end she had to print it, sign it, scan it and send it back. If any box was empty then the form was cleared, and one began again.

She was a determined woman, and it took her two hours and ten minutes, over nine days. She had to go to the library to use the scanner.

None of the steps was unreasonable in itself, he noted. Each was the sort of thing that companies ask for. But every one of them took a little speed off, and there were 14.

When he looked at the figures he saw what happened. The web page had been visited by 610,000 people. By the third step there were 380,000 left. At the scanner there were 140,000. They had not decided against it. They had come up against something and had stopped, meaning to go on with it later.

## The customers
He was surprised that so many would give up 84 pounds. It was not a small sum for many of them. If somebody had offered them 84 pounds for two hours' work, then most of them would have taken it.

Dr Isolde Farkas, a psychologist whom he consulted, was not surprised in the least. People did not do sums like that, she said. They did whatever was in front of them that asked for the least. It was not a fault. A creature that spent effort whenever there might be something in it would have starved to death long ago. And the least that one could do about a letter on the fridge was nothing. Doing nothing was always available, and was always easier than step one.

She asked him to look at another scheme that Eastmoor ran. In 2015, all of its customers had been signed up to a boiler insurance plan, at four pounds a month. They could leave it whenever they liked. All they had to do was fill in a form. In three years 6 percent had left. Moran's mother was still in it. She did not have a boiler.

It was the same people, Farkas said, and it was the same amount of inactivity. The only difference was which side of it the money was on.

## The company
Moran had the documents by now, and he went to see the project manager, Philippa Dray. She was not at all what he had expected. She had cared about doing it properly. She had wanted to make the form shorter, and had asked for a budget.

Nobody had said no to her. It had just not been anybody's priority. The 109 million was sitting in the accounts, and any part of it that had not been claimed by the end of 2018 would go back to profit. The finance team's bonus depended on profit. The web team had been rewarded for launching the boiler plan, which had a sign-up that took one click and had been tested 60 times. The refund page had not been tested at all. A junior had pointed out that the 74-character address could be made shorter. He had been thanked, and it was put on a list.

"If we'd owed ourselves the money," said Dray, "that form would have had one box."

He could find no instruction to make it difficult, and he did not think that there had been one. It had merely been made by people who had no reason to make it easy.

## The second order
The regulator's lawyers drafted a new order. It required a clearer letter, a simpler form, and an advertising campaign. Moran asked them to throw it away.

The version that was issued was two sentences long. Eastmoor would credit the money to every customer's account within 60 days, without any claim being made. For every pound that had not been credited by then, it would owe the regulator two.

It was done in 41 days. Dray told him that the finance team had been extremely helpful. They had found that they had everyone's account number after all.`,
    answer: {
      summary:
        'Fourteen small obstacles slowed each claim. Customers, like all of us, drifted to the option that took least effort, which was leaving the letter on the fridge. And the company, which kept whatever was not claimed, had no reason to clear the path. The second order dealt with all three: no form, inaction now paid the customer, and delay cost Eastmoor double.',
      per_model: {
        friction_and_viscosity:
          'Resistance builds up from small contacts. No single step was outrageous, but the password by post, the 31 boxes and the scanner each took a little off, and 610,000 visitors became 140,000. These people wanted to move and were being slowed. The obstacle lies in the process, and it can be measured one step at a time.',
        incentives:
          'Eastmoor would keep the unclaimed money, the finance team\'s bonus rose with it, and nobody was rewarded for a good refund page. So it stayed untested, while the boiler sign-up was tested 60 times. No plot was needed. When the second order made each unpaid pound cost two, the account numbers turned up within 41 days.',
        tendency_to_minimize_energy_output_mental_and_physical:
          'People take the course that demands least, and doing nothing demands least of all. The boiler plan is the control: the same customers, the same inactivity, but it cost them money there and lost them money here. That is why a better letter would not have been enough. The default had to be turned round so that doing nothing paid.',
      },
      common_mistake:
        'Activation energy looks right, since people failed to begin. But 610,000 did begin, and they were lost gradually, over 14 steps, and not at one threshold. Hanlon\'s razor is an apt warning about Dray, and explains her innocence, but it does not explain why the neglect fell so conveniently on one form and not on the other.',
      transfer:
        'When something that everybody claims to want is not happening, ask three things. Where does it slow down, step by step? What happens if people do nothing? Who gains if it stays as it is? Fixing only the first is how one ends up with a beautiful form and 12 percent. Change the default, and make somebody pay for delay.',
    },
  },

  {
    code: 'MM-H-018',
    title: 'The Bridge That Was Always Full',
    level: 'hard',
    domain: 'Urban planning',
    setting: 'River crossing · 1998-2016',
    models: ['equilibrium', 'supply_and_demand', 'second_order_thinking'],
    distractors: [
      'feedback_loops',
      'bottlenecks',
      'emergence',
      'law_of_diminishing_returns',
      'scarcity',
      'optimization',
      'incentives',
    ],
    brief: `In 1998, it took 38 minutes to cross the river into Lindqvist Harbour in the morning, on a bridge with four lanes. In 2006, after 740 million had been spent, there were eight lanes. In 2011, it took 38 minutes. The city's engineers checked the bridge for faults, and found that it was carrying almost exactly twice as many cars.

## The forecast
The case for the new lanes had been thoroughly prepared. In 1998, 60,000 cars crossed every morning. The engineers modelled the same 60,000 cars on eight lanes, and found that the trip would take 11 minutes. Twenty-seven minutes saved, for 60,000 people, on 240 days in the year, was worth far more than 740 million.

On the first Monday it took 11 minutes. There is a photograph of the mayor on the empty bridge, with her arms spread wide.

It took 14 minutes by the autumn, and 24 by 2008. When it got back to 38 it stopped there. It wobbled a little from week to week, but it never went to 50, nor did it fall to 30. A traffic scientist named Ines Fontaine was asked to say what was so special about 38.

## Where the cars came from
She stood on the approach road with a team of students and asked 4,000 drivers what they had been doing in 1998.

About a third had been crossing then too. Of the rest, some had used the train. A trip that took 38 minutes was not worth taking the car for, but one of 11 was, so they had bought cars. Some of them used to cross at six in the morning, to avoid the queue, and could now stay in bed. Some had moved. When the bridge was opened, a farm on the far side had become a suburb of 9,000 houses. The developer's brochure had said, "Eleven minutes to the city."

It was a mistake to think that there had been 60,000 people who wanted to cross, she wrote. There had been 60,000 who were willing to cross at that cost. The price of the bridge was not paid in money, but it was paid all the same, in minutes. At 38 minutes, 60,000 would pay it. At 11, there were a great many more. The city had doubled the amount of road and dropped the price by two-thirds, and had then been amazed to find that it had customers.

## Why 38
This showed why the bridge had filled up. But why had it stopped where it did?

She thought about the people at the margin. For each person there was some other way: a train, another job, staying at home, a different hour. The train took 40 minutes from door to door. While the bridge took 24, some of those on the train would notice this, and change over. Each one who did so made the bridge a very little slower. That went on for as long as there was anything to be gained by it. At about 38 minutes, there was no longer any reason to change over. If there was a wet week and it went up to 45, some of them went back to the train until it had come down again.

No one was in charge of this. It was thousands of people, each minding his or her own business, and between them they held the bridge at 38 minutes as steadily as a thermostat. You could push it, and it would come back. The lanes had changed how many people were in the queue. They had not changed the point at which it was no longer worth joining, since that was set by the train.

## What had not been asked
The original forecast was in a cupboard in the planning department. It was 600 pages long, and she could not find a single error in it. It answered with great care the question of what would happen if there were eight lanes and everything else remained the same.

On page 412, a junior planner had written in the margin: "Won't people just move out there?" Someone had put a tick next to it. There was no other reply.

The first effect of the lanes was that people crossed more quickly. The second was that crossing quickly was worth doing. The third was 9,000 houses whose owners now had no other way to get to work, and who had just written to the council to ask for twelve lanes.

## The recommendation
The council had already set aside 900 million for this. Fontaine said that they could have twelve lanes, and that it would take 38 minutes.

She recommended spending 300 million of it on the train. The council were doubtful, since the complaints were about the bridge. She said that the bridge would never be faster than the way round it. If they wanted to shorten the drive then they would have to shorten the train.

The line was improved in 2015, and the trip from door to door went down from 40 minutes to 26. Within a year the drive across the bridge took 25.

The motorists' association wrote to thank the council for finally having done something for drivers. Fontaine was asked if they could now expect it to go on getting better. She said that she would think about who was going to move in next to the station.`,
    answer: {
      summary:
        'Crossing had a price, paid in minutes. Doubling the road cut the price and drew in people who had not been willing to pay it before. Drivers then switched back and forth until the bridge was no better than the train, which fixed the time at 38. The 600-page forecast missed all of this because it asked only about the first effect.',
      per_model: {
        equilibrium:
          'The system settles where nobody gains by switching, and returns there when disturbed. Wet weeks pushed it to 45 and it came back. This explains the question that extra traffic alone cannot answer: why 38 and not 30 or 50. It also shows the lever, as improving the train moved the resting point and took the bridge with it.',
        supply_and_demand:
          'When more of something is provided and its price falls, more is used. The price here was time. "Sixty thousand wanted to cross" really meant that sixty thousand would do so at 38 minutes. At 11, train users, early risers and a new suburb all came forward to buy what the city was selling so cheaply.',
        second_order_thinking:
          'The forecast traced the first consequence flawlessly and stopped. People reacting to a faster bridge, and houses being built because of that, were the second and third. The note on page 412 had seen it. Fontaine\'s last remark, about who would move in next to the station, is the habit being applied to her own success.',
      },
      common_mistake:
        'Bottleneck is the engineers\' own diagnosis, and it led to the 740 million. In a true bottleneck the load is given, and widening the narrow point releases it. This load was not given. It responded to the width. Feedback loops describe the machinery behind the balance, and they are a reasonable second choice, but they do not say where it will settle or why.',
      transfer:
        'Hire more support staff and more people will ask for support. Clear your inbox faster and you will be sent more email. Before you add capacity, ask who is staying away now because of the queue, and what their alternative is. The queue will settle level with the alternative, and so it is often the alternative that you should improve.',
    },
  },

  {
    code: 'MM-H-019',
    title: 'The Safest Fund in the City',
    level: 'hard',
    domain: 'Asset management',
    setting: 'Bond arbitrage fund · 2001-2008',
    models: ['probabilistic_thinking', 'margin_of_safety', 'leverage'],
    distractors: [
      'randomness',
      'debt',
      'bubbles',
      'circle_of_competence',
      'interdependence',
      'denial',
      'survivorship_bias',
    ],
    brief: `Calder Point made money in 80 out of 82 months. It had made back its losses in the other two within weeks. In September 2008 it lost everything in eleven trading days, and the trade that destroyed it was one that eventually made a profit.

## The trade
The fund's founder, Alasdair Venn, had found something small and real. Two kinds of government bond were almost identical, and yet one was usually a very little cheaper than the other. The gap always closed in the end, because at maturity both paid the same. If you bought the one and sold the other, then you would earn the difference, whatever happened to interest rates. There was no opinion in it, he liked to say. It was arithmetic.

The trouble was that the gap was tiny. On every hundred dollars you made about 30 cents a year. No investor would get out of bed for that.

So the fund used other people's money. For each dollar of its own, it borrowed 40. A gain of 0.3 percent on 41 dollars, after paying the interest, came to around 11 percent on the one. Venn had a brass model of a crowbar on his desk. With a long enough bar, he told visitors, you could make a living from lifting very small things.

He knew that it worked in both directions. A move of 2.5 percent the wrong way would wipe out the whole fund. But the gap had never moved by more than 0.6.

## The report
In 2006, one of the investors, a pension fund, sent an analyst to look at it. Her name was Oluchi Nwankwo. Venn's team gave her a chart, which showed that a loss of 2.5 percent was "a one in 10,000 years event."

She asked how they knew. They had five years of prices, and had fitted a curve to them. She said that five years could tell you quite a lot about what happened in an ordinary week. It could tell you practically nothing about what happened once in a century, because there had not been one.

She had brought some figures of her own. In the past 90 years, in ten different countries, there had been some 14 occasions when pairs of bonds like these had come badly apart. It had happened for different reasons each time. Usually, frightened people had wanted the one that was easier to sell, and had not cared what it cost. She was not able to say what the chance was in any particular year. It might be 2 percent, or it might be 5. It certainly wasn't one in 10,000.

At 3 percent a year, she wrote, they would probably be fine next year. They would probably be fine the year after that. But over 20 years, it was nearly an even chance that it would happen at least once. The fund was talking about whether it was likely. For something that you could not come back from, that was not a good enough question.

Venn was courteous about it. He said that he would be delighted to discuss it with her again after another 90 years.

## The cushion
Nwankwo had not said that the trade was bad. She thought that it was a good one, and that the gap would indeed always close. What she wanted to know was what would happen in the meantime.

She pointed to one line in the accounts. The fund kept a little over a third of its own money in cash, which sounded like a great deal. The lenders could ask for more security on any day when prices moved against it, and it would have to be found by the next morning. She worked out that a move of 0.9 percent would use up all the cash. After that, the fund would have to sell the very things that it was waiting for. The largest move so far had been 0.6. So the space between the worst day that they had ever had and the end was about the width of a pencil.

An engineer who knew that a bridge would carry ten tons would not put up a sign that said ten tons, she wrote. He would build it for thirty, and it was not because he expected thirty. It was because he knew that he did not know everything about lorries.

If the fund borrowed 10 dollars, instead of 40, and kept nearly all of its own money in cash, then it could survive a move of nearly 8 percent, which was worse than any of the 14. It would earn about 3 percent a year. Venn said that nobody would invest in a fund that earned 3 percent. She agreed that this was very probably so.

The pension fund took its money out. In 2007, Calder Point returned 12 percent.

## September
On the 15th of September 2008 a large bank failed, and everyone in the world wanted the bond that was easier to sell. The gap widened by 0.7 percent on the first day. On the second it was 1.1, and the cash was gone. The lenders asked for more. The fund began to sell, and since there were other funds with the same idea, all selling the same bonds, it widened further. On the 29th it was 3.2 percent. Calder Point no longer existed.

By the following June the gap had closed. Every one of the trades that the fund had held would have paid out, just as the arithmetic had said.

Nwankwo was interviewed about it some years later. She was asked if she had predicted the crash. She said no, not at all. She had thought that it would probably not happen that year.`,
    answer: {
      summary:
        'Borrowing 40 dollars for each one turned a sound but tiny gain into 11 percent, and turned a small move into ruin. The fund treated an event it had not yet seen as one that would not happen, and kept so little in reserve that a move of 0.9 percent forced it to sell. The trade was right, and the fund did not live to see it.',
      per_model: {
        probabilistic_thinking:
          'Nwankwo did not predict a crash. She gave a range, 2 to 5 percent a year, based on 14 cases over 90 years in place of five calm ones, and she showed how a small annual chance builds up to nearly even odds over 20 years. She also weighed the odds by the consequence: what cannot be recovered from calls for a different standard.',
        margin_of_safety:
          'The distance between the worst day so far, 0.6, and the point of no return, 0.9, was the width of a pencil. A buffer exists to cover what you have not thought of, as with the thirty-ton bridge. Borrowing less and holding far more cash would have meant a poor-looking 3 percent and a fund that was still there in June.',
        leverage:
          'A long bar magnifies a small force, in whichever direction it is applied. It made 0.3 percent worth having, and it made a move of 2.5 percent fatal. Venn knew this and kept the crowbar on his desk. What the bar also did was take away time, since lenders could demand payment before the arithmetic had come true.',
      },
      common_mistake:
        'Debt is the obvious choice, and borrowed money was the instrument. But the case turns on what the borrowing did, multiplying small moves forty times, and not on obligations piling up for the future. Bubbles is wrong for a more interesting reason: nothing was overpriced. The assets were worth exactly what Venn said that they were.',
      transfer:
        'A startup with a sound plan and seven weeks of cash is Calder Point. So is a career with no savings. Being right is not enough if you can be forced out before it shows. Ask what has never happened to you but has happened to others, how many years you plan to be exposed to it, and whether you could sit through it.',
    },
  },

  {
    code: 'MM-H-020',
    title: 'The Dentists\' Hotel',
    level: 'hard',
    domain: 'Private investment',
    setting: 'Investment syndicate · 2005-2009',
    models: ['circle_of_competence', 'social_proof_safety_in_numbers', 'narrative_instinct'],
    distractors: [
      'bubbles',
      'tendency_to_feel_envy_jealousy',
      'hindsight_bias',
      'commitment_consistency_bias',
      'bias_from_incentives',
      'first_conclusion_bias',
      'reciprocity',
    ],
    brief: `Thirty-four dentists in one city lost a total of 19 million on a hotel. They were careful, intelligent people. In their own surgeries, hardly any of them would have allowed a crown to be fitted on the sort of evidence on which they had bought the hotel. The mediator who was appointed to sort out the quarrel, Rosamund Achebe, interviewed all of them.

## The idea
It had started with Dr Henrik Vass, who had spent a holiday in a fishing village called Porto Selvo. There was a ruined convent on the cliff. The family who owned it was selling it.

He told the story very well. Achebe heard it from 21 different people, and in every case it was almost word for word the same. Forty years ago, a village just down the coast had been unknown as well. One man had bought a ruin there, and people had laughed at him. Then a film star came. Now a room there cost 900 a night, and his grandchildren owned the harbour. Porto Selvo had the same cliffs, and the same light. The new road would be finished in the spring. It was all about to happen again.

She asked each of the 21 what the occupancy of the hotel would have had to be for it to break even. Three knew. It was 81 percent. The regional average was 44.

They were all quite struck by this when she told them. But they went on to say, almost in the next breath, that you had to understand what had happened with the other village. It had a beginning, an obstacle, and a man who was laughed at, and one could see how it ended. The figure of 44 percent just sat there. Nobody had ever repeated it at a dinner.

## Outside the surgery
Achebe was curious as to how these people normally made decisions. She asked one of them, Dr Miriam Solberg, how she would respond to a salesman with a new kind of filling. Solberg was formidable. How many patients? Followed up for how long? Who had paid for the study? What happened to those who dropped out? She said that she could generally tell within five minutes.

And what had she asked about the hotel?

She thought back. She had asked whether there would be a pool.

It was not that she had been careless, she said. She had known that she knew nothing about hotels, in a way. But she had not known what it was that she did not know. In dentistry, she could tell a good answer from a smooth one. When Vass's architect had said that the drainage would be "straightforward on that sort of rock," it had sounded just like an answer. It had the same shape. It was only much later that a builder told her that it was the kind of sentence that made him put his coat on.

Achebe found that the feeling of being an expert had come along with them, though the expertise had stayed at home. They were used to being right. They had carried it out of the surgery with them, like a mask that one forgets to take off.

## The list
Each investor had put in around 560,000, and she wanted to know at what point each of them had decided.

Vass had been the first. The second was his partner in the practice, and the third had been at university with them. The fourth was Professor Lang, who was the head of the dental school and widely respected.

After that, it went quickly. The fifth said that he had not looked into it very closely, but Lang was in. The ninth said that there were eight people in it whom he admired. By the time that it got to the twentieth, nobody was asking about the hotel at all, only whether there was still room. Number 31 told Achebe that he had had his doubts, but had thought that among 30 such intelligent people, somebody must have checked.

She asked Lang if he had checked. He said that he had assumed that Vass had. He had put in his money as a kindness, more or less, since Vass had once been his student.

She went down the whole list with that question. Thirty-four people had taken comfort from each other. She was not able to find one who had been to look at the road. It had been due to be finished in the spring for eleven years.

## The builder
There was a 35th person, who had not invested. Dr Anton Reiss's father had been a builder of small hotels. Reiss had listened to the story, and liked it as much as anyone. Then he had asked to see the drains.

Achebe wondered if he had felt out of place, with 34 of his colleagues against him. He had, he said. It had been very uncomfortable, and he had very nearly joined in. It wasn't that he was cleverer than they were. He had just happened to grow up in that business. If it had been a shipping company, he would have been number 12.

## The settlement
The convent was sold in 2009, for the value of the stone. The dentists had wanted Achebe to find out who was to blame, and most of them had expected that it would be Vass. She pointed out that he had put in more than anybody, and had believed every word.

Her report made only one suggestion, which was that if they ever did this again, the first three questions should be put in writing before anyone was told who else was in. Which of us has done this before? What are the usual figures for things of this kind? And who has actually been to look?

Several of them wrote to thank her. One mentioned that a group of them had been hearing about a vineyard. Someone's cousin had been laughed at.`,
    answer: {
      summary:
        'A beautifully shaped story replaced the one figure that mattered. The dentists could not judge the answers they were given, though the confidence of their profession made them feel that they could. And each took the others\' presence as evidence that somebody had checked, when none had. Reiss escaped only because hotels happened to be something that he knew.',
      per_model: {
        circle_of_competence:
          'Solberg could take a filling salesman apart in five minutes, and asked of the hotel whether it would have a pool. The boundary was not intelligence but knowing a good answer from a smooth one. Most dangerous was that the feeling of expertise travelled when the expertise did not. Reiss knew where his ended: with a shipping company, he would have been number 12.',
        social_proof_safety_in_numbers:
          'After Lang, people stopped asking about the hotel and asked who was in. Number 31 reasoned that among 30 clever people somebody must have checked. Each took comfort from the rest, and the chain led back to a former teacher doing a kindness. The number of believers grew, and the amount of evidence stayed at nothing.',
        narrative_instinct:
          'Twenty-one people told the tale of the other village almost word for word, and three knew the break-even point. A ruin, a man who is laughed at and a film star make a shape that the mind completes by itself. Forty-four percent has no shape. They heard it and went straight back to the story.',
      },
      common_mistake:
        'Envy would need somebody close who had already grown rich, and the only winner here was a stranger\'s grandfather in a story. Bubble is the other near miss. But prices in Porto Selvo were not rising, and nobody planned to sell to a later buyer. They meant to run a hotel. It was a bad business wearing a good tale.',
      transfer:
        'Founders\' friends, alumni syndicates and family groups invest like this all the time. Put Achebe\'s three questions first, before you hear the names. And learn to notice the moment when you feel confident outside your own field. The feeling is real, but it was issued for use somewhere else.',
    },
  },
];
