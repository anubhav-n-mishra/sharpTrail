import React, { useState } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronRight, RotateCcw, Search } from 'lucide-react'
import { useApp, toggle } from './state'
import { lessons, pad } from './course'
import { bank, topics, sections, teachingTopics, quizFor, toolSources } from './fundamentals'
import guides from './labGuides.json'
import './teaching.css'

const link = (topic) => '#fundamentals/' + topic.id
const completed = (s) => s.fundamentals?.done ?? []
const scores = (s) => s.fundamentals?.answers ?? {}
function updateProgress(act, update) {
  act((s) => ({ fundamentals: { ...s.fundamentals, ...update(s) } }), true)
}
function score(s) {
  return teachingTopics.filter((topic) => scores(s)[topic.id] === quizFor(topic).correct).length
}

export function TrackLink() {
  const { s } = useApp()
  return (
    <a className="trackLink" href="#fundamentals">
      <BookOpen />
      <span className="grow">
        <strong>C# fundamentals</strong>
        <small>42 topics · Interactive examples · Bank account project</small>
      </span>
      <span>{completed(s).filter((id) => id !== bank.id).length}/42</span>
      <ArrowRight />
    </a>
  )
}

export function Roadmap() {
  const { s, act } = useApp()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [revision, setRevision] = useState(false)
  const done = completed(s)
  const matches = teachingTopics.filter((t) => {
    const search = [t.title, t.what, t.how, t.syntax, t.section, t.trap, t.code].join(' ').toLowerCase()
    return (
      search.includes(query.trim().toLowerCase()) &&
      (filter === 'all' || (filter === 'remaining' ? !done.includes(t.id) : done.includes(t.id)))
    )
  })
  const next = teachingTopics.find((t) => !done.includes(t.id))
  return (
    <div className="roadmap">
      <a className="crumb" href="#learn">
        <ArrowLeft />
        Learning path
      </a>
      <section className="trackIntro">
        <div>
          <small>C# 14 · .NET 10</small>
          <h1>C# fundamentals</h1>
          <p>
            Follow a program from its first line to a tested bank account. Predict the result, run the
            code and change one thing at a time.
          </p>
          {next && (
            <a className="primary" href={link(next)}>
              {done.length ? 'Continue' : 'Start'} with {next.title}
              <ArrowRight />
            </a>
          )}
        </div>
        <div className="trackStats">
          <strong>{done.filter((id) => id !== bank.id).length} / 42</strong>
          <span>Topics completed</span>
          <progress
            aria-label="Completed topics"
            max={42}
            value={done.filter((id) => id !== bank.id).length}
          />
          <span>
            Quiz score {score(s)} / {teachingTopics.length} including project
          </span>
        </div>
      </section>
      <div className="trackFilters">
        <label>
          <Search />
          <input
            type="search"
            placeholder="Search topics, syntax or concepts"
            aria-label="Search fundamentals"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <select aria-label="Topic status" value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All topics</option>
          <option value="remaining">Still to do</option>
          <option value="complete">Completed</option>
        </select>
        <button className="btn" aria-pressed={revision} onClick={() => setRevision(!revision)}>
          {revision ? 'Show roadmap' : 'Revision sheet'}
        </button>
      </div>
      {!matches.length && <p role="status">No matches. Try another term or change the status filter.</p>}
      <div className="trackGrid">
        {[...sections, 'Mini-project'].map((section) => {
          const group = matches.filter((t) => (t.section ?? 'Mini-project') === section)
          if (!group.length) return null
          return (
            <section className="card topicGroup" key={section}>
              <h2>{section}</h2>
              {group.map((t) => (
                <div className="topicRow" key={t.id}>
                  <input
                    type="checkbox"
                    aria-label={'Completed ' + t.title}
                    checked={done.includes(t.id)}
                    onChange={() =>
                      updateProgress(act, (old) => ({ done: toggle(completed(old), t.id) }))
                    }
                  />
                  <a href={link(t)}>
                    <span>{t === bank ? '★' : pad(topics.indexOf(t) + 1)}</span>
                    {t.title}
                    <ChevronRight />
                  </a>
                  {revision && (
                    <div>
                      <code>{t.syntax.split('\n')[0]}</code>
                      <p>{t.trap}</p>
                    </div>
                  )}
                </div>
              ))}
            </section>
          )
        })}
      </div>
    </div>
  )
}

