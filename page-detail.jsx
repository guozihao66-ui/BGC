// Program Detail page - role-based shared view for resolving missing information

const DETAIL_ROLES = [
  { key: 'staff', label: 'Program Staff View' },
  { key: 'marketing', label: 'Marketing View' },
];

const DETAIL_STATUS = {
  submitted: { label: 'New Request', cls: 'status-new' },
  'needs-info': { label: 'Missing Info', cls: 'status-missing' },
  'in-review': { label: 'Ready for Marketing', cls: 'status-ready' },
  'brief-ready': { label: 'Marketing in Progress', cls: 'status-progress' },
  'campaign-live': { label: 'Public View Ready', cls: 'status-public' },
  'results-pending': { label: 'Results Pending', cls: 'status-results' },
  completed: { label: 'Completed', cls: 'status-completed' },
};

const DETAIL_META = {
  'PRG-2041': {
    ageGroup: 'Youth',
    programType: 'Camp',
    registrationLink: 'https://bgclondon.org/rural-youth-camp',
    lastUpdated: 'Today, 9:12 AM',
    updateAlert: 'Registration link changed',
    publicPreviewStatus: 'Preview copy ready',
    campaignStatus: 'Brief in progress, waiting on final approved photo',
    marketingBrief: 'Position the camp as a low-cost summer support for rural youth, with emphasis on safety, transportation, and connection.',
    assetSuggestions: [
      { name: '2025 Rural Camp Outdoor Activities', tag: 'Rural + Camp', lastUsed: 'Aug 12, 2025' },
      { name: 'Outdoor Youth Activity Photos', tag: 'Youth + Recreation', lastUsed: 'Jul 30, 2025' },
      { name: 'Community Partner Visit Images', tag: 'Rural Community', lastUsed: 'Jun 18, 2025' },
    ],
    requiredFields: [
      ['Program name', 'Completed'],
      ['Date and time', 'Completed'],
      ['Location', 'Completed'],
      ['Registration link', 'Completed'],
      ['Short public description', 'Completed'],
      ['Approved image', 'Requested'],
    ],
    missing: [
      ['Registration link', 'Completed'],
      ['Final capacity', 'Completed'],
      ['Program photo', 'Requested'],
      ['Public description', 'Completed'],
      ['Approval deadline', 'Requested'],
      ['Final date/time', 'Completed'],
    ],
    marketingRequests: ['Confirm which camp photo has parent permission', 'Share approval deadline for public posting'],
    comments: [
      ['Nafis Ahmed', 'Marketing', 'Could you confirm which camp photo has parent permission?', 'Today, 9:20 AM'],
      ['Rural Program Manager', 'Program Staff', 'Yes, I will upload the approved outdoor group photo today.', 'Today, 10:05 AM'],
    ],
    changes: [
      ['Registration link changed', 'Today, 9:12 AM'],
      ['Description edited', 'Yesterday, 3:40 PM'],
      ['Program manager replied to comment', 'Yesterday, 2:15 PM'],
    ],
  },
  'PRG-2039': {
    ageGroup: 'Children',
    programType: 'Education',
    registrationLink: 'https://bgclondon.org/after-school',
    lastUpdated: 'Yesterday, 4:30 PM',
    updateAlert: 'Program manager replied to comment',
    publicPreviewStatus: 'Waiting for approval',
    campaignStatus: 'Ready for channel planning after final capacity is confirmed',
    marketingBrief: 'Help families understand after-school registration, capacity, timing, and how to reserve a spot early.',
    assetSuggestions: [
      { name: 'After-school Classroom Group Photo', tag: 'Children + Education', lastUsed: 'Sep 8, 2025' },
      { name: 'Registration Reminder Poster Template', tag: 'Education', lastUsed: 'Aug 26, 2025' },
    ],
    requiredFields: [
      ['Program name', 'Completed'],
      ['Date and time', 'Completed'],
      ['Location', 'Completed'],
      ['Registration link', 'Requested'],
      ['Short public description', 'Completed'],
      ['Final capacity', 'Missing'],
    ],
    missing: [
      ['Registration link', 'Requested'],
      ['Final capacity', 'Missing'],
      ['Program photo', 'Completed'],
      ['Public description', 'Completed'],
      ['Approval deadline', 'Requested'],
      ['Final date/time', 'Completed'],
    ],
    marketingRequests: ['Confirm final capacity', 'Confirm approval deadline'],
    comments: [
      ['Nafis Ahmed', 'Marketing', 'Can you confirm final capacity before we prepare the newsletter blurb?', 'Yesterday, 4:35 PM'],
      ['Children & Youth Lead', 'Program Staff', 'Capacity may be 60, but I am waiting on room confirmation.', 'Today, 8:45 AM'],
    ],
    changes: [
      ['Program manager replied to comment', 'Today, 8:45 AM'],
      ['Description edited', 'Yesterday, 4:30 PM'],
      ['Program date updated', 'May 14, 2026, 1:10 PM'],
    ],
  },
  'PRG-2037': {
    ageGroup: 'Families',
    programType: 'Nutrition',
    registrationLink: '',
    lastUpdated: '2 days ago',
    updateAlert: '',
    publicPreviewStatus: 'Not ready for preview',
    campaignStatus: 'Blocked until registration link and approved photo are added',
    marketingBrief: 'Public message should make the program feel practical, welcoming, and easy for families to join.',
    assetSuggestions: [
      { name: 'Supper Club Family Dinner Photos', tag: 'Nutrition + Food', lastUsed: 'Feb 14, 2026' },
      { name: 'Meal Preparation Workshop Images', tag: 'Nutrition', lastUsed: 'Jan 29, 2026' },
      { name: 'Family Participation Photos', tag: 'Families + Food', lastUsed: 'Nov 22, 2025' },
    ],
    requiredFields: [
      ['Program name', 'Completed'],
      ['Date and time', 'Completed'],
      ['Location', 'Completed'],
      ['Registration link', 'Missing'],
      ['Short public description', 'Requested'],
      ['Approved image', 'Missing'],
    ],
    missing: [
      ['Registration link', 'Missing'],
      ['Final capacity', 'Completed'],
      ['Program photo', 'Missing'],
      ['Public description', 'Requested'],
      ['Approval deadline', 'Requested'],
      ['Final date/time', 'Completed'],
    ],
    marketingRequests: ['Add registration link', 'Upload one approved photo', 'Clarify main message'],
    comments: [
      ['Nafis Ahmed', 'Marketing', 'We need the registration link and one approved photo before this can move to public preview.', '2 days ago'],
      ['Nutrition Coordinator', 'Program Staff', 'I can add the link after the form is approved by admin.', 'Yesterday'],
    ],
    changes: [
      ['Description edited', '2 days ago, 2:05 PM'],
      ['New photo requested', '2 days ago, 11:35 AM'],
      ['Capacity confirmed', 'May 12, 2026, 4:00 PM'],
    ],
  },
  'PRG-2035': {
    ageGroup: 'Youth',
    programType: 'Fundraising/Event',
    registrationLink: 'https://bgclondon.org/map-showcase',
    lastUpdated: 'Today, 11:05 AM',
    updateAlert: 'New photo uploaded',
    publicPreviewStatus: 'Public page approved',
    campaignStatus: 'Public view ready, results pending after event',
    marketingBrief: 'Celebrate youth stories, partner support, and visible program outcomes from the showcase.',
    assetSuggestions: [
      { name: 'M.A.P. Showcase Stage Photo', tag: 'Youth + Event', lastUsed: 'May 18, 2026' },
      { name: 'Partner Story Image Set', tag: 'Community', lastUsed: 'Apr 9, 2026' },
      { name: 'Youth Participant Quote Card', tag: 'Fundraising/Event', lastUsed: 'Mar 21, 2026' },
    ],
    requiredFields: [
      ['Program name', 'Completed'],
      ['Date and time', 'Completed'],
      ['Location', 'Completed'],
      ['Registration link', 'Completed'],
      ['Short public description', 'Completed'],
      ['Approved image', 'Completed'],
    ],
    missing: [
      ['Registration link', 'Completed'],
      ['Final capacity', 'Completed'],
      ['Program photo', 'Completed'],
      ['Public description', 'Completed'],
      ['Approval deadline', 'Completed'],
      ['Final date/time', 'Completed'],
    ],
    marketingRequests: ['Send attendance and partner notes after the showcase'],
    comments: [
      ['Jordan Beckett', 'Marketing', 'Public preview is approved. Please send results after the showcase.', 'Today, 11:10 AM'],
      ['M.A.P. Lead', 'Program Staff', 'Will do. We will collect attendance and partner notes.', 'Today, 11:28 AM'],
    ],
    changes: [
      ['New photo uploaded', 'Today, 11:05 AM'],
      ['Public view approved', 'Today, 10:30 AM'],
      ['Registration link changed', 'Yesterday, 5:15 PM'],
    ],
  },
  'PRG-2032': {
    ageGroup: 'Children',
    programType: 'Education',
    registrationLink: 'https://bgclondon.org/reading-buddies',
    lastUpdated: 'Apr 18, 2026',
    updateAlert: '',
    publicPreviewStatus: 'Internal only',
    campaignStatus: 'Completed and learning logged',
    marketingBrief: 'Archived internal learning note for future literacy programs.',
    assetSuggestions: [],
    requiredFields: [
      ['Program name', 'Completed'],
      ['Date and time', 'Completed'],
      ['Location', 'Completed'],
      ['Registration link', 'Completed'],
      ['Short public description', 'Completed'],
      ['Approved image', 'Completed'],
    ],
    missing: [
      ['Registration link', 'Completed'],
      ['Final capacity', 'Completed'],
      ['Program photo', 'Completed'],
      ['Public description', 'Completed'],
      ['Approval deadline', 'Completed'],
      ['Final date/time', 'Completed'],
    ],
    marketingRequests: [],
    comments: [
      ['Nafis Ahmed', 'Marketing', 'Learning note is logged for future literacy programs.', 'Apr 18, 2026'],
    ],
    changes: [
      ['Results logged', 'Apr 18, 2026, 3:10 PM'],
      ['Description archived', 'Apr 18, 2026, 2:35 PM'],
      ['Learning note added', 'Apr 18, 2026, 1:20 PM'],
    ],
  },
  'PRG-2030': {
    ageGroup: 'Adults 50+',
    programType: 'Senior',
    registrationLink: '',
    lastUpdated: '3 days ago',
    updateAlert: '',
    publicPreviewStatus: 'Not started',
    campaignStatus: 'New request, missing public message and approved assets',
    marketingBrief: 'Draft a calm, accessible wellness message for adults 50+ once public-facing details are confirmed.',
    assetSuggestions: [
      { name: 'Older Adult Wellness Morning Photos', tag: 'Senior + Health', lastUsed: 'Mar 6, 2026' },
      { name: 'Community Activity Group Images', tag: 'Adults 50+ + Community', lastUsed: 'Feb 20, 2026' },
      { name: 'Accessible Program Room Setup', tag: 'Senior', lastUsed: 'Jan 15, 2026' },
    ],
    requiredFields: [
      ['Program name', 'Completed'],
      ['Date and time', 'Requested'],
      ['Location', 'Completed'],
      ['Registration link', 'Missing'],
      ['Short public description', 'Requested'],
      ['Approved image', 'Missing'],
    ],
    missing: [
      ['Registration link', 'Missing'],
      ['Final capacity', 'Completed'],
      ['Program photo', 'Missing'],
      ['Public description', 'Requested'],
      ['Approval deadline', 'Missing'],
      ['Final date/time', 'Requested'],
    ],
    marketingRequests: ['Add key message', 'Upload approved photos', 'Confirm public-facing status'],
    comments: [
      ['Jordan Beckett', 'Marketing', 'Can you add accessibility details and confirm whether this should be public-facing?', '3 days ago'],
      ['Seniors Program Lead', 'Program Staff', 'Yes, I will confirm with the branch team and update the record.', '2 days ago'],
    ],
    changes: [
      ['Program date updated', '3 days ago, 10:45 AM'],
      ['Asset notes requested', '3 days ago, 9:30 AM'],
      ['Contact person updated', 'May 11, 2026, 2:00 PM'],
    ],
  },
};

