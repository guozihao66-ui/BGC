// Dashboard page - role-based program marketing pipeline

const ROLE_OPTIONS = [
  { key: 'staff', label: 'Program Staff View' },
  { key: 'marketing', label: 'Marketing View' },
];

const STAFF_TABS = [
  { key: 'my', label: 'My Programs' },
  { key: 'needed', label: 'Information Needed' },
  { key: 'requests', label: 'Requests from Marketing' },
  { key: 'updates', label: 'Marketing Updates' },
  { key: 'public', label: 'Public Preview Status' },
];

const MARKETING_TABS = [
  { key: 'pipeline', label: 'All Program Pipeline' },
  { key: 'recent', label: 'Recently Updated Programs' },
  { key: 'missing', label: 'Missing Info Queue' },
  { key: 'ready', label: 'Ready for Marketing' },
  { key: 'briefs', label: 'Brief Drafts' },
  { key: 'results', label: 'Results Pending' },
];

const PIPELINE_VIEWS = [
  { key: 'cards', label: 'Cards' },
  { key: 'calendar', label: 'Calendar' },
  { key: 'public', label: 'Public Preview' },
];

const PIPELINE_STAGE = {
  submitted: { label: 'New Request', cls: 'status-new' },
  'needs-info': { label: 'Missing Info', cls: 'status-missing' },
  'in-review': { label: 'Ready for Marketing', cls: 'status-ready' },
  'brief-ready': { label: 'Marketing in Progress', cls: 'status-progress' },
  'campaign-live': { label: 'Public View Ready', cls: 'status-public' },
  'results-pending': { label: 'Results Pending', cls: 'status-results' },
  completed: { label: 'Completed', cls: 'status-completed' },
};

const FILTER_OPTIONS = {
  ageGroup: ['Children', 'Youth', 'Families', 'Adults 50+'],
  programType: ['Camp', 'Nutrition', 'Education', 'Sports', 'Senior', 'Rural', 'Fundraising/Event'],
  theme: ['Health', 'Learning', 'Recreation', 'Community', 'Support', 'Food'],
  location: ['Main Site', 'Rural Community', 'Off-site', 'Online'],
  publicFacing: ['Yes', 'No'],
  status: Object.values(PIPELINE_STAGE).map(s => s.label),
};

const FILTER_LABELS = {
  ageGroup: 'Age group',
  programType: 'Program type',
  theme: 'Theme',
  location: 'Location',
  status: 'Status',
  publicFacing: 'Public-facing',
};

