// App shell - sidebar + page router

const App = () => {
  const [route, setRoute] = React.useState({ page: 'dashboard', programId: null });
  const go = (page, programId = null) => {
    setRoute({ page, programId });
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const PageEl = {
    dashboard: <Dashboard go={go}/>,
    intake: <IntakeForm go={go} programId={route.programId}/>,
    detail: <ProgramDetail go={go} programId={route.programId}/>,
    brief: <Brief go={go} programId={route.programId}/>,
    results: <Results go={go}/>,
    workflow: <Workflow go={go}/>,
    allPrograms: <LibraryPage title="All programs" subtitle="A complete program list for shared Program + Marketing visibility." kind="programs" go={go}/>,
    templates: <LibraryPage title="Brief templates" subtitle="Reusable structures that keep marketing requests consistent." kind="templates" go={go}/>,
    team: <LibraryPage title="Team directory" subtitle="Who owns each handoff item across Program Management and Marketing." kind="team" go={go}/>,
  }[route.page];

  return (
    <div className="app" data-screen-label={`BGC - ${route.page}`}>
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark logo-mark"><img src="bgc-logo.png" alt="BGC London logo" /></div>
          <div>
            <div className="brand-name">BGC London</div>
            <div className="brand-sub">Program to Marketing Handoff</div>
          </div>
        </div>

        <div className="nav-section-label">Workspace</div>
        <NavItem icon="dashboard" label="Program Marketing Pipeline" active={route.page === 'dashboard'} onClick={() => go('dashboard')}/>
        <NavItem icon="form" label="Program intake" active={route.page === 'intake'} onClick={() => go('intake')}/>
        <NavItem icon="brief" label="Briefs after ready" active={route.page === 'brief'} onClick={() => go('brief', 'PRG-2041')}/>
        <NavItem icon="workflow" label="Workflow" active={route.page === 'workflow'} onClick={() => go('workflow')} badge="2"/>
        <NavItem icon="chart" label="Results & learnings" active={route.page === 'results'} onClick={() => go('results')}/>

        <div className="nav-section-label">Library</div>
        <NavItem icon="folder" label="All programs" active={route.page === 'allPrograms'} onClick={() => go('allPrograms')}/>
        <NavItem icon="book" label="Brief templates" active={route.page === 'templates'} onClick={() => go('templates')}/>
        <NavItem icon="users" label="Team directory" active={route.page === 'team'} onClick={() => go('team')}/>

        <div className="sidebar-footer">
          <div className="avatar">NA</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="text-sm" style={{ fontWeight: 600 }}>Nafis Ahmed</div>
            <div className="text-xs muted">Communications Coordinator</div>
          </div>
          <button className="btn btn-icon btn-ghost"><Icon name="settings" size={16}/></button>
        </div>
      </aside>

      <main className="main">{PageEl}</main>
    </div>
  );
};

const NavItem = ({ icon, label, active, onClick, badge }) => (
  <button className={`nav-item ${active ? 'active' : ''}`} onClick={onClick}>
    <Icon name={icon} size={17} className="nav-icon"/>
    <span>{label}</span>
    {badge && <span className="nav-badge">{badge}</span>}
  </button>
);

const LibraryPage = ({ title, subtitle, kind, go }) => {
  const cards = {
    programs: PROGRAMS.map(p => ({
      title: p.name,
      meta: `${p.lead} - ${p.completeness}% complete`,
      body: p.missing.length ? `Missing: ${p.missing.join(', ')}` : 'Ready for marketing - no missing handoff items.',
      action: () => go('intake', p.id),
      actionLabel: 'Open intake',
    })),
    templates: [
      { title: 'Program launch brief', meta: 'For campaigns with registration CTA', body: 'Audience, deadline, registration path, key message, approved assets, channel plan.', action: () => go('brief', 'PRG-2041'), actionLabel: 'Preview brief' },
      { title: 'Missing-info request', meta: 'For Program to Marketing follow-up', body: 'Turns incomplete fields into a short, specific request to the program owner.', action: () => go('intake', 'PRG-2037'), actionLabel: 'Use template' },
      { title: 'Post-campaign learning note', meta: 'For results feedback loop', body: 'Captures reach, clicks, registrations, best channel, and what to change next time.', action: () => go('results'), actionLabel: 'View results' },
    ],
    team: [
      { title: 'Nafis Ahmed', meta: 'Communications Coordinator / Marketing owner', body: 'Reviews complete program handoffs, creates marketing briefs, plans channels, approves campaign content, and tracks results after launch.', action: () => go('dashboard'), actionLabel: 'View marketing dashboard' },
      { title: 'Program Management', meta: 'Program staff / program owners', body: 'Submits and updates program intake information: dates, audience, capacity, registration link, key message, approved photos, and missing details requested by Marketing.', action: () => go('intake'), actionLabel: 'Open intake form' },
      { title: 'Management Progress Viewer', meta: 'Leadership / managers', body: 'Views progress across programs: which handoffs are complete, which campaigns are blocked, who owns the next action, and whether marketing lead time is improving.', action: () => go('workflow'), actionLabel: 'View workflow progress' },
    ],
  }[kind];

  return (
    <div>
      <div className="page-header">
        <div>
          <button className="btn btn-sm btn-ghost" onClick={() => go('dashboard')} style={{ marginBottom: 6, marginLeft: -8 }}>Back to Dashboard</button>
          <h1 className="page-title">{title}</h1>
          <p className="page-sub">{subtitle}</p>
        </div>
      </div>
      <div className="grid grid-3 mt-2">
        {cards.map((c, i) => (
          <div className="card card-pad" key={i}>
            <h3 className="h-sub">{c.title}</h3>
            <div className="text-xs muted mt-2">{c.meta}</div>
            <p className="text-sm muted mt-3">{c.body}</p>
            <button className="btn btn-sm btn-primary mt-3" onClick={c.action}>{c.actionLabel}</button>
          </div>
        ))}
      </div>
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
