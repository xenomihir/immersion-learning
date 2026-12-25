/* Medium cases 021-025 — two interacting models each.
   The brief must never name either answer. Target 800-950 words. */

module.exports = [
  {
    code: 'MM-M-021',
    title: 'The Warehouse That Was Built for the Wrong Decade',
    level: 'medium',
    domain: 'Capital planning',
    setting: 'Grocery distribution · 2012-2022',
    models: ['first_principles_thinking', 'inertia'],
    distractors: [
      'scale',
      'global_and_local_maxima',
      'commitment_consistency_bias',
      'the_map_is_not_the_territory',
      'second_order_thinking',
      'denial',
      'bottlenecks',
      'optimization',
    ],
    brief: `The distribution centre was commissioned in 2012 at a cost of 180 million pounds and was operating at 34 percent of its designed throughput by 2022.

## How it was specified
The design brief was produced by a capable team using the standard method. They took the company's current volume, applied the historical growth rate of 4 percent a year, projected forward fifteen years, added a 20 percent contingency, and sized the building.

Every step of that arithmetic was correct. The 4 percent figure was accurate — it was exactly what the company had grown at for eleven consecutive years. The contingency was conventional. The projection was checked by two external advisers.

The building was sized for a business moving large volumes of a limited range through full pallets to large stores.

## What the volume actually did
Total volume grew roughly as forecast. The 2022 figure was within 6 percent of the 2012 projection.

What changed was its shape. Average order size fell by about two thirds as the company moved to smaller convenience formats and then to home delivery. Range expanded from 11,000 lines to 34,000. The proportion of volume moving as full pallets fell from 71 percent to 19 percent, with the rest picked as individual cases or units.

The building had been designed around pallet movements: wide aisles for reach trucks, high racking, a small number of large dispatch bays, and very little space for case picking or order consolidation. None of that could be changed without rebuilding the structure, because the column grid and the floor loading had been optimised for the racking layout.

So the company had a building sized correctly for a volume it did receive, and shaped entirely wrongly for how that volume now arrived.

## The alternative that was available in 2012
A minority view had existed at the time and was recorded in the appraisal.

One member of the design team had argued that the specification should not start from current volume at all, but from the physical operations the building would have to perform — how many times an item is touched, what determines the cost of a touch, and which of those costs are set by physics rather than by the current operating model.

Her analysis started from the observation that the dominant cost in any distribution building is the travel distance per pick, and that travel distance is governed by geometry and by how many distinct items must be reachable. From there she argued that the range, not the volume, was the variable that would determine the building's shape, and that range expansion was the one trend that had been consistent across every grocery market in the world for thirty years.

Her recommendation was a building with a different geometry entirely: lower, wider, with a large mezzanine zone left deliberately unfitted, and a column grid chosen to permit either racking or automated case picking.

It cost 12 percent more and was rejected. The appraisal recorded the reason: the additional cost could not be justified against the forecast, because the forecast was built on volume and her building did not perform better on volume.

## Why nothing changed between 2012 and 2022
The building's unsuitability was apparent by 2016, when order profile had already shifted materially.

No decision to keep operating it as designed was ever taken. Each year the network plan started from the existing estate and adjusted at the margin: an additional pick face here, a bolt-on mezzanine there, an extra shift. Each adjustment was cheap, was individually justified, and made the next year's position slightly worse by adding sunk cost to a layout nobody had chosen to keep.

A proposal to reconfigure was tabled in 2017 and deferred pending a network review. The network review was commissioned in 2019, delayed by the pandemic, and reported in 2022.

By then the company had spent about 40 million pounds on incremental adaptations to a building whose geometry made them all marginal.`,
    answer: {
      summary:
        'The specification was derived by projecting the current operating model forward — correct volume arithmetic, accurate growth rate, conventional contingency — and the volume forecast was right to within 6 percent. What it could not capture was shape: order size fell two thirds, range tripled, and full-pallet movement went from 71 to 19 percent, none of which the geometry could accommodate. A minority proposal reasoned instead from what physically determines cost in a distribution building, and was rejected for not performing better on the volume forecast. Then nothing changed for a decade because each annual plan started from the existing estate.',
      per_model: {
        first_principles_thinking:
          'The rejected proposal decomposed the problem to what is necessarily true — travel distance per pick, governed by geometry and by how many distinct items must be reachable — and derived that range rather than volume would determine the shape. The accepted method inherited its conclusion from the present operating model, which is why it was right about the number and wrong about the building.',
        inertia:
          'The unsuitability was visible from 2016 and no decision to continue was ever taken. Each annual plan started from the existing estate and adjusted at the margin, and 40 million pounds of cheap individually justified adaptations accumulated sunk cost against a layout nobody had chosen. The 2017 proposal was deferred to a review that reported five years later.',
      },
      common_mistake:
        'The tempting single answer is that the forecast was wrong, which the case explicitly rules out — total volume landed within 6 percent of a fifteen-year projection, which is an unusually good forecast. Reading it that way points at better demand modelling, when the failure was that the modelled variable was not the one that determined the building, and no improvement in volume forecasting would have surfaced that.',
      transfer:
        'The same pair produces a schema designed around current query patterns, a hiring plan extrapolated from the present team shape, a hospital built for the case mix of its planning decade, and any long-lived asset specified by projecting today forward. Ask what physically determines cost in this system and which variable governs its shape — then ask each year whether continuing is a decision anyone has actually made.',
    },
  },

  {
    code: 'MM-M-022',
    title: 'The Second Opinion That Was Never Sought',
    level: 'medium',
    domain: 'Clinical medicine',
    setting: 'Diagnostic pathway · 2019',
    models: ['first_conclusion_bias', 'availability_heuristic'],
    distractors: [
      'representativeness_heuristic',
      'falsification_confirmation_bias',
      'failure_to_account_for_base_rates',
      'occam_s_razor',
      'influence_of_stress_including_breaking_points',
      'denial',
      'tendency_to_stereotype',
      'hindsight_bias',
    ],
    brief: `The patient presented four times over eleven weeks with the same complaint and received the same diagnosis each time. The correct diagnosis was made on the fifth presentation, by a locum, in under twenty minutes.

## The presentations
A 34-year-old woman attended her general practice with intermittent abdominal pain, bloating, and fatigue.

**First visit.** The GP took a history, examined her, and diagnosed irritable bowel syndrome. This was entirely reasonable: the symptom pattern fitted, the condition is extremely common in that demographic, and the examination was unremarkable. She was given dietary advice and an antispasmodic.

**Second visit, three weeks later.** Symptoms unchanged. The same GP reviewed, confirmed the diagnosis, and adjusted the medication. The note reads "IBS not responding to first-line, trial alternative."

**Third visit, week six.** She saw a different GP in the same practice. That GP read the previous notes, examined her, and agreed with the recorded diagnosis, adding a referral to a dietitian.

**Fourth visit, week nine.** Now reporting weight loss of about 5 kilograms and early satiety. Seen again by the first GP. The note records the weight loss and attributes it to the dietary restriction.

**Fifth visit, week eleven.** A locum, with no prior involvement, saw her for an unrelated matter. She mentioned the abdominal symptoms in passing. He examined her, found a palpable mass, and referred her urgently. The diagnosis was ovarian cancer.

## What the significant event review found
The review was careful not to treat this as individual incompetence. Both GPs were experienced and well regarded, and every individual decision had a defensible rationale in its own note.

**The first diagnosis governed everything that followed.** It had been formed on the first presentation from a genuinely good fit and, once recorded, functioned as the frame through which every subsequent visit was interpreted. The second visit tested the treatment rather than the diagnosis. The third GP read the notes first and examined afterwards, which the review identified as the critical sequence: arriving with a diagnosis already in mind converts an examination from a search into a confirmation.

The fourth visit is the clearest illustration. Unexplained weight loss and early satiety are symptoms that, presented fresh, would have prompted urgent investigation in any competent practice. Presented inside an existing frame, they were absorbed as a consequence of the treatment.

**And the base rate reasoning ran on what came to mind rather than on what is true.** Asked afterwards why ovarian cancer had not been considered, the first GP's answer was that it is rare and that he sees IBS constantly.

The review examined this. Ovarian cancer is genuinely less common than IBS. But the GP's sense of how much less common was calibrated on what he encountered, and what he encountered was shaped by the fact that early ovarian cancer presents exactly like this and is therefore routinely recorded as something else. The condition was underrepresented in his experience partly because of the very error under examination, and the cases he could readily recall involved late presentations with obvious signs — which made the early picture feel unlike cancer.

## What the practice changed
Two process changes, both aimed at the sequence rather than at knowledge.

Any patient attending three times with an unresolved complaint triggers a mandatory diagnostic review in which the original diagnosis is treated as unconfirmed, conducted by a clinician who has not seen the patient.

And on such reviews, the clinician examines before reading the notes.

In the following two years the practice recorded four diagnostic changes at that trigger point, two of them serious.

The locum, asked what he had done differently, said he had not done anything differently. He had examined a patient he knew nothing about.`,
    answer: {
      summary:
        'A well-fitting diagnosis formed on the first presentation became the frame for every subsequent visit: the second tested the treatment rather than the diagnosis, the third GP read notes before examining, and by the fourth visit unexplained weight loss and early satiety — symptoms that would have triggered urgent investigation if presented fresh — were absorbed as a consequence of the treatment. Separately, the judgement that the alternative was too rare to consider ran on how readily cases came to mind, and early ovarian cancer is underrepresented in a GP\'s recall precisely because it is routinely recorded as something else.',
      per_model: {
        first_conclusion_bias:
          'The first plausible explanation occupied the field and closed it. The decisive structural detail is the third GP reading the notes before examining, which converts an examination from a search into a confirmation — and the practice\'s remedy targets exactly that sequence rather than anyone\'s knowledge.',
        availability_heuristic:
          'Rarity was judged by ease of recall rather than by actual frequency, and the recalled instances were late presentations with obvious signs, which made the early picture feel unlike the disease. The self-reinforcing part is sharp: the condition is under-recalled partly because it is habitually recorded as something else.',
      },
      common_mistake:
        'This is often labelled confirmation bias — clinicians seeking evidence for a diagnosis they had settled on. But the fourth visit shows something stronger than selective weighting: the weight loss was recorded accurately and then explained away inside the frame, and the third GP never conducted an independent search at all. Confirmation implies evidence assessed and discounted, which points to training people to weigh disconfirming data; what worked here was changing the order of operations so an independent search happened.',
      transfer:
        'The same pair governs a fault diagnosis that anchors an engineering investigation, a performance review shaped by an early impression, an audit that reads last year\'s file first, and any repeat consultation where the record precedes the examination. The counters are procedural: bring in someone who has not seen it, and make them look before they read.',
    },
  },

  {
    code: 'MM-M-023',
    title: 'The Platform Fee That Emptied the Shelf',
    level: 'medium',
    domain: 'Marketplace economics',
    setting: 'App store · 2017-2022',
    models: ['ecosystems', 'law_of_diminishing_returns'],
    distractors: [
      'incentives',
      'monopoly_and_competition',
      'churn',
      'equilibrium',
      'second_order_thinking',
      'critical_mass',
      'feedback_loops',
      'interdependence',
    ],
    brief: `The platform's take rate went from 15 percent to 30 percent over five years, and its total revenue from third-party applications peaked in year three.

## The sequence
**2017.** Take rate 15 percent. About 14,000 active third-party developers, 41,000 published applications, and a platform revenue share of 210 million dollars.

**2019.** Take rate raised to 22 percent, alongside a mandatory billing integration that developers had to implement at their own cost, and a review process whose median turnaround went from three days to eleven.

Platform revenue rose to 290 million. Developer count fell slightly, to 13,100, which was read internally as consolidation among serious developers.

**2021.** Take rate raised to 30 percent. Additional requirements: annual recertification, a paid developer account tier for anything with in-app purchase, and an analytics integration.

Platform revenue rose to 310 million, then fell to 268 million in 2022.

## What the platform's own analysis found
The revenue decline was not caused by existing developers earning less. It was caused by which developers no longer existed.

**The small end disappeared first.** A developer earning 40,000 dollars a year from an application had, at 15 percent, a viable small business. At 30 percent plus recertification fees, a paid account tier, and the engineering cost of three mandatory integrations, the same application returned roughly 22,000 dollars against materially more work. Between 2019 and 2022 the number of developers earning under 100,000 dollars fell 61 percent.

These developers had been generating a disproportionate share of something the platform had never measured: new applications in categories that did not yet exist. Large developers extend existing categories; the long tail is where genuinely new things appear, because the cost of trying something is low enough to try it.

**The applications that made the platform valuable were the ones most exposed.** The platform's own user research identified the availability of niche applications as the second most cited reason for staying on the platform. Those applications were overwhelmingly built by developers in the segment that had just been removed.

**And each increase bought less.** The 2019 rise of seven points produced 80 million dollars of additional revenue. The 2021 rise of eight points produced 20 million, then negative 42 million the following year. The first increase extracted from a healthy population. The second extracted from a population the first increase had already thinned, and the third would have extracted from one that had lost its capacity to renew itself.

The analysis put it in terms the executive team found uncomfortable: the take rate is charged on a base that the take rate determines, and past some point raising it shrinks the base faster than the rate grows.

## What was not modelled
The internal business case for each increase had modelled elasticity — what proportion of existing developers would leave at each rate — and had been broadly accurate about it.

What none of the cases contained was any term for entry. A developer who never starts does not appear in a churn model, files no complaint, and shows up in no cohort. The 2022 figure for new developer registrations was 71 percent below 2017, and no business case had forecast it because none had a field for it.

## The reversal
In 2023 the platform introduced a reduced rate of 15 percent for developers earning under 1 million dollars annually, and dropped two of the mandatory integrations for that tier.

Registrations recovered about 40 percent of the decline in eighteen months. The head of the developer platform observed that the concession cost almost nothing, because the population it applied to had by then become small.

The reduced tier was not extended to developers above the threshold, and the platform has not published registration figures since 2024.`,
    answer: {
      summary:
        'Each increase was charged on a base that the increase itself eroded, and it eroded from one end: developers under 100,000 dollars fell 61 percent, and that segment generated the niche applications users cited as the second most common reason for staying. The elasticity modelling was accurate about who would leave and had no term at all for who would never start — registrations fell 71 percent and appeared in no churn model. Marginal returns collapsed: seven points bought 80 million, eight points bought 20 million, then negative 42 million.',
      per_model: {
        ecosystems:
          'The platform optimised its own take from a surrounding population whose health determined what the platform was worth. It degraded the segment producing new categories and niche applications — the thing users valued — while every individual pricing decision looked correct against the platform\'s own revenue line, and the damaged party was never on it.',
        law_of_diminishing_returns:
          'Successive identical inputs produced progressively less and then negative output: 80 million, 20 million, minus 42 million, for increases of comparable size. The mechanism is named precisely — the rate is charged on a base the rate determines — which is what turns a flattening curve into a reversing one.',
      },
      common_mistake:
        'Reading this as an incentive problem, or as a monopolist overreaching, captures the motivation and misses the mechanics. Nothing was gamed and nobody behaved improperly; developers simply stopped existing. An incentive framing points at pricing and terms, when the analysis that mattered concerned which population was being removed and what it had been producing that nothing measured.',
      transfer:
        'The same pair governs a retailer squeezing suppliers until its range narrows, a tax base that shrinks faster than the rate rises, a fishery, a journal raising fees on the authors who supply it, and any platform extracting from participants it also depends on. Ask what the base consists of, which end your increase removes, and whether anything in your model has a field for people who never arrive.',
    },
  },

  {
    code: 'MM-M-024',
    title: 'The Two Pilots That Both Succeeded',
    level: 'medium',
    domain: 'Organisational change',
    setting: 'Retail bank operations · 2020-2022',
    models: ['sampling', 'replication'],
    distractors: [
      'survivorship_bias',
      'scale',
      'regression_to_the_mean',
      'randomness',
      'critical_mass',
      'the_map_is_not_the_territory',
      'algorithms',
      'hierarchical_organization',
    ],
    brief: `Both pilots hit their targets. The national rollout failed, and the review found the reasons had been visible in the pilot design from the start.

## The programme
The bank was replacing its branch appointment process with a digital booking and triage system, expected to cut appointment no-shows and free adviser time.

Two pilot branches were selected. Both achieved the targets comfortably: no-shows fell 44 and 39 percent, adviser utilisation rose, and customer satisfaction held. The programme was approved for all 640 branches.

Eighteen months into the rollout, no-shows across the estate had fallen 6 percent, adviser utilisation was flat, and 140 branches had reverted to paper diaries alongside the system.

## What the review found about the pilots
**The branches had not been chosen to be typical.** They had been chosen — sensibly, from a programme delivery point of view — because their managers had volunteered, because both had recently been refurbished with good connectivity, and because both had adviser teams with below-average vacancy rates.

All three criteria correlate with outcomes. Volunteering managers run engaged teams. Recent refurbishment meant reliable hardware, and the review found that 190 branches across the estate had connectivity that made the system unusable at peak. Full adviser teams meant someone had time to help customers through a new process; branches running two advisers short did not, and those were disproportionately the busiest.

The pilot had measured what the system does in branches where the conditions for it to work were already present, which is a fair test of the concept and no test at all of the rollout.

**And what made the pilots work had not been written down.** The review's more uncomfortable finding was about what the pilot branches had actually done.

Both had, independently, developed practices that were not in the process design: a morning huddle to review the day's bookings and reassign triage flags, a habit of phoning customers whose booking reason looked misclassified, and in one branch a laminated card of the six most common triage errors.

None of this appeared in the rollout materials, because the rollout materials had been written from the process design rather than from the pilot branches. The programme had documented what it intended to happen, and the pilots had succeeded partly because of things nobody had recorded.

A branch receiving the rollout got the system, a two-hour training module, and a quick reference guide. It did not get the morning huddle, because nobody knew it mattered.

## What was done
The programme was paused and restarted with three changes.

Twelve branches were selected to span the estate's actual range — including four with poor connectivity and three running short-staffed — with no volunteering permitted.

An observer spent a fortnight in each of the original pilot branches documenting what people actually did, as opposed to what the process said. That produced eleven practices, of which the review judged four to be load-bearing.

And the rollout package was rebuilt around those practices, with the huddle mandated rather than suggested.

Across the second wave, no-shows fell 31 percent. The programme director's note recorded that the original pilots had proved the concept worked and had been treated as proving the rollout would, and that these were different claims requiring different evidence.
## What the second wave also revealed
The twelve-branch pilot produced one finding the original two could not have.

In the four branches with poor connectivity, the system worked acceptably only when advisers were permitted to complete triage offline and synchronise later — a capability the product did not have and which took four months to build. The original pilots had never needed it, so nobody had known it was missing.

The programme director noted that a pilot chosen for the absence of obstacles will never tell you what the obstacles require, and that the four months of development was the real cost of the original selection rather than the eighteen months of failed rollout.`,
    answer: {
      summary:
        'The pilot branches were selected on volunteering managers, recent refurbishment, and full adviser teams — all three of which correlate with success and none of which held across an estate where 190 branches had unusable peak connectivity. That tested the concept in conditions where it was already likely to work, not the rollout. Separately, both pilots had independently invented practices outside the process design — a morning huddle, phoning misclassified bookings — that nobody documented, because the rollout materials were written from the intended design rather than from what the branches actually did.',
      per_model: {
        sampling:
          'Conclusions hold only for the population the evidence was drawn from, and all three selection criteria were correlated with the outcome being measured. Rebuilding the pilot to span the estate\'s real range, with volunteering prohibited, is the direct correction — and it is what surfaced the connectivity and staffing constraints.',
        replication:
          'What was rolled out had to be a faithful copy of what worked, and the copy was made from the design document rather than from the working instance. Four load-bearing practices existed only as undocumented behaviour, so the package reproduced the system without reproducing the thing that made the system function.',
      },
      common_mistake:
        'Calling this a scale problem — what works at two branches does not work at 640 — is the obvious reading and misidentifies the mechanism. Nothing here broke because of size: the second wave worked at estate scale once the pilot spanned the real range and the practices were documented. Both failures were about fidelity, in selecting what to learn from and in copying what was learned.',
      transfer:
        'The same pair defeats clinical interventions validated at teaching hospitals, teaching methods piloted by enthusiastic volunteers, engineering practices that travel as documents rather than as habits, and any programme whose rollout materials were written before anyone watched the pilot. Ask whether the trial population resembles the target one, and whether you have copied the design or the working thing.',
    },
  },

  {
    code: 'MM-M-025',
    title: 'The Backup That Had Never Been Read',
    level: 'medium',
    domain: 'IT resilience',
    setting: 'Legal services firm · 2021',
    models: ['multiply_by_zero', 'falsification_confirmation_bias'],
    distractors: [
      'margin_of_safety',
      'denial',
      'interdependence',
      'irreducibility',
      'bottlenecks',
      'trust',
      'probabilistic_thinking',
      'hierarchical_organization',
    ],
    brief: `The firm lost eleven years of matter files in a ransomware incident and discovered that its backups had been failing silently since 2017.

## The arrangement
The firm had invested properly in resilience and could evidence it. Nightly incremental backups to a local appliance, weekly full backups replicated to a second site, 90-day retention, and a monitoring dashboard that reported backup job status each morning.

The dashboard had shown green every day for four years. The IT manager reviewed it daily, and the annual insurance questionnaire was answered accurately on the basis of it.

## What the dashboard was reporting
The backup jobs were completing. The dashboard reported job completion, which is what it was configured to report, and the jobs genuinely completed.

What had stopped working in 2017 was the document management system's export API, which returned an empty set for matters marked with a particular confidentiality flag — a flag that had been applied by default to all new matters after a policy change that year.

The backup job requested the data, received an empty set, wrote it faithfully, and reported success. Every night for four years it had backed up a shrinking proportion of the firm's actual files, with complete technical correctness.

The backup appliance's own capacity trend would have shown this — storage consumption had flattened in 2017 and then declined — and that metric existed on a second page of the dashboard nobody opened, because the first page was green.

## The two failures the incident review separated
**The whole arrangement rested on one link that annihilated the rest.** The firm had redundancy at every layer it had thought about: two sites, two appliances, incremental and full, 90-day retention.

Every one of those layers operated on whatever the export API handed over. Two copies of an empty set are two empty sets. Ninety days of retention on incomplete data is ninety days of incomplete data. The redundancy was real and multiplied a number that was, for the majority of matters, zero.

The review noted that the firm's resilience spending had gone almost entirely into duplicating the layers downstream of the only point that could not be duplicated.

**And the verification could only confirm.** The firm did test its backups. Twice a year, IT restored a sample file and confirmed it opened correctly.

The sample was chosen by the IT manager, who selected a matter he knew and could verify — invariably an older, well-established file. Those predated the 2017 flag change and restored perfectly every time.

The test asked whether the backup system can restore a file, and answered yes, correctly, for four years. It never asked what would be true if the backups were incomplete, which would have meant selecting files the tester did not choose — a random sample, or specifically the newest matters — and would have failed on the first attempt in 2017.

The review was blunt that the test had been designed to demonstrate the system worked rather than to find out whether it did, and that this distinction had cost the firm its practice.

## Afterwards
The firm rebuilt from paper archives, court filings, and client copies over fourteen months, and lost roughly a third of its matter history permanently. Two partners left. The professional indemnity position was contested for a year.

The replacement arrangement changed two things. Restoration tests use a randomly selected sample generated by someone other than the person performing the restore, weighted toward recent matters. And the monitoring alerts on the volume of data written rather than on job completion, on the reasoning that a job which completes having written nothing is the failure that matters.`,
    answer: {
      summary:
        'Every layer of redundancy — two sites, two appliances, incremental and full, 90-day retention — operated on whatever a single export API handed over, and after 2017 that API silently returned nothing for most matters. Two copies of an empty set are two empty sets, so all the duplication multiplied a number that was zero for the majority of files. And the twice-yearly restore test used a sample the tester chose himself, invariably an older matter predating the flag change, so it could only ever confirm — a random sample weighted to recent files would have failed on the first attempt.',
      per_model: {
        multiply_by_zero:
          'The export API was not one component among several but a condition on whether any of the downstream redundancy meant anything. The review\'s observation is exact: the firm had spent its resilience budget duplicating every layer below the single point that could not be duplicated, and the duplication was real and worth nothing.',
        falsification_confirmation_bias:
          'The verification asked whether the system can restore a file and got a correct yes for four years. It never asked what would be observed if the backups were incomplete, and the remedy is precisely that inversion — a random sample chosen by someone else, weighted toward recent matters, which would have failed immediately in 2017.',
      },
      common_mistake:
        'The natural single answer is insufficient redundancy, and the instinct is to add another copy or another site. The case forecloses that exactly: the firm had four layers of redundancy and every one of them was operating faithfully on nothing. More copies of an empty set changes nothing, which is what distinguishes a factor that annihilates from one that merely reduces.',
      transfer:
        'The same pair produces disaster recovery plans never exercised end to end, monitoring that alerts on job status rather than output, financial controls that all depend on one feed, and any verification designed by the person whose work it verifies. Ask what every safeguard passes through, and design the test to fail if the thing you fear is true.',
    },
  },
];