const PROGRAM_META = {
  'PRG-2041': {
    ageGroup: 'Youth',
    ageLabel: 'Rural youth',
    programType: 'Camp',
    theme: 'Recreation',
    location: 'Rural Community',
    publicFacing: 'Yes',
    assetNeed: 'Photos Needed',
    customTags: ['Summer priority', 'Partner schools'],
    programOwner: 'Rural Program Manager',
    marketingLead: 'Nafis Ahmed',
    lastUpdated: 'Today, 9:12 AM',
    dashboardStage: 'brief-ready',
    updatedForMarketing: true,
    updateAlert: 'Registration link changed',
    marketingRequests: ['Approved camp photo', 'Final registration link'],
    marketingUpdate: 'Brief draft updated this morning',
    publicPreviewStatus: 'Preview copy ready',
    publicApproved: true,
    publicDescription: 'A safe, affordable summer camp that helps rural youth stay active, connected, and supported during school break.',
    registrationLink: 'https://bgclondon.org/rural-youth-camp',
  },
  'PRG-2039': {
    ageGroup: 'Children',
    ageLabel: 'Parents / caregivers',
    programType: 'Education',
    theme: 'Support',
    location: 'Main Site',
    publicFacing: 'Yes',
    assetNeed: 'Poster Needed',
    customTags: ['Fall intake'],
    programOwner: 'Children & Youth Lead',
    marketingLead: 'Nafis Ahmed',
    lastUpdated: 'Yesterday, 4:30 PM',
    dashboardStage: 'in-review',
    updatedForMarketing: true,
    updateAlert: 'Program manager replied to comment',
    marketingRequests: ['Confirm final capacity'],
    marketingUpdate: 'Ready for channel planning',
    publicPreviewStatus: 'Waiting for approval',
    publicApproved: false,
    publicDescription: 'After-school registration details for families looking for safe, affordable support during the school year.',
    registrationLink: 'https://bgclondon.org/after-school',
  },
  'PRG-2037': {
    ageGroup: 'Families',
    ageLabel: 'Families with children',
    programType: 'Nutrition',
    theme: 'Food',
    location: 'Main Site',
    publicFacing: 'Yes',
    assetNeed: 'Photos Needed',
    customTags: ['Evening program'],
    programOwner: 'Nutrition Coordinator',
    marketingLead: 'Nafis Ahmed',
    lastUpdated: '2 days ago',
    dashboardStage: 'needs-info',
    updatedForMarketing: false,
    updateAlert: '',
    marketingRequests: ['Add registration link', 'Add approved photos', 'Clarify key message'],
    marketingUpdate: 'Waiting for your updates',
    publicPreviewStatus: 'Not ready for preview',
    publicApproved: false,
    publicDescription: 'A welcoming family night with food, practical nutrition ideas, and community connection.',
    registrationLink: 'https://bgclondon.org/nutrition-family-night',
  },
  'PRG-2035': {
    ageGroup: 'Youth',
    ageLabel: 'Youth 13-17',
    programType: 'Fundraising/Event',
    theme: 'Community',
    location: 'Off-site',
    publicFacing: 'Yes',
    assetNeed: 'Video Needed',
    customTags: ['Showcase', 'Partner story'],
    programOwner: 'M.A.P. Lead',
    marketingLead: 'Jordan Beckett',
    lastUpdated: 'Today, 11:05 AM',
    dashboardStage: 'results-pending',
    updatedForMarketing: true,
    updateAlert: 'New photo uploaded',
    marketingRequests: [],
    marketingUpdate: 'Public view is live; waiting for results wrap-up',
    publicPreviewStatus: 'Public page approved',
    publicApproved: true,
    publicDescription: 'A community showcase celebrating participant stories, partners, and the impact of the M.A.P. program.',
    registrationLink: 'https://bgclondon.org/map-showcase',
  },
  'PRG-2032': {
    ageGroup: 'Children',
    ageLabel: 'Youth 6-9',
    programType: 'Education',
    theme: 'Learning',
    location: 'Main Site',
    publicFacing: 'No',
    assetNeed: 'No Asset Needed',
    customTags: ['Learning logged'],
    programOwner: 'Sam Wei',
    marketingLead: 'Nafis Ahmed',
    lastUpdated: 'Apr 18, 2026',
    dashboardStage: 'completed',
    updatedForMarketing: false,
    updateAlert: '',
    marketingRequests: [],
    marketingUpdate: 'Campaign closed and learning logged',
    publicPreviewStatus: 'Internal only',
    publicApproved: false,
    publicDescription: 'A reading partnership that pairs younger children with teen mentors for confidence-building and practice.',
    registrationLink: 'https://bgclondon.org/reading-buddies',
  },
  'PRG-2030': {
    ageGroup: 'Adults 50+',
    ageLabel: 'Adults 50+',
    programType: 'Senior',
    theme: 'Health',
    location: 'Main Site',
    publicFacing: 'Yes',
    assetNeed: 'Poster Needed',
    customTags: ['Accessibility details'],
    programOwner: 'Seniors Program Lead',
    marketingLead: 'Jordan Beckett',
    lastUpdated: '3 days ago',
    dashboardStage: 'submitted',
    updatedForMarketing: false,
    updateAlert: '',
    marketingRequests: ['Add key message', 'Upload approved photos'],
    marketingUpdate: 'New request received by Marketing',
    publicPreviewStatus: 'Not started',
    publicApproved: false,
    publicDescription: 'A friendly wellness morning for adults 50+ focused on connection, light activity, and practical support.',
    registrationLink: 'https://bgclondon.org/senior-wellness',
  },
};