const ProgramDetail = ({ go, programId }) => {
  const program = PROGRAMS.find(p => p.id === programId) || PROGRAMS[0];
  const meta = DETAIL_META[program.id] || DETAIL_META['PRG-2041'];
  const status = DETAIL_STATUS[program.status] || DETAIL_STATUS.submitted;
  const [activeRole, setActiveRole] = React.useState('staff');
  const [toast, setToast] = React.useState('');

  const flash = (message) => {
    setToast(message);
    setTimeout(() => setToast(''), 1800);
  };

  return (
    <div className="detail-page">
      <div className="page-header detail-header">
        <div>
          <button className="btn btn-sm btn-ghost" onClick={() => go('dashboard')} style={{ marginBottom: 6, marginLeft: -8 }}>
            Back to pipeline
          </button>
          <h1 className="page-title">Program Detail</h1>
          <p className="page-sub">One shared place for Program and Marketing to resolve missing information without long email threads.</p>
        </div>
        <div className="page-actions">
          <button className="btn" onClick={() => go('intake', program.id)}>Edit Intake</button>
          <button className="btn btn-primary" onClick={() => go('brief', program.id)}>Generate Brief</button>
        </div>
      </div>

      <div className="detail-role-tabs" role="tablist" aria-label="Program detail role views">
        {DETAIL_ROLES.map(role => (
          <button
            key={role.key}
            className={`role-switch-btn ${activeRole === role.key ? 'active' : ''}`}
            onClick={() => setActiveRole(role.key)}
            role="tab"
            aria-selected={activeRole === role.key}
          >
            {role.label}
          </button>
        ))}
      </div>

      <section className="detail-summary-card">
        <div className="detail-summary-intro">
          <span className="summary-label">Program Summary Card</span>
        </div>
        <div>
          <div className="program-name detail-title">{program.name}</div>
          <div className="program-dept">{program.department}</div>
        </div>
        <span className={`status-badge ${status.cls}`}>{status.label}</span>
        <DetailField label="Date" value={program.startDate || 'TBD'}/>
        <DetailField label="Age group" value={meta.ageGroup || program.audience}/>
        <DetailField label="Program type" value={meta.programType || 'Program'}/>
        <DetailField label="Registration link" value={meta.registrationLink || 'Not added yet'} link={Boolean(meta.registrationLink)}/>
        <DetailField label="Last updated" value={meta.lastUpdated || program.submittedDate}/>
      </section>

      {meta.updateAlert && (
        <div className="detail-update-alert">
          <span className="recent-update-dot" aria-hidden="true"/>
          <strong>Updated for Marketing</strong>
          <span>{meta.updateAlert}</span>
        </div>
      )}

      {activeRole === 'staff'
        ? <ProgramStaffDetail program={program} meta={meta} go={go} onFlash={flash}/>
        : <MarketingDetail program={program} meta={meta} onFlash={flash}/>}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
};

const ProgramStaffDetail = ({ program, meta, go, onFlash }) => {
  const [replyTarget, setReplyTarget] = React.useState('');
  const [replyText, setReplyText] = React.useState('');
  const requests = meta.marketingRequests.length ? meta.marketingRequests : ['No open marketing requests'];

  const sendReply = () => {
    if (!replyText.trim()) {
      onFlash('Add a short reply before sending');
      return;
    }
    onFlash('Mock reply sent to Marketing');
    setReplyText('');
    setReplyTarget('');
  };

  return (
    <div className="detail-role-view">
      <section className="staff-action-banner">
        <div>
          <strong>Program staff next step</strong>
          <span>Use Complete Info to open the intake form for this program, or Reply to Marketing without leaving the detail page.</span>
        </div>
        <button className="btn btn-primary" onClick={() => go('intake', program.id)}>Open Intake Form</button>
      </section>

      <section className="detail-panel">
        <div className="detail-panel-head">
          <h2 className="section-title">Required Fields</h2>
          <span className="text-xs muted">What program staff need to complete</span>
        </div>
        <div className="required-field-grid">
          {meta.requiredFields.map(([item, status]) => (
            <MiniStatus key={item} label={item} status={status}/>
          ))}
        </div>
      </section>

      <div className="detail-grid">
        <section className="detail-panel">
          <div className="detail-panel-head">
            <h2 className="section-title">Missing Information</h2>
            <span className="text-xs muted">Marketing follow-up items</span>
          </div>
          <div className="request-action-list">
            {requests.map(request => (
              <div key={request} className="request-action-item">
                <span>{request}</span>
                <div className="staff-actions-inline">
                  <button className="btn btn-sm btn-primary" onClick={() => go('intake', program.id)}>Complete Info</button>
                  <button className="btn btn-sm" onClick={() => {
                    setReplyTarget(request);
                    setReplyText(`Hi Marketing team, update on "${request}": `);
                  }}>Reply</button>
                </div>
              </div>
            ))}
          </div>
          {replyTarget && (
            <div className="staff-reply-box">
              <div>
                <strong>Reply to Marketing</strong>
                <span>{replyTarget}</span>
              </div>
              <textarea
                className="textarea"
                rows="3"
                value={replyText}
                onChange={event => setReplyText(event.target.value)}
                placeholder="Type a short update for Marketing..."
              />
              <div className="staff-actions-inline">
                <button className="btn btn-sm" onClick={() => setReplyTarget('')}>Cancel</button>
                <button className="btn btn-sm btn-primary" onClick={sendReply}>Send Mock Reply</button>
              </div>
            </div>
          )}
        </section>

        <section className="detail-panel">
          <div className="detail-panel-head">
            <h2 className="section-title">Public Preview</h2>
            <span className="text-xs muted">What can be shared outside the team</span>
          </div>
          <div className="public-preview-mini">
            <strong>{program.name}</strong>
            <p>{program.description}</p>
            <DetailField label="Preview status" value={meta.publicPreviewStatus}/>
            <DetailField label="Registration link" value={meta.registrationLink || 'Not added yet'} link={Boolean(meta.registrationLink)}/>
          </div>
        </section>
      </div>
    </div>
  );
};

const MarketingDetail = ({ meta, onFlash }) => (
  <div className="detail-role-view">
    <div className="detail-grid">
      <section className="detail-panel">
        <div className="detail-panel-head">
          <h2 className="section-title">Missing Info Checklist</h2>
          <span className="text-xs muted">Mock follow-up status</span>
        </div>
        <div className="checklist-stack">
          {meta.missing.map(([item, itemStatus]) => (
            <ChecklistItem key={item} item={item} status={itemStatus} onFlash={onFlash}/>
          ))}
        </div>
      </section>

      <section className="detail-panel">
        <div className="detail-panel-head">
          <h2 className="section-title">Comments</h2>
          <button className="btn btn-sm" onClick={() => onFlash('Comment box opened')}>Add Comment</button>
        </div>
        <div className="comment-thread">
          {meta.comments.map(([name, role, text, time]) => (
            <CommentItem key={`${name}-${time}`} name={name} role={role} text={text} time={time}/>
          ))}
        </div>
      </section>
    </div>

    <div className="detail-grid">
      <section className="detail-panel">
        <div className="detail-panel-head">
          <h2 className="section-title">Asset Suggestions</h2>
          <span className="text-xs muted">Suggested from program tags</span>
        </div>
        <AssetSuggestions assets={meta.assetSuggestions} onFlash={onFlash}/>
      </section>

      <section className="detail-panel">
        <div className="detail-panel-head">
          <h2 className="section-title">Marketing Brief</h2>
          <button className="btn btn-sm btn-primary" onClick={() => onFlash('Brief draft opened')}>Generate Brief</button>
        </div>
        <div className="brief-preview-box">{meta.marketingBrief}</div>
      </section>
    </div>

    <section className="detail-panel">
      <div className="detail-panel-head">
        <h2 className="section-title">Campaign Status</h2>
        <span className="text-xs muted">Simulated workflow status</span>
      </div>
      <div className="campaign-status-box">
        <span className="status-badge status-progress">Campaign status</span>
        <strong>{meta.campaignStatus}</strong>
      </div>
    </section>

    <section className="detail-panel">
      <div className="detail-panel-head">
        <h2 className="section-title">Change Log</h2>
        <span className="text-xs muted">Recent mock activity with timestamps</span>
      </div>
      <div className="change-log">
        {meta.changes.map(([change, time]) => (
          <ChangeItem key={`${change}-${time}`} change={change} time={time}/>
        ))}
      </div>
    </section>
  </div>
);

const DetailField = ({ label, value, link }) => (
  <div className="detail-field">
    <span>{label}</span>
    {link ? <a href={value} target="_blank" rel="noreferrer">{value}</a> : <strong>{value}</strong>}
  </div>
);

const MiniStatus = ({ label, status }) => (
  <div className="mini-status">
    <span>{label}</span>
    <strong className={`check-status ${status.toLowerCase()}`}>{status}</strong>
  </div>
);

const AssetSuggestions = ({ assets, onFlash }) => {
  if (!assets.length) {
    return (
      <div className="asset-empty-warning">
        <strong>New photos may be needed for this program.</strong>
        <span>No matching past assets were found in this simulated library.</span>
      </div>
    );
  }

  return (
    <div className="asset-card-grid">
      {assets.map(asset => (
        <article key={asset.name} className="asset-suggestion-card">
          <div>
            <strong>{asset.name}</strong>
            <span>Related tag: {asset.tag}</span>
            <span>Last used: {asset.lastUsed}</span>
          </div>
          <button className="btn btn-sm" onClick={() => onFlash(`${asset.name}: added to campaign draft`)}>
            Use for campaign
          </button>
        </article>
      ))}
    </div>
  );
};

const ChecklistItem = ({ item, status, onFlash }) => (
  <div className="checklist-item">
    <div>
      <div className="checklist-name">{item}</div>
      <span className={`check-status ${status.toLowerCase()}`}>{status}</span>
    </div>
    <div className="checklist-actions">
      <button className="btn btn-sm" onClick={() => onFlash(`${item}: owner tagged`)}>Tag Owner</button>
      <button className="btn btn-sm" onClick={() => onFlash(`${item}: update requested`)}>Request Update</button>
      <button className="btn btn-sm btn-primary" onClick={() => onFlash(`${item}: marked complete`)}>Mark Complete</button>
    </div>
  </div>
);

const CommentItem = ({ name, role, text, time }) => (
  <div className="comment-item">
    <div className="avatar">{name.split(' ').map(part => part[0]).join('').slice(0, 2)}</div>
    <div>
      <div className="comment-meta">
        <strong>{name}</strong>
        <span>{role}</span>
        <span>{time}</span>
      </div>
      <p>{text}</p>
    </div>
  </div>
);

const ChangeItem = ({ change, time }) => (
  <div className="change-item">
    <span className="change-dot"/>
    <div>
      <strong>{change}</strong>
      <div className="change-time">{time}</div>
    </div>
  </div>
);

window.ProgramDetail = ProgramDetail;
