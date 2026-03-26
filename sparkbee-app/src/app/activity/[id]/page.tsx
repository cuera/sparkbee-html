'use client';

import React, { use } from 'react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import Footer from '@/components/layout/Footer';
import Badge from '@/components/shared/Badge';
import Section from '@/components/shared/Section';
import InputField from '@/components/shared/InputField';
import CodeBlock from '@/components/worksheet/CodeBlock';
import { useApp } from '@/context/AppContext';
import { ACTIVITIES } from '@/data/activities';

export default function ActivityPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { isTeacher, getFormData, setFormField, selfAssessments, setSelfAssessment } = useApp();
  const a = ACTIVITIES.find(act => act.id === Number(id));

  if (!a) {
    return (
      <>
        <Navbar />
        <div className="flex items-center justify-center h-[60vh]">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-navy mb-2">Activity not found</h1>
            <Link href="/" className="text-amber hover:underline">← Back to Dashboard</Link>
          </div>
        </div>
      </>
    );
  }

  const formData = getFormData(a.id);
  const assessments = selfAssessments[a.id] || {};
  const field = (key: string) => ({
    value: formData[key] || '',
    onChange: (val: string) => setFormField(a.id, key, val),
  });
  const badgeColors: Array<'blue' | 'green' | 'amber' | 'purple' | 'red'> = ['blue', 'green', 'amber', 'purple', 'red'];
  const assessLabels = ['✅', '🔄', '🆘'];
  const assessColors = ['bg-emerald-500', 'bg-amber-500', 'bg-red-500'];

  return (
    <>
      <Navbar />
      <Sidebar />
      <main className="ml-[220px] max-w-[800px] mx-auto px-6 py-8">
        {/* Back link */}
        <Link href="/" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-800 mb-4 no-print">
          ← Back to Dashboard
        </Link>

        {/* Hero Header */}
        <div className="rounded-xl p-5 mb-6 text-white" style={{ background: 'linear-gradient(135deg, #1B2A4A 0%, #2a3f6a 100%)' }}>
          <div className="flex items-center justify-between mb-2">
            <Badge color="amber">Activity {a.id}</Badge>
            <div className="flex gap-2">
              <Badge color="blue">{a.grade}</Badge>
              <Badge color="green">{a.duration}</Badge>
              <Badge color="purple">{a.level}</Badge>
            </div>
          </div>
          <h1 className="text-2xl font-bold mb-1">{a.name}</h1>
          <p className="text-sm opacity-80">{a.concept}</p>
          <div className="flex gap-2 mt-3 flex-wrap">
            <Badge color="blue">{a.ib.split('—')[0].trim()}</Badge>
            <Badge color="green">{a.ngss.split('—')[0].trim()}</Badge>
            <Badge color="amber">{a.nep.split('—')[0].trim()}</Badge>
          </div>
        </div>

        {/* Teacher banner */}
        {isTeacher && (
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-3 mb-4 text-sm text-purple-800">
            👩‍🏫 Teacher Edition — expected answers and rubric are shown in purple sections below.
          </div>
        )}

        {/* Student Info */}
        <Section icon="📋" title="Student Information" id="student-info">
          <div className="grid grid-cols-2 gap-3">
            <InputField label="Student Name" {...field('name')} />
            <InputField label="School" {...field('school')} />
            <InputField label="Class / Grade" {...field('class')} />
            <InputField label="Date" {...field('date')} />
            <InputField label="Teacher" {...field('teacher')} />
            <InputField label="Section" {...field('section')} />
          </div>
        </Section>

        {/* Learning Outcomes */}
        <Section icon="🎯" title="Learning Outcomes" id="outcomes">
          <div className="space-y-2">
            {a.outcomes.map((o, i) => (
              <div key={i} className="flex gap-3 p-2.5 rounded-lg bg-gray-50">
                <Badge color={badgeColors[i % 3]}>{o.fw}</Badge>
                <p className="text-sm flex-1">{o.text}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* Real World Context */}
        <Section icon="🌍" title="Real World Context — Why Does This Matter?" id="context">
          <div className="p-3 rounded-lg text-sm leading-relaxed bg-amber-light">{a.context}</div>
        </Section>

        {/* Vocabulary */}
        <Section icon="📖" title="Vocabulary — Key Terms" id="vocabulary">
          <div className="grid gap-2">
            {a.vocabulary.map((v, i) => (
              <div key={i} className="flex gap-3 p-2.5 rounded bg-gray-50">
                <span className="font-semibold text-sm min-w-[140px] text-navy">{v.term}</span>
                <span className="text-sm text-gray-600">{v.def}</span>
              </div>
            ))}
          </div>
        </Section>

        {/* Components */}
        <Section icon="🔧" title="Components Required" id="components">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-white text-left bg-navy">
                <th className="p-2 rounded-tl-lg">#</th>
                <th className="p-2">Component</th>
                <th className="p-2">Specification</th>
                <th className="p-2 rounded-tr-lg">Qty</th>
              </tr>
            </thead>
            <tbody>
              {a.components.map((c, i) => (
                <tr key={i} className={i % 2 ? 'bg-gray-50' : ''}>
                  <td className="p-2 font-medium">{i + 1}</td>
                  <td className="p-2 font-medium">{c.name}</td>
                  <td className="p-2 text-gray-600">{c.spec}</td>
                  <td className="p-2 text-center">{c.qty}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Section>

        {/* Pre-Activity Inquiry */}
        <Section icon="🤔" title="Pre-Activity Inquiry" id="pre-inquiry">
          <p className="text-xs text-gray-500 mb-3 italic">Answer these questions BEFORE you start. There are no wrong answers!</p>
          {a.preInquiry.map((q, i) => (
            <div key={i} className="mb-3">
              <p className="text-sm font-medium mb-1">Q{i + 1}. {q}</p>
              <InputField multiline {...field(`pre-inquiry-${i}`)} />
            </div>
          ))}
          <div className="mt-4 p-3 rounded-lg border-2 border-dashed border-amber">
            <p className="text-xs font-semibold mb-1 text-navy">My Hypothesis (IB Inquiry Format):</p>
            <p className="text-xs text-gray-500 mb-2 italic">&quot;If I change [X], then [Y] will happen, because [reason].&quot;</p>
            <p className="text-sm mb-1">{a.hypothesisPrompt}</p>
            <InputField multiline {...field('hypothesis')} />
          </div>
        </Section>

        {/* Circuit Diagram */}
        <Section icon="⚡" title="Circuit Diagram & Pin Mapping" id="circuit">
          <table className="w-full text-sm mb-4">
            <thead>
              <tr className="text-white bg-navy">
                <th className="p-2 rounded-tl-lg text-left">Arduino Pin</th>
                <th className="p-2 rounded-tr-lg text-left">Connected To</th>
              </tr>
            </thead>
            <tbody>
              {a.pinMapping.map((p, i) => (
                <tr key={i} className={i % 2 ? 'bg-gray-50' : ''}>
                  <td className="p-2 font-mono font-bold">{p.pin}</td>
                  <td className="p-2">{p.connect}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
            <p className="text-gray-400 text-sm">[ Circuit Diagram — Insert image or draw below ]</p>
            <div className="mt-4 border border-gray-200 rounded-lg p-6 bg-gray-50 min-h-[120px]">
              <p className="text-xs text-gray-400">Space for student circuit drawing</p>
            </div>
          </div>
        </Section>

        {/* Procedure */}
        <Section icon="🛠️" title="Step-by-Step Procedure" id="procedure">
          <div className="bg-red-50 border border-red-200 rounded-lg p-2 mb-3 text-xs text-red-700 font-medium">
            ⚠️ Safety First! Always check with your teacher before powering the board. Never short 5V and GND directly.
          </div>
          <div className="space-y-2">
            {a.procedure.map((s, i) => (
              <div key={i} className="flex gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold bg-navy">
                  {i + 1}
                </div>
                <div>
                  <p className="font-semibold text-sm">{s.step}</p>
                  <p className="text-sm text-gray-600">{s.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Code Block */}
        <Section icon="💻" title="Code Block" id="code">
          <CodeBlock code={a.code} />
        </Section>

        {/* Observation Sheet */}
        <Section icon="🔬" title="Observation Sheet — Record Your Data" id="observation">
          <p className="text-xs text-gray-500 mb-3 italic">NGSS Science Practice 3: Record ALL observations — even unexpected ones are valuable data!</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr>
                  {a.observationTable.headers.map((h, i) => (
                    <th key={i} className="p-2 text-left text-white text-xs bg-navy">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {a.observationTable.rows.map((row, ri) => (
                  <tr key={ri} className={ri % 2 ? 'bg-gray-50' : ''}>
                    {row.map((cell, ci) => (
                      <td key={ci} className="p-1 border border-gray-200">
                        {cell ? (
                          <span className="text-sm px-1">{cell}</span>
                        ) : (
                          <input
                            type="text"
                            className="w-full border-none bg-transparent text-sm p-1 focus:outline-none focus:bg-amber-50"
                            placeholder="—"
                            value={formData[`obs-${ri}-${ci}`] || ''}
                            onChange={e => setFormField(a.id, `obs-${ri}-${ci}`, e.target.value)}
                          />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 p-3 rounded-lg bg-amber-light">
            <p className="text-sm font-semibold mb-2">Extension Challenge: Modify the code and record changes</p>
            <div className="grid grid-cols-3 gap-2 text-sm">
              <div><p className="text-xs text-gray-500">Variable</p><p className="font-medium">{a.modChallenge.variable}</p></div>
              <div><p className="text-xs text-gray-500">Before</p><p>{a.modChallenge.before}</p></div>
              <div><p className="text-xs text-gray-500">After</p><InputField {...field('mod-after')} /></div>
            </div>
          </div>
        </Section>

        {/* Analysis */}
        <Section icon="🧠" title="Analysis — Think Deeper" id="analysis">
          <p className="text-xs text-gray-500 mb-3 italic">IB Criterion B: Answer in complete sentences. Use evidence from your observations.</p>
          {a.analysisQs.map((q, i) => (
            <div key={i} className="mb-4">
              <div className="flex items-center gap-2 mb-1">
                <Badge color={badgeColors[i % 5]}>{q.label}</Badge>
              </div>
              <p className="text-sm font-medium mb-1">Q{i + 1}. {q.q}</p>
              <InputField multiline {...field(`analysis-${i}`)} />
              {isTeacher && a.teacherAnswers[`q${i + 1}`] && (
                <div className="mt-1 p-2.5 rounded bg-teacher-bg border-l-4 border-teacher-purple text-xs text-purple-800">
                  <span className="font-bold">Expected: </span>{a.teacherAnswers[`q${i + 1}`]}
                </div>
              )}
            </div>
          ))}
        </Section>

        {/* Conclusion */}
        <Section icon="✅" title="Conclusion & Reflection" id="conclusion">
          <div className="p-3 rounded-lg bg-gray-50 mb-3">
            <p className="text-sm italic">{a.conclusionTemplate}</p>
          </div>
          <p className="text-sm font-medium mb-2">Real World Connection: How could this system be improved?</p>
          <InputField multiline {...field('conclusion')} />
        </Section>

        {/* Self-Assessment */}
        <Section icon="📊" title="Self-Assessment" id="self-assessment">
          <div className="space-y-1">
            {a.selfAssessment.map((s, i) => (
              <div key={i} className="flex items-center gap-3 p-2 rounded hover:bg-gray-50">
                <span className="text-sm flex-1">{s}</span>
                <div className="flex gap-1">
                  {assessLabels.map((label, j) => (
                    <button
                      key={j}
                      onClick={() => setSelfAssessment(a.id, i, assessments[i] === j ? -1 : j)}
                      className={`w-9 h-9 rounded-lg border flex items-center justify-center text-sm transition-all duration-150
                        ${assessments[i] === j
                          ? `${assessColors[j]} text-white border-transparent shadow-sm`
                          : 'border-gray-200 hover:bg-gray-100'}`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Extensions */}
        <Section icon="🚀" title="Extension Challenges" id="extensions">
          {a.extensions.map((e, i) => (
            <div key={i} className="flex gap-3 p-2 rounded-lg hover:bg-gray-50">
              <span className="text-lg">{e.level}</span>
              <p className="text-sm">{e.text}</p>
            </div>
          ))}
        </Section>

        {/* Teacher-Only Sections */}
        {isTeacher && (
          <>
            <Section icon="📊" title="Teacher Rubric — Assessment Guide" className="border-2 border-purple-300 rounded-xl p-4 bg-purple-50">
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="bg-purple-800 text-white">
                      <th className="p-2 text-left">Criterion</th>
                      <th className="p-2">Emerging (1–2)</th>
                      <th className="p-2">Developing (3–4)</th>
                      <th className="p-2">Proficient (5–6)</th>
                      <th className="p-2">Advanced (7–8)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {a.rubric.map((r, i) => (
                      <tr key={i} className={i % 2 ? 'bg-purple-100/50' : ''}>
                        <td className="p-2 font-bold">{r.criterion}</td>
                        <td className="p-2">{r.e}</td>
                        <td className="p-2">{r.d}</td>
                        <td className="p-2">{r.p}</td>
                        <td className="p-2">{r.a}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Section>
            <Section icon="📝" title="Teacher Notes — Troubleshooting" className="border-2 border-purple-300 rounded-xl p-4 bg-purple-50">
              <p className="text-sm whitespace-pre-line">{a.teacherNotes}</p>
            </Section>
          </>
        )}

        <Footer />
      </main>
    </>
  );
}
