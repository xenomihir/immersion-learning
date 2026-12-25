import { NextResponse } from 'next/server';
import { getCase, getLatestResponse, getMentalModelMap, isMentalModelCase, LOCAL_USER_ID } from '@/lib/db';
import { scoreModelSelection, selectionVerdict } from '@/lib/mm-score';

/* Re-hydrates a past attempt so a debrief stays readable after the
   sessionStorage handoff is gone (new tab, refresh, revisit weeks later). */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const caseId = searchParams.get('caseId') ?? searchParams.get('scenarioId');
  const userId = searchParams.get('userId') || LOCAL_USER_ID;

  if (!caseId) {
    return NextResponse.json({ error: 'caseId required' }, { status: 400 });
  }

  const record = getLatestResponse(caseId, userId);
  if (!record) {
    return NextResponse.json({ error: 'No response found' }, { status: 404 });
  }

  const learningCase = getCase(caseId);
  if (!learningCase) {
    return NextResponse.json({ error: 'Case not found' }, { status: 404 });
  }

  if (isMentalModelCase(learningCase)) {
    const models = getMentalModelMap();
    const selection = scoreModelSelection(record.models_selected ?? [], learningCase.models);
    return NextResponse.json({
      debrief: {
        track: 'mental-models',
        title: learningCase.title,
        answerKey: {
          summary: learningCase.answer.summary,
          per_model: learningCase.answer.per_model.map(m => ({
            ...m,
            name: models[m.key]?.name ?? m.key,
            categoryLabel: models[m.key]?.categoryLabel ?? '',
            source: models[m.key]?.source ?? null,
          })),
          common_mistake: learningCase.answer.common_mistake,
          transfer: learningCase.answer.transfer,
        },
        selection: {
          ...selection,
          verdict: selectionVerdict(selection),
          names: Object.fromEntries(
            [...selection.correct, ...selection.selected].map(k => [k, models[k]?.name ?? k]),
          ),
        },
        scores: {
          reasoningScore: record.reasoning_score,
          feedback: record.ai_feedback || 'AI feedback was not available for this session.',
        },
        rationale: record.rationale,
      },
    });
  }

  return NextResponse.json({
    debrief: {
      track: 'case-studies',
      title: learningCase.title,
      answerKey: {
        causal_chain: learningCase.answer_causal_chain,
        dominant_forces: learningCase.answer_dominant_forces,
        common_mistake: learningCase.answer_common_mistake,
        nonobvious_force: learningCase.answer_nonobvious_force,
        probability_note: learningCase.answer_probability_note,
      },
      scores: {
        brierScore: record.brier_score,
        reasoningScore: record.reasoning_score,
        feedback: record.ai_feedback || 'AI feedback was not available for this session.',
      },
    },
  });
}
