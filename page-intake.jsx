// Simple program intake form for department staff

const PROGRAM_TEMPLATES = [
  {
    key: 'youth',
    name: 'Youth Program Template',
    icon: 'users',
    values: {
      department: 'Youth Leadership',
      ageGroup: 'Youth',
      programType: 'Education',
      fee: '$0',
      capacity: '25',
      keyTakeaway: 'A supportive program that helps youth build confidence, skills, and connection.',
      channels: ['website', 'newsletter', 'social'],
      mainMessage: 'A safe and welcoming space for youth to learn, connect, and grow.',
    },
  },
  {
    key: 'rural',
    name: 'Rural Program Template',
    icon: 'folder',
    values: {
      department: 'Rural Children & Youth',
      ageGroup: 'Youth',
      programType: 'Rural',
      location: 'Rural Community',
      fee: '$0',
      capacity: '20',
      keyTakeaway: 'A practical program designed for rural families and local access needs.',
      channels: ['partner', 'poster', 'newsletter'],
      mainMessage: 'BGC brings safe, supportive programming closer to rural families.',
    },
  },
  {
    key: 'nutrition',
    name: 'Nutrition Program Template',
    icon: 'target',
    values: {
      department: 'Nutrition Programs',
      ageGroup: 'Families',
      programType: 'Nutrition',
      fee: '$0',
      capacity: '40',
      keyTakeaway: 'Families leave with practical food ideas and a stronger community connection.',
      channels: ['website', 'newsletter', 'partner'],
      mainMessage: 'Join BGC for approachable food, learning, and family connection.',
    },
  },
  {
    key: 'senior',
    name: 'Senior Program Template',
    icon: 'user',
    values: {
      department: 'Senior Programs 50+',
      ageGroup: 'Adults 50+',
      programType: 'Senior',
      fee: '$0',
      capacity: '30',
      keyTakeaway: 'A friendly, accessible program that supports wellness and belonging.',
      channels: ['newsletter', 'partner', 'poster'],
      mainMessage: 'A welcoming program for adults 50+ to stay connected and supported.',
    },
  },
  {
    key: 'camp',
    name: 'Camp/Event Template',
    icon: 'calendar',
    values: {
      department: 'Children & Youth',
      ageGroup: 'Children',
      programType: 'Camp/Event',
      fee: 'Low-cost',
      capacity: '60',
      keyTakeaway: 'A time-bound program with clear dates, capacity, and registration steps.',
      channels: ['website', 'social', 'poster'],
      mainMessage: 'Spots are limited, and families can register early to save a place.',
    },
  },
];

const CHANNEL_OPTIONS = [
  { key: 'website', label: 'Website' },
  { key: 'newsletter', label: 'Newsletter' },
  { key: 'social', label: 'Social media' },
  { key: 'partner', label: 'Partner network' },
  { key: 'poster', label: 'Poster' },
];

