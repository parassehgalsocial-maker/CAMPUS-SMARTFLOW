import React, { useState } from 'react';
import { BookOpen, CheckCircle2, GraduationCap, Users } from 'lucide-react';
import {
  AI_EVALUATION_QUESTIONS,
  APPROACH_B_PSEUDOCODE,
  APPROACH_COMPARISON,
  CONVERGENCE_DIVERGENCE,
  INDIVIDUAL_REFLECTIONS,
  KNOWN_LIMITATIONS,
  KNOWN_UNKNOWN_MATRIX,
  OBSERVATION_ENTRIES,
  PRESENTATION_PLAN,
  PRIORITY_UNKNOWNS,
  PROBLEM_FIVE_ELEMENTS,
  PROJECT_METADATA,
  REFINED_APPROACH_A_PSEUDOCODE,
  SUBPROBLEMS,
} from '../../data/handbookData';
import { PDF_TEST_CASES } from '../../algorithms/smartflow';

export const DocumentationModule: React.FC = () => {
  const [memberFilter, setMemberFilter] = useState<string>('ALL');

  const filteredObservations =
    memberFilter === 'ALL'
      ? OBSERVATION_ENTRIES
      : OBSERVATION_ENTRIES.filter((o) => o.member === memberFilter);

  return (
    <div className="space-y-6">
      {/* Academic Banner */}
      <div className="rounded-2xl bg-gradient-to-br from-navy-900 via-navy-800 to-teal-900 p-6 text-white shadow-card">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-teal-300">
          <GraduationCap className="h-4 w-4" />
          <span>{PROJECT_METADATA.institution}</span>
        </div>
        <h3 className="mt-2 text-xl font-extrabold">{PROJECT_METADATA.course}</h3>
        <p className="mt-1 text-sm text-slate-300">{PROJECT_METADATA.program}</p>
        <p className="mt-3 rounded-xl bg-white/10 px-4 py-2.5 text-xs text-slate-100">
          <strong>Observation Site:</strong> {PROJECT_METADATA.observationSite}
        </p>

        {/* Project Team */}
        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
          {PROJECT_METADATA.team.map((m, idx) => (
            <div key={m.name} className="rounded-xl border border-white/15 bg-navy-950/50 p-3.5">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-teal-500 text-xs font-bold text-navy-950">
                  {idx + 1}
                </span>
                <p className="text-sm font-bold text-white">{m.name}</p>
              </div>
              <p className="mt-1 text-[11px] font-medium text-teal-300">{m.roll}</p>
              <p className="mt-0.5 text-[11px] text-slate-300">{m.focus}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Problem Statement & Boundary */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card dark:border-navy-800 dark:bg-navy-900/90">
        <h4 className="flex items-center gap-2 text-base font-bold text-navy-900 dark:text-white">
          <BookOpen className="h-4 w-4 text-teal-600" />
          Section V.2 — Joint Problem Statement & Boundary
        </h4>
        <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-900 dark:bg-amber-950/30">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
              Final Agreed Problem Statement
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
              {PROJECT_METADATA.finalProblemStatement}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-navy-700 dark:bg-navy-800/70">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              Boundary Statement (Exclusions)
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {PROJECT_METADATA.boundaryStatement}
            </p>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 font-bold uppercase text-slate-600 dark:border-navy-700 dark:bg-navy-800 dark:text-slate-300">
                <th className="px-3 py-2.5">Element</th>
                <th className="px-3 py-2.5">Our Answer (Specific)</th>
                <th className="px-3 py-2.5">Present?</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-800">
              {PROBLEM_FIVE_ELEMENTS.map((el) => (
                <tr key={el.element}>
                  <td className="px-3 py-2.5 font-semibold text-navy-900 dark:text-white">{el.element}</td>
                  <td className="px-3 py-2.5 text-slate-700 dark:text-slate-300">{el.answer}</td>
                  <td className="px-3 py-2.5 font-bold text-emerald-600 dark:text-emerald-400">{el.present}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Section V.1 Observation Findings + Convergence/Divergence */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card dark:border-navy-800 dark:bg-navy-900/90">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h4 className="flex items-center gap-2 text-base font-bold text-navy-900 dark:text-white">
            <Users className="h-4 w-4 text-teal-600" />
            Section V.1 — Team Observation Findings (15 Field Entries)
          </h4>
          <select
            aria-label="Filter observations by team member"
            value={memberFilter}
            onChange={(e) => setMemberFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-navy-900 dark:border-navy-700 dark:bg-navy-800 dark:text-white"
          >
            <option value="ALL">All Team Members (15)</option>
            <option value="Paras">Paras — Lift Lobby (5)</option>
            <option value="P. Goutham Kumar Reddy">P. Goutham Kumar Reddy — Main Gate (5)</option>
            <option value="P. Yashwanth">P. Yashwanth — Shuttle Stop (5)</option>
          </select>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 font-bold uppercase text-slate-600 dark:border-navy-700 dark:bg-navy-800 dark:text-slate-300">
                <th className="px-3 py-2.5">Member</th>
                <th className="px-3 py-2.5">What Was Observed</th>
                <th className="px-3 py-2.5">Where & When</th>
                <th className="px-3 py-2.5">Who Affected</th>
                <th className="px-3 py-2.5">Why Noticed</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-800">
              {filteredObservations.map((obs) => (
                <tr key={obs.id}>
                  <td className="px-3 py-2.5 font-semibold text-navy-900 dark:text-white">
                    {obs.member}
                    <span className="block text-[10px] font-normal text-teal-600 dark:text-teal-300">
                      {obs.location} #{obs.entryNo}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-slate-700 dark:text-slate-300">{obs.whatObserved}</td>
                  <td className="px-3 py-2.5 text-slate-600 dark:text-slate-400">{obs.whereAndWhen}</td>
                  <td className="px-3 py-2.5 text-slate-600 dark:text-slate-400">{obs.whoAffected}</td>
                  <td className="px-3 py-2.5 font-medium text-navy-800 dark:text-slate-200">{obs.whyNoticed}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Convergence and Divergence Analysis */}
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl bg-slate-50 p-4 dark:bg-navy-800/70">
            <p className="text-xs font-bold uppercase text-teal-700 dark:text-teal-300">Convergences</p>
            <p className="mt-1.5 text-xs text-slate-700 dark:text-slate-300">{CONVERGENCE_DIVERGENCE.convergences}</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-4 dark:bg-navy-800/70">
            <p className="text-xs font-bold uppercase text-teal-700 dark:text-teal-300">Divergences</p>
            <p className="mt-1.5 text-xs text-slate-700 dark:text-slate-300">{CONVERGENCE_DIVERGENCE.divergences}</p>
          </div>
          <div className="rounded-xl bg-amber-50 p-4 dark:bg-amber-950/30">
            <p className="text-xs font-bold uppercase text-amber-800 dark:text-amber-300">Most Important Observation</p>
            <p className="mt-1.5 text-xs text-slate-800 dark:text-slate-200">{CONVERGENCE_DIVERGENCE.keyInsight}</p>
          </div>
        </div>
      </div>

      {/* Known-Unknown Matrix & Selected Sub-problem */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card dark:border-navy-800 dark:bg-navy-900/90">
          <h4 className="text-base font-bold text-navy-900 dark:text-white">
            Section V.3 — Known-Unknown Matrix
          </h4>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 font-bold uppercase text-slate-600 dark:border-navy-700 dark:bg-navy-800 dark:text-slate-300">
                  <th className="px-3 py-2">Category</th>
                  <th className="px-3 py-2">Unknown</th>
                  <th className="px-3 py-2">Priority</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-navy-800">
                {KNOWN_UNKNOWN_MATRIX.map((u) => (
                  <tr key={`${u.category}-${u.no}`}>
                    <td className="px-3 py-2 font-semibold text-navy-900 dark:text-white">{u.category}</td>
                    <td className="px-3 py-2 text-slate-700 dark:text-slate-300">{u.unknown}</td>
                    <td className="px-3 py-2">
                      <span
                        className={`rounded px-2 py-0.5 text-[10px] font-bold ${
                          u.priority === 'High'
                            ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                            : u.priority === 'Med'
                              ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                              : 'bg-slate-100 text-slate-600 dark:bg-navy-800 dark:text-slate-300'
                        }`}
                      >
                        {u.priority}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 rounded-xl bg-teal-50 p-3 text-xs text-teal-900 dark:bg-teal-950/40 dark:text-teal-200">
            <strong>Priority Unknowns:</strong> {PRIORITY_UNKNOWNS}
          </p>
        </div>

        <div className="space-y-6">
          {/* Selected Sub-problem */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card dark:border-navy-800 dark:bg-navy-900/90">
            <h4 className="text-base font-bold text-navy-900 dark:text-white">
              Section V.4 — Sub-problem Identification
            </h4>
            <div className="mt-3 space-y-2.5">
              {SUBPROBLEMS.map((sp) => (
                <div
                  key={sp.id}
                  className={`rounded-xl border p-3 text-xs ${
                    sp.selected
                      ? 'border-teal-400 bg-teal-50/70 dark:border-teal-700 dark:bg-teal-950/40'
                      : 'border-slate-200 bg-slate-50/60 dark:border-navy-700 dark:bg-navy-800/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-bold text-navy-900 dark:text-white">
                      {sp.id}: {sp.description}
                    </span>
                    {sp.selected && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-teal-600 px-2 py-0.5 text-[10px] font-bold text-white">
                        <CheckCircle2 className="h-3 w-3" /> SELECTED
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-slate-600 dark:text-slate-300">{sp.rationale}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Known Limitations */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card dark:border-navy-800 dark:bg-navy-900/90">
            <h4 className="text-base font-bold text-navy-900 dark:text-white">
              SDD Section 7 — Known Limitations
            </h4>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-xs text-slate-700 dark:text-slate-300">
              {KNOWN_LIMITATIONS.map((lim) => (
                <li key={lim}>{lim}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      {/* Algorithm Design, AI Evaluation, Refinement, Test Cases Summary */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card dark:border-navy-800 dark:bg-navy-900/90">
        <h4 className="text-base font-bold text-navy-900 dark:text-white">
          Solution Design Summary (Approaches A & B, AI Evaluation, Test Cases)
        </h4>
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div>
            <p className="mb-2 text-xs font-bold uppercase text-teal-700 dark:text-teal-300">
              Refined Approach A Pseudocode (SDD Section 5)
            </p>
            <pre className="overflow-x-auto rounded-xl bg-navy-950 p-4 font-mono text-[11px] text-teal-200">
              {REFINED_APPROACH_A_PSEUDOCODE}
            </pre>
          </div>
          <div>
            <p className="mb-2 text-xs font-bold uppercase text-slate-600 dark:text-slate-400">
              Rejected Approach B Pseudocode (Section V.4)
            </p>
            <pre className="overflow-x-auto rounded-xl bg-navy-950 p-4 font-mono text-[11px] text-slate-300">
              {APPROACH_B_PSEUDOCODE}
            </pre>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <p className="mb-2 text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
              Approach A vs B Matrix
            </p>
            <div className="space-y-1.5 text-xs">
              {APPROACH_COMPARISON.map((c) => (
                <div key={c.dimension} className="rounded-lg bg-slate-50 p-2.5 dark:bg-navy-800/60">
                  <strong>{c.dimension}:</strong> A = {c.approachA} | B = {c.approachB} ({c.recommended})
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
              AI Evaluation & Test Cases Reference
            </p>
            <div className="space-y-1.5 text-xs">
              {AI_EVALUATION_QUESTIONS.map((q) => (
                <div key={q.q} className="rounded-lg bg-slate-50 p-2.5 dark:bg-navy-800/60">
                  <strong>{q.q}</strong> {q.finding} (Disc: {q.discrepancy}, Impact: {q.impact})
                </div>
              ))}
              {PDF_TEST_CASES.map((tc) => (
                <div key={tc.id} className="rounded-lg bg-teal-50/70 p-2.5 font-mono text-[11px] dark:bg-teal-950/30">
                  {tc.name}: arr={tc.input.arrival_rate}, cap={tc.input.capacity}, q={tc.input.current_queue} →{' '}
                  {tc.expected.status} (q={tc.expected.predicted_queue}, wait={tc.expected.estimated_wait.toFixed(1)})
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Presentation Plan & Individual Reflections */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card dark:border-navy-800 dark:bg-navy-900/90">
          <h4 className="text-base font-bold text-navy-900 dark:text-white">
            Section V.8 — Presentation Plan
          </h4>
          <div className="mt-3 space-y-2">
            {PRESENTATION_PLAN.map((p) => (
              <div
                key={p.phase}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 p-3 text-xs dark:bg-navy-800/70"
              >
                <div>
                  <p className="font-bold text-navy-900 dark:text-white">{p.phase}</p>
                  <p className="text-slate-600 dark:text-slate-300">{p.content}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-teal-700 dark:text-teal-300">{p.presenter}</p>
                  <p className="text-[11px] text-slate-500">{p.duration}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card dark:border-navy-800 dark:bg-navy-900/90">
          <h4 className="text-base font-bold text-navy-900 dark:text-white">
            Section V.9 — Individual Team Reflections
          </h4>
          <div className="mt-3 space-y-3">
            {INDIVIDUAL_REFLECTIONS.map((ref) => (
              <div key={ref.member} className="rounded-xl border border-slate-200 p-3.5 text-xs dark:border-navy-700">
                <p className="font-bold text-teal-700 dark:text-teal-300">{ref.member}</p>
                <p className="mt-1 text-slate-700 dark:text-slate-300">
                  <strong>Shift:</strong> {ref.q1}
                </p>
                <p className="mt-1 text-slate-700 dark:text-slate-300">
                  <strong>Takeaway:</strong> {ref.q4}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
