/* Medium cases 043-050 — two interacting models each.
   The brief must never name either answer. */

module.exports = [
  {
    code: 'MM-M-043',
    title: 'The Year Everyone Kept Emus',
    level: 'medium',
    domain: 'Rural finance',
    setting: 'Farming district · 2010-2013',
    models: ['bubbles', 'tendency_to_feel_envy_jealousy'],
    distractors: [
      'supply_and_demand',
      'debt',
      'creative_destruction',
      'incentives',
      'narrative_instinct',
      'scarcity',
      'survivorship_bias',
      'critical_mass',
    ],
    brief: `In 2010 a breeding pair of emus cost 6,000 rupees in the district of Karivalam. In June 2012 a pair cost 85,000. By the following January you could have as many as you liked for nothing, provided you took them away. A bank officer named Leela Varghese had lent to 212 of the people who bought them, and she was asked to write an account of it.

## What an emu was worth
She began with the bird. An emu could be sold for its meat, oil, skin and feathers. She rang the processors, and added it up. On a good day, it came to about 4,500 rupees. That had been true in 2010, and it was true at every point in the next three years.

So who was paying 85,000? She went through her files. In 212 loan applications there was not one buyer who had sold a bird for meat. They had bought pairs in order to breed chicks, and they had sold the chicks to people who wanted pairs in order to breed chicks. The price had been a sensible multiple of the last price, for two years. Each buyer had been right, so long as there was another one behind him.

When she asked them what they thought an emu was for, several laughed. One of them said that it was for selling.

The rise had begun with something real. A company in the city had been buying oil for cosmetics, and early farmers had done well out of it. Then the price had started to go up because it was going up. Banks took birds as security at the latest price, which enabled more people to buy, which raised it. In May of 2012 there was a festival with an emu race.

In August, a large breeder missed a payment. Nothing had happened to the birds. But for the first time, somebody who wanted to sell a pair could not find a buyer that week. By October no one could.

## What the files did not explain
Varghese could follow all of this from the figures. What she could not understand was some of the names.

She had expected gamblers. But she had known many of these people for years. There was Joseph Kurian, who had refused a loan for a tractor because he did not like owing money. There was a schoolteacher who kept her savings in a post office. They had not come in 2010, when it was cheap, and they had not come in 2011. They had read about it, and had told her that it was nonsense. They had come in the spring of 2012, when the price was at its highest. What had changed their minds?

She went to see Kurian. He was embarrassed, and talked about the price of feed for some time. Then he told her about his brother-in-law.

Mathew had the next farm. For 25 years the two of them had lived in the same way: the same rubber, the same roof, and the same bus. In 2011, Mathew had bought six pairs. By Christmas he had a car. He was quite nice about it, Kurian said. He had offered him lifts.

Kurian had not needed a car, and his own income had not gone down by a rupee. He had never minded that there were rich men in the city. But every morning he had watched that car going past his gate. He had not really been thinking about emus when he signed the papers. If he was honest, he had been thinking about the gate.

The schoolteacher's story was about a colleague's kitchen. After that, Varghese asked everyone who had borrowed in the last six months the same question: whom did they know? In 61 cases out of 70, there was a cousin, a neighbour, or somebody from the same class at school. Hardly anyone mentioned the newspaper.

## The report
The bank's directors wanted to know how to prevent it. One proposed financial education. Varghese pointed out that Kurian had explained to her in 2011, quite accurately, why the price could not last.

She had two suggestions. The bank should lend on what a thing could be sold for to somebody who meant to use it. That would have been 4,500 rupees a bird, and there would have been no 85,000.

The other was harder to put into a policy. A cautious customer who suddenly wanted to borrow, for something that he had always laughed at, should be offered a cup of tea, and asked who had just bought a car.

Mathew lost the car in December. Kurian told her that he had been sorry to see it go, and that he had slept well that night for the first time in a year.`,
    answer: {
      summary:
        'The price left the bird\'s real worth of 4,500 rupees behind because each buyer was relying on the next. That explains the shape of the rise and fall. It does not explain why cautious people who knew it was nonsense joined at the top. They had watched someone just like them get ahead, and could not bear it.',
      per_model: {
        bubbles:
          'A price rises on the expectation that it will go on rising, cut loose from what the thing is worth in use. The signs are all here: a real beginning, lending against the latest price, nobody buying in order to use it, and a collapse set off by one missed payment. Nothing had happened to the birds.',
        tendency_to_feel_envy_jealousy:
          'Kurian could live with rich men in the city but not with his brother-in-law\'s car. The pain came from a close equal pulling ahead, with no loss of his own. In 61 cases of 70 there was a cousin, neighbour or classmate. It explains the timing, since the pressure is greatest when those near you have already done well.',
      },
      common_mistake:
        'Social proof is what most people would look for here, and it is close enough to be worth separating. Following a crowd means taking others\' behaviour as evidence that something is wise. Kurian did not think it was wise. He explained in 2011 why it would fail, and he had not changed his mind. He bought because of how the car made him feel.',
      transfer:
        'When a friend from your batch makes a fortune in a token, a startup or a flat, notice what you are feeling before you look at the asset. Then ask Varghese\'s question: what would somebody pay who meant to use it? If you can only answer with what the next buyer will pay, close the laptop.',
    },
  },

  {
    code: 'MM-M-044',
    title: 'The Eleven-Day Car',
    level: 'medium',
    domain: 'Supply chain',
    setting: 'Car manufacturer · 2008-2011',
    models: ['efficiency', 'interdependence'],
    distractors: [
      'bottlenecks',
      'optimization',
      'scale',
      'specialization',
      'multiply_by_zero',
      'second_order_thinking',
      'law_of_diminishing_returns',
      'velocity',
    ],
    brief: `Until March 2011, business schools used to visit the Kestrel car plant in order to admire it. A set of parts would arrive about four hours before it was needed. Eleven days after an earthquake on the other side of the world, the plant stopped, for want of a pigment.

## The admirable plant
In 1995, Kestrel had kept 24 days' worth of parts in its warehouses. The operations director, Henrik Solberg, had regarded this as money asleep. Over 15 years he had woken it up. By 2008, there were 11 days of parts in the whole system, from the first supplier to the finished car, and only four hours of them inside the plant.

Every step had been justified. Two of the warehouses were sold for housing. Capital tied up in stock fell by 610 million. Where there had once been three suppliers for a part, there was now one, who gave a better price in return for the volume. Defects fell as well, since a bad batch was found within hours, and not months later at the bottom of a pile. It took 19 hours of labour to build a car, compared with 31 in 1995. Hardly anything was used that did not end up on the road.

Solberg told visitors that his ideal was a plant in which nothing was waiting.

## Eleven days
On the 11th of March, there was an earthquake and a tsunami. None of Kestrel's plants was within 8,000 kilometres. The risk team met on the same afternoon, went through the list of its 420 direct suppliers, and found that three were affected. All three had stock. The team reported that the exposure was minor.

On the 22nd, the paint shop ran out of a glittering pigment that was used in the black and the dark red. Kestrel bought its paint from a German firm, which was in perfect health. The German firm bought its pigment from a dealer in Belgium. The dealer bought it from the only factory in the world that made it, which was 40 kilometres from a damaged power station and had been evacuated.

Nobody at Kestrel had ever heard of that factory.

It was not only the paint. During the next month, they learned about a maker of rubber seals, a maker of the glue that was used by a maker of sensors, and a small plant that produced 60 percent of the world's supply of a certain resin. It then turned out that four of their competitors depended on the very same resin. So did two of the suppliers that Kestrel had been intending to turn to for help. Solberg said that he had thought he was running a factory. He had been running one corner of something, and did not know where its edges were.

## The argument
The board asked for a simple explanation, and got two.

The finance director said that they had simply cut too deep. If there had been 24 days of parts, they would have sailed through the first three weeks. The remedy was to build the warehouses again.

A supply analyst, Noor Rahimi, agreed that this would have bought them 13 days. But the pigment factory had been closed for five months. In 1995, the plant would have stopped as well. It would just have stopped in April. What had changed since then was not only how much was kept, but how many hands each thing had passed through, and whose. In 1995 the paint had been made 30 kilometres away, from materials that were dug up locally. Now each part of the car hung from a string, which hung from another string, and some of the strings that looked separate were tied to the same nail.

Either of these might have been survivable, she thought. If you leaned on thousands of strangers, you could do it safely with some slack. If you had no slack, you might be all right if you made nearly everything yourself. They had done both, over the same 15 years, and each had been praised in a separate report.

## What was rebuilt
They did not go back to 24 days. That would have cost 550 million, mostly for parts that anybody could make within a week.

Rahimi's team spent a year in tracing the strings. They got as far as the fourth layer of suppliers, and found 1,300 firms that no one at Kestrel had known about. For most of the parts, nothing needed to be done. For 38 of them, every route led back to a single building. For those 38, the company now holds four months of stock, or pays for a second source that it hopes never to need.

It costs 41 million a year. Labour per car went up from 19 hours to 19 and a half. Visiting students sometimes point to the shelves in the corner, and ask Solberg what all of that is waiting for.`,
    answer: {
      summary:
        'Fifteen years of removing waste left four hours of parts in the plant and no room for a surprise. Over the same period the car came to depend on a web of firms nobody had mapped, some of which shared a single hidden source. Either might have been survivable alone. Together they let an evacuated pigment factory stop a plant 8,000 kilometres away.',
      per_model: {
        efficiency:
          'Getting the same output from less is a real gain, and Kestrel\'s were large: 19 hours a car, 610 million released, fewer defects. But slack that looks like waste in a normal week is what absorbs an abnormal one. Solberg\'s ideal, nothing waiting, is also a plant with nothing to fall back on.',
        interdependence:
          'The company relied on suppliers, who relied on others, out to a factory it had never heard of. Dependence brought better prices and skills, and exposed it to shocks at any point in the web. The shared resin is the subtle part: routes that looked separate met at the same place, so that the back-up failed along with the original.',
      },
      common_mistake:
        'Bottleneck is tempting for the pigment factory. But a bottleneck limits the flow of a working system all the time, and can be found by measuring where things queue. The pigment had never limited anything. It was invisible until it vanished. The lesson is not about the slowest step, but about hidden reliance with nothing in reserve.',
      transfer:
        'A startup on one cloud provider, one payment gateway and three weeks of cash is a Kestrel. You do not need slack everywhere, since that is just expensive. Trace each critical thing back until the routes meet, find your 38, and hold a cushion only there. Then expect to be asked what it is waiting for.',
    },
  },

  {
    code: 'MM-M-045',
    title: 'The Well That Came In Dry',
    level: 'medium',
    domain: 'Energy exploration',
    setting: 'Oil exploration company · 2004-2012',
    models: ['randomness', 'hindsight_bias'],
    distractors: [
      'survivorship_bias',
      'regression_to_the_mean',
      'circle_of_competence',
      'incentives',
      'first_conclusion_bias',
      'tendency_to_overgeneralize_from_small_samples',
      'denial',
      'falsification_confirmation_bias',
    ],
    brief: `In 2008, Marlin Petroleum fired its chief geologist, Sunniva Berge, for drilling four dry wells in a row. It promoted Craig Doyle, who had just found the largest field in the company's history. Three years later, a new chief executive asked an analyst to work out if they had been right. The answer was that there was no way to tell, and that they had been quite sure.

## The four wells
A dry well cost around 40 million dollars. After Berge's fourth, the board had ordered a review. It was carried out by an experienced panel, who read all her files with care.

They found a great deal. Before the first well, a junior had noted that the rock samples were "a little ambiguous." Before the second, a rival had given up a licence nearby. In the third, the pressure readings had been at the low end. The panel's report traced a line through these, and concluded that the signs had been there for anyone who was willing to see them. A member of the board remarked that he had never felt comfortable about the fourth.

They also reviewed Doyle's discovery. In his files there was a memo in which he had written that he had "a strong feeling about this one." The report praised his instinct.

## The analyst's envelope
The analyst was called Tomoko Ishii. She was interested in something that the panel had mentioned only in an appendix. Before each well was drilled, the geologist had to write down the chance of finding oil, and seal it in an envelope. The panel had not made use of these, since the results were by now known.

She opened all of them, for every geologist, from 2004 onwards. There were 96.

For Berge's four wells, the figures were 25, 30, 20 and 25 percent. She had told the board each time that the likeliest outcome was a dry hole. That is normal in the business, as one large find pays for many failures. The chance that all four would be dry was about one in three.

Doyle had put his big one at 15 percent. It had come in. He had drilled five others before it, at around the same odds, and none of them had found anything.

Ishii then did a sum with the whole company in it. It had eight geologists, and each of them drilled about twelve wells, at roughly one chance in four. If they had all been precisely as good as one another, how would the results have looked? She had a computer deal them out a few thousand times. Nearly always, someone had a run of four or five dry ones, and generally two or three people did. Someone usually had a golden year. Then she laid the real record on top. She could not see any difference.

She didn't say that all of them were equally good. She said that 12 wells each was far too few to know, and that the company had been handing out sackings and promotions on the strength of a shuffle.

## The boardroom
The director who had never felt comfortable about the fourth well did not like this. He had raised it at the time, he said. Ishii had the minutes. He had been present, and the vote had been unanimous. There was a note that he had asked about parking.

He was not lying. She was sure that he remembered his discomfort. By then he had known the result for three years, and it had seeped backwards into everything that came before.

She asked the panel's chairman if she could try something. She gave him the files for six old wells, with the outcome removed, and asked him to pick out the warning signs. He found some in every one. There was always a junior who had noted something ambiguous. Three of the six had been producing oil for years.

He was silent for a moment, and then asked which three. When she told him, he looked through the papers again, and said, "Yes, of course. You can see it here."

## The change
Nothing could be done for Berge, who was working for a competitor. She had found oil with her second well there, and was being described in the trade press as having a remarkable nose.

The company no longer reviews a well after the drilling. The review takes place before it, when the envelope is sealed, and it asks whether the reasoning is sound and the odds are honest. After that, the result goes to the accountants. A geologist is judged on whether, over many years, about a quarter of the wells that he called 25 percent have come in.

Doyle found nothing in his next seven. He asked whether he should be worried. Ishii told him that it was about one chance in three, and that she would let him know in 2030.`,
    answer: {
      summary:
        'Four dry wells at 25 percent odds, and one strike in six at 15 percent, are what an ordinary shuffle deals out among eight geologists. The board read skill and failure into it. Then, knowing the outcomes, it found "signs" that had been in every file, and one director remembered a doubt he had never expressed.',
      per_model: {
        randomness:
          'Many outcomes are ruled by chance, and chance produces streaks and stars that look like talent or its absence. Ishii\'s simulation is the test: if equally able people would generate the same record, then the record is not evidence. Twelve wells each could not separate the skilled from the lucky.',
        hindsight_bias:
          'Once a result is known, it seems to have been foreseeable, and memory adjusts to suit. The panel\'s chairman found warnings in every blind file, and then, when he was told the answers, saw them at once in the right three. The sealed envelope is the cure, as it records what was believed before anyone knew.',
      },
      common_mistake:
        'Regression to the mean is a good observation about Doyle\'s next seven wells and Berge\'s success elsewhere. But it describes what follows an extreme result. The case is about why the extremes happened, which was luck, and why everybody was so certain that they had been predictable, which was memory. It is a consequence here and not the cause.',
      transfer:
        'Funds, sales teams and hiring decisions are all judged on dry wells. Before you reward or blame, ask how often pure luck would have produced this. And write your odds down before the event, because afterwards you will not be able to remember them honestly. Judge the envelope, not the oil.',
    },
  },

  {
    code: 'MM-M-046',
    title: 'The Speech People Could Repeat',
    level: 'medium',
    domain: 'Public communication',
    setting: 'City water crisis · 2017',
    models: ['melody', 'contrast'],
    distractors: [
      'framing',
      'rhythm',
      'narrative_instinct',
      'audience',
      'scarcity',
      'availability_heuristic',
      'plot',
      'social_proof_safety_in_numbers',
    ],
    brief: `The city of Port Alder had 90 days of water left. The mayor had made eleven speeches about it, and consumption had gone down by 4 percent. Then a retired choir teacher, Nomvula Dlamini, was asked to look at the twelfth.

## Eleven speeches
The mayor's staff had worked hard. Every speech had been different, so that people would not get bored. The first was about the dams, the second about farming, and the third about pipes and leaks. There were speeches about the climate, about fines, about future generations. Each one had been well written, and the facts were right. All the figures were in them: 502 million litres a day, 28 percent full, 11 stages of restriction.

Dlamini asked for the recordings, and for a list of what people remembered. The staff had commissioned a survey. The commonest answer was "something about water."

She listened to all eleven of them in one afternoon, with her eyes closed. Then she asked the staff if they would hum her the national anthem. They did so, looking puzzled. She asked them to hum her the mayor.

## What a tune does
She had taught children to sing for 38 years, she told them. A song might have five verses, with different words in each and different instruments coming and going. But there was a line that went through the whole of it, and it was that line that people took home. You could play it slowly or quickly, on a trumpet or a comb. It was still the same line. If you gave a child eleven beautiful songs in eleven weeks she would remember that she had been singing. If you gave her one line, and let everything else move around it, she would be singing it in the bath.

There was nothing in the speeches to take home. Each had been a good chord, and then another good chord.

She went through the recordings again to look for one. In the seventh speech, in the middle of a paragraph on households, the mayor had said, "What it comes to is fifty litres each." He had never said it again. She wrote on a sheet of paper: *Fifty litres. Each of us. Every day.*

That was the line, she said. It would be in every speech from now on, in the same words, and at the end as well as the beginning. It would be on the buses and the water bills. The dams could come in, and so could the farmers and the pipes, but they must always lead back to it. The staff were afraid that it would become boring. She said that they would be sick of it in a fortnight, and that at about that point people would start to hear it.

## What the ear notices
There was a second difficulty. The mayor had a fine, urgent voice, and he had been using all of it, all the time. He had begun the first speech at the top of it, and there he had stayed. Every fact was grave. Every sentence was the most serious one yet. By the third minute, she had found that she was thinking about her shopping.

He thought that he was showing people how important it was. She told him that nobody could hear loud. They could hear louder.

So the twelfth speech began very quietly. For about four minutes, he talked about ordinary things: his mother's garden, the price of a bucket, how long it takes to boil an egg. He did not raise his voice, and he used no figures at all. Then he stopped. He put a single bucket on the table, and let there be silence for some time. He said the line. In a speech with only one number in it, it was impossible not to know which number mattered.

A young assistant had wanted to add the 502 million and the 28 percent, so as to make it stronger. Dlamini had asked her to hold up a candle by the window, and then to take it into the cupboard.

## What happened
On the following day, 71 percent of the people who were asked could repeat the line word for word. Within three weeks, children were chanting it in playgrounds, to a tune that nobody had written. Restaurants painted it on their taps. Late-night comedians made fun of it, using exactly the right words.

Consumption fell by 38 percent in two months. The rains came with 19 days left.

The mayor went on to other subjects. His staff had learned a good deal, and in the next crisis, which was about rubbish, they had a line ready on the first day. They also had seven figures, three videos and a very loud song. Dlamini was not consulted, but she did hear the speech. She told a neighbour that it had been something about bins.`,
    answer: {
      summary:
        'Eleven good speeches shared no single recognisable line, so nothing could be carried away. And each was delivered at the same high pitch, so nothing in it stood out. Dlamini gave the campaign one phrase that returned unchanged through every variation, and then set it against quietness, silence and an absence of other numbers.',
      per_model: {
        melody:
          'The line that runs through a piece lets people recognise it, hold on to it and repeat it, whatever changes around it. "Fifty litres. Each of us. Every day." stayed the same on buses, bills and taps, while the dams and farmers supplied variation. The test was whether anybody could hum the mayor.',
        contrast:
          'Emphasis exists only against something plainer. A speech that is urgent throughout has no urgent part, and nobody can hear loud, only louder. The four quiet minutes, the pause and the removal of every other figure made the bucket impossible to miss. The candle in the cupboard makes the same point.',
      },
      common_mistake:
        'Rhythm is the natural rival in a musical case. But the mayor had been speaking at regular intervals throughout, and it had not helped. What was absent was not a beat but a recurring line that people could recognise. Framing is the other temptation, although the subject was never presented in a new light. It was given a shape that could be remembered.',
      transfer:
        'What would your colleagues hum if they were asked for your strategy? Choose one sentence, use it in the same words until you are tired of it, and let everything else be a variation. Then lower the volume of the rest. A slide with one number on it will beat a slide with nine.',
    },
  },

  {
    code: 'MM-M-047',
    title: 'The Four-Minute Call',
    level: 'medium',
    domain: 'Customer service',
    setting: 'Telecoms call centre · 2018',
    models: ['seeing_the_front', 'incentives'],
    distractors: [
      'the_map_is_not_the_territory',
      'bias_from_incentives',
      'efficiency',
      'algorithms',
      'hanlon_s_razor',
      'tendency_to_minimize_energy_output_mental_and_physical',
      'optimization',
      'friction_and_viscosity',
    ],
    brief: `The call centre at Bluewire was the pride of the company. In two years, the average call had gone from nine minutes to just over four, and 96 percent of calls were marked as resolved. When the new chief operating officer, Dagny Holm, moved house and lost her internet connection, she decided not to mention who she was.

## The customer
She rang on a Monday evening. A pleasant young man told her to restart her router. She said that she had. He asked her to do it again, and said that it could take up to an hour. He thanked her for calling. Her call had lasted for three minutes and fifty seconds.

An hour later, she rang again. A different person told her that her case had been resolved. She said that it hadn't. He opened a new one, and transferred her to the technical department. While she was being transferred, the line went dead.

She rang seven times in four days. On the fifth occasion, a woman said, in a lower voice, that the problem was at the exchange, and that she ought to ask for a "code 14." It was the only useful thing that anyone had told her. On the sixth call, she asked for a code 14, and was told that there was no such thing.

By Friday she had her connection. She also had seven resolved cases.

## The other side of the desk
The following week, she put on a headset. She spent five days on the floor, again without being introduced, beside a woman named Ruta Kazlauskas, who had been there for six years.

There was a clock in the corner of the screen. At three minutes it turned amber, and at four it turned red. The bonus was worth a fifth of Kazlauskas's income. To get it, she had to keep her average below four minutes and ten seconds, and to have 95 percent of her calls marked as resolved. It was the person taking the call who marked them.

Holm watched her deal with a man whose bill was wrong. It would take about twelve minutes to put it right. At three minutes, Kazlauskas glanced at the corner of the screen. At three and a half, she told him to send an email, and marked it as resolved. She was not a hard woman. She said to Holm afterwards, "He'll ring again. He'll get someone who has a bit of time in hand."

No one ever had any time in hand. There were other tricks, and everyone knew them. If a call was going badly, you transferred it, because a transferred call counted as finished. Some people hung up on every twentieth customer, just as they picked up. A call of four seconds did wonders for the average.

What about code 14? It was real. It sent an engineer to the exchange, and it needed nine minutes of forms. New staff were not told about it. An older hand had explained to Kazlauskas in her first week that it was something you did for your own mother.

## Two explanations
Holm called the management team together. Her predecessor had left them a splendid set of charts. Nothing in them was invented. The calls really did take four minutes.

The head of the call centre said that he was shocked, and that he would discipline the ones who had been hanging up. Holm asked him what he would do in their place, with a fifth of his salary on it. She had tried it herself, by the way, on the Thursday. When the clock went red, she had felt her voice speed up. The staff were doing exactly what the company was paying them to do. It had thought that it was paying for problems to be solved, and it was paying for calls to end.

He then asked, fairly enough, why nobody had told him. She thought that perhaps somebody had tried to. But it would have come up to him as a figure, and the figures were excellent. Had he ever rung the number? He had an account manager, he said, who took care of that sort of thing. So had everybody else in the room. The company had been led for two years by eleven people, not one of whom had ever been a customer of it.

## What was done
The clock was taken down. The bonus now depends on whether the customer rings again about the same thing within a fortnight. Average calls went up to ten minutes. The total number of calls dropped by 44 percent, as it turned out that nearly half of them had been from people ringing for the second or the seventh time.

And once in each quarter, every one of the eleven has a fault put on his or her home line, at a time that they are not told in advance. They have to get it mended by ringing the ordinary number. Code 14 is now on the first page of the training manual.`,
    answer: {
      summary:
        'Staff were paid for short calls marked as resolved, so they produced those, by transfers, emails and hang-ups. The charts were accurate and looked superb. It took a chief operating officer who sat in the customer\'s place, and then in the agent\'s, to find out what the figures were made of.',
      per_model: {
        seeing_the_front:
          'Eleven leaders had never rung their own number, and no report could have told them about code 14. Holm learned it in a lowered voice on her fifth call. Then she sat with a headset and felt her own voice speed up. Going without being introduced mattered, and so does the unannounced fault that now puts the rest of them there each quarter.',
        incentives:
          'People do what they are rewarded for, and not what the reward was meant to encourage. A fifth of the pay depended on time and a self-marked box, so good people sent away a man with a wrong bill. The change of measure, to whether the customer rings again, altered the behaviour of the same staff without any discipline.',
      },
      common_mistake:
        'The map and the territory is a fair description of a 96 percent that did not mean what it seemed to. But it does not explain either what bent the figure or how it was discovered. It was bent by money, and discovered by going there. Bias from incentives is close too, but Kazlauskas was not deceived about what she was doing. She knew that he would ring again.',
      transfer:
        'Once a quarter, buy your own product under another name, apply for your own job opening, and claim on your own policy. Then find out what the person on the other side is paid for. Do both. The first tells you what is happening, and the second why perfectly decent people are doing it.',
    },
  },

  {
    code: 'MM-M-048',
    title: 'The Rumour About the Drops',
    level: 'medium',
    domain: 'Public health',
    setting: 'Vaccination campaign · 2006-2010',
    models: ['counterinsurgency', 'trust'],
    distractors: [
      'social_proof_safety_in_numbers',
      'incentives',
      'narrative_instinct',
      'tendency_to_stereotype',
      'audience',
      'denial',
      'framing',
      'activation_energy',
    ],
    brief: `In 2006 there were 40 villages in the Suran valley where parents hid their children when the polio team came. The programme knew exactly who was behind it. Four men were spreading a rumour that the drops caused infertility, and one of them had a loudspeaker.

## The campaign against the rumour
The programme's first response was directed at the four men. Leaflets were printed that called the rumour a lie. A famous cricketer said so on the radio. When this did not work, the district magistrate had the man with the loudspeaker arrested, and sent police to accompany the teams. Families who refused had their names written on a list.

Refusals rose from 9 percent to 23. When the police came up the road, the villages were warned an hour in advance. Children were passed over the back walls. People who had not believed the rumour said that they were beginning to wonder. If it was only medicine, why did it need policemen?

The man with the loudspeaker was released after a month. He had not been very popular before. He was met at the bus stop by 300 people.

## Dr Qureshi's walk
Dr Shabana Qureshi took over the programme in 2008. She put off the next round, which was very unwelcome at headquarters, and spent seven weeks in walking from one village to the next without any drops.

She did not ask about the rumour. She asked how things were. In a village called Tarwan, a woman told her that her baby had died of diarrhoea in the spring. The health centre had been locked. It had been locked for two years. But the polio team had come to her door eleven times. "You come for the disease that you are afraid of," the woman said. "You don't come for ours."

She heard this in different forms in nearly every village. For years they had asked for a well, a midwife, a doctor on Thursdays. Nobody came. Then strangers arrived in new vehicles, with something free, and would not take no for an answer. People were not stupid. They wondered what it was for. The rumour had not put the doubt there. It had simply been the first explanation that anybody offered.

Qureshi concluded that the four men were not really important. There were four people like that in every valley. What mattered was the several thousand people between them and her, who were deciding whom to listen to. The arrest had decided it for a good many.

## What she did
She asked for the police to be withdrawn, and for the list to be destroyed. She had it burnt in the market place at Tarwan, where people could see.

She opened the health centre and kept it open. For the first five months, there was no mention of polio at all. A midwife came on Mondays and a doctor on Thursdays. It was important to her that they came every Thursday. Once, the road was washed away, and the doctor walked the last nine kilometres and arrived at four in the afternoon. There were only two patients left. Everyone in the valley knew about it by Friday.

The teams of strangers were disbanded. In their place, she engaged 86 women, two or three from every village, who were known there and had children of their own. They were trained for a month. They gave the drops to their own children first, in the courtyard, with the neighbours watching.

They were told to answer any question truthfully, including the awkward ones. Some children had a fever after the drops, and they said so in advance. When one child in Bhela became ill in the week after his drops, one of the women sat with the family in the hospital for three nights. It turned out to be typhoid. It was the grandmother who went round and told people.

## The end of the rumour
Nobody ever refuted it. In 2010 a researcher tried to trace what had become of it, and found that people were rather vague. "There was some talk," they said. Refusals were at 1.4 percent.

She also met the man with the loudspeaker, who now used it to announce the doctor's hours. He explained that he had never been against medicine. He was against people who came only when they wanted something.

Headquarters asked Qureshi to write a manual, so that the method could be used in other valleys, and in particular to say how long it would take. She replied that it had taken about two years to be believed. It would take one missed Thursday to be back where they had started, and she hoped that they would put that on the cover.`,
    answer: {
      summary:
        'Force aimed at four men landed on thousands of undecided parents and made up their minds for them. Qureshi saw that the contest was over the population and not with the rumour-spreaders. She won it by meeting the grievances they fed on, and by keeping small promises, Thursday after Thursday, until people believed her.',
      per_model: {
        counterinsurgency:
          'Four agitators had influence only because a neglected population was willing to shelter them. Police and lists created sympathisers and heroes. Withdrawing force, meeting real needs, staying present and working through 86 local women removed the ground that the rumour stood on. Nobody had to defeat it. It was left with nobody to tell.',
        trust:
          'Belief in someone\'s good intentions is built from repeated, costly proof. The doctor\'s nine-kilometre walk to see two patients did more than the cricketer. Admitting to fevers in advance, vaccinating their own children first and three nights in a hospital are the same kind of thing. Her warning about one missed Thursday shows how unequal building and losing it are.',
      },
      common_mistake:
        'Social proof explains some of the last stage, when neighbours watched others accept the drops. But the crowd was running the other way in 2006, and something had to turn it. What turned it was conduct over time by people with a stake in the place. If numbers alone had been enough, the cricketer on the radio would have done it.',
      transfer:
        'In a merger, a new system or a neighbourhood project, the loudest opponent is seldom the problem. Look at the silent majority who are letting them talk, and find out what you owe them. Fix that first, without mentioning what you want. Then turn up when you said you would, especially on the day that it does not seem worth it.',
    },
  },

  {
    code: 'MM-M-049',
    title: 'The Suitcase Profile',
    level: 'medium',
    domain: 'Border security',
    setting: 'International airport · 2014',
    models: ['failure_to_account_for_base_rates', 'tendency_to_stereotype'],
    distractors: [
      'representativeness_heuristic',
      'sampling',
      'falsification_confirmation_bias',
      'incentives',
      'algorithms',
      'randomness',
      'availability_heuristic',
      'optimization',
    ],
    brief: `The customs officers at Halvorsen airport were good at their work and had the figures to prove it. In 2013, 64 percent of the smugglers whom they caught had been young men travelling alone from one of three countries. So it was obvious whom to stop. An auditor called Benedikta Moe was given a month to find out why seizures were falling.

## The profile
Eleven million passengers a year came through. The officers could open about 200,000 suitcases. They had to choose, and over the years a picture had taken shape. It had been put on a card in 2011. Male, 18 to 30, alone, one of the three countries, a new suitcase, avoids your eye.

The head of the shift, Gunnar Lie, explained it to her very clearly. Sixty-four percent of smugglers fitted the card. So if you stopped someone who fitted the card, then the chances were 64 percent that you had got one.

Moe asked how many people who fitted the card had been stopped in the past year. It was 140,000. How many had been carrying anything? He looked it up. It was 192.

He agreed that this was not 64 percent. He supposed that the rest had been lucky.

## The two directions
She drew it for him on the back of the card. Smuggling was very rare. There were probably about 1,500 smugglers among the eleven million, or one in 7,000. Of the 1,500, 960 fitted the card, and that was his 64 percent. It was perfectly true.

But how many ordinary people fitted the card? Young men from those three countries came to work on the fishing boats, to study, and to visit their aunts. There were about 700,000 of them a year, and they had bought a suitcase because they were going on a journey. So the 960 were hidden among 700,000. If you stopped one of those young men, the chance that he was a smuggler was about one in 730.

That was better than one in 7,000. But it was not at all what the officers thought that they were looking at. They had taken the share of smugglers who were young men and read it backwards, as the share of young men who were smugglers. Lie studied the drawing for some time. He had been doing this for 22 years, he said, and in all that time nobody had told him about the 700,000.

## What the card did to the eyes
That accounted for the poor yield. It did not account for the fall in seizures, since the card was still better than nothing. For that, she stood behind the glass and watched.

A young man with a new suitcase came through, looking at the floor. He was stopped, and his case was emptied. He was a student of dentistry. He told them the name of his professor and showed his timetable, and the officer nodded, and went on taking out his shirts. She asked the officer afterwards what had made him suspicious. He said that the man had avoided his eye. She had been watching the same queue, and had counted 31 people who avoided the officer's eye. Most of them were over 50.

An elderly couple went by with four identical cases, all of them locked with wire. They had come from a holiday of two days. One of the cases was leaking slightly. The officer wished them a pleasant evening.

He had seen it. She asked him, and he remembered the wire. It had just not seemed to belong to them. He had known what sort of people they were, and so he had stopped looking at what they were doing. With the student it had been the same thing the other way about. Everything he did had looked like what a smuggler would do.

People who made a living by smuggling had seen the card too, in effect. In the past year, the biggest seizures at other airports had been from pensioners, families, and a nun.

## The change
The card was withdrawn. Moe did not replace it with a better one of the same kind. Officers may no longer use age, sex or nationality as a reason to stop anybody. They have to write down something that the person has done, or something about the bag: a two-day trip with four cases, a ticket bought for cash that morning, wire. One case in every ten is picked by a machine, purely at random, so that there is always something to compare with.

In the next year, the officers opened 90,000 fewer cases, and the number of seizures more than doubled.

Lie kept his old card, with the drawing on the back. When new recruits arrive, he shows them the front first. He asks them what they would think if they saw a man like that. Then he turns it over, and asks them how many of him there are.`,
    answer: {
      summary:
        'Two errors supported each other. "64 percent of smugglers are young men" was read as "young men are 64 percent likely to be smugglers," when the true figure was one in 730. And once a passenger had been assigned to a type, officers saw the type and not the behaviour, so the student was searched and the leaking case went by.',
      per_model: {
        failure_to_account_for_base_rates:
          'When something is very rare, even a trait shared by most offenders picks out almost only innocent people. The missing figure was the 700,000 ordinary travellers who fitted the card. Lie\'s 192 finds in 140,000 searches had been on file all along, and he explained them away as luck, because the 64 percent felt so solid.',
        tendency_to_stereotype:
          'Assigning a person to a category replaces what they are doing with what such people are supposed to do. The dentistry timetable made no difference, and the wire "did not belong" to an old couple. It works in both directions, condemning some and excusing others. The new rule makes officers write down conduct, which forces them to look.',
      },
      common_mistake:
        'Representativeness is the closest of all, since officers judged by resemblance to a typical smuggler. It overlaps with both answers. But the case separates two distinct failures. One is purely arithmetical, and would exist even with a perfect picture of a smuggler. The other is about what the officer stops seeing. Resemblance alone does not account for the wire.',
      transfer:
        '"Most successful founders dropped out" and "most of our bad debts are restaurants" are the front of the card. Turn it over, and ask how many of him there are. Then watch for the second effect: once you have the type in mind, you will stop noticing the leaking suitcase that belongs to someone respectable.',
    },
  },

  {
    code: 'MM-M-050',
    title: 'The Two-Hour Sourdough',
    level: 'medium',
    domain: 'Food production',
    setting: 'Bakery chain · 2019',
    models: ['irreducibility', 'optimization'],
    distractors: [
      'efficiency',
      'trade_offs',
      'first_principles_thinking',
      'bottlenecks',
      'scale',
      'law_of_diminishing_returns',
      'equivalence',
      'global_and_local_maxima',
    ],
    brief: `Hartwell's had grown from one bakery to fourteen on the strength of a single loaf. A consultant found that it took 31 hours to make, and that for 28 of these nobody was doing anything. He was allowed to try to improve it.

## The model
The consultant, Adrian Voss, was careful and modest, and he worked alongside the bakers for a month. He built a model of the whole process, with 46 variables in it: flour, water, temperature, the length of each rest, the number of folds, the oven's cycle, the vans. For each one he had measured what it cost, and what difference it made to the volume and colour of the loaf. The computer was asked to find the combination that gave the lowest cost for a loaf that met the specification.

Some of the results were excellent, and nobody disputes them. He changed the order in which the ovens were loaded, and saved a fifth of the gas. He halved the amount of flour that was swept up. Two vans did the work of three. The bakers, who had been apprehensive, were impressed.

The computer then turned to the 28 hours. In its terms, these were plainly the largest cost in the process. The dough took up space and capital, and gave nothing in return. Shortening the rest from 28 hours to 20 made little difference to volume or colour, so it went down to 20. Then it went to 12, with a slightly warmer room. With added yeast, acid and an enzyme it could go down to two.

The two-hour loaf met every line of the specification. It was the right height, the right brown, and the right weight. It cost 34 percent less.

## The loaf
Hartwell's sold it for eleven weeks. There were very few complaints. Sales just went down, by a little each week. A woman who had been buying one every Saturday for nine years told the shop assistant that she had been trying to eat less bread.

The founder's daughter, Imogen Hartwell, ran the original shop. She put the two loaves next to each other. They looked the same. She asked Voss to taste them.

He was an honest man. He said that the second one tasted of bread, and the first one tasted of something. He asked if she could tell him what it was, so that he could add it to the specification.

She said that she had been trying to think how to put it. It was the 28 hours.

## What could not be taken out
A food scientist called Dr Emeka Nnadi explained it to them. In the long rest, the wild yeast and the bacteria in the dough were working through the flour, one on what the other had left. It happened in stages, and each of these needed what the stage before had made. In the course of it they produced several hundred substances, most of them in tiny amounts. That was the taste. It was also why the loaf kept for a week.

Could it be done more quickly, if it were warmer? The yeast would go faster, but the bacteria would not keep up, and you would get something different. Could the substances be added? One could add the 20 or so that had been identified. He had tried it. It was like describing a person by their height.

There were things that could be cut into pieces and shortened, Nnadi said, and there were things that simply took as long as they took. You could not have a two-hour version, any more than you could have a short version of a pregnancy or a brief childhood. If you took the time out, you did not have the same loaf made faster. You had something else, that was brown.

## Putting it right
Hartwell had expected to be angry with Voss, but it seemed to her that he had done exactly what he had been asked to. The computer had been told to find the cheapest loaf that was the right height and the right colour, and it had found it. No one had told it about the other thing, because no one had known how to write it down.

They went back to the 28 hours. They did not go back to the old bakery. She asked Voss to run his model again, but with a wall around the dough. The rest was no longer a variable. It was to be 28 hours, whatever that cost, and he could do as he liked with everything on either side of it.

It was a much more interesting problem, he told her later. Since the dough had to wait, he arranged for it to wait in the vans' garage, which was cool at night and stood empty all day. The bakers no longer started at two in the morning, but at six. The loaf ended up costing 19 percent less than it had in the beginning.

He sent in his final report with a new specification. It had 45 variables in it, and one sentence.`,
    answer: {
      summary:
        'Voss\'s search for the cheapest loaf within the specification worked very well on ovens, flour and vans. Applied to the rest, it removed the one thing that made the loaf worth buying, because the taste could not be written as a variable. Fencing off the 28 hours and improving everything around it gave a 19 percent saving and the same bread.',
      per_model: {
        irreducibility:
          'Some things have a minimum, beyond which they are no longer smaller or faster versions of themselves but something else. The stages in the dough depend on one another, and no warmth, enzyme or additive replaces them. Nnadi\'s "something else, that was brown" describes what you get when you cut below that point.',
        optimization:
          'Finding the best combination for a stated goal is powerful, and obedient. It improves whatever you tell it to measure and spends whatever you leave out. The first run traded away the taste because no line of the specification mentioned it. The second, with the same method and one fixed constraint, was a success.',
      },
      common_mistake:
        'Trade-offs suggests that Hartwell\'s gave up some quality for a lower cost, and could choose a point in between. But the 12-hour loaf was not half as good. And in the end there was no sacrifice, since they got the full 28 hours and a saving of 19 percent. The error was treating as adjustable something that was not.',
      transfer:
        'Before you streamline anything, ask which part takes as long as it takes: getting to know a customer, sleeping on a decision, learning a trade. Put a wall round that, and be ruthless with everything else. If you cannot say what the slow part contributes, that is a reason to protect it and not to cut it.',
    },
  },
];
