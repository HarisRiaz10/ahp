// The seven platform modules. When one ships, move it from ROADMAP to AVAILABLE and add a screenshot.
export const AVAILABLE = [
  {
    title: 'IT Asset Discovery, Inventory and License Management',
    description:
      'Discover the servers, laptops, printers, firewalls and switches on your network. Approve them into one asset inventory (CMDB) and see which software licenses are expired, over-deployed or under-used.',
    image: { src: '/screens/licensing.webp', width: 1200, height: 799, alt: 'License compliance findings: over-deployed, expired and under-used products' },
    cta: 'See discovery in a demo',
  },
  {
    title: 'Vulnerability Assessment and Patch Compliance',
    description:
      'Run authenticated, black-box and container image scans. Findings are ranked by CVSS severity and how critical the asset is, so a production database comes before a spare laptop. Export PDF reports.',
    image: { src: '/screens/vulnerabilities.webp', width: 1200, height: 799, alt: 'Vulnerability findings on servers, ranked by risk score' },
    cta: 'See scanning in a demo',
  },
] as const

export const ROADMAP = [
  { title: 'Penetration Testing Validation', description: 'Manual testing to confirm which findings are exploitable.' },
  { title: 'Security Information and Event Management (SIEM)', description: 'Central logs and security event monitoring.' },
  { title: 'Privileged Access and Identity Management (PAIM)', description: 'Privileged accounts with quarterly access reviews.' },
  { title: 'Governance, Risk and Compliance (GRC) and Threat Management', description: 'Risk and framework tracking, including ISO 27001, SOC 2 and CIS.' },
  { title: 'AI Security Advisor and Integration', description: 'Plain-language explanations and next steps for each finding.' },
] as const

export const FACTS = [
  {
    title: 'Outbound-only',
    text: 'No inbound firewall ports to open.',
    icon: 'M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5',
  },
  {
    title: 'You approve every device',
    text: 'Nothing joins your inventory on its own.',
    icon: 'M12 21a9 9 0 100-18 9 9 0 000 18zM8 12l3 3 5-6',
  },
  {
    title: 'Encrypted credentials',
    text: 'Scan credentials are encrypted at rest.',
    icon: 'M6 11h12a1 1 0 011 1v8a1 1 0 01-1 1H6a1 1 0 01-1-1v-8a1 1 0 011-1zM8 11V7a4 4 0 018 0v4',
  },
  {
    title: 'One-time or monthly',
    text: 'Choose how you pay for the platform.',
    icon: 'M4 5h16a1 1 0 011 1v12a1 1 0 01-1 1H4a1 1 0 01-1-1V6a1 1 0 011-1zM3 10h18M7 15h4',
  },
] as const

// The architecture diagram: your network, then the platform, then your team.
export const FLOW = [
  {
    title: 'Your network',
    note: 'Inside your firewall',
    icon: 'M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01',
    items: ['Servers and devices', 'Collector', 'Scanner node'],
  },
  {
    title: 'AHP IT Navigator',
    note: 'The platform',
    icon: 'M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6zM8.5 12l2.5 2.5 4.5-5',
    items: ['Asset inventory', 'Ranked findings', 'Reports'],
  },
  {
    title: 'Your IT team',
    note: 'In the browser',
    icon: 'M9 11a4 4 0 100-8 4 4 0 000 8zM2 21v-1a6 6 0 0112 0v1M16 3.5a4 4 0 010 7.5M18 14.5a6 6 0 014 5.5v1',
    items: ['Approve devices', 'Fix by priority', 'Report for audit'],
  },
] as const

export const FLOW_LINKS = ['Outbound HTTPS only', 'Dashboard and PDF'] as const

