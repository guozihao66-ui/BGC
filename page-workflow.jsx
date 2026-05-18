// Core workflow logic page — explains the prototype concept

const Workflow = ({ go }) => {
  const steps = [
    {
      n: '01',
      title: 'Program staff submits intake',
      owner: 'Program Management',
      body: 'The program owner fills one structured form with event details, target audience, dates, capacity, registration path, key message, and approved assets.',
      output: 'Standardized program information',
      action: () => go('intake', 'PRG-2037'),
    },
    {
      n: '02',
      title: 'Completeness check flags gaps',
      owner: 'System / AI assist',
      body: 'Before Marketing starts, the prototype checks whether the handoff is complete enough. Missing fields become visible action items, not hidden email threads.',
      output: 'Missing-info queue with owner + next step',
      action: () => go('dashboard'),
    },
    {
      n: '03',
      title: 'Program team fixes missing details',
      owner: 'Program Management',
      body: 'If required information is missing, the program owner updates the same intake rather than Marketing manually chasing details across emails or meetings.',
      output: 'Complete handoff packet',
      action: () => go('allPrograms'),
    },
    {
      n: '04',
      title: 'Marketing creates campaign brief',
      owner: 'Marketing / Nafis Ahmed',
      body: 'Once the item is ready, Marketing receives a complete starting point for channel planning, copy drafting, timeline, and success metrics.',
      output: 'Reviewed marketing brief',
      action: () => go('brief', 'PRG-2041'),
    },
    {
      n: '05',
      title: 'Campaign launches and results feed back',
      owner: 'Marketing + Leadership',
      body: 'Campaign outcomes are recorded so BGC can learn which channels work, which programs need more lead time, and what to improve next cycle.',
      output: 'Learning loop for future programs',
      action: () => go('results'),
    },
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Core Workflow Logic</h1>
          <p className="page-sub">This page explains the prototype’s main idea: help BGC get complete program information earlier, reduce manual follow-up, and make Program ↔ Marketing coordination visible.</p>
        </div>
        <div className="page-actions">
          <button className="btn" onClick={() => go('dashboard')}><Icon name="dashboard" size={14}/> Dashboard</button>
          <button className="btn btn-primary" onClick={() => go('intake')}><Icon name="form" size={14}/> Try intake</button>
        </div>
      </div>

      <div className="ai-card mt-2" style={{ marginBottom: 18 }}>
        <div className="row gap-3" style={{ alignItems: 'flex-start' }}>
          <span className="stat-icon-wrap"><Icon name="sparkle" size={16}/></span>
          <div>
            <div className="ai-badge"><Icon name="sparkle" size={11}/> Prototype logic</div>
            <div style={{ fontWeight: 800, fontSize: 18, marginTop: 8 }}>
              The prototype is not mainly a social media generator. It is a handoff system between Program Management and Marketing.
            </div>
            <div className="text-sm muted mt-2" style={{ maxWidth: 860 }}>
              Its value is created before content production: it standardizes what Program staff submit, checks whether the information is complete, and gives Marketing a clear “ready / not ready” view before campaign work begins.
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-3 mt-2">
        <ValueCard icon="alert" title="Problem" body="Marketing often receives late or incomplete program details, then has to manually follow up for links, audience, photos, capacity, and messaging."/>
        <ValueCard icon="workflow" title="Prototype intervention" body="A shared intake + readiness workflow turns missing information into visible, trackable handoff items."/>
        <ValueCard icon="target" title="Workplace benefit" body="Marketing starts with better information, Program staff know exactly what is required, and leadership can see where coordination breaks down."/>
      </div>

      <div className="card mt-4">
        <div className="card-head">
          <div>
            <h3 className="card-title">End-to-end workflow</h3>
            <p className="card-sub">Each step shows who owns the work, what happens, and what output moves the program forward.</p>
          </div>
        </div>
        <div className="flex-col">
          {steps.map((s, i) => (
            <div key={s.n} style={{ padding: '18px 22px', borderBottom: i === steps.length - 1 ? '0' : '1px solid var(--border)' }}>
              <div className="row-between" style={{ alignItems: 'flex-start', gap: 18 }}>
                <div className="row gap-3" style={{ alignItems: 'flex-start' }}>
                  <div style={{ width: 42, height: 42, borderRadius: 12, background: 'var(--teal-tint)', color: 'var(--teal-700)', display: 'grid', placeItems: 'center', fontWeight: 800 }}>{s.n}</div>
                  <div>
                    <div className="row gap-2" style={{ flexWrap: 'wrap' }}>
                      <h3 className="h-sub">{s.title}</h3>
                      <span className="pill pill-gray"><span className="pill-dot"/> Owner: {s.owner}</span>
                    </div>
                    <p className="text-sm muted mt-2" style={{ maxWidth: 780 }}>{s.body}</p>
                    <div className="ai-callout mt-3" style={{ display: 'inline-flex' }}>
                      <Icon name="arrow" size={14}/> <span><strong>Output:</strong> {s.output}</span>
                    </div>
                  </div>
                </div>
                <button className="btn btn-sm btn-ghost" onClick={s.action}>View in prototype</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-3 mt-4">
        <div className="card card-pad">
          <h3 className="h-sub">What Program staff do</h3>
          <p className="text-sm muted mt-2">They fill and update the intake. They are responsible for program facts: dates, audience, registration, capacity, story, and approved materials.</p>
        </div>
        <div className="card card-pad">
          <h3 className="h-sub">What Marketing does</h3>
          <p className="text-sm muted mt-2">Marketing reviews only once the handoff is complete enough, then creates the brief, channel plan, draft content, and campaign timeline.</p>
        </div>
        <div className="card card-pad">
          <h3 className="h-sub">What leadership sees</h3>
          <p className="text-sm muted mt-2">Leadership can see bottlenecks: which programs are blocked, which fields are repeatedly missing, and whether marketing lead time is improving.</p>
        </div>
      </div>
    </div>
  );
};

const ValueCard = ({ icon, title, body }) => (
  <div className="card card-pad">
    <span className="stat-icon-wrap teal"><Icon name={icon} size={18}/></span>
    <h3 className="h-sub mt-3">{title}</h3>
    <p className="text-sm muted mt-2">{body}</p>
  </div>
);

window.Workflow = Workflow;
