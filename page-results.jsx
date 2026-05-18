// Results & Learning page - mock manual entry after programs are completed

const RESULTS_DATA = {
  'PRG-2032': {
    targetRegistrations: 60,
    actualRegistrations: 57,
    finalAttendance: 52,
    targetParentReach: 3500,
    actualReach: 4200,
    channels: [
      ['Facebook', '820', '44', '18 comments / shares', '8', 'Helpful reminder, but not the main driver.'],
      ['Newsletter', '1,650', '176', '42 opens-to-clicks', '24', 'Best conversion from current BGC families.'],
      ['Website', '930', '58', 'Program page visits', '10', 'Useful for families who needed details before registering.'],
      ['Partner Network', '800', '34', 'School referrals', '15', 'School flyer helped reach the right audience.'],
    ],
    feedback: {
      audience: 'Yes. Most registrations came from families with children in the target age range.',
      worked: 'Newsletter and school partner outreach were clear, trusted, and easy for families to act on.',
      notWorked: 'Social media helped awareness, but did not drive as many registrations as direct family channels.',
      repeat: 'Repeat the newsletter plus partner flyer combination for similar literacy or school-year programs.',
    },
    learning: {
      bestChannel: 'Newsletter',
      bottleneck: 'Capacity was the larger constraint once families understood the program.',
      recommendation: 'Open intake earlier and prepare a waitlist message when demand is close to capacity.',
    },
  },
  'PRG-2035': {
    targetRegistrations: 30,
    actualRegistrations: 34,
    finalAttendance: 31,
    targetParentReach: 2500,
    actualReach: 3900,
    channels: [
      ['Facebook', '1,120', '64', '29 reactions / shares', '7', 'Good community awareness for the showcase.'],
      ['Newsletter', '1,300', '142', 'Strong donor/partner clicks', '12', 'Best for supporters and existing contacts.'],
      ['Website', '980', '72', 'Story page visits', '6', 'Useful for program context and partner recognition.'],
      ['Partner Network', '500', '35', 'Direct partner replies', '9', 'Partners shared with relevant community contacts.'],
    ],
    feedback: {
      audience: 'Mostly yes. Partners and existing supporters engaged well, but some youth audience outreach came late.',
      worked: 'Participant story angle and partner mentions made the campaign feel concrete and community-centered.',
      notWorked: 'Video assets arrived too late to use in the first promotion wave.',
      repeat: 'Collect quote cards and approved photos before the first newsletter draft.',
    },
    learning: {
      bestChannel: 'Newsletter',
      bottleneck: 'Approved story assets were not ready early enough.',
      recommendation: 'Create a simple pre-event asset checklist for showcase-style campaigns.',
    },
  },
  'PRG-2037': {
    targetRegistrations: 40,
    actualRegistrations: 32,
    finalAttendance: 29,
    targetParentReach: 3000,
    actualReach: 2600,
    channels: [
      ['Facebook', '920', '51', '22 comments / shares', '9', 'Good family discussion but needed earlier posting.'],
      ['Newsletter', '860', '74', 'Solid clicks from existing families', '11', 'Worked well once registration link was ready.'],
      ['Website', '420', '28', 'Program page visits', '4', 'Low traffic because page was published late.'],
      ['Partner Network', '400', '19', 'Community partner shares', '8', 'Local partner reminders helped final attendance.'],
    ],
    feedback: {
      audience: 'Partially. Families who attended were a strong fit, but promotion started too late to reach more new families.',
      worked: 'Practical food message and family-friendly language were well received.',
      notWorked: 'Missing registration link and approved photo delayed the public listing.',
      repeat: 'Use warm meal-prep photos and keep the message practical and low-pressure.',
    },
    learning: {
      bestChannel: 'Newsletter',
      bottleneck: 'Missing registration link delayed launch.',
      recommendation: 'Require registration link before marking Nutrition programs ready for public promotion.',
    },
  },
  'PRG-2030': {
    targetRegistrations: 50,
    actualRegistrations: 41,
    finalAttendance: 38,
    targetParentReach: 1800,
    actualReach: 2100,
    channels: [
      ['Facebook', '520', '22', 'Caregiver comments', '5', 'Helpful for caregivers, less direct for older adults.'],
      ['Newsletter', '740', '65', 'Good click-through', '13', 'Worked well for existing BGC families and caregivers.'],
      ['Website', '390', '20', 'Event detail visits', '6', 'Useful once accessibility details were added.'],
      ['Partner Network', '450', '31', 'Community partner referrals', '17', 'Best fit for older adult outreach.'],
    ],
    feedback: {
      audience: 'Yes. Partner referrals helped reach adults 50+ and caregivers who were not already on BGC lists.',
      worked: 'Clear accessibility details and partner sharing made the event feel approachable.',
      notWorked: 'Photos were not ready early enough, so the first reminder was text-heavy.',
      repeat: 'Repeat partner network outreach and prepare a simple poster earlier.',
    },
    learning: {
      bestChannel: 'Partner Network',
      bottleneck: 'Approved photos and accessibility details were late.',
      recommendation: 'For senior programs, confirm accessibility details and partner copy before launch.',
    },
  },
};

