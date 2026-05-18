// AI-Assisted Marketing Strategy Brief - first draft for communications review

const BRIEF_TAGS = {
  'PRG-2041': ['Youth', 'Camp', 'Rural Community', 'Recreation', 'Public-facing'],
  'PRG-2039': ['Children', 'Education', 'Main Site', 'Support', 'Public-facing'],
  'PRG-2037': ['Families', 'Nutrition', 'Food', 'Main Site', 'Public-facing'],
  'PRG-2035': ['Youth', 'Fundraising/Event', 'Community', 'Off-site', 'Public-facing'],
  'PRG-2032': ['Children', 'Education', 'Learning', 'Main Site', 'Internal learning'],
  'PRG-2030': ['Adults 50+', 'Senior', 'Health', 'Main Site', 'Public-facing'],
};

const getStrategyBrief = (program) => {
  const audience = program.audience || 'BGC families and community members';
  const missing = program.missing?.length ? program.missing : ['No major missing information flagged'];

  const briefs = {
    'PRG-2041': {
      summary: 'Promote Rural Youth Summer Camp as a safe, affordable summer option for rural families who need reliable programming during school break.',
      audience: 'Rural parents, caregivers, and youth-serving community partners.',
      coreMessage: 'A safe and supportive summer option that helps rural youth stay active, connected, and supervised.',
      channels: ['Website update', 'Newsletter', 'Partner network', 'Community groups', 'Public calendar listing'],
      timeline: [
        ['Now', 'Confirm approved camp photo and final public copy.'],
        ['4 weeks before', 'Publish website update and share partner network blurb.'],
        ['2 weeks before', 'Post reminder in community groups and newsletter.'],
        ['Program week', 'Collect attendance, photo notes, and partner feedback.'],
      ],
      assets: ['Approved rural camp photos', 'Outdoor youth activity image', 'Simple partner flyer'],
      external: ['Website update', 'Partner network', 'Community groups', 'Public calendar listing'],
      metrics: ['Registration clicks', 'Completed registrations', 'Partner referrals', 'Capacity filled'],
    },
    'PRG-2039': {
      summary: 'Support early after-school registration by giving families clear timing, capacity, and next-step information before fall schedules fill.',
      audience: 'Parents and caregivers of school-age children.',
      coreMessage: 'Affordable after-school support that keeps children safe, active, and connected.',
      channels: ['Website update', 'Newsletter', 'Social media post', 'Partner network', 'Public calendar listing'],
      timeline: [
        ['Now', 'Confirm final capacity and registration link.'],
        ['6 weeks before', 'Send current-family newsletter and school partner copy.'],
        ['3 weeks before', 'Post parent-facing reminder on social media.'],
        ['Final week', 'Share limited-spots reminder if capacity remains.'],
      ],
      assets: ['Approved classroom photo', 'Registration reminder graphic', 'School partner blurb'],
      external: ['Newsletter', 'Social media post', 'Partner network'],
      metrics: ['Email clicks', 'Registration starts', 'Capacity filled', 'Questions reduced'],
    },
    'PRG-2037': {
      summary: 'Position Nutrition Family Night as a welcoming, practical family program centered on food, connection, and simple takeaways.',
      audience: 'Families with children, especially current BGC families and nearby community members.',
      coreMessage: 'A friendly evening for families to share food, learn practical meal ideas, and connect with community support.',
      channels: ['Website update', 'Newsletter', 'Social media post', 'Community groups', 'Public calendar listing'],
      timeline: [
        ['Now', 'Collect registration link, approved photo, and final main message.'],
        ['3 weeks before', 'Publish website and public calendar listing.'],
        ['2 weeks before', 'Share social post and community group reminder.'],
        ['After program', 'Capture attendance and family feedback for learning.'],
      ],
      assets: ['Supper Club photos', 'Meal preparation photos', 'Family participation photos'],
      external: ['Website update', 'Newsletter', 'Community groups'],
      metrics: ['Registrations', 'Attendance', 'Family feedback', 'Photo availability for future use'],
    },
    'PRG-2035': {
      summary: 'Use the M.A.P. showcase to highlight youth stories, partner support, and program impact in a community-facing way.',
      audience: 'Community partners, donors, families, and youth-serving stakeholders.',
      coreMessage: 'See how youth stories, mentorship, and community support come together through M.A.P.',
      channels: ['Website update', 'Newsletter', 'Social media post', 'Partner network'],
      timeline: [
        ['Now', 'Finalize approved story points and partner mentions.'],
        ['4 weeks before', 'Prepare website story and newsletter feature.'],
        ['2 weeks before', 'Share social post with image or quote card.'],
        ['After event', 'Collect results and photos for follow-up story.'],
      ],
      assets: ['Showcase photo', 'Partner image set', 'Participant quote card'],
      external: ['Website update', 'Newsletter', 'Social media post', 'Partner network'],
      metrics: ['Story views', 'Newsletter clicks', 'Partner engagement', 'Post-program outcomes captured'],
    },
    'PRG-2030': {
      summary: 'Create a clear, accessible promotion plan for Senior Wellness Morning once the missing public details are confirmed.',
      audience: 'Adults 50+, caregivers, and community partners who support older adults.',
      coreMessage: 'A welcoming morning for movement, wellness, connection, and practical support.',
      channels: ['Website update', 'Newsletter', 'Partner network', 'Community groups', 'Public calendar listing'],
      timeline: [
        ['Now', 'Confirm registration link, accessibility details, and approved photo.'],
        ['3 weeks before', 'Share partner network blurb and public calendar listing.'],
        ['2 weeks before', 'Send newsletter item and branch reminder.'],
        ['Program week', 'Track attendance and questions for future senior programs.'],
      ],
      assets: ['Older adult wellness photos', 'Community activity photos', 'Simple printable poster'],
      external: ['Newsletter', 'Partner network', 'Community groups', 'Public calendar listing'],
      metrics: ['Registrations', 'Partner referrals', 'Attendance', 'Accessibility questions resolved'],
    },
  };

  return briefs[program.id] || {
    summary: `${program.name} needs a practical promotion plan using the approved program information and selected tags.`,
    audience,
    coreMessage: program.keyMessage || program.description || 'Clear program value, audience fit, and next step.',
    channels: ['Website update', 'Newsletter', 'Social media post', 'Public calendar listing'],
    timeline: [
      ['Now', 'Confirm required information and approval status.'],
      ['Next', 'Prepare public copy and channel-specific notes.'],
      ['Before program', 'Share reminder through selected channels.'],
      ['After program', 'Record results and learning for next time.'],
    ],
    assets: ['Approved program photo', 'Short public description', 'Simple social or poster graphic'],
    external: ['Website update', 'Newsletter', 'Public calendar listing'],
    metrics: ['Registrations', 'Attendance', 'Clicks', 'Follow-up questions'],
    missing,
  };
};