const IntakeForm = ({ go, programId }) => {
  const seed = PROGRAMS.find(p => p.id === programId);
  const [selectedTemplate, setSelectedTemplate] = React.useState('');
  const [toast, setToast] = React.useState('');
  const [form, setForm] = React.useState({
    name: seed?.name || '',
    dateTime: seed?.startDate || '',
    location: '',
    department: seed?.department || '',
    manager: seed?.lead || '',
    ageGroup: seed?.audience || '',
    programType: '',
    fee: seed?.budget || '',
    capacity: seed?.spots || '',
    registrationLink: '',
    shortDescription: seed?.description || '',
    keyTakeaway: seed?.keyMessage || '',
    isPublic: seed?.status === 'campaign-live' ? 'Yes' : 'Yes',
    showPublic: seed?.status === 'needs-info' ? 'No' : 'Yes',
    channels: seed?.channels?.map(normalizeChannel).filter(Boolean) || ['website'],
    mainMessage: seed?.keyMessage || '',
    contactPerson: seed?.lead || '',
    assetUpload: '',
    existingAssets: 'No',
    needNewPhotos: 'Not sure',
    assetNotes: '',
  });

  const setField = (key, value) => setForm(current => ({ ...current, [key]: value }));

  const flash = (message) => {
    setToast(message);
    setTimeout(() => setToast(''), 1800);
  };

  const chooseTemplate = (template) => {
    setSelectedTemplate(template.key);
    setForm(current => ({
      ...current,
      ...template.values,
      manager: current.manager || seed?.lead || '',
      contactPerson: current.contactPerson || seed?.lead || '',
      channels: template.values.channels,
    }));
    flash(`${template.name} applied`);
  };

  const toggleChannel = (channel) => {
    setForm(current => {
      const hasChannel = current.channels.includes(channel);
      const channels = hasChannel
        ? current.channels.filter(item => item !== channel)
        : [...current.channels, channel];
      return { ...current, channels };
    });
  };

  const saveDraft = () => flash('Draft saved');
  const submitInfo = () => flash('Program info submitted for Marketing review');
  const generateBrief = () => {
    flash('Opening mock marketing brief');
    setTimeout(() => go('brief', programId || 'PRG-2041'), 700);
  };

  return (
    <div className="intake-page">
      <div className="page-header intake-header">
        <div>
          <button className="btn btn-sm btn-ghost" onClick={() => go('dashboard')} style={{ marginBottom: 6, marginLeft: -8 }}>
            Back to pipeline
          </button>
          <h1 className="page-title">Program Intake Form</h1>
          <p className="page-sub">
            A short form for program departments to enter the details Marketing needs. This is a mock form only; no real backend or permissions.
          </p>
        </div>
        <div className="page-actions">
          <button className="btn" onClick={saveDraft}>Save Draft</button>
          <button className="btn btn-primary" onClick={submitInfo}>Submit Program Info</button>
          <button className="btn" onClick={generateBrief}>Generate Marketing Brief</button>
        </div>
      </div>

      {seed && (
        <section className="intake-context-banner">
          <div>
            <strong>Completing information for {seed.name}</strong>
            <span>Program staff can update missing fields here once, then submit the same record back to Marketing.</span>
          </div>
          <button className="btn btn-sm" onClick={() => go('detail', seed.id)}>Back to Program Detail</button>
        </section>
      )}

      <section className="template-section">
        <div className="intake-section-head">
          <div>
            <h2 className="section-title">Choose Template</h2>
            <p className="section-sub">Start with the closest program type, then edit any field.</p>
          </div>
        </div>
        <div className="template-grid">
          {PROGRAM_TEMPLATES.map(template => (
            <button
              key={template.key}
              className={`template-card ${selectedTemplate === template.key ? 'active' : ''}`}
              onClick={() => chooseTemplate(template)}
            >
              <span className="template-icon"><Icon name={template.icon} size={17}/></span>
              <span>{template.name}</span>
            </button>
          ))}
        </div>
      </section>

      <div className="intake-form-stack">
        <FormSection number="1" title="Required Program Info">
          <div className="intake-field-grid">
            <InputField label="Program name" value={form.name} onChange={value => setField('name', value)} placeholder="e.g. Summer Swim Safety Camp"/>
            <InputField label="Date and time" value={form.dateTime} onChange={value => setField('dateTime', value)} placeholder="e.g. Jul 8, 2026, 10:00 AM"/>
            <InputField label="Location" value={form.location} onChange={value => setField('location', value)} placeholder="e.g. Main Site"/>
            <SelectField label="Department" value={form.department} onChange={value => setField('department', value)} options={['Children & Youth','Rural Children & Youth','Nutrition Programs','Senior Programs 50+','Literacy','Community','Arts']}/>
            <InputField label="Program manager" value={form.manager} onChange={value => setField('manager', value)} placeholder="Name"/>
            <SelectField label="Age group" value={form.ageGroup} onChange={value => setField('ageGroup', value)} options={['Children','Youth','Families','Adults 50+']}/>
            <SelectField label="Program type" value={form.programType} onChange={value => setField('programType', value)} options={['Camp/Event','Nutrition','Education','Sports','Senior','Rural','Fundraising/Event']}/>
            <InputField label="Fee" value={form.fee} onChange={value => setField('fee', value)} placeholder="e.g. $0 or Low-cost"/>
            <InputField label="Capacity" value={form.capacity} onChange={value => setField('capacity', value)} placeholder="e.g. 30"/>
            <InputField label="Registration link" value={form.registrationLink} onChange={value => setField('registrationLink', value)} placeholder="https://bgclondon.org/..."/>
          </div>
          <TextAreaField label="Short description" value={form.shortDescription} onChange={value => setField('shortDescription', value)} placeholder="2-3 plain-language sentences about the program."/>
          <InputField label="Key takeaway" value={form.keyTakeaway} onChange={value => setField('keyTakeaway', value)} placeholder="What should families or community members remember?"/>
        </FormSection>

        <FormSection number="2" title="Marketing / Public Info">
          <div className="intake-field-grid compact">
            <RadioField label="Is this public-facing?" value={form.isPublic} options={['Yes','No']} onChange={value => setField('isPublic', value)}/>
            <RadioField label="Should it appear in the calendar/public view?" value={form.showPublic} options={['Yes','No']} onChange={value => setField('showPublic', value)}/>
            <InputField label="Contact person" value={form.contactPerson} onChange={value => setField('contactPerson', value)} placeholder="Name and role"/>
          </div>
          <div className="field">
            <label className="label">Needed channels</label>
            <div className="channel-option-grid">
              {CHANNEL_OPTIONS.map(channel => (
                <label key={channel.key} className={`channel-option ${form.channels.includes(channel.key) ? 'checked' : ''}`}>
                  <input
                    type="checkbox"
                    checked={form.channels.includes(channel.key)}
                    onChange={() => toggleChannel(channel.key)}
                  />
                  <span>{channel.label}</span>
                </label>
              ))}
            </div>
          </div>
          <TextAreaField label="Main message" value={form.mainMessage} onChange={value => setField('mainMessage', value)} placeholder="What should Marketing emphasize in public-facing copy?"/>
        </FormSection>

        <FormSection number="3" title="Assets">
          <div className="asset-upload-box">
            <Icon name="paperclip" size={20}/>
            <div>
              <strong>Upload photo/video placeholder</strong>
              <p>This is a mock upload area. Add files later in the real workflow.</p>
            </div>
          </div>
          <div className="intake-field-grid compact">
            <RadioField label="Existing assets available?" value={form.existingAssets} options={['Yes','No']} onChange={value => setField('existingAssets', value)}/>
            <RadioField label="Need new photos?" value={form.needNewPhotos} options={['Yes','No','Not sure']} onChange={value => setField('needNewPhotos', value)}/>
          </div>
          <TextAreaField label="Asset notes" value={form.assetNotes} onChange={value => setField('assetNotes', value)} placeholder="Photo permissions, preferred visuals, poster needs, or anything Marketing should know."/>
        </FormSection>
      </div>

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
};

const FormSection = ({ number, title, children }) => (
  <section className="intake-section">
    <div className="intake-section-head">
      <div className="section-number">{number}</div>
      <h2 className="section-title">{title}</h2>
    </div>
    <div className="intake-section-body">{children}</div>
  </section>
);

const InputField = ({ label, value, onChange, placeholder }) => (
  <div className="field">
    <label className="label">{label}</label>
    <input className="input" value={value} onChange={event => onChange(event.target.value)} placeholder={placeholder}/>
  </div>
);

const SelectField = ({ label, value, onChange, options }) => (
  <div className="field">
    <label className="label">{label}</label>
    <select className="select" value={value} onChange={event => onChange(event.target.value)}>
      <option value="">Select...</option>
      {options.map(option => <option key={option} value={option}>{option}</option>)}
    </select>
  </div>
);

const TextAreaField = ({ label, value, onChange, placeholder }) => (
  <div className="field">
    <label className="label">{label}</label>
    <textarea className="textarea intake-textarea" rows="3" value={value} onChange={event => onChange(event.target.value)} placeholder={placeholder}/>
  </div>
);

const RadioField = ({ label, value, options, onChange }) => (
  <div className="field">
    <label className="label">{label}</label>
    <div className="segmented-options">
      {options.map(option => (
        <button
          type="button"
          key={option}
          className={`segmented-option ${value === option ? 'active' : ''}`}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  </div>
);

function normalizeChannel(channel) {
  const map = {
    Email: 'newsletter',
    Instagram: 'social',
    Facebook: 'social',
    'Community Flyers': 'poster',
    'School Partnerships': 'partner',
  };
  return map[channel] || '';
}

window.IntakeForm = IntakeForm;
