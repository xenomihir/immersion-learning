/* Easy cases 071-080 — one model each: military strategy and the
   first human-nature models. The brief must never name the answer. */

module.exports = [
  {
    code: 'MM-E-071',
    title: 'The Commissioner at the Bus Stop',
    level: 'easy',
    domain: 'Public transport',
    setting: 'City transport authority · 2012',
    models: ['seeing_the_front'],
    distractors: [
      'the_map_is_not_the_territory',
      'sampling',
      'bias_from_incentives',
      'curiosity_instinct',
      'first_principles_thinking',
      'availability_heuristic',
      'hierarchical_organization',
      'inversion',
      'tendency_to_overgeneralize_from_small_samples',
    ],
    brief: `The city's bus service met its punctuality target every month for three years, and every month the complaints rose. The transport commissioner, Leila Haddad, had been given eleven explanations by the time she decided to go and stand at a bus stop.

## The view from the office
Haddad was not badly informed. She received a 60-page monthly pack with 140 indicators. It showed that 93 percent of buses had left their terminus within two minutes of the timetable. It showed vehicle age, driver absence, fuel consumption and cost per kilometre. Her deputies were competent and candid. When complaints were discussed, somebody would point out that people always complain about buses, and it would be hard to disagree.

Consultants had been asked to look at the matter the year before. They had spent four months analysing the ticketing data, and recommended an app.

Haddad had a car and a driver. She had last travelled on a city bus eleven years earlier.

## Five mornings
She told nobody except her assistant. On a Monday in February, at ten to seven, she walked to a stop on Route 14 in the eastern suburbs and waited with about thirty other people.

The first bus came on time and did not stop. It was full. So was the second. The third stopped, and six people got on. A woman beside her, who cleaned offices in the centre, explained the system. You did not wait here if you had to be somewhere. You walked twenty minutes in the opposite direction, to the terminus, and got on there, and then you rode back past this stop. That was why the buses were full when they arrived.

By Tuesday Haddad had learned that the ticket machine on the older buses did not accept the new notes, and that drivers waved people on rather than argue. None of those journeys appeared in the ticketing data. On Wednesday it rained, and she found that the shelter at the interchange had been built facing the prevailing wind. On Thursday she talked to a driver on his break. He told her that the only thing he was measured on was the time he left the terminus. So on bad days he left on time and skipped the first few stops, to have a chance of leaving on time in the other direction.

On Friday she missed a meeting because she could not get on a bus.

## What she did with it
She did not throw out the monthly pack. When she looked at it again, every figure in it was right. The 93 percent was real. She had simply never known what question to ask of it, and nobody else in the room had either, because none of the nine people at the monthly meeting used a bus to get there.

Within a month, the authority had moved six vehicles so that they started empty from the middle of Route 14 rather than from its end. It cost nothing. It began to measure arrival at stops, as well as departure from the terminus. The shelter was turned round.

One of her deputies, a little stung, observed that all of this could have been discovered by a proper study. Haddad agreed, and said that they had commissioned one. The consultants had studied everything the authority already recorded. What she had found was in none of it, and she could not have asked for it, because she had not known that people were walking in the wrong direction every morning in order to go to work.

## The rule
She introduced one requirement for the senior staff. Each of them was to commute by bus for one full week in every quarter, at rush hour, on a route chosen by lot, without announcing it. The last condition was important. In the first quarter, one of them had mentioned the plan to a depot manager, and had enjoyed an exceptionally clean and punctual week.

There was some grumbling. The head of finance said that his time was more valuable than that. He did his week in November, on Route 31. The following Monday he came in and asked, before he had taken his coat off, who was responsible for the timetable.

Complaints in the eastern suburbs fell by 44 percent in a year. The number of indicators in the monthly pack went down to 35, of which nine were new.`,
    answer: {
      summary:
        'Haddad had 140 accurate indicators and no idea that commuters walked backwards to catch a bus. The information existed only at the stop, and nobody who made decisions ever stood there. Five mornings of direct experience told her which questions the data should have been answering.',
      per_model: {
        seeing_the_front:
          'Reports carry only what somebody already thought to record. Going in person reveals what nobody knew to ask about: the skipped stops, the rejected notes, the backwards walk. The unannounced condition matters too, since the deputy whose visit was leaked saw a front that had been tidied up for him.',
      },
      common_mistake:
        'The map is not the territory describes the gap well: the pack was a map and the bus stop was the territory. But that model warns you that the gap exists. It does not close it. The turning point here was an action, a leader going to the place where the work meets the world, and the rule she created was to repeat that action.',
      transfer:
        'Founders who still answer support tickets, bankers who walk the factory floor and partners who sit in on a junior call are all doing this. If you decide things for people whose day you have not lived through lately, pick a week, go yourself, and do not tell anyone that you are coming.',
    },
  },

  {
    code: 'MM-E-072',
    title: 'The Bookshop Across From the Giant',
    level: 'easy',
    domain: 'Retail competition',
    setting: 'Independent bookshop · 2011',
    models: ['asymmetric_warfare'],
    distractors: [
      'niches',
      'specialization',
      'monopoly_and_competition',
      'creative_destruction',
      'trade_offs',
      'evolution_part_two_adaptation_and_the_red_queen_effect',
      'scale',
      'supply_and_demand',
      'leverage',
    ],
    brief: `When a national chain opened a three-floor bookshop directly opposite Marchetti Books, the family gave themselves eighteen months. The chain had 90,000 titles to their 11,000, a cafe, and new hardbacks at 40 percent off.

## The first response
Paolo Marchetti did what seemed obvious. He cut the price of bestsellers by 25 percent, stayed open until eight, and ordered more stock. He lost money on every bestseller he sold, and still charged more than the shop across the road. The longer hours tired out his staff of four. Extra stock filled the back room. By the sixth month, sales were down a third and his savings were going.

His sister Chiara, who did the accounts, put it bluntly. They were trying to be a big bookshop. There was a very good big bookshop over there already.

## Finding the weak points
She suggested that they stop thinking about what the chain did well, since they could not match any of it, and make a list of what it could not do.

She spent several afternoons over there with a coffee and a notebook. The staff were pleasant but moved between branches. Window displays were decided at headquarters, two months ahead, and were the same in every town. No employee could alter a price, order a title that was not on the central system, or let a customer run an account. An event needed six weeks' approval. Returns went to a depot 300 kilometres away.

None of this was foolish. A company with 210 shops has to do things the same way everywhere. That was how it could afford the 40 percent. But it meant that the giant could not turn round quickly, and it could not turn round for just one town.

## The second response
Marchetti Books stopped discounting altogether. Bestsellers moved to a small shelf near the back. When somebody asked for one, Paolo would cheerfully send them across the road.

When a local teacher won a national award on a Thursday afternoon, the shop had her favourite books in the window by Friday morning. When the river flooded the lower town, there was a table of books on drying out paper and plaster within two days. When an author came to visit relatives nearby, Chiara telephoned her at breakfast, and forty people were sitting on the floor of the shop that evening. The chain's regional manager later admitted that he had asked for permission to invite the same author. It came through in five weeks.

They opened accounts for all nine local schools, with one invoice a term, and delivered by bicycle. They let the reading groups choose what to stock. They bought whole libraries from people who were moving house, which no central system would have known how to enter.

Each of these was small. The chain could have crushed any of them if it had put its mind to it. But by the time a matter as minor as a teacher's window display had reached someone with the authority to respond, the window had changed.

## How it ended
The chain did try once. Head office noticed that the branch was doing badly in school orders, and offered local schools a 15 percent discount. It was a serious offer, and Paolo was frightened. But to qualify, a school had to order through the national portal, with a purchase number. Seven of the nine schools stayed with the bicycle.

Marchetti's sales recovered to their old level in the third year, with a better margin than before the chain arrived, since almost nothing was sold at a discount. The big shop closed in its sixth year, along with 37 others, for reasons that had nothing to do with Marchetti Books.

A business school lecturer who came to write about it asked Chiara how a shop with four employees had beaten a company with four thousand. She said they had not beaten it. For six months they had fought the way it fought, and they had been losing very fast. After that they had simply refused to turn up to that fight, and had started a lot of small ones, in places where being big was a nuisance.`,
    answer: {
      summary:
        'Matching the chain on price, hours and range meant fighting where size decided the winner. Chiara listed what a 210-branch company structurally could not do, such as react by Friday or bend for one town, and the shop competed only there. Its smallness turned from a handicap into the weapon.',
      per_model: {
        asymmetric_warfare:
          'When opponents differ greatly in strength, the weaker one loses any symmetrical contest and has to choose a different kind. The central control that made 40 percent discounts possible also made the giant slow and uniform. The shop struck quickly, in many small places, and was gone before a response could be approved.',
      },
      common_mistake:
        'Niches is the strongest rival. But the shop did not retreat to a protected corner such as rare books or poetry. It served the same town and the same general readers, across the road from the same rival. What it changed was the method of competing: speed and flexibility against an opponent whose strength made both impossible.',
      transfer:
        'A startup that answers an incumbent feature for feature is doing what Paolo did in the first six months. Ask instead what the incumbent cannot do because of how it makes its money. A bank cannot onboard in four minutes, and a large agency cannot put its founder on your account.',
    },
  },

  {
    code: 'MM-E-073',
    title: 'The Price War and the Factory Move',
    level: 'easy',
    domain: 'Corporate strategy',
    setting: 'Bicycle manufacturer · 2009',
    models: ['two_front_war'],
    distractors: [
      'debt',
      'bottlenecks',
      'commitment_consistency_bias',
      'trade_offs',
      'margin_of_safety',
      'optimization',
      'influence_of_stress_including_breaking_points',
      'second_order_thinking',
      'scale',
    ],
    brief: `Velden Cycles went into 2009 as the healthiest company in its industry, with no borrowings and 14 percent of the market. It came out of 2010 with 8 percent and a rescue investor. Its board had made two decisions, and an independent review later judged that both of them had been right.

## The first decision
In January, a low-cost rival began selling city bikes at prices Velden could not ignore. City bikes were 60 percent of its sales. The board decided to fight. It would match the prices for a year, spend heavily on dealers, and rely on its stronger finances to outlast a rival that was known to be short of cash. The plan needed 18 million euros and the full attention of the commercial team. The finance director modelled it carefully, and showed that the rival would probably have to give up within ten months.

## The second decision
In March, the landlord of Velden's main factory gave notice that the lease would not be renewed. There were twenty-six months to run. The board had long wanted to move to a modern plant near the port, and a suitable building came on the market in April at a very good price. Moving would take fourteen months, cost 16 million, and need the best engineers and managers in the company. Once complete, it would cut unit costs by a fifth. The operations director had a plan for that as well, and it was also a good one.

Each plan was reviewed on its merits. Each passed. The minutes of the April meeting, which approved the move, recorded that Velden had 35 million in cash, and that both programmes could be funded.

## The summer
The first trouble came in June. Matching the rival's prices meant selling more bikes at a thinner margin, so the factory needed to run at full output. But the move required the factory to shut down one line at a time.

The production manager was the only person who knew how to do either. In the mornings he worked on the new plant, and in the afternoons on keeping up the volumes in the old one. In August, dealers who had been won back by the price campaign ran out of stock for three weeks. The commercial director demanded that the move be halted. The operations director replied, reasonably, that the contractors were on penalty terms.

In September the rival, which had been widely expected to be near its end, cut prices again. Velden's commercial team asked for the extra 4 million that the original plan had set aside for exactly this moment. It had been spent in July, on a crane.

For the rest of the year, the board met every week. According to the chairman, the agenda always had the same two items, and whichever came first took the whole meeting. The dealers noticed that calls were not returned. So did the contractors. The new plant opened five months late, at half its planned output, and by then the rival had found an investor of its own.

## The review
The reviewer, Anneke Bos, was asked to say which of the two decisions had been the mistake. She declined. The price war could have been won. Several of the rival's former managers told her they had been about six weeks from giving up. The move was sensible and had since delivered the savings that had been promised.

What had been wrong, she wrote, was the calendar. The April minutes had asked whether the company could afford both. It could, in money. But nobody had asked whether it could do without the same production manager, the same weekly board meeting and the same emergency reserve in both places at once. Everything Velden had was enough for one of these. Divided, it was not enough for either.

There had been an alternative. The lease had twenty-six months to run and the move needed fourteen. Velden could have spent the first ten or twelve months on nothing but the rival, and then moved. Bos found that this had actually been suggested, by the production manager. The board had thanked him, and noted that the building near the port was unlikely to be available for long.`,
    answer: {
      summary:
        'Either campaign could have been won alone. Run together, they drew on one production manager, one board and one reserve, and each took from the other at the worst moment: stock ran out as the lines closed, and the war chest went on a crane. The lease allowed them to be done in sequence, and the board did not take that chance.',
      per_model: {
        two_front_war:
          'Fighting in two places divides attention and reserves that would have been decisive in one, and lets each struggle worsen the other. Money was the only resource the board counted, and it was the only one that did not run short first. The right response was to settle one front before opening the next, as the production manager proposed.',
      },
      common_mistake:
        'Trade-offs is close, but that would mean the board had to choose between two goods and picked badly. It did not have to choose. The lease left time to do both in turn. The failure was one of simultaneity, not of selection, which is why the reviewer refused to name either decision as the mistake.',
      transfer:
        'It is the founder raising a round while replacing the head of engineering, or a company entering a new country in the year it changes its core system. Each plan passes on its own. Before approving the second, list the actual people both will need in the same week. If the names repeat, put the plans one after the other.',
    },
  },

  {
    code: 'MM-E-074',
    title: 'The Fare Dodgers of Line Six',
    level: 'easy',
    domain: 'Urban transport',
    setting: 'Metro system · 2019',
    models: ['counterinsurgency'],
    distractors: [
      'incentives',
      'asymmetric_warfare',
      'tendency_to_stereotype',
      'cooperation',
      'social_proof_safety_in_numbers',
      'feedback_loops',
      'sensitivity_to_fairness',
      'self_preservation',
      'seeing_the_front',
    ],
    brief: `On five of the city's six metro lines, about 4 percent of passengers travelled without paying. On Line Six it was 31 percent, and each attempt to bring it down had been followed by a rise.

## The crackdown
Line Six ran through the northern estates. A small group of organised young men held gates open there and sold cheap passage at rush hour. The operator, reasonably enough, saw them as the problem. It hired 80 inspectors, who worked in teams of eight, in body armour, and stopped trains between stations to check everyone on board. Fines were doubled.

In the first two months 11,000 people were fined. The men who sold passage were rarely among them. They knew the staff rosters and could see a team of eight from the top of the escalator. The people who got caught were a grandmother whose pass had expired, students with the wrong zone and a nurse coming off a night shift.

Fare dodging went up to 36 percent. Gates were broken faster than they could be mended. When inspectors arrived, passengers texted each other. On one evening in October, a team tried to detain one of the ringleaders at Northgate station, and about sixty commuters, most of them with valid tickets in their pockets, stood in the way until he had gone.

The head of security showed the video to the board and asked for 60 more inspectors.

## A different reading
The new line manager, Samira Belkacem, watched the video several times. She was less interested in the man who got away than in the sixty. Why were ticket-holders protecting someone who was, in effect, costing them money?

She held meetings in a school hall in the estates. For two evenings she mostly listened to anger. The lifts at Northgate had been out of order for fourteen months. Trains came every nine minutes, against every four on the other lines. The ticket office had been closed. To renew a concession pass, people had to travel to the city centre, for which they needed a pass. And then there were the men in armour, who had never been seen on Line Two.

The gate-holders, one woman said, were a nuisance, and some of them were frightening. But last winter they had carried her pushchair up the stairs. Nobody in a uniform ever had.

Belkacem concluded that the operator was not up against a few dozen young men. The young men could do what they did only because thousands of other people looked away, warned them, or got in the way. Each inspection had made those thousands a little more willing to do so.

## What she did instead
She repaired the lifts first, in five weeks, before announcing anything else. She put a ticket office back in Northgate and staffed it with eleven people hired from the estates. Trains went up to one every six minutes. A pass that had expired within the past month could be renewed on the spot, with no fine.

The armoured teams were withdrawn. In their place were pairs of staff, in ordinary uniform and assigned permanently to the same three stations, whose first duty was to help people. They did check tickets. They got to know names.

Enforcement did not stop, but it became narrow. The operator went after the nine people who organised the selling of passage, and nobody else. What had changed was that it now received information. In the spring, passengers told station staff which gate, what time, and who. Seven of the nine were convicted. Nobody stood in the way.

## The figures
Fare dodging on Line Six was 17 percent after one year and 7 percent after two. The number of fines issued in the second year was less than a tenth of the number in the crackdown.

The head of security, who was fair about it, said that he had assumed the job was to catch people. Belkacem answered that they had been very good at catching people, and that every person they had caught had a family.

The board asked if the armoured teams should be kept in reserve, in case matters got worse. She asked them to imagine explaining it in the school hall.`,
    answer: {
      summary:
        'The operator treated a few dozen gate-holders as the opponent and used broad force against everyone. That turned paying passengers into their protectors. Belkacem saw that the group survived on the tolerance of the surrounding thousands, won those people over with lifts, trains and familiar staff, and then removed nine organisers with information the public volunteered.',
      per_model: {
        counterinsurgency:
          'A small group embedded in a population cannot be beaten by force applied to the population. The contest is for the support of the people in between, whose silence or help decides it. Indiscriminate fines recruited sympathisers. Fixing real grievances, staying present and targeting narrowly drained that support, and the information began to flow the other way.',
      },
      common_mistake:
        'Incentives looks good because fines and prices both appear. But the crackdown raised the penalty for not paying, and dodging increased. The sixty people who blocked the arrest gained nothing by it. Their behaviour is about whose side they felt they were on, which a change in the size of the fine could only make worse.',
      transfer:
        'It applies wherever a few difficult people are sheltered by many reasonable ones: a hostile faction in a merged company, toxic members in an online forum, resistance to a new system. A blanket rule aimed at the few falls on the many. Fix what the many are right about first, and then deal precisely with the few.',
    },
  },

  {
    code: 'MM-E-075',
    title: 'The Airlines That Never Raided the Hub',
    level: 'easy',
    domain: 'Competitive strategy',
    setting: 'Regional aviation · 2000s',
    models: ['mutually_assured_destruction'],
    distractors: [
      'cooperation',
      'monopoly_and_competition',
      'equilibrium',
      'reciprocity',
      'trust',
      'inertia',
      'interdependence',
      'supply_and_demand',
      'denial',
    ],
    brief: `For eleven years, two airlines that disliked each other intensely left an obvious opportunity alone. An analyst named Joaquim Reis, new to the sector, thought that he had discovered a scandal.

## The puzzle
Norte Air was based in the northern city and Costa Air in the southern one. Each earned most of its profit from its own hub, where it held about 80 percent of the slots and charged accordingly. The routes between the two cities, and to the islands, were bitterly contested and hardly made money for either.

Reis worked out that Norte could put six aircraft into Costa's hub, undercut it by 30 percent and win perhaps a fifth of the most profitable traffic in the country. The aircraft were available. The regulator would have welcomed it. The figures were just as good the other way round. Neither airline had ever tried.

He suspected a secret agreement. So had the competition authority, which had investigated twice, seized the emails of both companies, and found nothing. The two chief executives had not spoken in years. When they were seated at the same table at an industry dinner, one had asked to be moved.

## What the planners said
Reis arranged to interview Norte's former head of network planning, Helena Duarte, who had retired. He showed her his spreadsheet, and asked why nobody at Norte had ever thought of this.

She laughed. They had thought of it every single year. There was a file.

She told him that the calculation was correct as far as it went, which was about three weeks. On the day Norte's six aircraft landed in the south, Costa would send six to the north. It would have to. It had the aircraft too, and its crews already flew there. Norte would win a fifth of Costa's best traffic at prices that made no money, and it would lose a fifth of its own best traffic at prices that made no money. Fares at both hubs would fall by about a third. They would not come back up, since neither side could afford to be the first to leave.

She had modelled it many times. In the mildest version, both airlines lost 70 percent of their profit. In the likeliest, one went bankrupt in the second year and the other in the third. She could never tell which would be first, and she did not think Costa's planners could either.

Reis asked how she knew that Costa saw it in the same way. She said that they had made sure of it.

## The one incident
In 2004, a new commercial director at Costa, who came from the hotel business, had announced a single daily flight from the northern hub. It was a small thing, and possibly an oversight. Within 48 hours, Norte had published a full timetable of 14 daily flights from the southern one, with fares, and opened it for booking.

None of those flights ever took off. Costa cancelled its single flight after four days, citing operational reasons. Norte withdrew its timetable the next morning. No message passed between the companies. The commercial director returned to hotels.

Duarte was also careful about another matter. Norte always kept six aircraft lightly used, which its shareholders complained about every year at the annual meeting. The finance department called it waste. She pointed out that Costa's planners could count, and that they needed to be able to see those aircraft. If Norte had ever been in a position where it could not hit back, then she would have expected to see Costa in the northern hub by the summer.

## The article
Reis had meant to write about a cosy arrangement between supposed rivals. In the end he wrote something else. There was no arrangement and nothing cosy about it. Each company would have been delighted to see the other one fail. Each had the means to do it terrible harm, and had taken trouble to make that known. Both sides were quite certain that whoever began it would be ruined as well.

He ended with a question for readers. Passengers at both hubs had been paying high fares for eleven years, with no crime and no conspiracy. It was not obvious to him whom they should complain to.`,
    answer: {
      summary:
        'Neither airline attacked the other\'s hub because retaliation was certain, immediate and ruinous to both. The restraint needed no agreement and no goodwill. It rested on visible capability, six idle aircraft, and on demonstrated willingness, the 14-flight timetable published within 48 hours.',
      per_model: {
        mutually_assured_destruction:
          'When each side can destroy the other even after being struck first, attacking is suicidal and an uneasy peace holds. It requires a credible counterstrike that the other side can see, which explains why Duarte defended the idle aircraft. Take away the ability to retaliate, and by her own account the peace would have ended by the summer.',
      },
      common_mistake:
        'Cooperation was the analyst\'s first theory and the regulator\'s too. But the seized emails and the dinner table say otherwise. Cooperating parties share a gain and usually some trust. These two shared only a fear. The outcome resembles an agreement, and the cause is a threat, which is why there was nobody to prosecute.',
      transfer:
        'Patent portfolios held by large technology firms, and rival supermarkets that never start on each other\'s home region, work in this way. When you see a tempting move that every capable competitor has left alone, assume that they have done the sum. Ask what the reply would be, and whether you would survive it.',
    },
  },

  {
    code: 'MM-E-076',
    title: 'The Diamond Office With No Contracts',
    level: 'easy',
    domain: 'Trade finance',
    setting: 'Gem trading district · 2010s',
    models: ['trust'],
    distractors: [
      'incentives',
      'social_proof_safety_in_numbers',
      'commitment_consistency_bias',
      'mutually_assured_destruction',
      'algorithms',
      'pavlovian_association',
      'scale',
      'hierarchical_organization',
      'equilibrium',
    ],
    brief: `The bank's new head of diligence, Harriet Cole, had been asked to review its lending to a gem trading district, and what she saw on her first morning alarmed her.

## The parcel
A dealer named Rameshbhai Shah was sitting with a buyer in a small office on the fourth floor. On the table was a folded square of paper holding about 300 polished stones. The buyer looked at them for ten minutes through a glass, and named a figure. Shah nodded. They shook hands, and the buyer put the packet in his jacket and left.

The stones were worth 1.9 million dollars. Nothing had been signed. The buyer had taken them to show to a client in another city, and would return in nine days with either the money or the stones.

Cole asked what would happen if he did neither. Shah thought about the question politely, as if he had been asked what he would do if the sun did not rise. In thirty-four years, he said, it had happened to him once. That man had left the business.

## The comparison
Cole's bank also financed a very similar trade in coloured stones, through an online exchange in another country, where buyers and sellers did not know one another. There, everything was done properly. Each parcel was graded by an independent laboratory. It was insured in transit. Funds were placed with an escrow agent and released on confirmed receipt. Disputes went to arbitration under a 48-page agreement.

She put the two side by side. On the exchange, a typical parcel took 26 days from offer to payment, and all of the protections together cost 6.8 percent of its value. In the district, the same process took between an hour and nine days. The cost was a cup of tea.

She expected to find that the district paid for this in fraud. Over ten years, losses from default and theft on the exchange had been 0.7 percent of turnover. In the district they had been 0.04.

## How it worked
She stayed for three weeks, and asked a great many questions.

Everybody in the building had known everybody else for a long time, and in many cases so had their fathers. A young trader did not begin with a 1.9 million parcel. He began by carrying packets for an uncle, then with a few small stones of his own, on another man's word. If he brought them back when he had said he would, then next time it would be a few more. It took about ten years to be handed a parcel like Shah's.

There was also a notice board by the tea stall. It showed the names of members who were in dispute and had not accepted the ruling of the traders' panel. In three weeks she saw one name on it. By the following afternoon it had been taken down.

A man whose name stayed there would find that nobody was free to see him. No court would be involved. Every deal would simply now need laboratories, insurance and lawyers, and he could not survive on what was left after paying for them.

## The recommendation
A colleague at head office suggested a sensible middle course: ask the district to adopt standard contracts and escrow as a condition of the loan. It would, he said, add a layer of safety.

Cole advised against it. She did not think that it would be a layer. The ease with which those stones crossed the table was the district's one great advantage. It had been built up over about sixty years, one returned packet at a time. Asking Shah to have his buyer sign for the stones would not be read as a formality. It would tell the buyer that something had changed.

She recommended renewing the loan. But she added a warning about where the danger lay. The district had begun to admit new members quickly, forty in the last year, on payment of a fee. Those forty had not carried packets for anybody. If the bank wanted to know when to be worried, she wrote, it should pay no attention to the paperwork. It should watch for the first office in which somebody asks for a receipt.`,
    answer: {
      summary:
        'The district moved 1.9 million dollars on a handshake, faster, cheaper and with a fraction of the losses of a fully papered exchange. Decades of kept promises, each a little larger than the last, had made verification unnecessary. The exchange was paying 6.8 percent to replace something it did not have.',
      per_model: {
        trust:
          'Confidence that others will do what they say removes the cost of checking, and so works as an economic asset. It was earned slowly, in graduated steps, and could be lost on a notice board overnight. Cole\'s two warnings follow: inserting contracts would signal doubt, and admitting forty strangers for a fee draws on a reserve they never helped to build.',
      },
      common_mistake:
        'Incentives is a reasonable answer, since the notice board carries a heavy penalty. But the exchange has penalties too, enforceable in arbitration, and still loses seventeen times as much. The board is a backstop used once in three weeks. The daily work is done by expectations built over years, which is what lets nobody think about penalties at all.',
      transfer:
        'A co-founder you have worked with for a decade, a supplier who starts before the purchase order and a team that reports bad news early are all savings that never show on a budget. Notice where you skip the checking, how it was earned, and which quick expansion might spend it.',
    },
  },

  {
    code: 'MM-E-077',
    title: 'The Inspectors Who Found Nothing Serious',
    level: 'easy',
    domain: 'Vehicle safety',
    setting: 'Roadworthiness testing · 2016',
    models: ['bias_from_incentives'],
    distractors: [
      'falsification_confirmation_bias',
      'first_conclusion_bias',
      'social_proof_safety_in_numbers',
      'hanlon_s_razor',
      'denial',
      'trust',
      'randomness',
      'circle_of_competence',
      'tendency_to_minimize_energy_output_mental_and_physical',
    ],
    brief: `Every car over four years old in the province had to pass a yearly safety test. There were two kinds of test centre, and a young statistician named Oluwaseun Bright was asked to find out why they disagreed so often.

## The two kinds of centre
About half of the centres did nothing but test. They were paid a flat fee of 45 dollars, pass or fail, and were not allowed to do repairs. The rest were ordinary garages with a testing licence. They were paid the same 45 dollars, and if a car failed they could offer to put it right.

The inspectors in both had taken the same course and the same exam. They used the same 62-point checklist. Audits had found that both sorts kept careful records.

Test-only centres failed 19 percent of cars. Garages failed 34.

The obvious explanation was dishonesty. The provincial motoring club had been saying so for years, and wanted undercover investigators. The garages were deeply offended. Their association pointed out, correctly, that older and more neglected cars tended to be taken to a garage, where the owner could have everything done at once.

## Controlling for the car
Bright began by matching cars by age, make and mileage. The gap shrank, from fifteen points to nine, but it did not go away.

Next she looked at where on the checklist the difference came from. On items with a clear measurement, such as tyre depth, emissions and lights, the two kinds of centre failed cars at practically the same rate. There was no sign of anyone inventing a worn tyre.

The gap was in the items that needed judgement. Was the play in this steering joint excessive? Was that corrosion on the brake line superficial or significant? In garages, brake lines were failed 2.6 times as often as in test-only centres.

## The experiment
She obtained permission for something more direct. She prepared 40 short videos of brake lines and suspension joints, and showed them to 120 inspectors, 60 of each kind. They were told that it was a training exercise. Nobody's income depended on it, and no customer was involved.

The difference persisted. It was smaller, but the garage inspectors still failed more of the borderline parts. She asked them to explain their decisions, and they did, readily and in detail. They pointed to the pitting near a union, or the angle of a bracket. They were not hiding anything. When she told one man, with 26 years' experience, about the pattern, he was silent for some time. Then he said that he had honestly thought the test-only people were careless.

The test-only inspectors, for their part, thought that garages were crooked. They had never considered that they might have a leaning of their own. But their centres depended on drivers coming back next year, and drivers preferred a centre with a reputation for being reasonable. In the video test, a panel of independent engineers judged that the garages had been too strict on 11 percent of the borderline parts, and that the test-only inspectors had been too lenient on 9.

## What she recommended
The motoring club wanted prosecutions. Bright wrote that there was nobody to prosecute. She had met, as far as she could tell, 120 people who were doing their honest best. They looked at the same patch of rust. What it was worth to them had got there before they did.

For the same reason she did not think that more training would help, or a code of ethics. You cannot tell a person to stop doing something that they sincerely believe they are not doing.

She recommended two changes. The borderline items on the checklist should be replaced by measurements wherever a gauge existed. Where it did not, a photograph should be sent to an inspector at another centre, chosen at random, who would not know what kind of centre it had come from and would gain nothing either way.

The province adopted both. In the first year the gap between the two kinds of centre, on matched cars, fell from nine points to one and a half. The 26-year man wrote to her to say that he now failed fewer brake lines than he used to, and that he could no longer see what he had once seen in them.`,
    answer: {
      summary:
        'Inspectors with identical training saw the same rust differently, in the direction that suited how they earned their living. Measured items showed no gap, judgement items showed a large one, and it persisted even in a no-stakes video test. Both groups were sincere, and both leaned.',
      per_model: {
        bias_from_incentives:
          'What we stand to gain shapes what we honestly perceive, and not just what we choose to do. That the garages leaned one way and the test-only centres the other shows that this is not about bad people. The remedy follows from the diagnosis: remove judgement where possible, and give what is left to someone with nothing at stake.',
      },
      common_mistake:
        'Confirmation bias is tempting, since inspectors found what they expected. But that would explain errors in any direction, depending on the person\'s first belief. Here the errors were sorted neatly by how each centre was paid. When the direction of a mistake tracks income across 120 people, look at the income.',
      transfer:
        'A banker sincerely believes that the deal should close, a consultant sincerely sees a need for a second phase, and a surgeon sincerely recommends surgery. Do not ask whether they are honest. Ask which way an honest person in that chair would lean, and get the borderline calls checked by someone in a different one.',
    },
  },

  {
    code: 'MM-E-078',
    title: 'The Ringtone That Emptied the Room',
    level: 'easy',
    domain: 'Workplace design',
    setting: 'Newsroom · 2017',
    models: ['pavlovian_association'],
    distractors: [
      'influence_of_stress_including_breaking_points',
      'availability_heuristic',
      'feedback_loops',
      'denial',
      'framing',
      'friction_and_viscosity',
      'trust',
      'relativity',
      'first_conclusion_bias',
    ],
    brief: `The investigations desk had the best chat tool that the paper had ever bought, and within a year six of the nine reporters had asked for it to be taken away. They found it difficult to say why. One of them said that it made her teeth hurt.

## The tool
It had been introduced after a bad libel case. The legal team and the editors needed a way to reach reporters urgently, and email was too slow. The new system had a special channel for legal queries. When a message was posted there, everyone on the desk heard a distinctive sound, three rising notes on something like a marimba. It had been chosen from a menu because it was pleasant.

For the first months nearly every message on that channel was bad news. A subject of a story had threatened to sue. A source had withdrawn. A paragraph needed to be defended within the hour. The reporter involved would then spend a tense afternoon with a lawyer.

After about five months, things settled down. The team got better at clearing stories in advance. Because the channel worked so well, other people had begun to use it too. By the end of the year, only about one message in twenty was any kind of threat. The rest were routine: a request for a phone number, a thank you, the time of a meeting. The editors regarded the problem as solved.

## What was going on
The managing editor asked Yusuf Demir, who ran the paper's small audience research team, to have a look at the complaints. He started by asking the reporters whether they were still under pressure from the lawyers. They said not really. Did they think that the messages were usually serious? No, they knew that they were mostly nothing. One of them had calculated the proportion herself.

He then sat in the room. At twenty past ten, the three notes sounded. Of the seven people at their desks, five stopped typing. Two looked at the door. One put her hand flat on her stomach. The message, when they opened it, said that there was cake in the kitchen.

Demir asked for a volunteer who would wear a heart-rate strap for a week, and got four. Their pulse went up by an average of 14 beats a minute in the ten seconds after the sound, before they had looked at the screen. It made no difference what the message said. In one case it went up when the same notes were played by a coffee machine in a cafe over the road.

As a comparison, he looked at the sports desk. They had joined the same system in the autumn, and heard the same sound for the same sort of routine message. They had never had the bad months. Their pulses did not move at all. One sports reporter used the tune as his ringtone at home.

## The proposals
The managing editor thought that people would feel better if they were given the figures. She sent a note explaining that 95 percent of the messages were harmless. Everybody agreed with it, and nothing changed. She was rather put out. "They know it's cake," she told Demir.

He said that knowing did not seem to come into it. The reaction was over before the part of them that knew things had been consulted. No one had decided to dread a marimba. For five months those three notes had come just before something unpleasant, forty or fifty times, and now the notes did the job by themselves.

He suggested three changes. The channel was given a new sound that no one on the desk had ever heard. Routine messages were moved elsewhere, and made no noise. For real legal matters, a person would walk over or telephone, and would begin by saying how serious it was.

Within three weeks, the complaints had stopped. The volunteers' pulses stayed level with the new sound, for all but one, who needed a little longer.

A year later, somebody restored the system from a backup, and the old sound came back for a single morning. No one said anything about it. But Demir, passing through at eleven, noticed that three of the desks were empty, and that their owners were standing in the car park without being able to say exactly what they had gone out for.`,
    answer: {
      summary:
        'For five months, three pleasant notes came just before bad news. Afterwards the notes alone produced the alarm, even when the reporters knew that the message was harmless, and even from a coffee machine. The sports desk heard the same sound without the history and felt nothing.',
      per_model: {
        pavlovian_association:
          'A neutral signal repeatedly paired with something significant comes to trigger the response by itself, below the level of judgement. That is why the pulse rose before the screen was read and why the 95 percent figure changed nothing. What worked was a new, unpaired sound, along with stopping the pairing from forming again.',
      },
      common_mistake:
        'Stress seems obvious from the raised pulses. But stress is a load that wears people down, and the load had already gone: only one message in twenty was serious, and the reporters said that they were not under pressure. The reaction was tied to one particular sound, and it vanished with that sound while the work stayed the same.',
      transfer:
        'If you only call your team when something is wrong, your name on a screen will do what the marimba did. The same goes for a meeting title or a colleague\'s "got a minute?" Pair your signals with ordinary and good news as well, and when one has gone sour, change it instead of explaining it.',
    },
  },

  {
    code: 'MM-E-079',
    title: 'The Second-Best Office',
    level: 'easy',
    domain: 'Partnership management',
    setting: 'Law firm · 2018',
    models: ['tendency_to_feel_envy_jealousy'],
    distractors: [
      'sensitivity_to_fairness',
      'scarcity',
      'incentives',
      'self_preservation',
      'commitment_consistency_bias',
      'mutually_assured_destruction',
      'tendency_to_overestimate_consistency_of_behavior_fundamental_attribution_error',
      'narrative_instinct',
      'monopoly_and_competition',
    ],
    brief: `Two partners at a commercial law firm wrecked its most profitable practice in the best year it had ever had. The firm's chair, Margaret Oyelaran, was asked by the others to explain how, and she found it hard to do so without embarrassment.

## The two partners
Daniel Frisch and Simon Leal had joined on the same day, nineteen years before. They had shared a room as trainees, and had made partner in the same year. Between them they had built the shipping practice from nothing to 40 percent of the firm's income. Clients thought of them almost as one person.

In 2018, a trade magazine published a list of the country's thirty leading lawyers. Frisch was number 22. Leal was not on it.

By any reasonable measure Leal's life was unchanged. It was a good life. He earned the same as Frisch to the pound, because the firm paid partners by seniority. His clients were loyal. He was on the management committee, and Frisch was not. He told everyone that these lists were nonsense, which was a view that Frisch shared, and that he was delighted for his friend.

## What followed
Three weeks later Leal questioned, in a meeting, whether a particular client was really getting value from having both of them involved. It was a fair point. The client was reassigned to him alone.

In June, he was late in passing on a message to Frisch from a shipowner in Oslo. He apologised. In July he opposed Frisch's candidate for promotion, an associate he had himself praised in the spring. In September, he voted against a new office in Singapore, which he had originally proposed and which Frisch would now have led. He had good arguments against it. The project would have added, by the firm's own estimate, 300,000 a year to the income of every partner, including him.

Oyelaran took him to lunch. She asked whether something was the matter with the money. He said certainly not. Did he feel that he had been treated badly? He considered it, and said that he could not honestly say so. No one at the firm had anything to do with the list. He did not even want to be on it. He was a little surprised at how firmly he said this.

Then, as they were waiting for the bill, he remarked that Frisch had been given the corner office on the sixth floor. In fact Frisch had been in it for four years. It was slightly smaller than Leal's own.

## The break
In November the shipowner from Oslo, who was tired of getting two different answers, moved his work to another firm. Two more clients followed. In January, Frisch left as well, and took six people with him. The practice lost half its income, and Leal's share of the profits fell by a third.

A colleague who saw him that week said that he was in better spirits than he had been for a year.

## The chair's account
Oyelaran's partners wanted a cause that could be fixed. One suggested that the pay system was at fault. But pay had been equal throughout, and neither man had ever complained. Another thought that Leal had been trying to take over the practice. If so, he had gone about it by voting against his own proposals and driving away his own clients.

In her note, she tried to set down what she had seen. Leal had not wanted anything that Frisch had taken from him, because Frisch had not taken anything. Nor had he been harmed. There were 29 other names on the list, several of them people who had beaten him in court, and he had never mentioned any of them. The one that he could not bear was the man he had shared a room with. He would have been perfectly content at any level of success, as long as Frisch's had been no higher.

She did not think that he had ever known it. He had a good reason ready for every single thing he did.

There was one practical proposal at the end. The firm would no longer put forward individuals for lists, prizes or profiles. It would enter teams. Several partners objected that this would be bad for marketing. She replied that she had now seen what number 22 had cost them, and that she would rather not find out about number 21.`,
    answer: {
      summary:
        'Leal lost nothing when Frisch made the list. His pay, clients and standing were unchanged. Yet he spent a year undermining a man who was his equal in everything else, against his own financial interest, and cheered up when both of them were poorer. What he could not stand was the comparison with one close peer.',
      per_model: {
        tendency_to_feel_envy_jealousy:
          'We measure ourselves against those most like us, and another\'s small advantage can hurt more than a loss of our own. The clues are that strangers on the list did not bother him, that he destroyed value he shared in, and that he never recognised the motive. It is one of the few drives that will pay to make someone else worse off.',
      },
      common_mistake:
        'Sensitivity to fairness is the usual answer. But fairness concerns a rule that has been broken or a share that is wrong, and Leal, when asked directly, could not name one. Pay was equal, and the firm had not made the list. A grievance about fairness is relieved when things are made equal. His was relieved when Frisch was gone.',
      transfer:
        'Watch for it between co-founders when the press picks one as the face, between siblings in a family firm, and between two associates promoted a year apart. It rarely announces itself. The sign is a run of well-argued objections, all pointed at one person. Publicise teams, and be careful about ranking close equals.',
    },
  },

  {
    code: 'MM-E-080',
    title: 'The Coach\'s Favourite',
    level: 'easy',
    domain: 'Sports management',
    setting: 'Football academy · 2015',
    models: ['tendency_to_distort_due_to_liking_loving_or_disliking_hating'],
    distractors: [
      'survivorship_bias',
      'bias_from_incentives',
      'tendency_to_stereotype',
      'commitment_consistency_bias',
      'randomness',
      'representativeness_heuristic',
      'sampling',
      'regression_to_the_mean',
      'circle_of_competence',
    ],
    brief: `The academy released players at sixteen, and the decision rested on one report from the age-group coach. In 2015 the club's new data analyst, Marta Nowicka, compared nine years of those reports with the match recordings. One coach, Gordon Tait, stood out.

## The coach
Tait was the best teacher in the building. Players loved him, and parents asked for him by name. He knew every boy's family. He had no stake in who was kept on: he was paid a salary, and it did not depend on results. By common consent, he was also a very good judge of a footballer. In a blind exercise, given clips of boys from other clubs, he ranked them almost exactly as a panel of senior scouts did.

But when it came to the boys he had coached himself, his reports were often wrong. They were not wrong at random.

## Two boys
Nowicka illustrated the problem with two midfielders from the 2011 group.

Callum was cheerful, polite and funny. He stayed behind to collect the cones. His mother brought cake at Christmas. Tait's report said that he "reads the game beautifully" and had "a wonderful attitude to risk." On his passing, it said that he was "always looking for the ambitious ball."

Dariusz was silent. He did not look people in the eye. He had once walked away while Tait was speaking to him, and had never apologised for it. His report said that he "plays in his own world" and was "careless with possession."

Nowicka had both boys' matches coded by people who had never met them. The figures were strikingly similar. Over 22 matches, Callum had completed 71 percent of his forward passes, and Dariusz 78. When Callum lost the ball trying something difficult, the report called it ambition. When Dariusz did the same, which was less often, it was called carelessness.

Callum was kept on, and was released two years later without having played for the first team. Dariusz was released at sixteen. He was signed by a club in another division, and at 21 he was an international.

## The wider pattern
One pair proves nothing, as she was careful to say. So she did something more systematic. She asked the kitchen staff, the bus driver and two physiotherapists to say, from memory, which boys Tait had got on with best and worst over the nine years. They agreed with each other to a remarkable degree.

She then compared his ratings with the coded matches. The boys he had been closest to were rated on average 1.4 points above what their play supported, on a ten-point scale. The ones he had found difficult were rated 1.1 points below. For those in the middle, about whom nobody could remember any particular feeling, his ratings were almost perfect.

Nor did it affect only his conclusions. In the case of the favourites, his reports got simple facts wrong. He wrote that one boy had "hardly missed a session," when the register showed that he had been absent for eleven. He believed that Dariusz had been sent off twice. It had been once, and another boy the other time.

## The conversation
She showed him the findings privately. He was upset, and at first he disputed them. He said that he always made a special effort to be fair to the boys he did not take to. She said that she believed him. It was in the reports: several of them began with the words "to be fair to him."

He asked if she was suggesting that he should not become fond of them. She said that it would be a great pity, and that it was probably why he was so good at teaching them. The trouble was only that the same man was then asked to weigh them. She did not think that anybody could do both.

The club changed one thing. Tait went on coaching, and wrote a report on each boy's character and circumstances, which was the best that the academy had ever had. The rating of their play was done from recordings by a coach from another age group, who had not met them.

In the following four years, of the boys released at sixteen, the number who went on to play professionally elsewhere fell by more than half.

At the end of that first season, Tait asked if he could see the ratings for his current group. He looked down the list for some time. Then he said that there must be some mistake about one of them, a lovely lad.`,
    answer: {
      summary:
        'Tait judged strangers like an expert and his own players like a friend or a critic. Affection turned a lost ball into ambition, dislike turned it into carelessness, and both altered simple facts such as attendance and red cards. For the boys he felt neutral about, his ratings were almost perfect.',
      per_model: {
        tendency_to_distort_due_to_liking_loving_or_disliking_hating:
          'Affection makes us overlook faults and misremember facts in someone\'s favour, and dislike does the reverse. The error is measurable here because it runs both ways, up 1.4 and down 1.1, and disappears when the feeling does. Trying harder did not help, as "to be fair to him" shows. Separating the two roles did.',
      },
      common_mistake:
        'Bias from incentives fits many bad evaluations, but the case shuts it out: Tait was salaried and gained nothing from who was kept. His accuracy varied inside one job and one pay packet, according to how he felt about each boy. When rewards are constant and judgement still bends, look at the relationships.',
      transfer:
        'Investors do this with founders they enjoy having dinner with, and managers do it in every appraisal round. Listen for matched adjectives: "confident" against "arrogant," "careful" against "slow." If the same behaviour earns a different word depending on the person, have someone who has never met them look at the work.',
    },
  },
];
