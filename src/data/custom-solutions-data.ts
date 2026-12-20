export interface ProjectMetric {
  value: string;
  label: string;
}

export interface TechnicalHighlight {
  title: string;
  description: string;
}

export interface ProjectDetails {
  executiveSummary: string;
  businessProblem: string;
  solutionArchitecture: string;
  keyFeaturesDelivered: string[];
  technicalHighlights: TechnicalHighlight[];
  outcomesAndROI: string[];
  securityCompliance?: string[];
}

export interface ProjectServedItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: 'Custom Solutions' | 'Web App Solutions';
  tags: string[];
  industry: string;
  clientType: string;
  timeline: string;
  shortDescription: string;
  image: string;
  metrics: ProjectMetric[];
  techStack: string[];
  details: ProjectDetails;
}

export const CUSTOM_PROJECTS_SERVED: ProjectServedItem[] = [
  {
    id: 'shiv-krishna-dham-digital-temple-platform',
    slug: 'shiv-krishna-dham-digital-temple-platform',
    title: 'Shiv Krishna Dham – Digital Temple & Devotional Platform',
    subtitle: 'Unified devotional portal bringing temple services, spiritual activities, and seva offerings into an accessible multilingual web experience.',
    category: 'Web App Solutions',
    tags: ['Web App', 'Devotional Platform', 'Multilingual', 'Non-Profit', 'Next.js'],
    industry: 'Religious Institutions & Non-Profit Organisations',
    clientType: 'Shiv Krishna Dham Temple Board',
    timeline: '3 Months Dedicated Pod',
    shortDescription:
      'Designed and developed a comprehensive digital platform for Shiv Krishna Dham, bringing temple services, spiritual activities, devotional offerings, and visitor information together in one accessible experience.',
    image: '/images/murudeshwara_shiva_statue.jpg',
    metrics: [
      { value: '3 Languages', label: 'Dutch, English & Hindi' },
      { value: '100% Mobile', label: 'Responsive Darshan UI' },
      { value: '24/7', label: 'Devotional & Seva Access' },
    ],
    techStack: ['Next.js', 'React', 'Tailwind CSS', 'Vercel', 'TypeScript'],
    details: {
      executiveSummary:
        'Designed and developed a comprehensive digital platform for Shiv Krishna Dham, bringing temple services, spiritual activities, devotional offerings, and visitor information together in one accessible experience. The platform provides devotees with a central destination to explore daily darshan and aarti schedules, temple activities, religious services, seva offerings, and pilgrimage information.',
      businessProblem:
        'Devotees and international visitors lacked a unified, mobile-friendly destination to access daily temple timings, festival schedules, and digital seva opportunities across multiple languages (Dutch, English, and Hindi).',
      solutionArchitecture:
        'Engineered an ultra-fast, server-rendered Next.js web application hosted on Vercel with localized content routing, responsive devotional media presentation, and streamlined donation and seva discovery.',
      keyFeaturesDelivered: [
        'Multilingual experience supporting Dutch, English, and Hindi',
        'Daily darshan schedules and temple activity information',
        'Digital seva and devotional offering presentation',
        'Temple deities and spiritual information sections',
        'Visitor information, opening hours, and temple guidelines',
        'Event, learning, and community activity sections',
        'Donation and devotee engagement features',
        'Responsive interface for desktop and mobile users',
      ],
      technicalHighlights: [
        {
          title: 'Internationalized Next.js Architecture',
          description:
            'Seamless localized content delivery across Dutch, English, and Hindi with sub-second page transitions.',
        },
        {
          title: 'High-Availability Vercel Edge Deployment',
          description:
            'Instant global caching and edge CDN delivery ensuring 100% uptime during high-traffic religious festivals.',
        },
      ],
      outcomesAndROI: [
        'Established a unified digital presence that helps the organisation communicate temple activities',
        'Showcased devotional services and made essential information more accessible to devotees and visitors',
        '100% mobile accessibility across all devotee age demographics',
      ],
      securityCompliance: ['SSL/TLS Encryption', 'Vercel Edge Protection', 'GDPR Compliant Donor Privacy'],
    },
  },
  {
    id: 'omnichannel-smart-checkout-platform',
    slug: 'omnichannel-smart-checkout-platform',
    title: 'Omnichannel Smart Checkout & Real-Time Inventory Orchestration',
    subtitle: 'High-concurrency retail checkout engine handling 45,000 requests per minute with sub-second sync.',
    category: 'Web App Solutions',
    tags: ['Web App', 'Real-Time Sync', 'Micro-Frontends', 'Edge Computing'],
    industry: 'E-commerce & Retail',
    clientType: 'Global Multi-Brand Retailer',
    timeline: '4 Months Sprint Pod',
    shortDescription:
      'Engineered an enterprise-grade web application unifying point-of-sale checkout, BOPIS (Buy Online, Pick Up In-Store), and distributed warehouse ledger synchronizations across 240+ physical flagship stores.',
    image: 'https://images.unsplash.com/photo-1556742049-0a67c5574f73?auto=format&fit=crop&w=1200&q=80',
    metrics: [
      { value: '45K rpm', label: 'Peak Checkout Concurrency' },
      { value: '280ms', label: 'Average Transaction Latency' },
      { value: '99.99%', label: 'Production Uptime' },
    ],
    techStack: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'Redis Cluster', 'PostgreSQL', 'Stripe Connect'],
    details: {
      executiveSummary:
        'A comprehensive webapp modernization replacing a legacy 12-year monolithic checkout with a lightning-fast micro-frontend web application that unifies online and offline POS transactions.',
      businessProblem:
        'The retailer suffered from inventory drift between brick-and-mortar stores and their digital storefront, leading to 14% cart abandonment and double-sold stock during peak flash sales.',
      solutionArchitecture:
        'SpotXpert deployed an event-driven architecture using distributed Redis locks, optimistic concurrency control, and Next.js Server Components. Edge caching ensures instant product availability verification.',
      keyFeaturesDelivered: [
        'One-click biometric and express card payments with zero redirect loops',
        'Real-time multi-warehouse inventory allocation with automatic geofenced routing',
        'Offline-capable cashier mode with automatic reconciliation upon network recovery',
        'Multi-currency and automated localized tax calculation across 18 countries',
      ],
      technicalHighlights: [
        {
          title: 'Sub-300ms Distributed Transaction Ledger',
          description: 'Leveraged Redis Bloom filters and PostgreSQL row-level locks to eliminate stock contention.',
        },
        {
          title: 'Edge-Rendered Cart Micro-Frontend',
          description: 'Reduced Time to Interactive (TTI) from 4.2s down to 0.8s on 4G cellular connections.',
        },
      ],
      outcomesAndROI: [
        '38% increase in mobile conversion rates within first 90 days',
        '$2.4M saved in lost inventory and out-of-stock customer support tickets',
        'Zero dropped orders during Black Friday peak with 45K requests/min',
      ],
      securityCompliance: ['PCI-DSS Level 1 Certified', 'SOC2 Type II Compliant', 'GDPR & CCPA Tokenized Storage'],
    },
  },
  {
    id: 'ai-powered-real-estate-valuation-screener',
    slug: 'ai-powered-real-estate-valuation-screener',
    title: 'AI Commercial Real Estate Portfolio Valuation & Deal Screener',
    subtitle: 'Custom underwriting engine extracting rent rolls, cap rates, and building telemetry in seconds.',
    category: 'Custom Solutions',
    tags: ['Custom Solution', 'Document Intelligence', 'Financial Modeling', 'Python Engine'],
    industry: 'Real Estate & PropTech',
    clientType: 'Private Equity Real Estate Fund ($1.8B AUM)',
    timeline: '3 Months Dedicated Pod',
    shortDescription:
      'Developed a custom computational underwriting engine that ingests unstructured PDF rent rolls, calculates dynamic discounted cash flow (DCF) models, and benchmarks property valuations against 10M+ local comps.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    metrics: [
      { value: '10M+', label: 'Property Comps Benchmarked' },
      { value: '92%', label: 'Reduction in Underwriting Time' },
      { value: '4.8x', label: 'Deal Velocity Pipeline' },
    ],
    techStack: ['Python', 'FastAPI', 'React', 'Tailwind CSS', 'AWS S3', 'PostgreSQL', 'NumPy/Pandas'],
    details: {
      executiveSummary:
        'Engineered a bespoke financial underwriting software enabling analysts to vet 50+ commercial properties weekly instead of 4, with automated anomaly detection on operating expenses.',
      businessProblem:
        'Acquisition analysts spent 16-20 hours per property manually transcribing disparate rent rolls and operating statements from brokers, missing critical lease expirations and expense spikes.',
      solutionArchitecture:
        'Designed a custom multi-pass document parser with tabular spatial analysis and a deterministic financial modeling library executed in isolated cloud sandboxes.',
      keyFeaturesDelivered: [
        'Automated rent-roll extraction supporting skewed scanned PDFs and Excel variants',
        'Dynamic 10-year Pro Forma and sensitivity matrix generation across interest rate shifts',
        'Spatial neighborhood intelligence overlaying transit scores, zoning, and demographic shifts',
        'Instant export to institutional investor committee memorandum formats',
      ],
      technicalHighlights: [
        {
          title: 'Spatial-Aware Tabular Parser',
          description: 'Achieved 99.4% accuracy on irregular multi-tenant rent rolls without manual template training.',
        },
        {
          title: 'Vectorized DCF Calculation Core',
          description: 'Evaluated 10,000 monte-carlo cash flow simulations in under 450 milliseconds.',
        },
      ],
      outcomesAndROI: [
        'Underwriting turnaround dropped from 48 hours to 25 minutes per asset',
        'Identified $3.1M in uncollected lease escalations across a 40-building acquisition',
        'Scaled transaction pipeline from $120M to $540M without adding junior headcount',
      ],
      securityCompliance: ['Encrypted at Rest (AES-256)', 'Role-Based Access Control (RBAC)', 'Audit Log Immutability'],
    },
  },
  {
    id: 'telehealth-compliance-patient-portal',
    slug: 'telehealth-compliance-patient-portal',
    title: 'Multi-Tenant Telehealth Portal & Ambient Clinical Charting Webapp',
    subtitle: 'HIPAA-compliant web platform serving 350+ clinics with encrypted video consultations and automated charting.',
    category: 'Web App Solutions',
    tags: ['Web App', 'HIPAA Compliant', 'WebRTC Video', 'Ambient Speech'],
    industry: 'Healthcare & Life Sciences',
    clientType: 'Premier Digital Health Network',
    timeline: '5 Months Enterprise Pod',
    shortDescription:
      'Architected a cloud-native clinical web application providing low-latency WebRTC video visits, interactive EHR note drafting, electronic prescriptions, and automated patient intake workflows.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
    metrics: [
      { value: '350+', label: 'Medical Clinics Onboarded' },
      { value: '82%', label: 'Chart Completion Time Saved' },
      { value: '<100ms', label: 'Audio/Video Jitter Latency' },
    ],
    techStack: ['Next.js 15', 'WebRTC', 'Tailwind CSS', 'Go Backend', 'PostgreSQL', 'FHIR API', 'AWS HealthLake'],
    details: {
      executiveSummary:
        'A comprehensive clinical web platform enabling primary care providers to conduct telemedicine encounters with zero software installation for patients and instant EHR chart population.',
      businessProblem:
        'Physicians suffered from severe charting burnout, spending 2.5 hours every evening completing notes after clinic hours, while patients faced high drop-off rates on cumbersome portal apps.',
      solutionArchitecture:
        'Built with an ultra-lightweight WebRTC webapp core that streams audio to HIPAA-compliant private enclave servers for structured SOAP note synthesis and bidirectional FHIR EHR synchronization.',
      keyFeaturesDelivered: [
        'Browser-native WebRTC consultations with end-to-end media encryption',
        'Automated real-time speech-to-SOAP generation with physician sign-off controls',
        'HL7/FHIR integrations with Epic, Cerner, and Athenahealth systems',
        'Automated appointment SMS reminders and insurance pre-verification',
      ],
      technicalHighlights: [
        {
          title: 'Private Enclave Audio Stream Processing',
          description: 'Streaming audio buffers are never persisted unencrypted and are scrubbed post-transcription.',
        },
        {
          title: 'Resilient Adaptive Bitrate Video Engine',
          description: 'Maintained seamless clinical video calls even over erratic 3G rural mobile broadband.',
        },
      ],
      outcomesAndROI: [
        'Physician evening charting dropped from 2.5 hours to 18 minutes per day',
        'Patient satisfaction ratings surged from 72% to 96%',
        'No-show appointment rates decreased by 31% via automated SMS check-ins',
      ],
      securityCompliance: ['HIPAA Certified BAA', 'SOC2 Type II Attested', 'HITECH Compliant Data Lake'],
    },
  },
  {
    id: 'autonomous-freight-dispatch-carrier-negotiator',
    slug: 'autonomous-freight-dispatch-carrier-negotiator',
    title: 'Autonomous Freight Dispatch & Carrier Rate Negotiation Engine',
    subtitle: 'Custom algorithmic logistics dispatch coordinating 4.5M shipments daily with automated spot bids.',
    category: 'Custom Solutions',
    tags: ['Custom Solution', 'Logistics AI', 'Automated Bidding', 'Event Stream'],
    industry: 'Logistics & Supply Chain',
    clientType: 'North American 3PL Enterprise',
    timeline: '4 Months Sprint Pod',
    shortDescription:
      'Engineered an autonomous dispatch engine that matches spot freight loads to carrier capacity, evaluates historical lane pricing, and negotiates rates via real-time email and EDI interfaces.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    metrics: [
      { value: '4.5M', label: 'Shipments Coordinated Daily' },
      { value: '22%', label: 'Freight Cost Reduction' },
      { value: '94%', label: 'Automated Lane Coverage' },
    ],
    techStack: ['Python', 'Apache Kafka', 'Next.js', 'Tailwind CSS', 'PostgreSQL', 'Docker', 'AWS EKS'],
    details: {
      executiveSummary:
        'A custom procurement and dispatch engine that continuously analyzes empty-mile returns, weather delays, and dynamic diesel indices to tender loads at optimal margins.',
      businessProblem:
        'Dispatchers spent hours manually emailing back-and-forth with hundreds of independent carriers, losing time on high-demand lanes and accepting above-market spot rates during surges.',
      solutionArchitecture:
        'Leveraged high-throughput Kafka topics feeding a constraint-optimization engine that parses carrier bids, validates driver HOS (Hours of Service), and signs automated electronic tenders.',
      keyFeaturesDelivered: [
        'Dynamic spot rate pricing models updated every 15 minutes with fuel surcharges',
        'Multi-channel carrier communication gateway handling EDI 204, 214, and email',
        'Exception monitoring predicting late deliveries 6 hours before they occur',
        'Automated bill of lading (BOL) and proof of delivery (POD) audit verification',
      ],
      technicalHighlights: [
        {
          title: 'High-Throughput Kafka Ingestion',
          description: 'Ingests 35,000 carrier status updates per second with zero message loss.',
        },
        {
          title: 'Dynamic Spot-Margin Optimization Algorithm',
          description: 'Identified non-obvious backhaul lanes saving $180 per shipment on average.',
        },
      ],
      outcomesAndROI: [
        'Overall carrier procurement expenses cut by 22% in year one',
        'Load confirmation turnaround dropped from 4 hours to 7 minutes',
        'Coordinators reallocated 70% of time from manual dialing to key account management',
      ],
      securityCompliance: ['ISO 27001 Certified Infrastructure', 'SOC2 Type II', 'Encrypted TLS 1.3 Comms'],
    },
  },
  {
    id: 'field-service-management-offline-pwa',
    slug: 'field-service-management-offline-pwa',
    title: 'Enterprise Field Service Management & Offline-First Technician PWA',
    subtitle: 'Mobile-first progressive web application enabling 1,200 HVAC & electrical technicians to work in zero-signal basements.',
    category: 'Web App Solutions',
    tags: ['Web App', 'Offline-First PWA', 'Work Orders', 'IndexedDB Sync'],
    industry: 'Commercial & Industrial Services',
    clientType: 'National Commercial HVAC & MEP Contractor',
    timeline: '3.5 Months Dedicated Pod',
    shortDescription:
      'Built an offline-first progressive web app providing field technicians with dynamic schematics, inventory truck stock, barcode scanning, digital signature capture, and seamless two-way background sync.',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
    metrics: [
      { value: '1,200+', label: 'Field Technicians Active' },
      { value: '80%', label: 'Reporting Time Saved' },
      { value: '100%', label: 'Offline Data Reliability' },
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Workbox PWA', 'IndexedDB', 'Node.js', 'PostgreSQL'],
    details: {
      executiveSummary:
        'A resilient field operations webapp eliminating paper work orders and manual end-of-day office transcription, with instant invoice generation right at the client site.',
      businessProblem:
        'Technicians working in subterranean mechanical rooms and remote job sites had no cellular coverage. Previous web portals crashed and lost form entries, delaying billing by 10 to 14 days.',
      solutionArchitecture:
        'Designed an offline-first architecture utilizing Service Workers and IndexedDB local stores. All work orders, equipment manuals, and photo evidence sync reliably once reconnecting.',
      keyFeaturesDelivered: [
        'Zero-network work order execution with conflict-free replicated data sync (CRDT)',
        'Camera barcode scanning for parts truck inventory reconciliation',
        'Customer digital signature capture and on-site PDF service receipt generation',
        'GPS technician dispatch and routing with turn-by-turn job queuing',
      ],
      technicalHighlights: [
        {
          title: 'CRDT Sync Engine',
          description: 'Conflict-free replication ensures changes made offline never overwrite office updates.',
        },
        {
          title: 'Optimized Image Compression in Browser',
          description: 'High-res fault photos compressed by 80% on device before upload to save cellular bandwidth.',
        },
      ],
      outcomesAndROI: [
        'Billing cycle shortened from 14 days down to same-day customer sign-off',
        'Technicians complete an additional 1.8 service calls per week on average',
        'Zero lost work order logs across 45,000 monthly service tickets',
      ],
      securityCompliance: ['Encrypted Local Storage', 'Biometric WebAuthn Login', 'SOC2 Security Controls'],
    },
  },
  {
    id: 'fintech-automated-kyc-fraud-prevention',
    slug: 'fintech-automated-kyc-fraud-prevention',
    title: 'Real-Time Financial Risk Assessment & Multi-Tier KYC Engine',
    subtitle: 'Custom transaction monitoring and AML risk scoring pipeline processing $320M in monthly payments.',
    category: 'Custom Solutions',
    tags: ['Custom Solution', 'Fintech', 'Fraud Detection', 'Risk Engine'],
    industry: 'Financial Services',
    clientType: 'Fast-Growing Cross-Border NeoBank',
    timeline: '4 Months Sprint Pod',
    shortDescription:
      'Engineered a custom fraud scoring and anti-money laundering (AML) detection pipeline that intercepts suspicious wire transfers, validates government IDs, and enforces sanction screening in 140ms.',
    image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1200&q=80',
    metrics: [
      { value: '$320M+', label: 'Monthly Volume Protected' },
      { value: '140ms', label: 'Decision Latency' },
      { value: '96.4%', label: 'False-Positive Reduction' },
    ],
    techStack: ['Python', 'Rust Core', 'FastAPI', 'Redis', 'PostgreSQL', 'AWS KMS', 'Grafana'],
    details: {
      executiveSummary:
        'A high-performance risk engine replacing slow third-party verification vendor lag with an in-house deterministic rule matrix and adaptive risk evaluation engine.',
      businessProblem:
        'The neobank faced rising fraud attempts on international remittances while legitimate customers were blocked by crude threshold rules, driving up customer support escalations.',
      solutionArchitecture:
        'Engineered an ultra-fast Rust-based rule execution core wrapped in Python services, performing real-time graph lookup of entity relationships and behavioral anomaly detection.',
      keyFeaturesDelivered: [
        'Sub-150ms risk decision scoring on all card authorizations and outbound wires',
        'Synthetic identity detection analyzing device fingerprints, IP velocity, and document metadata',
        'Automated FinCEN Suspicious Activity Report (SAR) dossier compilation',
        'Self-service compliance officer console with one-click audit trails',
      ],
      technicalHighlights: [
        {
          title: 'Rust High-Concurrency Decision Core',
          description: 'Evaluates 180 compliance rules against historical account graphs in under 12ms.',
        },
        {
          title: 'Zero-Knowledge Document Verification',
          description: 'ID documents verified without exposing plain PII to non-compliance microservices.',
        },
      ],
      outcomesAndROI: [
        'Fraud losses reduced by $1.8M within the first two quarters',
        'False account freeze complaints dropped by 96.4%',
        'Achieved full regulatory compliance approval across 28 European jurisdictions',
      ],
      securityCompliance: ['Banking Tier-1 Security', 'PCI-DSS Compliant', 'ISO 27001 Certified'],
    },
  },
  {
    id: 'iot-cold-storage-predictive-telemetry',
    slug: 'iot-cold-storage-predictive-telemetry',
    title: 'Cold-Storage Supply Chain IoT Monitoring & Predictive Alerts Webapp',
    subtitle: 'Industrial web dashboard streaming real-time sensor telemetry across 480 refrigerated pharmaceutical warehouses.',
    category: 'Web App Solutions',
    tags: ['Web App', 'IoT Dashboards', 'Time-Series Data', 'Predictive Alerts'],
    industry: 'Logistics & Supply Chain',
    clientType: 'Pharmaceutical Cold-Chain Distributor',
    timeline: '3 Months Dedicated Pod',
    shortDescription:
      'Created a responsive command center web application rendering real-time temperature, humidity, and compressor telemetry from 25,000+ IoT sensors, preventing catastrophic drug spoilage.',
    image: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=1200&q=80',
    metrics: [
      { value: '25,000+', label: 'Connected IoT Sensors' },
      { value: '0 Spoilage', label: 'Incidents in 18 Months' },
      { value: '45 sec', label: 'Critical Alert Lead Time' },
    ],
    techStack: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'TimescaleDB', 'MQTT / WebSocket', 'ECharts', 'AWS IoT Core'],
    details: {
      executiveSummary:
        'A mission-critical telemetry dashboard delivering 60fps real-time visualization of refrigeration performance across international pharmaceutical supply lines.',
      businessProblem:
        'A single unnoticed compressor failure could destroy $1.5M in temperature-sensitive biologics and vaccines. Existing legacy SCADA systems sent alerts after the temperature had already breached limits.',
      solutionArchitecture:
        'Integrated AWS IoT Core with TimescaleDB time-series ingestion and real-time WebSockets to broadcast live thermal maps and predictive compressor degradation warnings.',
      keyFeaturesDelivered: [
        'Interactive 3D facility thermal heatmap with drill-down to individual shelf sensors',
        'Early-warning compressor anomaly alerts triggered 4 hours before thermal degradation',
        'Automated FDA 21 CFR Part 11 electronic temperature audit compliance reports',
        'Mobile push alerts for on-duty facility engineers with acknowledgment tracking',
      ],
      technicalHighlights: [
        {
          title: 'TimescaleDB Real-Time Rollups',
          description: 'Queries 1.2 billion sensor data points across 90-day spans in sub-200ms.',
        },
        {
          title: 'WebGL High-Density Heatmap Renderer',
          description: 'Renders 25,000 live data points simultaneously without UI stutter or memory leak.',
        },
      ],
      outcomesAndROI: [
        'Prevented 4 near-critical compressor failure events, saving an estimated $4.2M in drugs',
        'Automated audit generation reduced QA compliance hours by 20 hours per week',
        'Insurance premiums reduced by 18% due to validated predictive monitoring',
      ],
      securityCompliance: ['FDA 21 CFR Part 11 Compliant', 'SOC2 Certified Cloud', 'Encrypted TLS 1.3 Streams'],
    },
  },
  {
    id: 'interactive-3d-cad-configurator-platform',
    slug: 'interactive-3d-cad-configurator-platform',
    title: 'Interactive 3D Industrial Equipment Configurator & CAD Viewer',
    subtitle: 'Browser-based WebGL configurator generating manufacturing BOMs and parametric 3D models in real time.',
    category: 'Web App Solutions',
    tags: ['Web App', 'Three.js / WebGL', 'Parametric 3D', 'Manufacturing BOM'],
    industry: 'Manufacturing & Engineering',
    clientType: 'Heavy Industrial Equipment OEM',
    timeline: '4.5 Months Specialized Pod',
    shortDescription:
      'Engineered an ultra-fast browser-based 3D customization tool allowing industrial clients to assemble custom conveyor systems, inspect tolerances in 3D, and generate instant CAD exports and pricing quotes.',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
    metrics: [
      { value: '60 FPS', label: 'Smooth Browser 3D Rendering' },
      { value: '3.4x', label: 'Quote-to-Order Conversion' },
      { value: '100%', label: 'BOM Assembly Accuracy' },
    ],
    techStack: ['Three.js', 'React', 'WebGL', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
    details: {
      executiveSummary:
        'A cutting-edge 3D web application empowering sales engineers and clients to configure complex industrial machinery directly in the browser with live pricing and physics collision checks.',
      businessProblem:
        'Custom equipment quoting took 3 to 4 weeks of back-and-forth between field sales reps and mechanical engineering drafting teams, slowing down sales cycles and causing order entry errors.',
      solutionArchitecture:
        'Built with Three.js and custom GLTF compression, the configurator enforces mechanical engineering constraints client-side while calculating dynamic ERP bill-of-materials server-side.',
      keyFeaturesDelivered: [
        'Full 360-degree interactive 3D camera orbit with real-time materials and lighting',
        'Parametric snap-to-grid dimensioning with automatic clearance violation detection',
        'Instant STEP/IGES CAD file generation and PDF engineering quote downloads',
        'ERP integration automatically generating manufacturing assembly work orders',
      ],
      technicalHighlights: [
        {
          title: 'DRACO-Compressed 3D Asset Streaming',
          description: 'Loaded complex 400-part mechanical assemblies under 3.5MB over standard web connections.',
        },
        {
          title: 'Rule-Based Geometric Constraint Solver',
          description: 'Prevents incompatible motor and gear ratios from ever being configured.',
        },
      ],
      outcomesAndROI: [
        'Sales quote turnaround dropped from 24 days to under 15 minutes',
        'Drafting error rework during factory production reduced by 98%',
        'Drove $14M in direct inbound configured equipment orders in year one',
      ],
      securityCompliance: ['Proprietary CAD Mesh Protection', 'SOC2 Infrastructure', 'Role-Based Team Sharing'],
    },
  },
  {
    id: 'adaptive-learning-lms-student-analytics',
    slug: 'adaptive-learning-lms-student-analytics',
    title: 'Adaptive Learning LMS & Real-Time Student Retention Analytics',
    subtitle: 'Education web application serving 180,000 active students with personalized curriculum pacing.',
    category: 'Web App Solutions',
    tags: ['Web App', 'EdTech', 'Predictive Retention', 'Learning Platform'],
    industry: 'Education & Higher Ed',
    clientType: 'Online University Consortium (18 Institutions)',
    timeline: '4 Months Sprint Pod',
    shortDescription:
      'Built a modern learning management webapp featuring dynamic mastery-based module unlocking, interactive coding sandboxes, and predictive dropout intervention dashboards for academic advisors.',
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80',
    metrics: [
      { value: '180K+', label: 'Active Students Enrolled' },
      { value: '24%', label: 'Improvement in Course Completion' },
      { value: '99.95%', label: 'Exam Day Platform Uptime' },
    ],
    techStack: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'Redis', 'Docker'],
    details: {
      executiveSummary:
        'A high-scale education webapp delivering engaging learning pathways tailored to student pace while alerting academic counselors when engagement signals indicate risk.',
      businessProblem:
        'High student attrition in online courses was causing significant tuition churn, and legacy LMS tools provided only retrospective grades after students had already fallen behind.',
      solutionArchitecture:
        'Engineered with Next.js App Router and real-time interaction event pipelines, the application calculates continuous mastery vectors and provides interactive browser-based code sandboxes.',
      keyFeaturesDelivered: [
        'Personalized module pacing based on concept mastery rather than static schedules',
        'In-browser interactive coding labs and auto-graded assessments',
        'Advisor early-alert console highlighting engagement drops before midterm exams',
        'LTI 1.3 compliant integration with institutional student information systems (SIS)',
      ],
      technicalHighlights: [
        {
          title: 'Real-Time Engagement Signal Aggregator',
          description: 'Processes 400 events/sec per student cohort to identify confusion hot-spots in lecture video.',
        },
        {
          title: 'Sandboxed In-Browser Execution',
          description: 'WebWorker isolated code runner allows safe interactive Python and JavaScript practice.',
        },
      ],
      outcomesAndROI: [
        'Course completion rates jumped from 58% to 82% across high-risk STEM subjects',
        'Advisor intervention efficiency increased by 3.8x with proactive alert queues',
        'Supported 45,000 simultaneous final exam takers with zero platform downtime',
      ],
      securityCompliance: ['FERPA Compliant', 'COPPA Compliant', 'SOC2 Type II Attested'],
    },
  },
  {
    id: 'energy-grid-telemetry-command-center',
    slug: 'energy-grid-telemetry-command-center',
    title: 'Smart Energy Grid Load Balancing & Telemetry Command Center',
    subtitle: 'Custom supervisory control platform balancing 3.8GW renewable energy output across regional microgrids.',
    category: 'Custom Solutions',
    tags: ['Custom Solution', 'CleanTech', 'Grid Telemetry', 'Distributed Systems'],
    industry: 'Renewable Energy & Utilities',
    clientType: 'Regional Clean Energy Transmission Operator',
    timeline: '5 Months Enterprise Pod',
    shortDescription:
      'Engineered a distributed grid command software predicting solar and wind generation surges, optimizing battery storage dispatch, and preventing peak-hour substation overloads.',
    image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1200&q=80',
    metrics: [
      { value: '3.8 GW', label: 'Renewable Capacity Managed' },
      { value: '$6.8M', label: 'Annual Grid Curtailment Saved' },
      { value: '<1 sec', label: 'Automatic Substation Balancing' },
    ],
    techStack: ['Python', 'C++ Extensions', 'TimescaleDB', 'React', 'Tailwind CSS', 'Kafka', 'AWS GovCloud'],
    details: {
      executiveSummary:
        'A mission-critical custom grid software platform integrating live weather radar, generation forecasts, and battery state-of-charge to maintain electrical grid stability.',
      businessProblem:
        'Rapid adoption of intermittent rooftop solar and offshore wind caused frequent curtailment where renewable power was dumped to avoid burning out transmission substations.',
      solutionArchitecture:
        'Built an event-driven dispatch core capable of orchestrating 85 utility-scale battery banks and flexible industrial load contracts within sub-second reaction windows.',
      keyFeaturesDelivered: [
        'Real-time frequency regulation and automated spinning reserve dispatch',
        'Weather-coupled generation forecasting with 98.2% 2-hour accuracy',
        'Multi-monitor mission control dashboard with instantaneous emergency cutover controls',
        'Automated wholesale energy arbitrage bidding into regional ISO markets',
      ],
      technicalHighlights: [
        {
          title: 'Sub-Second SCADA Telemetry Stream',
          description: 'Ingests 200,000 substation sensor packets per second over secure DNP3/IEC-61850 protocols.',
        },
        {
          title: 'Predictive Battery Degradation Optimizer',
          description: 'Calculates thermal cycle wear to maximize battery lifespan while meeting peak demand.',
        },
      ],
      outcomesAndROI: [
        'Reduced clean energy curtailment by 42%, delivering $6.8M in recovered revenue',
        'Zero unplanned blackout events across severe summer heatwave spikes',
        'Grid interconnection approval accelerated by 6 months due to compliant telemetry',
      ],
      securityCompliance: ['NERC-CIP Level 4 Certified', 'AES-256 Hardware Encrypted', 'GovCloud Sovereign Isolation'],
    },
  },
  {
    id: 'insurance-claims-ingestion-fraud-suite',
    slug: 'insurance-claims-ingestion-fraud-suite',
    title: 'High-Throughput Insurance Claims Ingestion & Automated Fraud Detection',
    subtitle: 'Custom end-to-end claims validation processing 60,000 auto and property claims monthly.',
    category: 'Custom Solutions',
    tags: ['Custom Solution', 'InsurTech', 'Document AI', 'Workflow Automation'],
    industry: 'Insurance & Claims',
    clientType: 'Top 10 Property & Casualty Insurer',
    timeline: '4 Months Sprint Pod',
    shortDescription:
      'Developed a custom claims adjudication engine extracting repair estimates, medical bills, and accident police reports to automate standard payouts and route fraudulent claims to Special Investigation Units.',
    image: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=1200&q=80',
    metrics: [
      { value: '60,000', label: 'Claims Handled Monthly' },
      { value: '65%', label: 'Straight-Through Processing' },
      { value: '$12.5M', label: 'Fraudulent Claims Prevented' },
    ],
    techStack: ['Python', 'FastAPI', 'Next.js', 'Tailwind CSS', 'AWS Textract Custom', 'PostgreSQL', 'Redis'],
    details: {
      executiveSummary:
        'A comprehensive insurance workflow system automating first-notice-of-loss (FNOL), evidence validation, and instant payout execution for eligible claims.',
      businessProblem:
        'Claimants waited 18 to 25 days for simple windshield and bumper claims to be reviewed, while sophisticated duplicate billing fraud slipped through overwhelmed manual adjusters.',
      solutionArchitecture:
        'Combines custom computer vision damage severity estimators with cross-claim metadata graph lookups to clear legitimate low-value claims instantly while flagging organized fraud rings.',
      keyFeaturesDelivered: [
        'Instant mobile FNOL submission with guided photo capture and damage bounding boxes',
        'Automated repair shop estimate reconciliation against regional labor rate benchmarks',
        'Cross-claim VIN and policy collusion detection identifying staged accidents',
        'Direct integration with core policy management and ACH payout rails',
      ],
      technicalHighlights: [
        {
          title: 'Computer Vision Damage Severity Scoring',
          description: 'Calculates repair vs replacement probability on vehicle body panels with 94% adjuster agreement.',
        },
        {
          title: 'Cross-Claim Knowledge Graph Engine',
          description: 'Uncovered 14 organized fraud rings attempting duplicate claims across multiple subsidiaries.',
        },
      ],
      outcomesAndROI: [
        'Average claim resolution time dropped from 21 days down to 4 hours for 65% of claims',
        'Identified and blocked $12.5M in fraudulent claims in the first full year of deployment',
        'Claimant Net Promoter Score (NPS) jumped by 42 points',
      ],
      securityCompliance: ['SOC2 Type II Attested', 'HIPAA compliant for bodily injury', 'Encrypted PII vault'],
    },
  },
  {
    id: 'enterprise-hr-onboarding-credential-verification',
    slug: 'enterprise-hr-onboarding-credential-verification',
    title: 'Enterprise SaaS Workforce Onboarding & Automated Credential Verification',
    subtitle: 'Scalable HR webapp onboarding 25,000 contractor and healthcare staff annually with automated compliance checks.',
    category: 'Web App Solutions',
    tags: ['Web App', 'HR Tech', 'Credentialing', 'Enterprise SaaS'],
    industry: 'Professional Services & HR',
    clientType: 'Global Workforce Staffing Enterprise',
    timeline: '3.5 Months Dedicated Pod',
    shortDescription:
      'Engineered a modern web portal streamlining professional license verifications, background checks, tax forms, and equipment provisioning into an intuitive self-guided experience.',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
    metrics: [
      { value: '25,000+', label: 'Staff Onboarded Annually' },
      { value: '78%', label: 'Reduction in Onboarding Time' },
      { value: '100%', label: 'Audit-Ready Compliance' },
    ],
    techStack: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Stripe Identity', 'SendGrid', 'DocuSign API'],
    details: {
      executiveSummary:
        'A white-labeled enterprise workforce webapp accelerating talent time-to-billable-placement while maintaining flawless compliance across medical and legal staffing mandates.',
      businessProblem:
        'Manual document collection via email led to dropped candidates, unverified expired nursing licenses, and compliance fines from state licensing boards during audits.',
      solutionArchitecture:
        'Constructed a reactive step-by-step candidate journey integrated with official state licensing board registries, automated I-9 e-signatures, and instant background checks.',
      keyFeaturesDelivered: [
        'Candidate self-service progressive web onboarding with mobile camera document capture',
        'Real-time automated state medical and professional license validation via registry APIs',
        'Automated background check orchestration and dynamic I-9 verification',
        'Executive recruiter dashboard with SLA bottlenecks and candidate completion progress',
      ],
      technicalHighlights: [
        {
          title: 'Automated Multi-State License Scraper & API Bridge',
          description: 'Validates active licenses across 50 state medical and nursing boards in real time.',
        },
        {
          title: 'Immutable Audit Trail Engine',
          description: 'Every document verification step cryptographically timestamped for compliance defense.',
        },
      ],
      outcomesAndROI: [
        'Candidate time-to-placement decreased from 14 business days to under 48 hours',
        'Recruiter administrative overhead reduced by 78%, enabling 2x talent placement volume',
        'Passed 6 independent state licensing audits with zero compliance deficiencies',
      ],
      securityCompliance: ['SOC2 Type II Certified', 'FCRA Compliant', 'Encrypted Sensitive PII Vault'],
    },
  },
];

export const CATEGORIES_LIST = ['All Solutions', 'Custom Solutions', 'Web App Solutions'] as const;

export const INDUSTRIES_FILTER_LIST = [
  'All Industries',
  'Religious Institutions & Non-Profit Organisations',
  'E-commerce & Retail',
  'Real Estate & PropTech',
  'Healthcare & Life Sciences',
  'Logistics & Supply Chain',
  'Commercial & Industrial Services',
  'Financial Services',
  'Manufacturing & Engineering',
  'Education & Higher Ed',
  'Renewable Energy & Utilities',
  'Insurance & Claims',
  'Professional Services & HR',
];