const Results = ({ go }) => {
  const programOptions = PROGRAMS.filter(program => RESULTS_DATA[program.id]);
  const [activeProgramId, setActiveProgramId] = React.useState(programOptions[0]?.id || PROGRAMS[0].id);
  const program = PROGRAMS.find(item => item.id === activeProgramId) || PROGRAMS[0];
  const results = RESULTS_DATA[activeProgramId] || RESULTS_DATA[programOptions[0]?.id];
  const fillRate = Math.round((results.actualRegistrations / results.targetRegistrations) * 100);

  return (
    <div className="results-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Results & Learning</h1>
          <p className="page-sub">A simple manual-entry page for recording campaign results and program outcomes after completion.</p>
        </div>
        <div className="page-actions">
          <button className="btn" onClick={() => go('dashboard')}>Back to Pipeline</button>
          <button className="btn btn-primary">Save Learning Note</button>
        </div>
      </div>

      <div className="mock-data-note">
        <strong>Mock prototype:</strong>
        <span>These numbers are sample data and would be entered manually by the team in this version.</span>
      </div>

      <section className="results-selector-card">
        <label className="filter-select results-selector">
          <span>Program selector</span>
          <select value={activeProgramId} onChange={event => setActiveProgramId(event.target.value)}>
            {programOptions.map(option => (
              <option key={option.id} value={option.id}>{option.name}</option>
            ))}
          </select>
        </label>
        <div>
          <h2>{program.name}</h2>
          <p>{program.department} | {program.startDate || 'Date TBD'} | {program.lead}</p>
        </div>
      </section>

      <div className="results-tracker-layout">
        <section className="results-panel">
          <div className="results-panel-head">
            <h2 className="section-title">Target vs Actual</h2>
            <span className="text-xs muted">Manual post-program entry</span>
          </div>
          <div className="target-grid">
            <ResultMetric label="Target registrations" value={results.targetRegistrations}/>
            <ResultMetric label="Actual registrations" value={results.actualRegistrations}/>
            <ResultMetric label="Final attendance" value={results.finalAttendance}/>
            <ResultMetric label="Target parent reach" value={results.targetParentReach.toLocaleString()}/>
            <ResultMetric label="Actual reach" value={results.actualReach.toLocaleString()}/>
          </div>
        </section>

        <section className="results-tracker-card">
          <div>
            <h2 className="section-title">Results Tracker</h2>
            <p className="section-sub">Quick snapshot for post-program learning.</p>
          </div>
          <div className="fill-rate-ring" style={{ '--fill-rate': `${Math.min(fillRate, 100) * 3.6}deg` }}>
            <div>
              <strong>{fillRate}%</strong>
              <span>Fill Rate</span>
            </div>
          </div>
          <div className="lead-time-box">
            <strong>{program.leadTime || 'TBD'}d</strong>
            <span>Avg Lead Time</span>
          </div>
        </section>
      </div>

      <section className="results-panel">
        <div className="results-panel-head">
          <h2 className="section-title">Channel Results</h2>
          <span className="text-xs muted">Sample channels and notes</span>
        </div>
        <div className="results-table-wrap">
          <table className="table results-table">
            <thead>
              <tr>
                <th>Channel</th>
                <th>Reach</th>
                <th>Clicks</th>
                <th>Engagement</th>
                <th>Registrations</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              {results.channels.map(([channel, reach, clicks, engagement, registrations, notes]) => (
                <tr key={channel}>
                  <td><strong>{channel}</strong></td>
                  <td>{reach}</td>
                  <td>{clicks}</td>
                  <td>{engagement}</td>
                  <td>{registrations}</td>
                  <td>{notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="results-grid">
        <section className="results-panel">
          <div className="results-panel-head">
            <h2 className="section-title">Program Team Feedback</h2>
            <button className="btn btn-sm">Edit Feedback</button>
          </div>
          <div className="feedback-stack">
            <FeedbackItem question="Did the program reach the right audience?" answer={results.feedback.audience}/>
            <FeedbackItem question="What worked well?" answer={results.feedback.worked}/>
            <FeedbackItem question="What did not work?" answer={results.feedback.notWorked}/>
            <FeedbackItem question="What should we repeat next time?" answer={results.feedback.repeat}/>
          </div>
        </section>

        <section className="results-panel">
          <div className="results-panel-head">
            <h2 className="section-title">Marketing Learning Summary</h2>
            <span className="text-xs muted">Used to improve next brief</span>
          </div>
          <div className="learning-summary">
            <ResultLearning label="Best-performing channel" value={results.learning.bestChannel}/>
            <ResultLearning label="Main bottleneck" value={results.learning.bottleneck}/>
            <ResultLearning label="Recommendation for next campaign" value={results.learning.recommendation}/>
          </div>
        </section>
      </div>

      <section className="future-option-card">
        <div>
          <h2 className="section-title">Future option</h2>
          <p>Future integration: Meta Ads, Google Analytics, or registration platforms could connect metrics automatically.</p>
        </div>
        <span className="tag-chip preset">Not built in prototype</span>
      </section>
    </div>
  );
};

const ResultMetric = ({ label, value }) => (
  <div className="result-metric">
    <span>{label}</span>
    <strong>{value}</strong>
  </div>
);

const FeedbackItem = ({ question, answer }) => (
  <div className="feedback-item">
    <span>{question}</span>
    <p>{answer}</p>
  </div>
);

const ResultLearning = ({ label, value }) => (
  <div className="result-learning-item">
    <span>{label}</span>
    <strong>{value}</strong>
  </div>
);

window.Results = Results;
