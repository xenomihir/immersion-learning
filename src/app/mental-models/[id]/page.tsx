import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCase, getLatestResponse, getMentalModelMap, isMentalModelCase } from '@/lib/db';
import { levelMeta } from '@/lib/tracks';
import Markdown from '@/components/Markdown';
import MentalModelForm from '@/components/MentalModelForm';

export const revalidate = 0;

export default async function MentalModelCasePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const learningCase = getCase(id);

  if (!learningCase || !isMentalModelCase(learningCase)) return notFound();

  const models = getMentalModelMap();
  const level = levelMeta(learningCase.level);
  const previousAttempt = getLatestResponse(learningCase.id);

  /* The ten options are stored in a fixed order on the case, so the
     answer never drifts to a different position between visits. Only
     the name and category cross the wire — never which ones are right. */
  const options = learningCase.options.map(key => ({
    key,
    name: models[key]?.name ?? key,
    categoryLabel: models[key]?.categoryLabel ?? '',
    description: models[key]?.description?.slice(0, 220) ?? '',
  }));

  return (
    <div className="flex flex-col gap-stack-lg max-w-[760px] mx-auto w-full">
      <div className="flex items-center gap-2 font-ui-label-sm text-ui-label-sm text-on-surface-variant">
        <Link href="/mental-models" className="hover:text-primary transition-colors">Mental Models</Link>
        <span className="material-symbols-outlined text-[14px]">chevron_right</span>
        <span className="text-primary">{learningCase.title}</span>
      </div>

      <section className="flex flex-col gap-stack-md">
        <header className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-ui-label-sm text-ui-label-sm text-crimson-accent uppercase tracking-widest font-semibold">
              {learningCase.setting}
            </span>
            <span className={`difficulty-${learningCase.difficulty} px-2 py-0.5 rounded font-ui-label-sm text-ui-label-sm`}>
              {level.label}
            </span>
            <span className="px-2 py-0.5 bg-parchment-surface border border-cobalt-accent/30 text-cobalt-accent font-ui-label-sm text-ui-label-sm rounded flex items-center gap-1">
              <span className="material-symbols-outlined text-[12px]">work</span>
              {learningCase.domain}
            </span>
            <span className="px-2 py-0.5 bg-parchment-surface border border-subtle text-on-surface-variant font-ui-label-sm text-ui-label-sm rounded flex items-center gap-1">
              <span className="material-symbols-outlined text-[12px]">schedule</span>
              {learningCase.readMinutes} min read
            </span>
          </div>
          <h2 className="font-display-lg text-display-lg text-primary leading-tight">{learningCase.title}</h2>
        </header>

        <article className="bg-parchment-surface/50 border border-subtle rounded-xl p-6 md:p-8">
          <div className="flex items-center gap-2 mb-4 pb-3 border-b border-subtle">
            <span className="material-symbols-outlined text-secondary text-[20px]">menu_book</span>
            <p className="font-ui-label-sm text-ui-label-sm uppercase tracking-widest text-on-surface-variant">The Case</p>
          </div>
          <Markdown content={learningCase.brief} />
        </article>

        <div className="bg-slate-deep p-6 rounded-lg mt-2 text-on-primary">
          <div className="flex items-center gap-2 mb-2">
            <span className="material-symbols-outlined text-gold-accent text-[20px]">emoji_objects</span>
            <p className="font-ui-label-bold text-ui-label-bold">The Task</p>
          </div>
          <p className="font-body-md text-body-md text-inverse-on-surface leading-relaxed">
            Write your reading of what is actually driving this situation — the mechanism, not the label.
            Then pick the <strong className="text-on-primary">
              {level.models} model{level.models > 1 ? 's' : ''}
            </strong> from the ten below that genuinely explain it.
            Naming a model you cannot describe scores nothing; describing the dynamic well scores even if you
            reach for the wrong name.
          </p>
        </div>
      </section>

      {previousAttempt && (
        <div className="bg-green-50 border border-green-200 p-4 rounded-lg flex items-center gap-3">
          <span className="material-symbols-outlined text-green-600" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
          <div>
            <p className="font-ui-label-bold text-ui-label-bold text-green-800">
              You&apos;ve attempted this case — {Math.round((previousAttempt.model_accuracy ?? 0) * 100)}% on model selection.
            </p>
            <p className="font-ui-label-md text-ui-label-md text-green-700">
              Answer again to improve it, or{' '}
              <Link href={`/mental-models/${learningCase.id}/debrief`} className="underline font-bold">
                review your previous debrief
              </Link>.
            </p>
          </div>
        </div>
      )}

      <section className="flex flex-col gap-stack-lg bg-surface p-6 border border-subtle rounded-lg">
        <MentalModelForm
          caseId={learningCase.id}
          options={options}
          expectedCount={learningCase.models.length}
        />
      </section>
    </div>
  );
}