function Comparison({ rows }) {
  return (
    <div className="compare">
      <table>
        <thead>
          <tr>
            {rows[0].map((cell) => (
              <th scope="col" key={cell}>
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.slice(1).map((row) => (
            <tr key={row[0]}>
              {row.map((cell, i) => (
                <td key={i}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Diagram({ topic }) {
  const { id, diagram } = topic
  if (!diagram) return null
  if (id === 'arrays')
    return (
      <figure className="shapes">
        {[
          [[1, 2, 3]],
          [
            [1, 2],
            [3, 4],
          ],
          [
            [1, 2, 3],
            [4, 5],
          ],
        ].map((shape, i) => (
          <div key={i}>
            <strong>{['1D', 'Rectangular', 'Jagged'][i]}</strong>
            {shape.map((row, r) => (
              <div key={r}>
                {row.map((n) => (
                  <span key={n} className={n === 3 ? 'marked' : ''}>
                    {n}
                  </span>
                ))}
              </div>
            ))}
          </div>
        ))}
        <figcaption>
          Find 3 at [2], [1,0] and [0][2], respectively. Count rows and columns from zero.
        </figcaption>
      </figure>
    )
  if (id === 'types' || id === 'ref')
    return (
      <figure className="memory">
        <div>
          <b>Copy</b>
          <code>a = 10</code>
          <span>→</span>
          <code>b = 20</code>
        </div>
        <div>
          <b>{id === 'ref' ? 'Alias' : 'Shared'}</b>
          <code>{id === 'ref' ? 'a, ref x' : 'items, alias'}</code>
          <span>→</span>
          <code>{id === 'ref' ? 'one slot' : '[99, 20]'}</code>
        </div>
        <figcaption>
          {id === 'ref'
            ? 'Writing through x changes a. Writing through b changes only b.'
            : 'The two copied array references lead to one array. Both observe the write at index 0.'}
        </figcaption>
      </figure>
    )
  if (id === 'explicit-interface' || id === 'static-state') {
    const shared = id === 'static-state'
    return (
      <figure className="forkDiagram">
        <div>{shared ? 'Counter.Count = 3' : 'One Panel instance'}</div>
        <div className="forkChildren">
          {(shared
            ? ['new #1 → 1', 'new #2 → 2', 'new #3 → 3']
            : ['IA.Show() → A', 'IB.Show() → B']
          ).map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
        <figcaption>
          {shared
            ? 'Three separate instances update the same type-level counter.'
            : 'The interface on the receiver determines which implementation runs.'}
        </figcaption>
      </figure>
    )
  }
  const branch = ['inheritance', 'ownership', 'association', 'bank-accounts'].includes(id)
  return (
    <figure className={'process ' + (branch ? 'branches' : '')} aria-label={topic.title}>
      {diagram.map((label, i) => (
        <React.Fragment key={label}>
          {i > 0 && !branch && <span aria-hidden="true">↓</span>}
          <div>{label}</div>
        </React.Fragment>
      ))}
      {id === 'ownership' && (
        <figcaption>◇ marks a shared part. ◆ marks a part owned by the whole.</figcaption>
      )}
    </figure>
  )
}

function Dispatch() {
  const [animal, choose] = useState('Dog')
  const [kind, method] = useState('override')
  const [receiver, setReceiver] = useState('Animal')
  const sound = animal === 'Dog' ? 'Bark' : 'Meow'
  const hidden = kind === 'new' && receiver === 'Animal'
  return (
    <section className="sim">
      <h3>Dispatch simulator</h3>
      <label>
        Object{' '}
        <select value={animal} onChange={(e) => choose(e.target.value)}>
          <option>Dog</option>
          <option>Cat</option>
        </select>
      </label>
      <label>
        Member{' '}
        <select value={kind} onChange={(e) => method(e.target.value)}>
          <option>override</option>
          <option value="new">new (hide)</option>
        </select>
      </label>
      <label>
        Declared type{' '}
        <select value={receiver} onChange={(e) => setReceiver(e.target.value)}>
          <option>Animal</option>
          <option value="derived">{animal}</option>
        </select>
      </label>
      <pre>
        {(receiver === 'Animal' ? 'Animal' : animal) +
          ' a = new ' +
          animal +
          '();\nConsole.WriteLine(a.Sound());'}
      </pre>
      <output>{hidden ? 'Animal' : sound}</output>
      <p>
        {hidden
          ? 'The receiver is typed Animal. The hidden method belongs to the derived type, so this call reaches Animal.Sound.'
          : kind === 'new'
            ? 'The derived receiver exposes the hidden member directly.'
            : 'The selected virtual slot dispatches to the override on the actual ' +
              animal +
              ' object.'}
      </p>
    </section>
  )
}

const steps = [
  [0, 'Main', 'No values assigned yet', 'Start before the first assignment.'],
  [1, 'Main', 'a = 10, b = 20', 'Step into Add to bind the arguments to x and y.'],
  [4, 'Main → Add', 'x = 10, y = 20', 'The caller waits while Add calculates sum.'],
  [5, 'Main → Add', 'x = 10, y = 20, sum = 30', 'Return sum to the caller.'],
  [2, 'Main', 'a = 10, b = 20, result = 30', 'Add has returned. The local sum is out of scope.'],
  [null, 'Finished', 'Output = 30', 'WriteLine printed the returned value.'],
]
function Debugger() {
  const [step, set] = useState(0)
  const [line, stack, locals, hint] = steps[step]
  const lines = [
    'int a = 10, b = 20;',
    'int result = Add(a, b);',
    'Console.WriteLine(result);',
    'static int Add(int x, int y) {',
    '    int sum = x + y;',
    '    return sum;',
    '}',
  ]
  return (
    <section className="sim">
      <h3>Debugger simulation</h3>
      <pre>
        {lines.map((code, i) => (
          <span key={i} aria-current={line === i ? 'step' : undefined}>
            {line === i ? '▶ ' : '  '}
            {code}
            {'\n'}
          </span>
        ))}
      </pre>
      <div aria-live="polite">
        <b>
          Step {step + 1} of {steps.length} · {stack}
        </b>
        <output>{locals}</output>
        {hint}
      </div>
      <div className="stepActions">
        <button disabled={!step} onClick={() => set(step - 1)}>
          Previous
        </button>
        <button className="primary" disabled={step === steps.length - 1} onClick={() => set(step + 1)}>
          Next step
        </button>
        <button onClick={() => set(0)}>
          <RotateCcw />
          Reset
        </button>
      </div>
    </section>
  )
}

function Solution({ children }) {
  return (
    <details className="worked">
      <summary>Worked solution</summary>
      <p>{children}</p>
    </details>
  )
}
function Expected({ text }) {
  return (
    <div className="expected">
      <strong>Expected output</strong>
      <pre>{text}</pre>
    </div>
  )
}
function Choices({ options, guess, correct, onPick, reason }) {
  return (
    <>
      {options.map((option) => (
        <button
          key={option}
          className={'choice ' + (guess === option ? (guess === correct ? 'good' : 'wrong') : '')}
          aria-pressed={guess === option}
          onClick={() => onPick(option)}
        >
          {option}
        </button>
      ))}
      {guess != null && (
        <div role="status" className="quizFeedback">
          <b>{guess === correct ? 'Correct' : 'Review the result'}</b>
          <p>{reason}</p>
          <button className="btn" onClick={() => onPick(undefined)}>
            Retry
          </button>
        </div>
      )}
    </>
  )
}

export function LabPrediction({ lesson }) {
  const { s, act } = useApp()
  const { id, answer, wrong } = lesson
  const options = [...new Set([wrong, 'Build fails', 'No output', 'Runtime error'])]
    .filter((v) => v !== answer)
    .slice(0, 3)
  options.splice((id + 3) % 4, 0, answer)
  return (
    <Choices
      options={options}
      guess={s.answers[id]}
      correct={answer}
      reason={guides[id].trace}
      onPick={(v) => act({ answers: { ...s.answers, [id]: v } }, true)}
    />
  )
}

export function LabReview({ lesson }) {
  const { trace, solution } = guides[lesson.id]
  const linked = topics.filter((t) => t.lesson === lesson.id)
  return (
    <div className="labReview">
      <Solution>{solution}</Solution>
      <h3>Walk through the original</h3>
      {lesson.input && (
        <p>
          Input <code>{lesson.input}</code>
        </p>
      )}
      <pre>{lesson.code}</pre>
      <Expected text={lesson.answer} />
      <p>{trace}</p>
      {linked.length > 0 && (
        <>
          <h3>Explore the concept</h3>
          {linked.map((t) => (
            <a key={t.id} className="ref" href={link(t)}>
              {t.title}
              <ChevronRight />
            </a>
          ))}
        </>
      )}
      <a className="ref" href="#fundamentals">
        Fundamentals roadmap
        <ArrowRight />
      </a>
    </div>
  )
}

export function LabEditor({ lesson, Editor }) {
  const [changed, choose] = useState(false)
  const example = changed ? guides[lesson.id] : lesson
  const workspace = (changed ? 'variation' : 'lesson') + lesson.id
  return (
    <section className="exampleLab" aria-label="Lesson examples">
      <div className="examples">
        <button aria-pressed={!changed} onClick={() => choose(false)}>
          Original
        </button>
        <button aria-pressed={changed} onClick={() => choose(true)}>
          Variation
        </button>
      </div>
      <Editor key={workspace} workspace={workspace} start={example.code} input={example.input ?? ''} />
      <div className="labFooter">
        {changed && <Expected text={example.answer} />}
        <small>Each version saves separately. Reset the current file with the circular arrow.</small>
      </div>
    </section>
  )
}

function ExampleLab({ topic, Editor }) {
  const [mode, select] = useState('original')
  const example = mode === 'original' ? topic : topic[mode]
  const workspace = 'fund-' + topic.id + '-' + mode
  const choices = [
    ['original', 'Example'],
    ['variant', topic === bank ? 'Solution + tests' : 'Variation'],
  ]
  if (topic.mistake) choices.push(['mistake', 'Intentional error'])
  return (
    <section id="examples" className="exampleLab" aria-label="Interactive example">
      <div className="examples">
        {choices.map(([id, label]) => (
          <button key={id} aria-pressed={id === mode} onClick={() => select(id)}>
            {label}
          </button>
        ))}
      </div>
      <Editor key={workspace} workspace={workspace} start={example.code} input={example.input ?? ''} />
      <div className="labFooter">
        {mode === 'mistake' ? (
          <span>
            Expected {example.diagnostic ? 'compiler error' : 'runtime error'}{' '}
            <b>{example.diagnostic ?? example.runtimeError}</b>
          </span>
        ) : (
          <Expected text={example.answer} />
        )}
        {example.reason && <p>{example.reason}</p>}
        <small>
          Each example saves its own edits. Use the circular arrow in the editor to reset the current
          file.
        </small>
      </div>
    </section>
  )
}

export function Topic({ topic, Editor }) {
  const { s, act } = useApp()
  const index = teachingTopics.indexOf(topic)
  const next = teachingTopics[index + 1]
  const quiz = quizFor(topic)
  const done = completed(s).includes(topic.id)
  const note = 'fund-' + topic.id
  const test = toolSources[topic.id]
  return (
    <>
      <div className="topicNav">
        <a href="#fundamentals">
          <ArrowLeft />
          Roadmap
        </a>
        <span>{topic === bank ? 'Mini-project' : pad(index + 1) + ' / 42'}</span>
        <button className="jumpLab" onClick={() => document.getElementById('examples').scrollIntoView()}>
          Try code
        </button>
        <a href={next ? link(next) : '#fundamentals'}>
          {next ? 'Next topic' : 'Review'}
          <ArrowRight />
        </a>
      </div>
      <div className="topicLayout">
        <article className="topicText">
          <small>{topic.section ?? 'Mini-project'}</small>
          <h1>{topic.title}</h1>
          <p>{topic.what}</p>
          <p>{topic.how}</p>
          {topic.input && (
            <p>
              Starting input <code>{topic.input}</code>
            </p>
          )}
          {topic.id === 'dispatch' && <Dispatch />}
          {topic.id === 'debugger' && <Debugger />}
          <Diagram topic={topic} />
          <h3>
            {test || ['visual-studio', 'sonarqube', 'analyzers'].includes(topic.id)
              ? 'Local SDK setup'
              : 'Syntax'}
          </h3>
          <pre>{topic.syntax}</pre>
          {test && (
            <>
              <p>
                Replace the generated test class in the SDK project with this file, then run the test
                command. The editor runs the calculator separately.
              </p>
              <pre>{test}</pre>
              <pre>dotnet test {topic.id === 'mstest' ? 'Calculator.MSTest' : 'Calculator.Xunit'}</pre>
            </>
          )}
          {topic.id === 'primary-constructors' && (
            <div className="constructorLinks">
              <a href="#fundamentals/constructors">Run regular</a>
              <a href="#fundamentals/expression-constructors">Run expression-bodied</a>
            </div>
          )}
          {topic.comparison && <Comparison rows={topic.comparison} />}
          <div className="tip">
            <b>Watch for this</b>
            <p>{topic.trap}</p>
          </div>
          <h3>Check your understanding</h3>
          {topic.mistake && <pre>{topic.mistake.code}</pre>}
          <p>{quiz.prompt}</p>
          <Choices
            {...quiz}
            guess={scores(s)[topic.id]}
            onPick={(answer) =>
              updateProgress(act, (old) => ({ answers: { ...scores(old), [topic.id]: answer } }))
            }
          />
          <p className="muted">
            Quiz score {score(s)} / {teachingTopics.length}
          </p>
          <h3>Try it yourself</h3>
          <p>{topic.exercise}</p>
          <Solution>{topic.solution}</Solution>
          <h3>Remember</h3>
          <p>{topic.quiz?.reason ?? topic.mistake.reason}</p>
          <a className="ref" href={'#lesson/' + topic.lesson}>
            {lessons[topic.lesson].title}
            <ChevronRight />
          </a>
          <a className="ref" href={topic.reference} target="_blank" rel="noreferrer">
            {topic.id === 'xunit'
              ? 'xUnit'
              : topic.id === 'sonarqube'
                ? 'SonarSource'
                : 'Microsoft Learn'}{' '}
            documentation
            <ChevronRight />
          </a>
          <details>
            <summary>My notes</summary>
            <textarea
              aria-label="My notes"
              value={s.notes[note] ?? ''}
              onChange={(e) => act({ notes: { ...s.notes, [note]: e.target.value } })}
            />
          </details>
          <div className="stepActions">
            {index > 0 && (
              <a className="btn" href={link(teachingTopics[index - 1])}>
                Previous
              </a>
            )}
            <button
              className="primary"
              onClick={() => {
                if (!done) updateProgress(act, (old) => ({ done: [...completed(old), topic.id] }))
                location.hash = next ? link(next) : '#fundamentals'
              }}
            >
              {done ? (
                <>
                  <Check />
                  Continue
                </>
              ) : next ? (
                'Complete & continue'
              ) : (
                'Complete project'
              )}
            </button>
          </div>
        </article>
        <ExampleLab topic={topic} Editor={Editor} />
      </div>
    </>
  )
}