export const HOW_IT_WORKS = [
  {
    title: 'Connect',
    link: 0,
    reverse: false,
    lights: ['Collector', 'Scanner node'],
    description: 'Install a collector and a scanner node inside your network.',
    tags: ['One-time token', 'Outbound only', 'Linux scanner node'],
  },
  {
    title: 'Discover',
    link: 0,
    reverse: false,
    lights: ['Servers and devices', 'Collector'],
    description: 'New and changed devices appear in a review queue.',
    tags: ['Ping', 'ARP', 'Port checks'],
  },
  {
    title: 'Approve',
    link: 1,
    reverse: true,
    lights: ['Asset inventory', 'Approve devices'],
    description: 'Decide what counts as an asset and how critical it is.',
    tags: ['Asset type', 'Criticality 1–5'],
  },
  {
    title: 'Inventory',
    link: 0,
    reverse: false,
    lights: ['Servers and devices', 'Collector', 'Asset inventory'],
    description: 'Read software and patch status with your credentials, and check licenses.',
    tags: ['SSH', 'WinRM', 'SNMP', 'Nightly license check'],
  },
  {
    title: 'Scan',
    link: 0,
    reverse: false,
    lights: ['Servers and devices', 'Scanner node', 'Ranked findings'],
    description: 'Run vulnerability scans on hosts, web apps and container images, now or on a schedule.',
    tags: ['OpenVAS', 'Nuclei', 'Trivy', 'Verified domains'],
  },
  {
    title: 'Act and report',
    link: 1,
    reverse: false,
    lights: ['Ranked findings', 'Reports', 'Fix by priority', 'Report for audit'],
    description: 'Work the highest risk first. A resolved finding reopens if it is detected again.',
    tags: ['False positive', 'Accepted risk', 'PDF report'],
  },
] as const

export const SECURITY = [
  { title: 'Nothing listens', text: 'The collector and scanner node start every connection. You open no inbound ports.' },
  { title: 'You stay in control', text: 'A discovered device is not an asset until someone on your team approves it.' },
  { title: 'Credentials are protected', text: 'Scan credentials are stored encrypted, and the scanner node does not save them to disk.' },
  { title: 'Decisions leave a record', text: 'Changes to a finding’s status keep who made them, when and why.' },
] as const

export const DEMO_POINTS = [
  { title: 'Discover', text: 'What we would find on your network.' },
  { title: 'Scan', text: 'How we would check it for vulnerabilities.' },
  { title: 'Report', text: 'What your audit report looks like.' },
] as const

export const FAQ = [
  { icon: 'M4 5h16v11H4zM9 20h6M12 16v4', q: 'Do I need an agent on every device?', a: 'No. A collector on your network handles discovery. Reading software and patch data needs credentials for the target devices.' },
  { icon: 'M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z', q: 'Do we have to open firewall ports?', a: 'No inbound ports. The collector and scanner node connect outward to the platform.' },
  { icon: 'M6 11h12a1 1 0 011 1v8a1 1 0 01-1 1H6a1 1 0 01-1-1v-8a1 1 0 011-1zM8 11V7a4 4 0 018 0v4', q: 'How are our scan credentials protected?', a: 'Scan credentials are stored encrypted, and the scanner node does not save them to disk.' },
  { icon: 'M12 21a9 9 0 100-18 9 9 0 000 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18', q: 'Can it scan our public domains?', a: 'Yes, after you prove you own them.' },
  { icon: 'M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6', q: 'What reports do we get?', a: 'PDF vulnerability reports.' },
  { icon: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z', q: 'Which modules can we use now?', a: 'Asset discovery, inventory and license management, and vulnerability assessment with patch compliance. The other five modules are coming soon.' },
  { icon: 'M4 5h16a1 1 0 011 1v12a1 1 0 01-1 1H4a1 1 0 01-1-1V6a1 1 0 011-1zM3 10h18M7 15h4', q: 'How do we pay?', a: 'Either a one-time fee or a monthly subscription.' },
  { icon: 'M5 5h14v15H5zM5 10h14M9 3v4M15 3v4', q: 'What happens after we request a demo?', a: 'We reply within one business day to agree a time.' },
] as const
