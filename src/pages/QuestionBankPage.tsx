import React, { useMemo, useState } from 'react';
import { AppShell } from '../components/AppShell';
import { AnimatedModal, StaggerContainer, StaggerItem } from '../components/MotionPrimitives';
import { useConsole } from '../context/ConsoleContext';
import type { QuestionDifficulty } from '../types';

export function QuestionBankPage() {
  const { questionSets, addQuestionSet, addQuestionToSet, deleteQuestionFromSet } = useConsole();

  const [selectedSetId, setSelectedSetId] = useState(questionSets[0]?.id ?? '');
  const [search, setSearch] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<'All' | QuestionDifficulty>('All');

  const [newSetOpen, setNewSetOpen] = useState(false);
  const [setTitle, setSetTitle] = useState('');
  const [setSubject, setSetSubject] = useState('Accountancy');
  const [setClass, setSetClass] = useState('Class 12');
  const [setTopic, setSetTopic] = useState('');

  const [newQOpen, setNewQOpen] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [optA, setOptA] = useState('');
  const [optB, setOptB] = useState('');
  const [optC, setOptC] = useState('');
  const [optD, setOptD] = useState('');
  const [correctIndex, setCorrectIndex] = useState<0 | 1 | 2 | 3>(0);
  const [difficulty, setDifficulty] = useState<QuestionDifficulty>('Medium');
  const [explanation, setExplanation] = useState('');

  const activeSet = questionSets.find((s) => s.id === selectedSetId) ?? questionSets[0];

  const filteredQuestions = useMemo(() => {
    if (!activeSet) return [];
    const q = search.trim().toLowerCase();
    return activeSet.questions
      .filter((item) => (difficultyFilter === 'All' ? true : item.difficulty === difficultyFilter))
      .filter((item) => (!q ? true : item.prompt.toLowerCase().includes(q)));
  }, [activeSet, search, difficultyFilter]);

  function handleCreateSet(e: React.FormEvent) {
    e.preventDefault();
    if (!setTitle.trim() || !setTopic.trim()) return;
    addQuestionSet({
      title: setTitle.trim(),
      subject: setSubject,
      classLevel: setClass,
      topic: setTopic.trim(),
    });
    setSetTitle('');
    setSetTopic('');
    setNewSetOpen(false);
  }

  function handleCreateQuestion(e: React.FormEvent) {
    e.preventDefault();
    if (!activeSet || !prompt.trim() || !optA.trim() || !optB.trim() || !optC.trim() || !optD.trim()) return;
    addQuestionToSet(activeSet.id, {
      prompt: prompt.trim(),
      options: [optA.trim(), optB.trim(), optC.trim(), optD.trim()],
      correctIndex,
      difficulty,
      explanation: explanation.trim() || 'Reviewed by Commerce faculty.',
    });
    setPrompt('');
    setOptA('');
    setOptB('');
    setOptC('');
    setOptD('');
    setCorrectIndex(0);
    setExplanation('');
    setNewQOpen(false);
  }

  return (
    <AppShell breadcrumbCurrent="Question Bank">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Question Bank &amp; Sets
          </h1>
          <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
            Author, organize, and preview Class 11 &amp; 12 Commerce MCQ sets for Battle Room contests.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setNewSetOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant text-label-lg"
          >
            <span className="material-symbols-outlined text-[18px]">create_new_folder</span>
            New Question Set
          </button>
          <button
            type="button"
            onClick={() => setNewQOpen(true)}
            disabled={!activeSet}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-label-lg disabled:opacity-50"
          >
            <span className="material-symbols-outlined text-[18px]">add_circle</span>
            Add Question
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        {/* Left: Question Sets List */}
        <section className="lg:col-span-4 flex flex-col gap-3">
          <h2 className="font-headline text-headline-sm">Question Sets ({questionSets.length})</h2>
          <StaggerContainer className="flex flex-col gap-3">
            {questionSets.map((qs) => {
              const selected = qs.id === activeSet?.id;
              return (
                <StaggerItem key={qs.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedSetId(qs.id)}
                    className={`w-full text-left p-4 rounded-lg border transition-all duration-150 ${
                      selected
                        ? 'border-2 border-light-primary dark:border-dark-primary bg-light-primary/10 dark:bg-dark-primary/10'
                        : 'border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container hover:border-light-primary/40 dark:hover:border-dark-primary/40'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-title-md text-light-on-surface dark:text-dark-on-surface leading-snug">
                        {qs.title}
                      </p>
                      <span className="px-2 py-0.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-label-sm tabular-nums shrink-0">
                        {qs.questions.length} Qs
                      </span>
                    </div>
                    <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
                      {qs.subject} • {qs.classLevel} • {qs.topic}
                    </p>
                  </button>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </section>

        {/* Right: Active Question Set Inspector */}
        <section className="lg:col-span-8 flex flex-col gap-4">
          <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
                search
              </span>
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search questions in this set..."
                className="w-full pl-9 pr-3 py-2 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant text-body-sm"
              />
            </div>
            <select
              aria-label="Filter by Difficulty"
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value as 'All' | QuestionDifficulty)}
              className="px-3 py-2 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant text-body-sm"
            >
              <option value="All">All Difficulties</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>

          {filteredQuestions.length === 0 ? (
            <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-10 text-center text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              No questions in this set yet. Click <strong>Add Question</strong> to author your first MCQ.
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {filteredQuestions.map((q, index) => (
                <article
                  key={q.id}
                  className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-5 flex flex-col gap-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <span className="font-mono text-label-md px-2 py-0.5 rounded bg-light-primary/12 dark:bg-dark-primary/15 text-light-primary dark:text-dark-primary shrink-0">
                        Q{index + 1}
                      </span>
                      <p className="text-body-md font-medium text-light-on-surface dark:text-dark-on-surface">
                        {q.prompt}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className={`px-2 py-0.5 rounded-full text-label-sm ${
                          q.difficulty === 'Easy'
                            ? 'bg-success/15 text-success'
                            : q.difficulty === 'Medium'
                              ? 'bg-warning/15 text-warning'
                              : 'bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container'
                        }`}
                      >
                        {q.difficulty}
                      </span>
                      <button
                        type="button"
                        onClick={() => activeSet && deleteQuestionFromSet(activeSet.id, q.id)}
                        aria-label="Delete question"
                        className="p-1 rounded text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-error dark:hover:text-dark-error"
                      >
                        <span className="material-symbols-outlined text-[18px]">delete</span>
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, optIdx) => {
                      const isCorrect = optIdx === q.correctIndex;
                      const letter = ['A', 'B', 'C', 'D'][optIdx];
                      return (
                        <div
                          key={letter}
                          className={`px-3 py-2 rounded-md border text-body-sm flex items-center gap-2 ${
                            isCorrect
                              ? 'bg-success/12 border-success/40 text-success font-medium'
                              : 'bg-light-surface-container-low dark:bg-dark-surface-container-high border-light-outline-variant dark:border-dark-outline-variant'
                          }`}
                        >
                          <span className="font-mono text-label-sm">{letter}.</span>
                          <span>{opt}</span>
                        </div>
                      );
                    })}
                  </div>

                  <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    <strong className="text-light-on-surface dark:text-dark-on-surface">Explanation:</strong>{' '}
                    {q.explanation}
                  </p>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Create Question Set Modal */}
      <AnimatedModal open={newSetOpen} onClose={() => setNewSetOpen(false)}>
        <h2 className="font-headline text-headline-sm mb-3">Create New Question Set</h2>
        <form onSubmit={handleCreateSet} className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <label className="text-label-md">Set Title</label>
            <input
              type="text"
              required
              value={setTitle}
              onChange={(e) => setSetTitle(e.target.value)}
              placeholder="e.g. CBSE Class 12 Business Finance Set A"
              className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2 text-body-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-label-md">Subject</label>
              <select
                value={setSubject}
                onChange={(e) => setSetSubject(e.target.value)}
                className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2 text-body-sm"
              >
                <option>Accountancy</option>
                <option>Economics</option>
                <option>Business Studies</option>
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-label-md">Class</label>
              <select
                value={setClass}
                onChange={(e) => setSetClass(e.target.value)}
                className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2 text-body-sm"
              >
                <option>Class 11</option>
                <option>Class 12</option>
              </select>
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-label-md">Chapter / Topic</label>
            <input
              type="text"
              required
              value={setTopic}
              onChange={(e) => setSetTopic(e.target.value)}
              placeholder="e.g. Financial Management"
              className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2 text-body-sm"
            />
          </div>
          <div className="flex justify-end gap-2 pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant">
            <button
              type="button"
              onClick={() => setNewSetOpen(false)}
              className="px-4 py-2 rounded-lg bg-light-surface-container-high dark:bg-dark-surface-container-high text-label-md"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-label-md"
            >
              Create Set
            </button>
          </div>
        </form>
      </AnimatedModal>

      {/* Add Question Modal */}
      <AnimatedModal open={newQOpen} onClose={() => setNewQOpen(false)} maxWidthClass="max-w-lg">
        <h2 className="font-headline text-headline-sm mb-3">Add Question to {activeSet?.title}</h2>
        <form onSubmit={handleCreateQuestion} className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <label className="text-label-md">Question Prompt</label>
            <textarea
              rows={2}
              required
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Enter MCQ question..."
              className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2 text-body-sm"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <input
              type="text"
              required
              value={optA}
              onChange={(e) => setOptA(e.target.value)}
              placeholder="Option A"
              className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2 text-body-sm"
            />
            <input
              type="text"
              required
              value={optB}
              onChange={(e) => setOptB(e.target.value)}
              placeholder="Option B"
              className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2 text-body-sm"
            />
            <input
              type="text"
              required
              value={optC}
              onChange={(e) => setOptC(e.target.value)}
              placeholder="Option C"
              className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2 text-body-sm"
            />
            <input
              type="text"
              required
              value={optD}
              onChange={(e) => setOptD(e.target.value)}
              placeholder="Option D"
              className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2 text-body-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-label-md">Correct Option</label>
              <select
                value={correctIndex}
                onChange={(e) => setCorrectIndex(Number(e.target.value) as 0 | 1 | 2 | 3)}
                className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2 text-body-sm"
              >
                <option value={0}>Option A</option>
                <option value={1}>Option B</option>
                <option value={2}>Option C</option>
                <option value={3}>Option D</option>
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-label-md">Difficulty</label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as QuestionDifficulty)}
                className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2 text-body-sm"
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-label-md">Solution Explanation</label>
            <input
              type="text"
              value={explanation}
              onChange={(e) => setExplanation(e.target.value)}
              placeholder="Optional explanation shown after battle..."
              className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2 text-body-sm"
            />
          </div>
          <div className="flex justify-end gap-2 pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant">
            <button
              type="button"
              onClick={() => setNewQOpen(false)}
              className="px-4 py-2 rounded-lg bg-light-surface-container-high dark:bg-dark-surface-container-high text-label-md"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-label-md"
            >
              Save Question
            </button>
          </div>
        </form>
      </AnimatedModal>
    </AppShell>
  );
}