const EMPTY_FILTERS = {
  ageGroup: '',
  programType: '',
  theme: '',
  location: '',
  status: '',
  publicFacing: '',
};

const STAFF_FILTER_KEYS = ['ageGroup', 'location', 'status', 'publicFacing'];
const MARKETING_FILTER_KEYS = ['ageGroup', 'programType', 'theme', 'location', 'status', 'publicFacing'];
const CALENDAR_FILTER_KEYS = ['ageGroup', 'programType', 'theme', 'location'];
const PUBLIC_FILTER_KEYS = ['ageGroup', 'theme', 'location'];

const Dashboard = ({ go }) => {
  const [role, setRole] = React.useState('marketing');
  const [staffTab, setStaffTab] = React.useState('my');
  const [marketingTab, setMarketingTab] = React.useState('pipeline');
  const [pipelineView, setPipelineView] = React.useState('cards');
  const [filters, setFilters] = React.useState(EMPTY_FILTERS);
  const [toast, setToast] = React.useState('');

  const programs = PROGRAMS.map(program => {
    const meta = PROGRAM_META[program.id] || {};
    const stageKey = meta.dashboardStage || program.status;
    const stage = PIPELINE_STAGE[stageKey] || PIPELINE_STAGE.submitted;
    return {
      ...program,
      meta,
      stageKey,
      stageLabel: stage.label,
      stageClass: stage.cls,
    };
  });

  const activeTab = role === 'staff' ? staffTab : marketingTab;
  const visibleFilterKeys = getVisibleFilterKeys(role, activeTab, pipelineView);
  const filteredPrograms = programs
    .filter(program => filterByRoleTab(program, role, activeTab))
    .filter(program => matchesFilters(program, filters));

  const activeFilterCount = visibleFilterKeys.filter(key => filters[key]).length;
  const summary = buildSummary(programs, role);

  const setFilter = (key, value) => setFilters(current => ({ ...current, [key]: value }));
  const clearFilters = () => {
    setFilters(current => {
      const next = { ...current };
      visibleFilterKeys.forEach(key => { next[key] = ''; });
      return next;
    });
  };

  const flash = (message) => {
    setToast(message);
    setTimeout(() => setToast(''), 1800);
  };

  const copyPublicDescription = async (description) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(description);
        flash('Public description copied');
      } else {
        flash('Clipboard not available in this preview');
      }
    } catch (error) {
      flash('Could not copy description');
    }
  };

  return (
    <div className="pipeline-page">
      <div className="role-switcher" aria-label="Role views">
        {ROLE_OPTIONS.map(option => (
          <button
            key={option.key}
            className={`role-switch-btn ${role === option.key ? 'active' : ''}`}
            onClick={() => setRole(option.key)}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className="page-header pipeline-header">
        <div>
          <h1 className="page-title">Program Marketing Pipeline</h1>
          <p className="page-sub">
            {role === 'staff'
              ? 'A simple shared view for program staff to complete requested information, respond to Marketing, and track public preview readiness.'
              : 'A communications view for managing the shared program database, tracking updates, and moving items toward public-facing work.'}
          </p>
        </div>
        <div className="page-actions">
          <button className="btn" onClick={() => {
            setRole('marketing');
            setMarketingTab('pipeline');
            setPipelineView('calendar');
          }}>
            Calendar View
          </button>
          <button className="btn" onClick={() => {
            setRole('marketing');
            setMarketingTab('pipeline');
            setPipelineView('public');
          }}>
            Public Preview
          </button>
          <button className="btn"><Icon name="download" size={15}/> Export view</button>
          <button className="btn btn-primary" onClick={() => go('intake')}>
            <Icon name="plus" size={15}/> New program
          </button>
        </div>
      </div>

      <div className="pipeline-summary">
        {summary.map(item => (
          <div key={item.label} className="summary-item">
            <span className="summary-label">{item.label}</span>
            <strong>{item.value}</strong>
          </div>
        ))}
      </div>

      <div className="pipeline-tabs" role="tablist" aria-label="Program pipeline views">
        {(role === 'staff' ? STAFF_TABS : MARKETING_TABS).map(tab => {
          const count = programs.filter(program => filterByRoleTab(program, role, tab.key)).length;
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              className={`pipeline-tab ${isActive ? 'active' : ''}`}
              onClick={() => role === 'staff' ? setStaffTab(tab.key) : setMarketingTab(tab.key)}
              role="tab"
              aria-selected={isActive}
            >
              <span>{tab.label}</span>
              <span className="tab-count">{count}</span>
            </button>
          );
        })}
      </div>

      {role === 'marketing' && marketingTab === 'pipeline' && (
        <div className="subview-switcher" aria-label="Pipeline view modes">
          {PIPELINE_VIEWS.map(view => (
            <button
              key={view.key}
              className={`subview-btn ${pipelineView === view.key ? 'active' : ''}`}
              onClick={() => setPipelineView(view.key)}
            >
              {view.label}
            </button>
          ))}
        </div>
      )}

      <div className="filter-panel" aria-label="Program filters">
        {visibleFilterKeys.map(key => (
          <FilterSelect
            key={key}
            label={FILTER_LABELS[key]}
            value={filters[key]}
            options={FILTER_OPTIONS[key]}
            onChange={value => setFilter(key, value)}
          />
        ))}
        <button className="clear-filter-btn" onClick={clearFilters} disabled={!activeFilterCount}>Clear filters</button>
      </div>

      <div className="status-legend" aria-label="Pipeline status stages">
        {Object.values(PIPELINE_STAGE).map(stage => (
          <span key={stage.label} className={`status-badge ${stage.cls}`}>{stage.label}</span>
        ))}
      </div>

      <div className="pipeline-toolbar">
        <div>
          <h2 className="section-title">{getSectionTitle(role, activeTab, pipelineView)}</h2>
          <p className="section-sub">
            {filteredPrograms.length} program{filteredPrograms.length === 1 ? '' : 's'} shown
            {activeFilterCount ? ` with ${activeFilterCount} filter${activeFilterCount === 1 ? '' : 's'}` : ''}
          </p>
        </div>
        <div className="filter-row">
          {role === 'staff' && <span className="filter-chip">Role: Program staff</span>}
          {role === 'marketing' && <span className="filter-chip">Role: Marketing</span>}
          <span className="filter-chip">Sort: Last updated</span>
          <span className="filter-chip">View: {role === 'marketing' && marketingTab === 'pipeline' ? PIPELINE_VIEWS.find(v => v.key === pipelineView).label : 'Cards'}</span>
        </div>
      </div>

      {role === 'staff' ? (
        filteredPrograms.length ? (
          <div className="staff-card-grid">
            {filteredPrograms.map(program => (
              <ProgramStaffCard key={program.id} program={program} go={go}/>
            ))}
          </div>
        ) : (
          <EmptyState icon="form" title="No programs in this view" body="Try another tab or clear the current filters."/>
        )
      ) : renderMarketingContent({
        programs: filteredPrograms,
        activeTab: marketingTab,
        pipelineView,
        onFlash: flash,
        onCopy: copyPublicDescription,
        go,
      })}

      <FutureAddOns/>

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
};

const FilterSelect = ({ label, value, options, onChange }) => (
  <label className="filter-select">
    <span>{label}</span>
    <select value={value} onChange={event => onChange(event.target.value)}>
      <option value="">All</option>
      {options.map(option => <option key={option} value={option}>{option}</option>)}
    </select>
  </label>
);

const ProgramStaffCard = ({ program, go }) => {
  const requests = program.meta.marketingRequests || [];
  return (
    <article className="staff-card">
      <div className="staff-card-top">
        <div>
          <div className="program-name">{program.name}</div>
          <div className="staff-card-date">{program.startDate || 'Date TBD'}</div>
        </div>
        <span className={`status-badge ${program.stageClass}`}>{program.stageLabel}</span>
      </div>

      <InfoField label="Missing information requested by Marketing" value={requests.length ? `${requests.length} item${requests.length === 1 ? '' : 's'}` : 'Nothing requested'} tone={requests.length ? 'warning' : 'ok'}/>

      <div className="request-list">
        {requests.length ? requests.map(item => (
          <span key={item} className="request-chip">{item}</span>
        )) : (
          <span className="request-chip ok">No open requests</span>
        )}
      </div>

      <InfoField label="Marketing update status" value={program.meta.marketingUpdate || 'No update yet'}/>
      <InfoField label="Public Preview status" value={program.meta.publicPreviewStatus || 'Not started'}/>

      <div className="program-card-footer">
        <span>Last updated {program.meta.lastUpdated || program.submittedDate}</span>
      </div>

      <div className="staff-actions">
        <button className="btn btn-sm btn-primary" onClick={() => go('intake', program.id)}>Complete Info</button>
        <button className="btn btn-sm" onClick={() => go('detail', program.id)}>Reply to Marketing</button>
      </div>
    </article>
  );
};

const MarketingCard = ({ program, onFlash, go }) => (
  <article className="marketing-card">
    <div className="marketing-card-top">
      <div>
        <div className="program-name">{program.name}</div>
        <div className="program-dept">{program.department}</div>
      </div>
      <div className="marketing-status-wrap">
        {program.meta.updatedForMarketing && <span className="recent-update-dot" title="Recently updated"/>}
        <span className={`status-badge ${program.stageClass}`}>{program.stageLabel}</span>
      </div>
    </div>

    <div className="marketing-card-grid">
      <InfoField label="Date" value={program.startDate || 'TBD'}/>
      <InfoField label="Missing info count" value={`${program.missing.length}`} tone={program.missing.length ? 'warning' : 'ok'}/>
      <InfoField label="Program staff owner" value={program.meta.programOwner || program.lead}/>
      <InfoField label="Marketing lead" value={program.meta.marketingLead || 'Nafis Ahmed'}/>
    </div>

    <div className="marketing-update-row">
      {program.meta.updatedForMarketing ? <span className="updated-pill">Updated</span> : <span className="updated-pill muted">No new update</span>}
      <span className="text-xs muted">Last updated {program.meta.lastUpdated || program.submittedDate}</span>
    </div>

    {program.meta.updateAlert && (
      <div className="update-alert">
        <span className="recent-update-dot" aria-hidden="true"/>
        <span>{program.meta.updateAlert}</span>
      </div>
    )}

    <div className="marketing-actions">
      <button className="btn btn-sm" onClick={() => onFlash(`Request Info sent for ${program.name}`)}>Request Info</button>
      <button className="btn btn-sm btn-primary" onClick={() => go('brief', program.id)}>Generate Brief</button>
      <button className="btn btn-sm" onClick={() => go('detail', program.id)}>View Details</button>
    </div>
  </article>
);

const CalendarTab = ({ programs }) => {
  if (!programs.length) {
    return <EmptyState icon="calendar" title="No upcoming programs" body="Try adjusting the calendar filters."/>;
  }

  const grouped = programs
    .slice()
    .sort((a, b) => parseDisplayDate(a.startDate) - parseDisplayDate(b.startDate))
    .reduce((acc, program) => {
      const key = program.startDate || 'Date TBD';
      if (!acc[key]) acc[key] = [];
      acc[key].push(program);
      return acc;
    }, {});

  return (
    <div className="calendar-list">
      {Object.entries(grouped).map(([date, items]) => (
        <section key={date} className="calendar-group card">
          <div className="calendar-group-head">
            <div className="calendar-date">{date}</div>
            <div className="text-xs muted">{items.length} upcoming program{items.length === 1 ? '' : 's'}</div>
          </div>
          <div className="calendar-items">
            {items.map(program => (
              <div key={program.id} className="calendar-item">
                <div className="calendar-main">
                  <div className="calendar-program">{program.name}</div>
                  <div className="calendar-meta">
                    <span>{program.department}</span>
                    <span>{program.meta.ageLabel || program.meta.ageGroup}</span>
                    <span>{program.meta.location}</span>
                    <span>{program.meta.programType}</span>
                  </div>
                </div>
                <div className="calendar-side">
                  <span className={`status-badge ${program.stageClass}`}>{program.stageLabel}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};

const PublicPreviewTab = ({ programs, onCopy, onFlash }) => {
  const visiblePrograms = programs.filter(program => program.meta.publicFacing === 'Yes' && program.meta.publicApproved);

  if (!visiblePrograms.length) {
    return <EmptyState icon="globe" title="No public previews ready" body="This mock view only shows public-facing programs that are approved."/>;
  }

  return (
    <div className="public-preview-grid">
      {visiblePrograms.map(program => (
        <article key={program.id} className="public-card">
          <div className="public-card-head">
            <div>
              <div className="public-program">{program.name}</div>
              <div className="public-meta">{program.startDate} | {program.meta.ageLabel || program.meta.ageGroup} | {program.meta.location}</div>
            </div>
            <span className="status-badge status-public">Approved</span>
          </div>

          <p className="public-description">{program.meta.publicDescription || program.description}</p>

          <div className="public-tag-row">
            <span className="tag-chip preset">{program.meta.theme}</span>
            <span className="tag-chip preset">{program.meta.programType}</span>
            <span className="tag-chip preset">Public-facing</span>
          </div>

          <a className="public-link" href={program.meta.registrationLink} target="_blank" rel="noreferrer">
            {program.meta.registrationLink}
          </a>

          <div className="public-actions">
            <button className="btn btn-sm" onClick={() => onFlash(`Mock public preview opened for ${program.name}`)}>Preview Public View</button>
            <button className="btn btn-sm" onClick={() => onCopy(program.meta.publicDescription || program.description)}>Copy Public Description</button>
            <button className="btn btn-sm btn-primary" onClick={() => onFlash(`${program.name} marked Ready for Website`)}>Ready for Website</button>
          </div>
        </article>
      ))}
    </div>
  );
};

const EmptyState = ({ icon, title, body }) => (
  <div className="empty-state card card-pad">
    <Icon name={icon} size={22}/>
    <div>
      <h3 className="h-sub">{title}</h3>
      <p className="text-sm muted mt-2">{body}</p>
    </div>
  </div>
);

const FutureAddOns = () => {
  const addOns = [
    {
      title: 'Meeting transcript sync',
      body: 'AI meeting notes could detect upcoming program updates and suggest changes to the program pipeline.',
    },
    {
      title: 'Meta Ads / Google Analytics connection',
      body: 'Campaign metrics could be connected automatically in the future.',
    },
    {
      title: 'Registration platform connection',
      body: 'Registrations could be pulled automatically instead of manually entered.',
    },
    {
      title: 'Social post linking',
      body: 'Social media posts could be linked back to a program card.',
    },
  ];

  return (
    <section className="future-addons-section">
      <div className="future-addons-head">
        <div>
          <h2 className="section-title">Future Add-ons</h2>
          <p className="section-sub">Optional ideas for later phases, not core prototype features.</p>
        </div>
        <span className="tag-chip preset">Future only</span>
      </div>
      <div className="future-addons-grid">
        {addOns.map(addOn => (
          <article key={addOn.title} className="future-addon-card">
            <strong>{addOn.title}</strong>
            <p>{addOn.body}</p>
          </article>
        ))}
      </div>
      <div className="future-addons-note">
        Future add-ons would require budget, training, privacy review, and approval.
      </div>
    </section>
  );
};

const InfoField = ({ label, value, tone }) => (
  <div className={`info-field ${tone || ''}`}>
    <span>{label}</span>
    <strong>{value}</strong>
  </div>
);

function getVisibleFilterKeys(role, activeTab, pipelineView) {
  if (role === 'staff') return STAFF_FILTER_KEYS;
  if (activeTab !== 'pipeline') return MARKETING_FILTER_KEYS;
  if (pipelineView === 'calendar') return CALENDAR_FILTER_KEYS;
  if (pipelineView === 'public') return PUBLIC_FILTER_KEYS;
  return MARKETING_FILTER_KEYS;
}

function filterByRoleTab(program, role, activeTab) {
  if (role === 'staff') {
    if (activeTab === 'my') return true;
    if (activeTab === 'needed') return program.meta.marketingRequests?.length > 0 || program.stageKey === 'needs-info';
    if (activeTab === 'requests') return program.meta.marketingRequests?.length > 0;
    if (activeTab === 'updates') return Boolean(program.meta.marketingUpdate);
    if (activeTab === 'public') return program.meta.publicFacing === 'Yes';
    return true;
  }

  if (activeTab === 'pipeline') return true;
  if (activeTab === 'recent') return Boolean(program.meta.updatedForMarketing);
  if (activeTab === 'missing') return program.stageKey === 'needs-info';
  if (activeTab === 'ready') return program.stageKey === 'in-review';
  if (activeTab === 'briefs') return program.stageKey === 'brief-ready';
  if (activeTab === 'results') return program.stageKey === 'results-pending';
  return true;
}

function matchesFilters(program, filters) {
  const meta = program.meta || {};
  return (!filters.ageGroup || meta.ageGroup === filters.ageGroup)
    && (!filters.programType || meta.programType === filters.programType)
    && (!filters.theme || meta.theme === filters.theme)
    && (!filters.location || meta.location === filters.location)
    && (!filters.status || program.stageLabel === filters.status)
    && (!filters.publicFacing || meta.publicFacing === filters.publicFacing);
}

function buildSummary(programs, role) {
  if (role === 'staff') {
    return [
      { label: 'My programs', value: programs.length },
      { label: 'Requests from Marketing', value: programs.filter(p => p.meta.marketingRequests?.length).length },
      { label: 'Public preview ready', value: programs.filter(p => p.meta.publicApproved).length },
    ];
  }

  return [
    { label: 'All programs', value: programs.length },
    { label: 'Recently updated', value: programs.filter(p => p.meta.updatedForMarketing).length },
    { label: 'Results pending', value: programs.filter(p => p.stageKey === 'results-pending').length },
  ];
}

function getSectionTitle(role, activeTab, pipelineView) {
  if (role === 'staff') return STAFF_TABS.find(tab => tab.key === activeTab)?.label || 'Program Staff View';
  if (activeTab === 'pipeline') {
    return pipelineView === 'cards'
      ? 'All Program Pipeline'
      : pipelineView === 'calendar'
        ? 'Calendar'
        : 'Public Preview';
  }
  return MARKETING_TABS.find(tab => tab.key === activeTab)?.label || 'Marketing View';
}

function renderMarketingContent({ programs, activeTab, pipelineView, onFlash, onCopy, go }) {
  if (!programs.length) {
    return <EmptyState icon="folder" title="No programs in this view" body="Try another tab or clear the current filters."/>;
  }

  if (pipelineView === 'calendar') return <CalendarTab programs={programs}/>;
  if (pipelineView === 'public') return <PublicPreviewTab programs={programs} onCopy={onCopy} onFlash={onFlash}/>;

  return (
    <div className="marketing-card-grid-wrap">
      {programs.map(program => (
        <MarketingCard key={program.id} program={program} onFlash={onFlash} go={go}/>
      ))}
    </div>
  );
}

function parseDisplayDate(value) {
  const parsed = Date.parse(value);
  return Number.isNaN(parsed) ? Number.MAX_SAFE_INTEGER : parsed;
}

window.Dashboard = Dashboard;