const Brief = ({ go, programId }) => {
  const program = PROGRAMS.find(p => p.id === programId) || PROGRAMS[0];
  const brief = getStrategyBrief(program);
  const tags = BRIEF_TAGS[program.id] || ['Program', 'Public-facing'];
  const missing = program.missing?.length ? program.missing : ['No major missing information flagged'];
  const [toast, setToast] = React.useState('');

  const flash = (message) => {
    setToast(message);
    setTimeout(() => setToast(''), 1800);
  };

  return (
    <div className="strategy-brief-page">
      <div className="page-header">
        <div>
          <button className="btn btn-sm btn-ghost" onClick={() => go('dashboard')} style={{ marginBottom: 6, marginLeft: -8 }}>
            Back to dashboard
          </button>
          <h1 className="page-title">AI-Assisted Marketing Strategy Brief</h1>
          <p className="page-sub">Generated from approved program information and selected tags for {program.name}.</p>
        </div>
        <div className="page-actions">
          <button className="btn" onClick={() => flash('Brief copied as draft')}>Copy Draft</button>
          <button className="btn" onClick={() => flash('Export prepared')}>Export</button>
          <button className="btn btn-primary" onClick={() => flash('Marked ready for communications review')}>
            Ready for Review
          </button>
        </div>
      </div>

      <div className="brief-review-note">
        <Icon name="sparkle" size={15}/>
        <span>This is a first draft for the communications team to review and edit.</span>
      </div>

      <section className="brief-hero-card">
        <div>
          <span className="summary-label">Program</span>
          <h2>{program.name}</h2>
          <p>{program.department} | {program.startDate || 'Date TBD'} | {program.lead}</p>
        </div>
        <div className="brief-tag-row">
          {tags.map(tag => <span key={tag} className="tag-chip preset">{tag}</span>)}
        </div>
      </section>

      <div className="brief-section-grid">
        <BriefSection title="Campaign Summary">
          <p>{brief.summary}</p>
        </BriefSection>

        <BriefSection title="Target Audience">
          <p>{brief.audience}</p>
        </BriefSection>

        <BriefSection title="Core Message">
          <p>{brief.coreMessage}</p>
        </BriefSection>

        <BriefSection title="Recommended Channels">
          <BriefPills items={brief.channels}/>
        </BriefSection>

        <BriefSection title="Suggested Promotion Timeline" wide>
          <div className="brief-timeline">
            {brief.timeline.map(([time, text]) => (
              <div key={time} className="brief-timeline-item">
                <strong>{time}</strong>
                <span>{text}</span>
              </div>
            ))}
          </div>
        </BriefSection>

        <BriefSection title="Asset Needs">
          <BriefList items={brief.assets}/>
        </BriefSection>

        <BriefSection title="External Communication Opportunities">
          <BriefPills items={brief.external}/>
        </BriefSection>

        <BriefSection title="Missing Information">
          <BriefList items={missing}/>
        </BriefSection>

        <BriefSection title="Success Metrics">
          <BriefList items={brief.metrics}/>
        </BriefSection>
      </div>

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
};

const BriefSection = ({ title, children, wide }) => (
  <section className={`brief-section-card ${wide ? 'wide' : ''}`}>
    <h3>{title}</h3>
    {children}
  </section>
);

const BriefPills = ({ items }) => (
  <div className="brief-pill-list">
    {items.map(item => <span key={item} className="tag-chip preset">{item}</span>)}
  </div>
);

const BriefList = ({ items }) => (
  <ul className="brief-clean-list">
    {items.map(item => <li key={item}>{item}</li>)}
  </ul>
);

window.Brief = Brief;
