// Study notes aligned to DAMA-DMBOK2 chapters. "concepts" also feed the flashcard deck.
export const NOTES = {
  dmp: {
    summary: 'Data management is the development, execution, and supervision of plans, policies, programs, and practices that deliver, control, protect, and enhance the value of data and information assets throughout their lifecycles.',
    goals: [
      'Understand and support the information needs of the enterprise and its stakeholders',
      'Capture, store, protect, and ensure the integrity of data assets',
      'Ensure the quality of data and information',
      'Ensure the privacy and confidentiality of stakeholder data',
      'Prevent unauthorized or inappropriate access, manipulation, or use of data'
    ],
    concepts: [
      ['DAMA Wheel', 'The DAMA-DMBOK framework diagram: Data Governance sits at the centre, surrounded by the ten other knowledge areas it guides.'],
      ['Environmental Factors Hexagon', 'Shows the relationship between people, process and technology: Goals & Principles, Organization & Culture, Activities, Deliverables, Roles & Responsibilities, Techniques, Tools.'],
      ['Context Diagram', 'The per-knowledge-area template: Definition, Goals, Business Drivers, Inputs, Activities, Deliverables, Suppliers, Participants, Consumers, Techniques, Tools, Metrics.'],
      ['Strategic Alignment Model', 'Henderson & Venkatraman. Relates four domains of strategic choice: business strategy, IT strategy, organizational infrastructure & processes, and IT infrastructure & processes.'],
      ['Amsterdam Information Model', 'Like the Strategic Alignment Model but adds a middle layer for information management (structure and tactics) between business and IT.'],
      ['DMBOK Pyramid (Aiken)', 'Describes how organizations evolve: Phase 1 applications/databases; Phase 2 quality, modeling, architecture; Phase 3 governance-driven practices; Phase 4 advanced analytics and BI.'],
      ['Data lifecycle', 'Plan → Design & Enable → Create/Obtain → Store/Maintain → Use → Enhance → Dispose. Data is created or obtained, used, and eventually archived or purged.'],
      ['Activity types', 'Context-diagram activities are classified as Plan (P), Develop (D), Operate (O), and Control (C). Development activities follow the SDLC.'],
      ['Data as an asset', 'Data is an asset with unique properties: it is not consumed when used, can be copied, and its value should be expressed in economic terms.'],
      ['Metadata dependency', 'Principle: "It takes metadata to manage data." You cannot manage what you cannot describe.']
    ],
    frameworks: ['DAMA-DMBOK Framework (Wheel, Hexagon, Context Diagram)', 'Strategic Alignment Model', 'Amsterdam Information Model', 'DMBOK Pyramid (Aiken)', 'DAMA Functional Area Dependencies'],
    tips: [
      'Data Governance is always the hub of the DAMA Wheel — any question about "centre" or "guides all other areas" points to governance.',
      'Know the seven hexagon factors by heart; the exam likes "which is NOT a factor" questions.',
      'Data management principles: data management is cross-functional, requires an enterprise perspective, is lifecycle management, and includes managing risk.'
    ]
  },
  eth: {
    summary: 'Data handling ethics concerns how to procure, store, manage, use, and dispose of data in ways that are aligned with ethical principles, including community responsibility.',
    goals: [
      'Define ethical handling of data in the organization',
      'Educate staff on the organizational risks of improper data handling',
      'Change or instill preferred culture and behaviours on handling data',
      'Monitor regulatory environment, measure, monitor, and adjust organization approaches'
    ],
    concepts: [
      ['Belmont Report principles', 'Respect for Persons, Beneficence, and Justice — the foundation of ethical research involving people.'],
      ['Ethical drivers', 'Ethics is about trust. Organizations handle data ethically to protect reputation, comply with law, and respect individuals.'],
      ['Re-identification', 'Combining anonymized datasets can reveal identities; a key ethical risk of data sharing and analytics.'],
      ['Bias', 'Ethical risk in analytics: data collection for a pre-defined result, biased use of data, hunch-based searching, biased sampling.'],
      ['Misleading visualization', 'Presenting data (axes, scale, omission) so that it leads to a false conclusion — an unethical practice.'],
      ['GDPR principles', 'Lawfulness/fairness/transparency, purpose limitation, data minimisation, accuracy, storage limitation, integrity & confidentiality, accountability.'],
      ['Fair Information Practices', 'OECD-originated principles (notice, choice, access, security, accountability) underpinning many privacy laws.'],
      ['Ethical risk model', 'Organizations should adopt a socially responsible ethical risk model for sampling and analytics projects.']
    ],
    frameworks: ['Belmont Report', 'OECD Fair Information Practices', 'GDPR / PIPEDA / FTC principles', 'Ethical data handling culture roadmap'],
    tips: [
      'Steps to improve ethical culture: review current state, identify principles/practices/risk factors, create an ethical data handling strategy and roadmap, adopt a socially responsible ethical risk model.',
      'Legal ≠ ethical. Expect questions where a practice is lawful but still unethical.'
    ]
  },
  gov: {
    summary: 'Data governance (DG) is the exercise of authority and control (planning, monitoring, and enforcement) over the management of data assets.',
    goals: [
      'Enable an organization to manage data as an asset',
      'Define, approve, communicate, and implement principles, policies, procedures, metrics, tools, and responsibilities for data management',
      'Monitor and guide policy compliance, data usage, and management activities'
    ],
    concepts: [
      ['Separation of duties', 'Governance ensures data is managed; it does not manage data itself. DMBOK compares it to auditing vs. accounting.'],
      ['Data stewardship', 'The most common label for accountability and responsibility for data and the processes that ensure effective control and use of data assets.'],
      ['Business data steward', 'A business professional, often a recognized subject matter expert, accountable for a subset of data; works with stakeholders to define and control data.'],
      ['Coordinating data steward', 'Leads and represents teams of business and technical data stewards in discussions across teams and with executive stewards.'],
      ['Technical data steward', 'IT professional operating within a knowledge area (DBA, integration specialist, data quality analyst, etc.).'],
      ['Data Governance Steering Committee', 'Primary and highest authority for data governance: oversight, support, and funding.'],
      ['Data Governance Council (DGC)', 'Manages governance initiatives (policies, metrics), issues, and escalations.'],
      ['Data Governance Office (DGO)', 'Ongoing focus on enterprise-level data definitions and data management standards across all knowledge areas.'],
      ['Operating models', 'Centralized (one DG organization oversees all), Replicated (each business unit adopts the same model and standards), and Federated (one DG organization coordinates multiple business units).'],
      ['Policy vs. standard', 'Policies state the "what" (short, directive). Standards and procedures state the "how".'],
      ['Readiness assessment', 'Assesses data management maturity, capacity to change, collaborative readiness, and business alignment.'],
      ['Business glossary', 'Governance-owned catalogue of business terms, definitions and relationships that drives common understanding.']
    ],
    frameworks: ['DG operating models (centralized / replicated / federated)', 'DG organizational bodies (Steering Committee, Council, Office, Stewardship teams)', 'Issue escalation path', 'DG metrics: value, effectiveness, sustainability'],
    tips: [
      'The most common driver for data governance is regulatory compliance; drivers generally focus on reducing risk or improving processes.',
      'A DG program must be sustainable, embedded, and measured.',
      'Governance is primarily about organizational and cultural change — not tooling.',
      'Data governance is "embedded", not a one-time project; sustainability is the aim.',
      'Guiding principles: leadership & commitment, strategy, business-driven, shared responsibility, multi-layered, framework-based, principle-based.'
    ]
  },
  arch: {
    summary: 'Data architecture is identifying the data needs of the enterprise and designing and maintaining the master blueprints to meet those needs, using them to guide integration, control data assets, and align investments with strategy.',
    goals: [
      'Identify data storage and processing requirements',
      'Design structures and plans to meet current and long-term data requirements',
      'Strategically prepare organizations to quickly evolve their products, services, and data'
    ],
    concepts: [
      ['Enterprise Data Model (EDM)', 'A holistic, enterprise-level, implementation-independent conceptual or logical model providing a common, consistent view of data across the enterprise.'],
      ['Data flow design', 'Documents requirements and the master blueprint for storage and processing across databases, applications, platforms and networks. Shown as diagrams or matrices.'],
      ['Zachman Framework', 'An enterprise ontology: a 6×6 matrix of interrogatives (What, How, Where, Who, When, Why) by perspectives (Executive, Business Mgmt, Architect, Engineer, Technician, Enterprise).'],
      ['TOGAF', 'The Open Group Architecture Framework; uses the Architecture Development Method (ADM).'],
      ['EA domains', 'Enterprise Business, Data, Application, and Technology architecture.'],
      ['Subject area model', 'A list of major subject areas that collectively express the essential scope of the enterprise; first step in an EDM.'],
      ['Architecture roadmap', 'A 3–5 year development path showing how to move from current to target state.'],
      ['Data lineage at architecture level', 'Data flows show where data originates, where it is stored and used, and how it moves between processes and systems.']
    ],
    frameworks: ['Zachman Framework', 'TOGAF / ADM', 'Enterprise Data Model layers (subject area → conceptual → logical)', 'Data flow diagrams and matrices'],
    tips: [
      'Two most important data architecture artifacts: the Enterprise Data Model and Data Flow Design.',
      'Zachman is classification (an ontology), not a methodology.',
      'Data architects work closely with enterprise architecture and project teams; they "govern" designs through standards and reviews.'
    ]
  },
  mod: {
    summary: 'Data modeling is the process of discovering, analysing, and scoping data requirements, then representing and communicating them in a precise form called the data model.',
    goals: [
      'Confirm and document understanding of different perspectives',
      'Lead to applications that align with current and future business requirements',
      'Create a foundation to complete broad-scoped initiatives such as MDM and governance'
    ],
    concepts: [
      ['Conceptual model', 'High-level business concepts and relationships; typically no attributes.'],
      ['Logical model', 'Detailed representation of data requirements, independent of technology; includes attributes and keys; often normalized.'],
      ['Physical model', 'Technical solution designed for a specific technology/DBMS, including tables, columns, data types, indexes.'],
      ['Entity', 'A thing about which an organization collects information. An entity instance is a single occurrence.'],
      ['Cardinality', 'The number of instances of one entity that can participate in a relationship with another (one, many, zero/optional).'],
      ['Domain', 'The complete set of possible values an attribute can be assigned.'],
      ['Identifying relationship', 'The parent\'s primary key becomes part of the child\'s primary key; the child is a dependent entity.'],
      ['Surrogate key', 'A unique identifier with no business meaning, generated by the system.'],
      ['Normalization', '1NF: atomic values, no repeating groups. 2NF: no partial dependency on part of a composite key. 3NF: no transitive dependencies ("the key, the whole key, and nothing but the key").'],
      ['Denormalization', 'Deliberately adding redundancy to physical structures, usually to improve query performance.'],
      ['Supertype / subtype', 'Generalization: common attributes held in the supertype (e.g., Party), specific ones in subtypes (Person, Organization).'],
      ['Data Vault', 'Time-based modeling scheme using Hubs (business keys), Links (relationships) and Satellites (descriptive context and history).'],
      ['Slowly Changing Dimensions', 'Type 1 overwrite; Type 2 new row (full history); Type 3 new column (limited history).']
    ],
    frameworks: ['Modeling schemes: Relational, Dimensional, Object-Oriented (UML), Fact-Based (ORM), Time-Based (Data Vault, Anchor), NoSQL', 'Notations: Information Engineering (crow\'s foot), IDEF1X, Barker, Chen, UML', 'Data Model Scorecard (Hoberman)'],
    tips: [
      'Forward engineering: conceptual → logical → physical. Reverse engineering documents an existing database.',
      'Recursive (unary) relationships relate instances of the same entity.',
      'Expect questions mapping a notation or scheme to its constructs (e.g., crow\'s foot = Information Engineering).'
    ]
  },
  sto: {
    summary: 'Data storage and operations is the design, implementation, and support of stored data to maximize its value throughout its lifecycle, from creation/acquisition to disposal.',
    goals: [
      'Manage availability of data throughout the data lifecycle',
      'Ensure the integrity of data assets',
      'Manage the performance of data transactions'
    ],
    concepts: [
      ['ACID', 'Atomicity, Consistency, Isolation, Durability — reliability guarantees of relational transactions.'],
      ['BASE', 'Basically Available, Soft state, Eventual consistency — typical of distributed/NoSQL systems.'],
      ['CAP theorem', 'A distributed system can guarantee at most two of Consistency, Availability, and Partition tolerance.'],
      ['Production DBA', 'Responsible for data operations: performance, backup & recovery, availability of the production environment.'],
      ['Application DBA', 'Responsible for one or more databases across all environments for a given application.'],
      ['Procedural / development DBA', 'Reviews and administers procedural database objects (stored procedures, triggers, functions).'],
      ['Federated database', 'Autonomous databases presented as a single logical database without physical integration.'],
      ['Temporal database', 'Tracks valid time and/or transaction time; bitemporal tracks both.'],
      ['Sharding', 'Horizontal partitioning of data across nodes to scale.'],
      ['Data archiving and purging', 'Moving inactive data to lower-cost storage and permanently removing it at end of retention.']
    ],
    frameworks: ['Database architectures: centralized, distributed, federated, virtualization/cloud', 'Database types: hierarchical, network, relational, multidimensional, temporal, NoSQL (document, column, key-value, graph)', 'Environments: Development, Test (QA, integration, UAT, performance), Sandbox, Production'],
    tips: [
      'Backup & recovery and business continuity are core DBA responsibilities.',
      'Know who does what: production vs. application vs. procedural DBA.',
      'Service level agreements define availability and performance expectations for data operations.'
    ]
  },
  sec: {
    summary: 'Data security includes the planning, development, and execution of security policies and procedures to provide proper authentication, authorization, access, and auditing of data and information assets.',
    goals: [
      'Enable appropriate, and prevent inappropriate, access to enterprise data assets',
      'Understand and comply with all relevant regulations and policies for privacy, protection, and confidentiality',
      'Ensure that the privacy and confidentiality needs of all stakeholders are enforced and audited'
    ],
    concepts: [
      ['Four A\'s', 'Access, Audit, Authentication, Authorization — plus Entitlement (the sum of all data elements a user can access).'],
      ['CIA triad', 'Confidentiality, Integrity, Availability.'],
      ['Business drivers', 'Risk reduction and business growth. Requirements come from stakeholders, regulations, proprietary business concerns, legitimate access needs, contractual obligations.'],
      ['Confidentiality levels', 'For General Audiences, Internal Use Only, Confidential, Restricted Confidential, Registered Confidential.'],
      ['PCI-DSS', 'Payment Card Industry Data Security Standard — a contractual (industry) standard, not a law.'],
      ['Symmetric encryption', 'One shared private key to encrypt and decrypt (e.g., AES, DES).'],
      ['Public-key encryption', 'Asymmetric: a public key encrypts, a private key decrypts.'],
      ['Data masking', 'Persistent (static) masking permanently alters data; dynamic masking alters it on the fly for the viewer.'],
      ['Least privilege', 'Users receive only the access required to do their job.'],
      ['Vulnerability vs. threat', 'A vulnerability is a weakness; a threat is a potential offensive action that could exploit it.']
    ],
    frameworks: ['Security activities: identify requirements → define policy → define standards (classification) → assess risk → implement controls', 'Role-based access control', 'Regulatory categories: PII, PHI, financial, educational, PCI'],
    tips: [
      'Security classification (confidentiality) and regulatory categories are two separate dimensions.',
      'Security should be built into the data lifecycle and architecture from the start ("secure by design").',
      'Social engineering and phishing are the most common attack vectors on people.'
    ]
  },
  int: {
    summary: 'Data integration and interoperability describes processes related to the movement and consolidation of data within and between data stores, applications, and organizations.',
    goals: [
      'Provide data securely, with regulatory compliance, in the format and timeframe needed',
      'Lower cost and complexity by developing shared models and interfaces',
      'Identify meaningful events and automatically trigger alerts and actions',
      'Support BI, analytics, master data management, and operational efficiency'
    ],
    concepts: [
      ['ETL / ELT', 'Extract, Transform, Load. In ELT, transformation happens in the target system after loading.'],
      ['Latency', 'Batch, change data capture, near-real-time/event-driven, and real-time synchronous.'],
      ['Change Data Capture (CDC)', 'Detects and moves only changed data, reducing volume and latency.'],
      ['Point-to-point', 'Direct interfaces between systems; n systems may need n(n-1)/2 interfaces.'],
      ['Hub-and-spoke', 'Central hub mediates exchange, reducing the number of interfaces.'],
      ['Publish-subscribe', 'Systems publish data/events; subscribers receive what they register for.'],
      ['Canonical model', 'Common model used by the hub/ESB so each system maps once to a shared format.'],
      ['Enterprise Service Bus (ESB)', 'Middleware that acts as an intermediary passing messages between systems.'],
      ['Complex Event Processing (CEP)', 'Combines data from multiple sources to identify meaningful events and respond in real time.'],
      ['Data virtualization / federation', 'Accesses data in place across sources and presents it as one, without physical consolidation.'],
      ['Loose coupling', 'Systems interact through interfaces so changes in one do not force changes in the other.']
    ],
    frameworks: ['Interaction models: point-to-point, hub-and-spoke, publish-subscribe', 'Architecture concepts: application coupling, orchestration, SOA, ESB', 'Data sharing agreements'],
    tips: [
      'Canonical models reduce interfaces; questions often contrast them with point-to-point.',
      'Synchronous integration = tight coupling; asynchronous messaging = loose coupling.',
      'Data integration depends heavily on metadata (mappings, lineage) — expect cross-area questions.'
    ]
  },
  doc: {
    summary: 'Document and content management entails controlling the capture, storage, access, and use of data and information stored outside relational databases.',
    goals: [
      'Ensure effective and efficient retrieval and use of data and information in unstructured formats',
      'Ensure integration capabilities between structured and unstructured data',
      'Comply with legal obligations and customer expectations'
    ],
    concepts: [
      ['Records management', 'Managing documents that serve as evidence of business activities, through retention and disposition.'],
      ['GARP', 'ARMA\'s Generally Accepted Recordkeeping Principles: Accountability, Integrity, Protection, Compliance, Availability, Retention, Disposition, Transparency.'],
      ['E-discovery', 'Discovery of electronic records in litigation. Guided by the Electronic Discovery Reference Model (EDRM).'],
      ['Legal hold', 'Suspends normal disposition of records relevant to pending or anticipated litigation.'],
      ['Retention schedule', 'Defines how long each record type must be kept and how it is disposed of.'],
      ['Vital records', 'Records required to continue operating during or after a disaster.'],
      ['Dublin Core', 'Widely used metadata standard for describing documents and web resources (title, creator, subject...).'],
      ['Taxonomy types', 'Flat, hierarchical, facet, and network taxonomies.'],
      ['Folksonomy', 'Informal classification created by users through social tagging.'],
      ['Controlled vocabulary', 'A defined list of terms; thesauri add relationships (broader, narrower, related). SKOS expresses them on the web.'],
      ['Ontology', 'A formal model of concepts and their relationships within a domain (often in RDF/OWL).']
    ],
    frameworks: ['GARP (ARMA)', 'EDRM', 'Content lifecycle: capture, manage, store, preserve, deliver, dispose', 'ISO 15489 (records management)'],
    tips: [
      'Most enterprise data is unstructured; metadata is what makes it findable.',
      'Expect "which GARP principle" scenario questions.',
      'Legal hold overrides the retention schedule.'
    ]
  },
  mdm: {
    summary: 'Reference and master data management covers the ongoing reconciliation and maintenance of core critical shared data so that it can be used consistently across systems as the most accurate, timely, and relevant version of truth.',
    goals: [
      'Enable sharing of information assets across business domains and applications',
      'Provide an authoritative source of reconciled and quality-assessed master and reference data',
      'Lower cost and complexity through use of standards, common data models, and integration patterns'
    ],
    concepts: [
      ['Reference data', 'Data used to characterize or classify other data, or to relate data to information external to the organization (country codes, currency codes, status codes).'],
      ['Master data', 'Data about business entities (parties, products, locations, financial structures) that provide context for transactions and analysis.'],
      ['Reference data structures', 'Lists, cross-reference lists, taxonomies, and ontologies.'],
      ['Entity resolution', 'Determining whether two records refer to the same real-world entity (matching).'],
      ['Deterministic vs. probabilistic matching', 'Deterministic uses exact rules; probabilistic uses weighted scoring of similarity.'],
      ['False positive / false negative', 'False positive: different entities matched as one. False negative: same entity left unmatched.'],
      ['Match-merge rule', 'Matches records and merges data into a single unified record.'],
      ['Match-link rule', 'Identifies and cross-references records that relate to a master record without updating their content.'],
      ['Survivorship', 'Rules that decide which source values survive into the golden record.'],
      ['Registry style', 'Hub holds only an index to master data kept in source systems.'],
      ['Transaction hub style', 'Hub is the system of record; all updates happen in the hub.'],
      ['Consolidated / hybrid style', 'Hub stores consolidated copies; updates may still originate in sources.']
    ],
    frameworks: ['MDM processing: data model management → acquisition → validation, standardization & enrichment → entity resolution → stewardship & sharing', 'Hub architectures: registry, transaction hub, consolidated', 'Master data domains: party, product, financial, location'],
    tips: [
      'Reference data is typically smaller, changes more slowly, and is often externally defined.',
      'MDM is primarily a governance challenge, not a technology one.',
      'Golden record = trusted single version produced by matching + survivorship.'
    ]
  },
  dw: {
    summary: 'Data warehousing and BI covers planning, implementation, and control processes to provide decision support data and to support knowledge workers in reporting, query, and analysis.',
    goals: [
      'Build and maintain the technical environment and processes needed to integrate data for BI',
      'Support and enable effective business analysis and decision making by knowledge workers'
    ],
    concepts: [
      ['Inmon definition', 'A data warehouse is subject-oriented, integrated, time-variant, and non-volatile. Inmon\'s approach: normalized enterprise warehouse within the Corporate Information Factory (CIF).'],
      ['Kimball approach', 'Dimensional modeling, star schemas, conformed dimensions; "a copy of transaction data specifically structured for query and analysis".'],
      ['Enterprise bus matrix', 'Kimball tool mapping business processes (rows) to conformed dimensions (columns).'],
      ['Conformed dimension', 'A dimension built once and shared consistently across multiple fact tables and marts.'],
      ['Grain', 'The level of detail represented by one row in a fact table.'],
      ['Fact types', 'Additive (sum across all dims), semi-additive (e.g., balances, not across time), non-additive (ratios).'],
      ['Factless fact table', 'Records events or coverage with no numeric measures.'],
      ['Operational Data Store (ODS)', 'Integrated, current, low-history store supporting operational reporting.'],
      ['Data mart', 'A subset of warehouse data focused on a department or subject area.'],
      ['OLAP variants', 'ROLAP (relational), MOLAP (multidimensional cubes), HOLAP (hybrid). Operations: slice, dice, drill down/up, roll-up, pivot.'],
      ['Load approaches', 'Initial/historical load, then incremental loads (often CDC). Real-time options: trickle feed, messaging, streaming.']
    ],
    frameworks: ['Inmon Corporate Information Factory', 'Kimball DW Chess Pieces / Bus Architecture', 'DW components: sources → integration → staging → warehouse/ODS/marts/cubes → BI tools'],
    tips: [
      'Business sponsorship and business requirements are critical success factors.',
      'Build iteratively; release management is part of DW/BI.',
      'Inmon = top-down, normalized; Kimball = bottom-up, dimensional. Classic exam contrast.'
    ]
  },
  meta: {
    summary: 'Metadata management is planning, implementation, and control activities to enable access to high-quality, integrated metadata, including definitions, models, data flows, and other information critical to understanding data and the systems through which it is created, maintained, and accessed.',
    goals: [
      'Document and manage organizational knowledge of data-related business terminology',
      'Collect and integrate metadata from diverse sources',
      'Provide a standard way to access metadata',
      'Ensure metadata quality, consistency, currency, and security'
    ],
    concepts: [
      ['Business metadata', 'Non-technical: definitions, business rules, data quality rules, subject areas, stewardship.'],
      ['Technical metadata', 'Physical details: table and column names, data types, indexes, ETL mappings, lineage.'],
      ['Operational metadata', 'Details of processing and access: job run logs, schedules, row counts, error logs, audit and backup info.'],
      ['Library catalog analogy', 'Metadata is to data what a card catalog is to a library — without it you cannot find or understand what you have.'],
      ['Centralized architecture', 'Single repository holding copies of metadata from sources. Fast, consistent; must be kept in sync.'],
      ['Distributed architecture', 'No persistent repository; metadata retrieved in real time from sources via a registry/query engine.'],
      ['Hybrid architecture', 'Centralized repository for some metadata plus real-time retrieval from sources.'],
      ['Bi-directional architecture', 'Metadata can change anywhere (source or repository) and changes are synchronized back.'],
      ['Data lineage', 'Shows where data came from and how it moved/transformed. Enables impact analysis of changes downstream.'],
      ['Metamodel', 'The data model of the metadata repository itself.'],
      ['ISO/IEC 11179', 'International standard for metadata registries and naming/definition of data elements.'],
      ['Common Warehouse Metamodel (CWM)', 'OMG standard for interchanging warehouse and BI metadata.']
    ],
    frameworks: ['Metadata architectures: centralized, distributed, hybrid, bi-directional', 'Activities: define strategy → understand requirements → define architecture → create & maintain → query/report/analyze', 'Standards: ISO/IEC 11179, CWM, Dublin Core'],
    tips: [
      'Operational metadata is the trickiest category — anything about running processes (logs, row counts, schedules) belongs there.',
      'Metadata quality must be managed like data quality.',
      'Adoption and usability are the biggest metadata repository success factors.'
    ]
  },
  dq: {
    summary: 'Data quality management is the planning, implementation, and control of activities that apply quality management techniques to data, in order to assure it is fit for consumption and meets the needs of data consumers.',
    goals: [
      'Develop a governed approach to make data fit for purpose based on consumer requirements',
      'Define standards, requirements, and specifications for data quality controls',
      'Define and implement processes to measure, monitor, and report on data quality',
      'Identify and advocate for opportunities to improve quality through process and system improvements'
    ],
    concepts: [
      ['Six core dimensions (DAMA UK)', 'Completeness, Uniqueness, Timeliness, Validity, Accuracy, Consistency.'],
      ['Accuracy', 'Degree to which data correctly represents real-world entities; measured against an authoritative source.'],
      ['Validity', 'Data values conform to defined syntax: format, type, range, domain.'],
      ['Timeliness', 'The degree to which data represents reality from the required point in time and is available when expected.'],
      ['Currency', 'Degree to which data reflects the current state of the world it models.'],
      ['Consistency', 'Values are represented consistently within and across datasets.'],
      ['Shewhart / Deming cycle', 'Plan-Do-Check-Act: the basis of DMBOK\'s data quality improvement lifecycle.'],
      ['Data profiling', 'Analysis that discovers data characteristics: null counts, min/max, patterns, frequency distributions, relationships.'],
      ['Root cause analysis', 'Techniques: Pareto analysis, fishbone (Ishikawa) diagrams, 5 Whys, process tracking, statistical analysis.'],
      ['Preventive vs. corrective controls', 'Preventing errors at the point of entry is more effective than correcting them later.'],
      ['Critical data elements', 'Data most important to the business; DQ efforts should be prioritized on them.'],
      ['Statistical process control', 'Uses control charts to detect variation in a process and determine whether it is in control.'],
      ['Six Sigma DMAIC', 'Define, Measure, Analyze, Improve, Control.']
    ],
    frameworks: ['PDCA lifecycle', 'Six Sigma DMAIC', 'TQdM (Larry English)', 'TDQM (MIT)', 'Data quality rule types: definitional conformance, value presence, format, domain membership, range, mapping, consistency, accuracy verification, uniqueness, timeliness'],
    tips: [
      'Expect "which dimension?" scenario questions — read carefully: format = validity; matches reality = accuracy; duplicates = uniqueness.',
      'DQ depends on metadata: you cannot measure quality without definitions and rules.',
      'Data quality SLAs define expectations for issue response and remediation.'
    ]
  },
  big: {
    summary: 'Big data and data science covers collecting and analysing large, diverse data sets to discover patterns and build predictive models, enabled by scalable storage and processing.',
    goals: [
      'Discover relationships between data and the business',
      'Support iterative integration of data sources into the enterprise',
      'Discover and analyse new factors that might affect the business',
      'Publish data using visualization techniques in an appropriate, trusted, and ethical manner'
    ],
    concepts: [
      ['The V\'s of big data', 'Volume, Velocity, Variety, Viscosity, Volatility, Veracity.'],
      ['Data lake', 'Environment that ingests and stores large volumes of raw data in native format; without metadata it becomes a "data swamp".'],
      ['Shared-nothing / MPP', 'Massively parallel processing where each node has its own memory and storage.'],
      ['Data science process', 'Define strategy → choose sources → acquire → develop hypotheses → integrate/align → explore with models → deploy & monitor.'],
      ['Supervised learning', 'Learns from labelled data to predict outcomes.'],
      ['Unsupervised learning', 'Finds hidden structures in unlabelled data (clustering).'],
      ['Reinforcement learning', 'Learns by reward/penalty feedback while pursuing a goal.'],
      ['Predictive vs. prescriptive', 'Predictive forecasts what will happen; prescriptive recommends actions to influence outcomes.']
    ],
    frameworks: ['Data science lifecycle', 'Hadoop / distributed file systems', 'Lambda-style batch + stream processing', 'Operationalized analytics'],
    tips: [
      'Big data still needs governance, metadata, and quality — the exam often tests this link.',
      'Veracity refers to trustworthiness/quality of the data.'
    ]
  }
};
