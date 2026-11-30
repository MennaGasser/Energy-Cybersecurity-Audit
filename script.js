const auditItems = [
   
    {
        id: 1,
        domain: "Access Control & Identity Management",
        title: "Multi-Factor Authentication",
        standard: "ISO/IEC 27001:2022 Annex A 8.5; NIST CSF 2.0 PR.AA-03",
        question: "Is multi-factor authentication enforced for remote access and privileged accounts?",
        actions: "Review authentication policies, inspect MFA configurations, and test remote and administrator account access.",
        risk: "High",
        urgency: "Immediate",
        justification: "A compromised password alone should not be sufficient to access critical company systems."
    },
    {
        id: 2,
        domain: "Access Control & Identity Management",
        title: "Unique User Identification",
        standard: "ISA/IEC 62443-3-3 SR 1.1; ISO/IEC 27001:2022 Annex A 5.16",
        question: "Does every employee and contractor use an individually assigned account when accessing company systems?",
        actions: "Review user account lists, identify shared accounts, and verify that user activities can be traced to individual identities.",
        risk: "High",
        urgency: "Immediate",
        justification: "Shared accounts make it difficult to identify the person responsible for unauthorized activities."
    },
    {
        id: 3,
        domain: "Access Control & Identity Management",
        title: "Role-Based Access Control",
        standard: "ISO/IEC 27001:2022 Annex A 5.15 and 5.18; NIST CSF 2.0 PR.AA-05",
        question: "Are user permissions assigned according to job responsibilities and the principle of least privilege?",
        actions: "Review role definitions, compare permissions with job responsibilities, and identify excessive access rights.",
        risk: "High",
        urgency: "1–2 Weeks",
        justification: "Excessive permissions increase the possibility of unauthorized access or accidental changes."
    },
    {
        id: 4,
        domain: "Access Control & Identity Management",
        title: "Access Review and Account Removal",
        standard: "ISO/IEC 27001:2022 Annex A 5.18; NIST CSF 2.0 PR.AA-05",
        question: "Are access rights regularly reviewed and removed when employees leave or change roles?",
        actions: "Inspect access review records, sample terminated employees, and verify that outdated accounts and permissions are removed promptly.",
        risk: "High",
        urgency: "1–2 Weeks",
        justification: "Former employees or users with outdated permissions may retain unauthorized access to company systems."
    },

  
    {
        id: 5,
        domain: "Network & Infrastructure Security",
        title: "Network Segmentation",
        standard: "ISO/IEC 27001:2022 Annex A 8.22; ISA/IEC 62443-3-3 SR 5.1",
        question: "Are corporate IT networks, operational technology networks, and other sensitive network zones appropriately separated?",
        actions: "Review network diagrams, inspect VLAN and firewall configurations, and verify separation between IT and OT environments.",
        risk: "High",
        urgency: "Immediate",
        justification: "Poor segmentation can allow an attack on corporate systems to spread into critical industrial environments."
    },
    {
        id: 6,
        domain: "Network & Infrastructure Security",
        title: "Firewall Rules and Network Filtering",
        standard: "ISO/IEC 27001:2022 Annex A 8.20",
        question: "Are firewalls configured to allow only authorized network connections?",
        actions: "Inspect firewall rules, identify unnecessary open ports, review access restrictions, and verify periodic rule reviews.",
        risk: "High",
        urgency: "1–2 Weeks",
        justification: "Unrestricted network traffic can expose critical infrastructure to unauthorized connections."
    },
    {
        id: 7,
        domain: "Network & Infrastructure Security",
        title: "Secure Network Services",
        standard: "ISO/IEC 27001:2022 Annex A 8.21",
        question: "Are network services configured and monitored according to approved security requirements?",
        actions: "Review network service configurations, inspect service provider security requirements, and verify that insecure services are disabled.",
        risk: "Medium",
        urgency: "1–2 Weeks",
        justification: "Insecure network services may provide attackers with opportunities to access company systems."
    },
    {
        id: 8,
        domain: "Network & Infrastructure Security",
        title: "Wireless Network Security",
        standard: "ISO/IEC 27001:2022 Annex A 8.20 and 8.22; ISA/IEC 62443-3-3 SR 1.6",
        question: "Are wireless networks secured and separated from sensitive company and industrial networks?",
        actions: "Inspect wireless access point configurations, verify strong authentication and encryption, and identify unauthorized wireless devices.",
        risk: "High",
        urgency: "1–2 Weeks",
        justification: "Unsecured wireless connections can provide an entry point into internal networks."
    },

        {
        id: 9,
        domain: "ICS / OT Security",
        title: "Industrial System Access Authorization",
        standard: "ISA/IEC 62443-3-3 SR 2.1",
        question: "Is access to industrial control systems restricted according to approved authorization rules?",
        actions: "Review SCADA, PLC, and engineering workstation permissions, inspect access policies, and test whether unauthorized users are blocked.",
        risk: "High",
        urgency: "Immediate",
        justification: "Unauthorized changes to industrial control systems could disrupt electricity generation or distribution."
    },
    {
        id: 10,
        domain: "ICS / OT Security",
        title: "Secure Communication Integrity",
        standard: "ISA/IEC 62443-3-3 SR 3.1",
        question: "Are communications between industrial control system components protected against unauthorized modification?",
        actions: "Review OT communication protocols, inspect integrity protection mechanisms, and verify protections for communications between critical devices.",
        risk: "High",
        urgency: "1–2 Weeks",
        justification: "Manipulated control messages could cause industrial equipment to operate incorrectly."
    },
    {
        id: 11,
        domain: "ICS / OT Security",
        title: "Malicious Code Protection",
        standard: "ISA/IEC 62443-3-3 SR 3.2",
        question: "Are appropriate protections implemented to prevent malicious code from affecting industrial control systems?",
        actions: "Review OT malware protection measures, inspect removable media procedures, and verify that security tools are suitable for operational environments.",
        risk: "High",
        urgency: "1–2 Weeks",
        justification: "Malware infections may interrupt industrial processes and affect the availability of electricity services."
    },
    {
        id: 12,
        domain: "ICS / OT Security",
        title: "OT Network Zone Protection",
        standard: "ISA/IEC 62443-3-3 SR 5.2",
        question: "Are boundaries between industrial network zones protected against unauthorized communication?",
        actions: "Review zone and conduit diagrams, inspect boundary firewalls, and verify that communication between zones is explicitly authorized.",
        risk: "High",
        urgency: "Immediate",
        justification: "Weak zone boundaries can allow threats to move between industrial systems and affect critical operations."
    },

    
    {
        id: 13,
        domain: "Asset & Vulnerability Management",
        title: "Hardware and Software Asset Inventory",
        standard: "ISO/IEC 27001:2022 Annex A 5.9; NIST CSF 2.0 ID.AM-01 and ID.AM-02",
        question: "Does the organization maintain an updated inventory of its hardware, software, and important technology assets?",
        actions: "Review asset registers, compare records with network discovery results, and identify assets without assigned owners.",
        risk: "Medium",
        urgency: "1–2 Weeks",
        justification: "Unknown or untracked assets may contain security weaknesses that the organization cannot properly manage."
    },
    {
        id: 14,
        domain: "Asset & Vulnerability Management",
        title: "Vulnerability Identification and Assessment",
        standard: "ISO/IEC 27001:2022 Annex A 8.8; NIST CSF 2.0 ID.RA-01",
        question: "Are technical vulnerabilities regularly identified, assessed, and prioritized according to risk?",
        actions: "Review vulnerability assessment reports, examine risk rankings, and verify that critical vulnerabilities have assigned owners.",
        risk: "High",
        urgency: "1–2 Weeks",
        justification: "Unidentified vulnerabilities may be exploited to gain access to important company systems."
    },
    {
        id: 15,
        domain: "Asset & Vulnerability Management",
        title: "Security Patch Management",
        standard: "ISO/IEC 27001:2022 Annex A 8.8; ISA/IEC 62443-2-3",
        question: "Are security patches evaluated and applied within defined timeframes?",
        actions: "Review patch management records, compare installed versions with approved updates, and inspect documented exceptions. For OT systems, verify that patches are tested and approved before deployment.",
        risk: "High",
        urgency: "1–2 Weeks",
        justification: "Unpatched systems may remain exposed to known vulnerabilities. Unplanned OT patching can also create operational risks."
    },
    {
        id: 16,
        domain: "Asset & Vulnerability Management",
        title: "Secure System Configuration",
        standard: "ISO/IEC 27001:2022 Annex A 8.9",
        question: "Are secure configuration standards established and maintained for servers, workstations, network devices, and industrial systems?",
        actions: "Review configuration baselines, inspect sample system settings, and identify unnecessary services, default accounts, or insecure configurations.",
        risk: "Medium",
        urgency: "1–2 Weeks",
        justification: "Incorrect configurations can create weaknesses that attackers may exploit."
    },

   
    {
        id: 17,
        domain: "Incident Response & Business Continuity",
        title: "Cybersecurity Incident Response Plan",
        standard: "ISO/IEC 27001:2022 Annex A 5.24; NIST CSF 2.0 RS.MA-01",
        question: "Does the organization maintain a documented cybersecurity incident response plan?",
        actions: "Review the incident response plan, verify assigned responsibilities, and check whether escalation procedures are documented.",
        risk: "High",
        urgency: "Immediate",
        justification: "Without a clear response plan, employees may not know how to respond to cyberattacks or operational disruptions."
    },
    {
        id: 18,
        domain: "Incident Response & Business Continuity",
        title: "Incident Detection and Reporting",
        standard: "ISO/IEC 27001:2022 Annex A 5.25 and 5.26; NIST CSF 2.0 RS.MA-02 and RS.MA-04",
        question: "Are suspected cybersecurity incidents detected, reported, assessed, and escalated through defined procedures?",
        actions: "Review incident records, inspect reporting channels, and verify that incidents are assessed and escalated according to severity.",
        risk: "High",
        urgency: "1–2 Weeks",
        justification: "Delayed detection and reporting can allow cyberattacks to cause greater damage."
    },
    {
        id: 19,
        domain: "Incident Response & Business Continuity",
        title: "Backup and Recovery Testing",
        standard: "ISO/IEC 27001:2022 Annex A 8.13; NIST CSF 2.0 PR.DS-11",
        question: "Are critical systems and data backed up regularly, and are restoration procedures tested?",
        actions: "Inspect backup schedules, review backup protection, and examine evidence of restoration tests for critical systems.",
        risk: "High",
        urgency: "1–2 Weeks",
        justification: "Unusable or unavailable backups may prevent the organization from recovering after ransomware or system failure."
    },
    {
        id: 20,
        domain: "Incident Response & Business Continuity",
        title: "ICT Readiness for Business Continuity",
        standard: "ISO/IEC 27001:2022 Annex A 5.30",
        question: "Are information and communication technology systems prepared to meet the organization's business continuity requirements?",
        actions: "Review continuity plans, verify recovery objectives for critical systems, and inspect evidence of continuity exercises.",
        risk: "High",
        urgency: "1–2 Weeks",
        justification: "Failure to prepare critical technology systems for disruption can affect electricity services and business operations."
    },

   
    {
        id: 21,
        domain: "Data Protection & Encryption",
        title: "Encryption of Sensitive Data",
        standard: "ISO/IEC 27001:2022 Annex A 8.24; ISA/IEC 62443-3-3 SR 4.3",
        question: "Is sensitive company and operational information protected using appropriate encryption?",
        actions: "Review encryption policies, inspect encryption configurations, and verify protection of sensitive information at rest and in transit.",
        risk: "High",
        urgency: "1–2 Weeks",
        justification: "Encryption helps prevent unauthorized parties from reading sensitive information if it is exposed or intercepted."
    },
    {
        id: 22,
        domain: "Data Protection & Encryption",
        title: "Data Leakage Prevention",
        standard: "ISO/IEC 27001:2022 Annex A 8.12",
        question: "Are measures implemented to detect and prevent unauthorized disclosure or transfer of sensitive information?",
        actions: "Review data leakage prevention policies, inspect monitoring rules, and verify controls for email, removable media, and file transfers.",
        risk: "Medium",
        urgency: "1–2 Months",
        justification: "Uncontrolled data transfers can expose confidential business information and sensitive operational details."
    },
    {
        id: 23,
        domain: "Data Protection & Encryption",
        title: "Secure Data Deletion",
        standard: "ISO/IEC 27001:2022 Annex A 8.10",
        question: "Is information securely deleted when it is no longer required or when storage equipment is reused or disposed of?",
        actions: "Review data deletion procedures, inspect disposal records, and verify that storage media is sanitized before reuse or disposal.",
        risk: "Medium",
        urgency: "1–2 Months",
        justification: "Improper deletion may allow sensitive information to be recovered from old devices or storage media."
    },
    {
        id: 24,
        domain: "Data Protection & Encryption",
        title: "Cryptographic Key Management",
        standard: "ISO/IEC 27001:2022 Annex A 8.24",
        question: "Are cryptographic keys securely generated, stored, accessed, rotated, and revoked?",
        actions: "Review key management procedures, inspect key storage protections, and verify that access to cryptographic keys is restricted.",
        risk: "High",
        urgency: "1–2 Weeks",
        justification: "Compromised encryption keys may allow unauthorized parties to access protected information."
    },

   
    {
        id: 25,
        domain: "Vendor & Supply Chain Risk",
        title: "Supplier Security Assessment",
        standard: "ISO/IEC 27001:2022 Annex A 5.19",
        question: "Are suppliers assessed for cybersecurity risks before they are approved to provide products or services?",
        actions: "Review supplier assessment records, inspect security questionnaires, and verify that critical suppliers receive appropriate risk evaluations.",
        risk: "High",
        urgency: "1–2 Weeks",
        justification: "A supplier with weak security practices may introduce risks into the company's systems and operations."
    },
    {
        id: 26,
        domain: "Vendor & Supply Chain Risk",
        title: "Security Requirements in Supplier Agreements",
        standard: "ISO/IEC 27001:2022 Annex A 5.20",
        question: "Do supplier contracts include appropriate cybersecurity requirements and responsibilities?",
        actions: "Review selected supplier contracts and verify requirements for confidentiality, incident reporting, access restrictions, and security responsibilities.",
        risk: "Medium",
        urgency: "1–2 Months",
        justification: "Without clear contractual requirements, suppliers may not be accountable for protecting company information and systems."
    },
    {
        id: 27,
        domain: "Vendor & Supply Chain Risk",
        title: "ICT Supply Chain Security",
        standard: "ISO/IEC 27001:2022 Annex A 5.21",
        question: "Are cybersecurity risks associated with ICT products, services, and technology suppliers identified and managed?",
        actions: "Review supply chain risk assessments, inspect security requirements for critical technology providers, and examine how supplier-related risks are recorded.",
        risk: "High",
        urgency: "1–2 Months",
        justification: "Compromised software, hardware, or supplier services may introduce vulnerabilities into critical infrastructure."
    },
    {
        id: 28,
        domain: "Vendor & Supply Chain Risk",
        title: "Supplier Security Monitoring",
        standard: "ISO/IEC 27001:2022 Annex A 5.22",
        question: "Are supplier security practices and service changes regularly monitored and reviewed?",
        actions: "Review supplier performance reports, inspect reassessment schedules, and verify that significant supplier changes are evaluated for security impact.",
        risk: "Medium",
        urgency: "1–3 Months",
        justification: "Supplier security can change over time, so an initial assessment alone may not be sufficient."
    },

   
    {
        id: 29,
        domain: "Physical Security",
        title: "Physical Security Perimeters",
        standard: "ISO/IEC 27001:2022 Annex A 7.1",
        question: "Are security perimeters established to protect sensitive facilities, server rooms, and power generation sites?",
        actions: "Inspect facility boundaries, review physical security layouts, and verify that sensitive areas have appropriate barriers and restricted entry points.",
        risk: "High",
        urgency: "Immediate",
        justification: "Unauthorized physical access can expose critical equipment and allow direct interference with operations."
    },
    {
        id: 30,
        domain: "Physical Security",
        title: "Physical Entry Controls",
        standard: "ISO/IEC 27001:2022 Annex A 7.2; NIST CSF 2.0 PR.AA-06",
        question: "Is physical access to restricted areas limited to authorized personnel?",
        actions: "Review access badge records, inspect visitor procedures, and verify that entry to server rooms and control rooms is restricted.",
        risk: "High",
        urgency: "Immediate",
        justification: "Unauthorized entry into sensitive facilities could lead to equipment damage, theft, or operational disruption."
    },
    {
        id: 31,
        domain: "Physical Security",
        title: "Physical Security Monitoring",
        standard: "ISO/IEC 27001:2022 Annex A 7.4; NIST CSF 2.0 DE.CM-02",
        question: "Are sensitive facilities monitored to detect unauthorized physical access?",
        actions: "Inspect CCTV coverage, review alarm systems, and verify that monitoring records are retained and reviewed.",
        risk: "Medium",
        urgency: "1–2 Weeks",
        justification: "Insufficient monitoring may allow unauthorized physical activity to go undetected."
    },
    {
        id: 32,
        domain: "Physical Security",
        title: "Protection of Supporting Utilities",
        standard: "ISO/IEC 27001:2022 Annex A 7.11",
        question: "Are critical facilities protected against failures or disruptions involving power, cooling, and other supporting utilities?",
        actions: "Inspect UPS and backup power arrangements, review cooling system maintenance, and verify that supporting utility failures trigger appropriate alerts.",
        risk: "High",
        urgency: "1–2 Weeks",
        justification: "Failures in supporting utilities can interrupt critical IT equipment and affect operational availability."
    },
   
    {
        id: 33,
        domain: "Access Control & Identity Management",
        title: "Privileged Account Management",
        standard: "ISO/IEC 27001:2022 Annex A 8.2 and 5.18; NIST CSF 2.0 PR.AA-05",
        question: "Are privileged accounts restricted to authorized personnel, monitored, and reviewed regularly?",
        actions: "Review administrator and privileged account lists, verify that elevated permissions are approved and limited to necessary personnel, inspect privileged activity logs, and check whether unused privileged accounts are disabled.",
        risk: "High",
        urgency: "Immediate",
        justification: "Compromised or misused privileged accounts can provide attackers with extensive control over critical company systems and industrial infrastructure."
    },
    {
        id: 34,
        domain: "ICS / OT Security",
        title: "Secure Remote Access to Industrial Systems",
        standard: "ISA/IEC 62443-3-3 SR 1.13 and SR 2.6; ISO/IEC 27001:2022 Annex A 5.15 and 8.20",
        question: "Is remote access to industrial control systems restricted, securely authenticated, monitored, and terminated when no longer required?",
        actions: "Review remote access policies, inspect VPN and jump-server configurations, verify that remote connections require appropriate authentication and authorization, examine remote session logs, and confirm that inactive or unauthorized sessions are terminated.",
        risk: "High",
        urgency: "Immediate",
        justification: "Uncontrolled remote access can allow attackers or unauthorized third parties to access industrial control systems and potentially disrupt electricity operations."
    },
    {
        id: 35,
        domain: "ICS / OT Security",
        title: "Security Logging and Continuous Monitoring",
        standard: "ISO/IEC 27001:2022 Annex A 8.15 and 8.16; ISA/IEC 62443-3-3 SR 2.8, SR 6.1 and SR 6.2; NIST CSF 2.0 DE.CM-01 and DE.CM-09",
        question: "Are security-relevant activities within industrial control systems logged, monitored, and reviewed to detect suspicious or unauthorized activities?",
        actions: "Inspect SCADA, server, firewall, and network device logs, verify that security-relevant events and administrator activities are recorded, review monitoring configurations, and check whether suspicious activities generate alerts and are investigated.",
        risk: "High",
        urgency: "1–2 Weeks",
        justification: "Insufficient logging and monitoring can allow unauthorized access, malicious activities, or changes to industrial systems to remain undetected."
    },
    {
        id: 36,
        domain: "Asset & Vulnerability Management",
        title: "OT Configuration and Change Management",
        standard: "ISO/IEC 27001:2022 Annex A 8.9 and 8.32; ISA/IEC 62443-3-3 SR 7.6",
        question: "Are changes to industrial system configurations reviewed, authorized, documented, and tested before implementation?",
        actions: "Review OT change management procedures, inspect approved change requests, compare current PLC, SCADA, and network device configurations with approved baselines, and verify that changes are tested, documented, and have rollback procedures before deployment.",
        risk: "High",
        urgency: "1–2 Weeks",
        justification: "Unauthorized or incorrectly implemented configuration changes can introduce security vulnerabilities, interrupt industrial processes, or affect the reliability of electricity services."
    }
];

// ==========================================
// ARABIC TRANSLATIONS
// ==========================================

const arabicDomains = {
    "Access Control & Identity Management": "التحكم في الوصول وإدارة الهوية",
    "Network & Infrastructure Security": "أمن الشبكات والبنية التحتية",
    "ICS / OT Security": "أمن أنظمة التحكم الصناعية والتكنولوجيا التشغيلية",
    "Asset & Vulnerability Management": "إدارة الأصول والثغرات الأمنية",
    "Incident Response & Business Continuity": "الاستجابة للحوادث واستمرارية الأعمال",
    "Data Protection & Encryption": "حماية البيانات والتشفير",
    "Vendor & Supply Chain Risk": "مخاطر الموردين وسلسلة التوريد",
    "Physical Security": "الأمن المادي"
};

// Each entry: title, question, actions, justification.
// Technical standards are intentionally kept in English.

const arabicItems = {
1: [
"المصادقة متعددة العوامل",
"هل يتم فرض المصادقة متعددة العوامل عند الوصول عن بُعد وعند استخدام الحسابات ذات الصلاحيات المرتفعة؟",
"مراجعة سياسات المصادقة، وفحص إعدادات المصادقة متعددة العوامل، واختبار الوصول عن بُعد وحسابات المسؤولين.",
"يجب ألا تكون كلمة المرور المخترقة وحدها كافية للوصول إلى أنظمة الشركة الحيوية."
],
2: [
"تخصيص هوية فريدة لكل مستخدم",
"هل يستخدم كل موظف ومتعاقد حساباً خاصاً به عند الوصول إلى أنظمة الشركة؟",
"مراجعة قوائم حسابات المستخدمين، وتحديد الحسابات المشتركة، والتحقق من إمكانية تتبع أنشطة المستخدمين إلى هوياتهم الفردية.",
"تجعل الحسابات المشتركة من الصعب تحديد الشخص المسؤول عن الأنشطة غير المصرح بها."
],
3: [
"التحكم في الوصول القائم على الأدوار",
"هل يتم تحديد صلاحيات المستخدمين وفقاً لمسؤولياتهم الوظيفية ومبدأ الحد الأدنى من الصلاحيات؟",
"مراجعة الأدوار والصلاحيات، ومقارنتها بالمسؤوليات الوظيفية، وتحديد صلاحيات الوصول الزائدة.",
"تزيد الصلاحيات المفرطة من احتمالية الوصول غير المصرح به أو إجراء تغييرات غير مقصودة."
],
4: [
"مراجعة صلاحيات الوصول وإلغاء الحسابات",
"هل تتم مراجعة صلاحيات الوصول بانتظام وإلغاؤها عند مغادرة الموظفين أو تغيير وظائفهم؟",
"فحص سجلات مراجعة الصلاحيات، ومراجعة عينات من حسابات الموظفين السابقين، والتحقق من إزالة الحسابات والصلاحيات القديمة في الوقت المناسب.",
"قد يحتفظ الموظفون السابقون أو المستخدمون ذوو الصلاحيات القديمة بإمكانية الوصول غير المصرح به إلى أنظمة الشركة."
],
5: [
"تقسيم الشبكات",
"هل يتم فصل شبكات تكنولوجيا المعلومات المؤسسية عن شبكات التكنولوجيا التشغيلية ومناطق الشبكات الحساسة الأخرى بشكل مناسب؟",
"مراجعة مخططات الشبكات، وفحص إعدادات VLAN وجدران الحماية، والتحقق من الفصل بين بيئات IT وOT.",
"قد يسمح ضعف تقسيم الشبكات بانتقال الهجمات من أنظمة الشركة إلى البيئات الصناعية الحيوية."
],
6: [
"قواعد جدران الحماية وتصفية حركة الشبكة",
"هل تم إعداد جدران الحماية للسماح باتصالات الشبكة المصرح بها فقط؟",
"فحص قواعد جدران الحماية، وتحديد المنافذ المفتوحة غير الضرورية، ومراجعة قيود الوصول، والتحقق من المراجعة الدورية للقواعد.",
"قد تؤدي حركة الشبكة غير المقيدة إلى تعريض البنية التحتية الحيوية لاتصالات غير مصرح بها."
],
7: [
"تأمين خدمات الشبكة",
"هل يتم إعداد خدمات الشبكة ومراقبتها وفقاً لمتطلبات الأمن المعتمدة؟",
"مراجعة إعدادات خدمات الشبكة، وفحص متطلبات أمن مزودي الخدمات، والتحقق من تعطيل الخدمات غير الآمنة.",
"قد توفر خدمات الشبكة غير الآمنة فرصاً للمهاجمين للوصول إلى أنظمة الشركة."
],
8: [
"أمن الشبكات اللاسلكية",
"هل يتم تأمين الشبكات اللاسلكية وفصلها عن شبكات الشركة والشبكات الصناعية الحساسة؟",
"فحص إعدادات نقاط الوصول اللاسلكية، والتحقق من استخدام المصادقة والتشفير القويين، وتحديد الأجهزة اللاسلكية غير المصرح بها.",
"قد توفر الاتصالات اللاسلكية غير الآمنة نقطة دخول إلى الشبكات الداخلية."
],
9: [
"التصريح بالوصول إلى الأنظمة الصناعية",
"هل يقتصر الوصول إلى أنظمة التحكم الصناعية على المستخدمين المصرح لهم وفقاً لقواعد الوصول المعتمدة؟",
"مراجعة صلاحيات SCADA وPLC ومحطات العمل الهندسية، وفحص سياسات الوصول، واختبار منع المستخدمين غير المصرح لهم.",
"قد تؤدي التغييرات غير المصرح بها في أنظمة التحكم الصناعية إلى تعطيل توليد الكهرباء أو توزيعها."
],
10: [
"سلامة الاتصالات الآمنة",
"هل تتم حماية الاتصالات بين مكونات أنظمة التحكم الصناعية من التعديل غير المصرح به؟",
"مراجعة بروتوكولات اتصالات OT، وفحص آليات حماية سلامة البيانات، والتحقق من حماية الاتصالات بين الأجهزة الحيوية.",
"قد تتسبب رسائل التحكم التي تم التلاعب بها في تشغيل المعدات الصناعية بطريقة غير صحيحة."
],
11: [
"الحماية من الأكواد والبرمجيات الضارة",
"هل يتم تطبيق وسائل حماية مناسبة لمنع البرمجيات الضارة من التأثير على أنظمة التحكم الصناعية؟",
"مراجعة إجراءات الحماية من البرمجيات الضارة في OT، وفحص إجراءات استخدام وسائط التخزين القابلة للإزالة، والتحقق من ملاءمة أدوات الأمن للبيئات التشغيلية.",
"قد تؤدي الإصابة بالبرمجيات الضارة إلى تعطيل العمليات الصناعية والتأثير على استمرارية خدمات الكهرباء."
],
12: [
"حماية مناطق شبكات التكنولوجيا التشغيلية",
"هل تتم حماية الحدود بين مناطق الشبكات الصناعية من الاتصالات غير المصرح بها؟",
"مراجعة مخططات المناطق وقنوات الاتصال، وفحص جدران الحماية عند الحدود، والتحقق من أن الاتصالات بين المناطق مصرح بها صراحةً.",
"قد تسمح الحدود الضعيفة بانتقال التهديدات بين الأنظمة الصناعية والتأثير على العمليات الحيوية."
],
13: [
"جرد الأصول المادية والبرمجية",
"هل تحتفظ المؤسسة بسجل محدث للأجهزة والبرمجيات والأصول التكنولوجية المهمة؟",
"مراجعة سجلات الأصول، ومقارنتها بنتائج اكتشاف الأجهزة على الشبكة، وتحديد الأصول التي لا يوجد لها مالك محدد.",
"قد تحتوي الأصول غير المعروفة أو غير المسجلة على ثغرات أمنية لا تستطيع المؤسسة إدارتها بشكل صحيح."
],
14: [
"تحديد الثغرات الأمنية وتقييمها",
"هل يتم تحديد الثغرات التقنية وتقييمها وترتيب أولويات معالجتها وفقاً لمستوى المخاطر بانتظام؟",
"مراجعة تقارير تقييم الثغرات، وفحص تصنيفات المخاطر، والتحقق من تعيين مسؤولين عن معالجة الثغرات الحرجة.",
"قد يتم استغلال الثغرات غير المكتشفة للوصول إلى أنظمة الشركة المهمة."
],
15: [
"إدارة التحديثات الأمنية",
"هل يتم تقييم التحديثات الأمنية وتطبيقها خلال فترات زمنية محددة؟",
"مراجعة سجلات إدارة التحديثات، ومقارنة الإصدارات المثبتة بالتحديثات المعتمدة، وفحص الاستثناءات الموثقة. وبالنسبة لأنظمة OT، يجب التأكد من اختبار التحديثات والموافقة عليها قبل تطبيقها.",
"قد تظل الأنظمة التي لم يتم تحديثها معرضة لثغرات معروفة. كما قد يؤدي تطبيق تحديثات غير مخطط لها على أنظمة OT إلى مخاطر تشغيلية."
],
16: [
"إعدادات الأنظمة الآمنة",
"هل توجد معايير لإعدادات الأمان ويتم الحفاظ عليها للخوادم ومحطات العمل وأجهزة الشبكة والأنظمة الصناعية؟",
"مراجعة معايير الإعدادات الأساسية، وفحص إعدادات عينات من الأنظمة، وتحديد الخدمات غير الضرورية والحسابات الافتراضية والإعدادات غير الآمنة.",
"قد تؤدي الإعدادات غير الصحيحة إلى إنشاء نقاط ضعف يمكن للمهاجمين استغلالها."
],
17: [
"خطة الاستجابة لحوادث الأمن السيبراني",
"هل تحتفظ المؤسسة بخطة موثقة للاستجابة لحوادث الأمن السيبراني؟",
"مراجعة خطة الاستجابة للحوادث، والتحقق من تحديد المسؤوليات، وفحص توثيق إجراءات التصعيد.",
"قد لا يعرف الموظفون كيفية التعامل مع الهجمات الإلكترونية أو الاضطرابات التشغيلية في غياب خطة استجابة واضحة."
],
18: [
"اكتشاف الحوادث والإبلاغ عنها",
"هل يتم اكتشاف الحوادث السيبرانية المشتبه بها والإبلاغ عنها وتقييمها وتصعيدها وفقاً لإجراءات محددة؟",
"مراجعة سجلات الحوادث، وفحص قنوات الإبلاغ، والتحقق من تقييم الحوادث وتصعيدها وفقاً لدرجة خطورتها.",
"قد يسمح التأخر في اكتشاف الحوادث والإبلاغ عنها للهجمات الإلكترونية بالتسبب في أضرار أكبر."
],
19: [
"اختبار النسخ الاحتياطي واستعادة البيانات",
"هل يتم إجراء نسخ احتياطية للأنظمة والبيانات الحيوية بانتظام، وهل يتم اختبار إجراءات استعادتها؟",
"فحص جداول النسخ الاحتياطي، ومراجعة وسائل حماية النسخ، وفحص الأدلة على اختبارات استعادة الأنظمة الحيوية.",
"قد تؤدي النسخ الاحتياطية غير الصالحة أو غير المتاحة إلى منع المؤسسة من التعافي بعد هجمات الفدية أو أعطال الأنظمة."
],
20: [
"جاهزية تكنولوجيا المعلومات والاتصالات لاستمرارية الأعمال",
"هل أنظمة تكنولوجيا المعلومات والاتصالات جاهزة لتلبية متطلبات استمرارية أعمال المؤسسة؟",
"مراجعة خطط استمرارية الأعمال، والتحقق من أهداف التعافي للأنظمة الحيوية، وفحص الأدلة على إجراء تمارين الاستمرارية.",
"قد يؤثر عدم الاستعداد لتعطل الأنظمة التكنولوجية الحيوية على خدمات الكهرباء والعمليات التجارية."
],
21: [
"تشفير البيانات الحساسة",
"هل تتم حماية معلومات الشركة والمعلومات التشغيلية الحساسة باستخدام وسائل تشفير مناسبة؟",
"مراجعة سياسات التشفير، وفحص إعداداته، والتحقق من حماية المعلومات الحساسة أثناء التخزين والنقل.",
"يساعد التشفير على منع الأطراف غير المصرح لها من قراءة المعلومات الحساسة في حال تعرضها للكشف أو الاعتراض."
],
22: [
"منع تسرب البيانات",
"هل توجد إجراءات لاكتشاف ومنع الإفصاح عن المعلومات الحساسة أو نقلها دون تصريح؟",
"مراجعة سياسات منع تسرب البيانات، وفحص قواعد المراقبة، والتحقق من ضوابط البريد الإلكتروني ووسائط التخزين ونقل الملفات.",
"قد تؤدي عمليات نقل البيانات غير الخاضعة للرقابة إلى كشف معلومات تجارية سرية وتفاصيل تشغيلية حساسة."
],
23: [
"الحذف الآمن للبيانات",
"هل يتم حذف المعلومات بشكل آمن عند عدم الحاجة إليها أو عند إعادة استخدام معدات التخزين أو التخلص منها؟",
"مراجعة إجراءات حذف البيانات، وفحص سجلات التخلص من الأجهزة، والتحقق من تطهير وسائط التخزين قبل إعادة استخدامها أو التخلص منها.",
"قد يسمح الحذف غير السليم باستعادة المعلومات الحساسة من الأجهزة أو وسائط التخزين القديمة."
],
24: [
"إدارة مفاتيح التشفير",
"هل يتم إنشاء مفاتيح التشفير وتخزينها والوصول إليها وتغييرها وإلغاؤها بشكل آمن؟",
"مراجعة إجراءات إدارة المفاتيح، وفحص وسائل حماية تخزينها، والتحقق من تقييد الوصول إلى مفاتيح التشفير.",
"قد تسمح مفاتيح التشفير المخترقة للأطراف غير المصرح لها بالوصول إلى المعلومات المحمية."
],
25: [
"تقييم أمن الموردين",
"هل يتم تقييم المخاطر المتعلقة بالأمن السيبراني لدى الموردين قبل الموافقة على تقديم منتجاتهم أو خدماتهم؟",
"مراجعة سجلات تقييم الموردين، وفحص استبيانات الأمن، والتحقق من إجراء تقييمات مناسبة للموردين الحيويين.",
"قد يؤدي ضعف الممارسات الأمنية لدى أحد الموردين إلى إدخال مخاطر إلى أنظمة الشركة وعملياتها."
],
26: [
"متطلبات الأمن في اتفاقيات الموردين",
"هل تتضمن عقود الموردين متطلبات ومسؤوليات مناسبة للأمن السيبراني؟",
"مراجعة عقود مختارة مع الموردين، والتحقق من وجود متطلبات السرية والإبلاغ عن الحوادث وقيود الوصول والمسؤوليات الأمنية.",
"قد لا يتحمل الموردون مسؤولية حماية معلومات الشركة وأنظمتها دون وجود متطلبات تعاقدية واضحة."
],
27: [
"أمن سلسلة توريد تكنولوجيا المعلومات والاتصالات",
"هل يتم تحديد وإدارة مخاطر الأمن السيبراني المرتبطة بمنتجات وخدمات تكنولوجيا المعلومات والاتصالات وموردي التكنولوجيا؟",
"مراجعة تقييمات مخاطر سلسلة التوريد، وفحص المتطلبات الأمنية لمزودي التكنولوجيا الحيوية، ومراجعة كيفية تسجيل المخاطر المرتبطة بالموردين.",
"قد تؤدي البرمجيات أو الأجهزة أو خدمات الموردين المخترقة إلى إدخال ثغرات أمنية في البنية التحتية الحيوية."
],
28: [
"مراقبة أمن الموردين",
"هل تتم مراقبة الممارسات الأمنية للموردين والتغييرات في خدماتهم ومراجعتها بانتظام؟",
"مراجعة تقارير أداء الموردين، وفحص جداول إعادة التقييم، والتحقق من تقييم تأثير التغييرات المهمة لدى الموردين على الأمن.",
"قد تتغير مستويات أمن الموردين بمرور الوقت، ولذلك لا يكفي إجراء تقييم أولي فقط."
],
29: [
"المحيط الأمني المادي",
"هل تم إنشاء حدود أمنية لحماية المنشآت الحساسة وغرف الخوادم ومواقع توليد الطاقة؟",
"فحص حدود المنشآت، ومراجعة مخططات الأمن المادي، والتحقق من وجود حواجز مناسبة ونقاط دخول مقيدة للمناطق الحساسة.",
"قد يؤدي الوصول المادي غير المصرح به إلى تعريض المعدات الحيوية للخطر والتدخل المباشر في العمليات."
],
30: [
"ضوابط الدخول المادي",
"هل يقتصر الوصول المادي إلى المناطق المقيدة على الأشخاص المصرح لهم؟",
"مراجعة سجلات بطاقات الدخول، وفحص إجراءات الزوار، والتحقق من تقييد الدخول إلى غرف الخوادم وغرف التحكم.",
"قد يؤدي الدخول غير المصرح به إلى المنشآت الحساسة إلى إتلاف المعدات أو سرقتها أو تعطيل العمليات."
],
31: [
"مراقبة الأمن المادي",
"هل تتم مراقبة المنشآت الحساسة لاكتشاف محاولات الوصول المادي غير المصرح بها؟",
"فحص تغطية كاميرات المراقبة، ومراجعة أنظمة الإنذار، والتحقق من الاحتفاظ بسجلات المراقبة ومراجعتها.",
"قد يؤدي ضعف المراقبة إلى عدم اكتشاف الأنشطة المادية غير المصرح بها."
],
32: [
"حماية المرافق والخدمات المساندة",
"هل تتم حماية المنشآت الحيوية من الأعطال أو الانقطاعات المتعلقة بالطاقة والتبريد والخدمات المساندة الأخرى؟",
"فحص وحدات UPS وترتيبات الطاقة الاحتياطية، ومراجعة صيانة أنظمة التبريد، والتحقق من إصدار تنبيهات مناسبة عند تعطل الخدمات المساندة.",
"قد تؤدي أعطال الخدمات المساندة إلى انقطاع عمل معدات تكنولوجيا المعلومات الحيوية والتأثير على توافر الأنظمة التشغيلية."
],
33: [
"إدارة الحسابات ذات الصلاحيات المرتفعة",
"هل تقتصر الحسابات ذات الصلاحيات المرتفعة على الأشخاص المصرح لهم، وهل تتم مراقبتها ومراجعتها بانتظام؟",
"مراجعة قوائم حسابات المسؤولين والحسابات ذات الصلاحيات المرتفعة، والتحقق من الموافقة على الصلاحيات الإضافية وقصرها على الأشخاص اللازمين، وفحص سجلات الأنشطة، والتحقق من تعطيل الحسابات غير المستخدمة.",
"قد تمنح الحسابات ذات الصلاحيات المرتفعة المخترقة أو التي أسيء استخدامها المهاجمين سيطرة واسعة على أنظمة الشركة والبنية التحتية الصناعية الحيوية."
],
34: [
"تأمين الوصول عن بُعد إلى الأنظمة الصناعية",
"هل يتم تقييد الوصول عن بُعد إلى أنظمة التحكم الصناعية وتأمين المصادقة عليه ومراقبته وإنهاؤه عند عدم الحاجة إليه؟",
"مراجعة سياسات الوصول عن بُعد، وفحص إعدادات VPN والخوادم الوسيطة، والتحقق من المصادقة والتصريح المناسبين، ومراجعة سجلات الجلسات، والتأكد من إنهاء الجلسات غير النشطة أو غير المصرح بها.",
"قد يسمح الوصول عن بُعد غير الخاضع للرقابة للمهاجمين أو الأطراف الخارجية غير المصرح لها بالوصول إلى أنظمة التحكم الصناعية وتعطيل عمليات الكهرباء."
],
35: [
"تسجيل الأحداث الأمنية والمراقبة المستمرة",
"هل يتم تسجيل الأنشطة ذات الصلة بالأمن داخل أنظمة التحكم الصناعية ومراقبتها ومراجعتها لاكتشاف الأنشطة المشبوهة أو غير المصرح بها؟",
"فحص سجلات SCADA والخوادم وجدران الحماية وأجهزة الشبكة، والتحقق من تسجيل الأحداث الأمنية وأنشطة المسؤولين، ومراجعة إعدادات المراقبة والتنبيهات والتحقيق في الأنشطة المشبوهة.",
"قد يؤدي عدم كفاية التسجيل والمراقبة إلى بقاء الوصول غير المصرح به أو الأنشطة الضارة أو التغييرات على الأنظمة الصناعية دون اكتشاف."
],
36: [
"إدارة إعدادات أنظمة OT والتغييرات",
"هل تتم مراجعة التغييرات على إعدادات الأنظمة الصناعية واعتمادها وتوثيقها واختبارها قبل تنفيذها؟",
"مراجعة إجراءات إدارة التغييرات في OT، وفحص طلبات التغيير المعتمدة، ومقارنة إعدادات PLC وSCADA وأجهزة الشبكة بالمعايير المعتمدة، والتحقق من اختبار التغييرات وتوثيقها وتوفير إجراءات التراجع عنها قبل التنفيذ.",
"قد تؤدي التغييرات غير المصرح بها أو المنفذة بشكل غير صحيح إلى ثغرات أمنية أو تعطيل العمليات الصناعية أو التأثير على موثوقية خدمات الكهرباء."
]
};

// ==========================================
// LANGUAGE SETTINGS
// ==========================================

const translations = {
    en: {
        welcome: "Welcome to our Audit Dashboard",
        description: "Evaluating Cybersecurity controls and identifying security gaps.",
        dashboard: "Cybersecurity Audit Dashboard",
        dashboardDescription: "Monitor security controls, identify gaps, and prioritize remediation for Global Energy Solutions.",
        total: "Total Controls",
        completed: "Completed",
        outstanding: "Outstanding",
        highRisk: "High-Risk Gaps",
        progress: "Overall Progress",
        filters: "All Domains",
        allRisks: "All Risk Levels",
        high: "High Risk",
        medium: "Medium Risk",
        low: "Low Risk",
        hideOn: "Hide Completed: ON",
        hideOff: "Hide Completed: OFF",
        checklist: "Audit Checklist",
        standard: "Standard & Control:",
        question: "Audit Question:",
        actions: "Associated Action Items:",
        risk: "Risk / Severity:",
        urgency: "Urgency:",
        justification: "Justification:",
        mark: "Mark as completed",
        noItems: "No checklist items match these filters.",
        immediate: "Immediate",
        oneTwoWeeks: "1–2 Weeks",
        oneTwoMonths: "1–2 Months",
        oneThreeMonths: "1–3 Months",
        footer: "Global Energy Solutions | Cybersecurity Audit"
    },

    ar: {
        welcome: "مرحباً بكم في لوحة تدقيق الأمن السيبراني",
        description: "تقييم ضوابط الأمن السيبراني وتحديد الثغرات الأمنية.",
        dashboard: "لوحة تدقيق الأمن السيبراني",
        dashboardDescription: "مراقبة الضوابط الأمنية وتحديد الثغرات وترتيب أولويات المعالجة لشركة Global Energy Solutions.",
        total: "إجمالي الضوابط",
        completed: "مكتمل",
        outstanding: "غير مكتمل",
        highRisk: "الثغرات عالية الخطورة",
        progress: "مستوى التقدم الإجمالي",
        filters: "جميع المجالات",
        allRisks: "جميع مستويات المخاطر",
        high: "مخاطر عالية",
        medium: "مخاطر متوسطة",
        low: "مخاطر منخفضة",
        hideOn: "إخفاء المكتمل: مفعّل",
        hideOff: "إخفاء المكتمل: غير مفعّل",
        checklist: "قائمة التدقيق",
        standard: "المعيار والضابط:",
        question: "سؤال التدقيق:",
        actions: "إجراءات التدقيق المطلوبة:",
        risk: "المخاطر / درجة الخطورة:",
        urgency: "الأولوية الزمنية:",
        justification: "المبرر:",
        mark: "تحديد كمكتمل",
        noItems: "لا توجد عناصر تطابق خيارات التصفية المحددة.",
        immediate: "فوري",
        oneTwoWeeks: "أسبوع إلى أسبوعين",
        oneTwoMonths: "شهر إلى شهرين",
        oneThreeMonths: "شهر إلى ثلاثة أشهر",
        footer: "Global Energy Solutions | تدقيق الأمن السيبراني"
    }
};

// ==========================================
// DASHBOARD INITIALIZATION
// ==========================================

const savedLanguage = localStorage.getItem("auditLanguage") || "en";

let currentLanguage = savedLanguage === "ar" ? "ar" : "en";
let hideCompleted = false;
let selectedDomain = "All";
let selectedRisk = "All";

function getCompletedItems() {
    const key = currentLanguage === "ar"
        ? "completedAuditItems_ar"
        : "completedAuditItems";

    const saved = JSON.parse(localStorage.getItem(key) || "[]");
    const validIds = new Set(auditItems.map(item => item.id));

    return new Set(
        saved.filter(id => validIds.has(Number(id))).map(Number)
    );
}

let completedItems = getCompletedItems();

const main = document.querySelector("main");

main.innerHTML = `
    <h2 id="dashboard-heading"></h2>
    <p id="dashboard-description"></p>

    <section class="dashboard">
        <div class="stat-card">
            <h3 id="total-label"></h3>
            <p id="total-count">0</p>
        </div>

        <div class="stat-card">
            <h3 id="completed-label"></h3>
            <p id="completed-count">0</p>
        </div>

        <div class="stat-card">
            <h3 id="outstanding-label"></h3>
            <p id="outstanding-count">0</p>
        </div>

        <div class="stat-card">
            <h3 id="high-risk-label"></h3>
            <p id="high-risk-count">0</p>
        </div>
    </section>

    <h3 id="progress-heading"></h3>

    <div class="progress-container">
        <div id="progress-bar"></div>
    </div>

    <p id="progress-text">0%</p>

    <section class="filters">
        <select id="domain-filter"></select>

        <select id="risk-filter"></select>

        <button id="hide-button" type="button"></button>
    </section>

    <h2 id="checklist-heading"></h2>

    <div id="checklist"></div>
`;

const domainFilter = document.getElementById("domain-filter");
const riskFilter = document.getElementById("risk-filter");
const checklist = document.getElementById("checklist");

const domains = [...new Set(auditItems.map(item => item.domain))];

// ==========================================
// LANGUAGE CHANGE
// ==========================================

function changeLanguage(language) {
    currentLanguage = language;

    localStorage.setItem("auditLanguage", language);

    completedItems = getCompletedItems();

    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.body.dir = language === "ar" ? "rtl" : "ltr";

    document.getElementById("english-btn").classList.toggle(
        "active", language === "en"
    );

    document.getElementById("arabic-btn").classList.toggle(
        "active", language === "ar"
    );

    renderDashboard();
}

document.getElementById("english-btn").addEventListener("click", () => {
    changeLanguage("en");
});

document.getElementById("arabic-btn").addEventListener("click", () => {
    changeLanguage("ar");
});

// ==========================================
// TRANSLATION HELPERS
// ==========================================

function getDomain(domain) {
    return currentLanguage === "ar"
        ? arabicDomains[domain] || domain
        : domain;
}

function getItemText(item, index) {
    if (currentLanguage === "ar" && arabicItems[item.id]) {
        return arabicItems[item.id][index];
    }

    return [
        item.title,
        item.question,
        item.actions,
        item.justification
    ][index];
}

function getRisk(risk) {
    if (currentLanguage === "en") return risk;

    const labels = {
        High: "مرتفع",
        Medium: "متوسط",
        Low: "منخفض"
    };

    return labels[risk] || risk;
}

function getUrgency(urgency) {
    if (currentLanguage === "en") return urgency;

    const t = translations.ar;

    const labels = {
        "Immediate": t.immediate,
        "1–2 Weeks": t.oneTwoWeeks,
        "1–2 Months": t.oneTwoMonths,
        "1–3 Months": t.oneThreeMonths
    };

    return labels[urgency] || urgency;
}

// ==========================================
// RENDER DASHBOARD
// ==========================================

function renderDashboard() {
    const t = translations[currentLanguage];

    document.getElementById("company-name").textContent =
        "Global Energy Solutions";

    document.getElementById("header-subtitle").textContent =
        currentLanguage === "ar"
            ? "قائمة تدقيق الأمن السيبراني"
            : "Cybersecurity Audit Checklist";

    document.getElementById("welcome-title").textContent = t.welcome;
    document.getElementById("welcome-description").textContent = t.description;

    document.getElementById("dashboard-heading").textContent = t.dashboard;
    document.getElementById("dashboard-description").textContent =
        t.dashboardDescription;

    document.getElementById("total-label").textContent = t.total;
    document.getElementById("completed-label").textContent = t.completed;
    document.getElementById("outstanding-label").textContent = t.outstanding;
    document.getElementById("high-risk-label").textContent = t.highRisk;
    document.getElementById("progress-heading").textContent = t.progress;
    document.getElementById("checklist-heading").textContent = t.checklist;
    document.getElementById("footer-text").textContent = t.footer;

    // Rebuild domain options while retaining the selected domain.

    domainFilter.innerHTML = "";

    const allOption = document.createElement("option");
    allOption.value = "All";
    allOption.textContent = t.filters;
    domainFilter.appendChild(allOption);

    domains.forEach(domain => {
        const option = document.createElement("option");
        option.value = domain;
        option.textContent = getDomain(domain);
        domainFilter.appendChild(option);
    });

    domainFilter.value = selectedDomain;

    // Rebuild risk options.

    riskFilter.innerHTML = "";

    const riskOptions = [
        ["All", t.allRisks],
        ["High", t.high],
        ["Medium", t.medium],
        ["Low", t.low]
    ];

    riskOptions.forEach(([value, label]) => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = label;
        riskFilter.appendChild(option);
    });

    riskFilter.value = selectedRisk;

    document.getElementById("hide-button").textContent =
        hideCompleted ? t.hideOn : t.hideOff;

    renderChecklist();
}

// ==========================================
// UPDATE DASHBOARD STATISTICS
// ==========================================

function updateDashboard() {
    const total = auditItems.length;

    const completed = auditItems.filter(
        item => completedItems.has(item.id)
    ).length;

    const outstanding = total - completed;

    const highRisk = auditItems.filter(
        item => item.risk === "High" &&
        !completedItems.has(item.id)
    ).length;

    document.getElementById("total-count").textContent = total;
    document.getElementById("completed-count").textContent = completed;
    document.getElementById("outstanding-count").textContent = outstanding;
    document.getElementById("high-risk-count").textContent = highRisk;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("progress-bar").style.width =
        percentage + "%";

    document.getElementById("progress-text").textContent =
        percentage + "% " +
        (currentLanguage === "ar" ? "مكتمل" : "completed");
}

// ==========================================
// RENDER CHECKLIST
// ==========================================

function renderChecklist() {
    const t = translations[currentLanguage];

    checklist.innerHTML = "";

    const filteredItems = auditItems.filter(item => {
        const domainMatch =
            selectedDomain === "All" ||
            item.domain === selectedDomain;

        const riskMatch =
            selectedRisk === "All" ||
            item.risk === selectedRisk;

        const visibilityMatch =
            !hideCompleted ||
            !completedItems.has(item.id);

        return domainMatch && riskMatch && visibilityMatch;
    });

    if (filteredItems.length === 0) {
        checklist.textContent = t.noItems;
    }

    filteredItems.forEach(item => {
        const isCompleted = completedItems.has(item.id);

        const card = document.createElement("article");

        card.className =
            "audit-item" + (isCompleted ? " completed" : "");

        const riskClass = "risk-" + item.risk.toLowerCase();

        card.innerHTML = `
            <small>${getDomain(item.domain)}</small>

            <h3>${item.id}. ${getItemText(item, 0)}</h3>

            <p><strong>${t.standard}</strong>
                ${item.standard}
            </p>

            <p><strong>${t.question}</strong>
                ${getItemText(item, 1)}
            </p>

            <p><strong>${t.actions}</strong>
                ${getItemText(item, 2)}
            </p>

            <p><strong>${t.risk}</strong>
                <span class="${riskClass}">
                    ${getRisk(item.risk)}
                </span>
            </p>

            <p><strong>${t.urgency}</strong>
                ${getUrgency(item.urgency)}
            </p>

            <p><strong>${t.justification}</strong>
                ${getItemText(item, 3)}
            </p>

            <label>
                <input
                    type="checkbox"
                    class="completion-checkbox"
                    data-id="${item.id}"
                    ${isCompleted ? "checked" : ""}
                >
                ${t.mark}
            </label>
        `;

        checklist.appendChild(card);
    });

    updateDashboard();
}

// ==========================================
// SAVE COMPLETED ITEMS
// ==========================================

checklist.addEventListener("change", event => {
    if (!event.target.classList.contains("completion-checkbox")) {
        return;
    }

    const id = Number(event.target.dataset.id);

    if (event.target.checked) {
        completedItems.add(id);
    } else {
        completedItems.delete(id);
    }

    const storageKey = currentLanguage === "ar"
        ? "completedAuditItems_ar"
        : "completedAuditItems";

    localStorage.setItem(
        storageKey,
        JSON.stringify([...completedItems])
    );

    renderChecklist();
});

// ==========================================
// FILTERS
// ==========================================

domainFilter.addEventListener("change", event => {
    selectedDomain = event.target.value;
    renderChecklist();
});

riskFilter.addEventListener("change", event => {
    selectedRisk = event.target.value;
    renderChecklist();
});

document.getElementById("hide-button").addEventListener("click", () => {
    hideCompleted = !hideCompleted;

    document.getElementById("hide-button").textContent =
        hideCompleted
            ? translations[currentLanguage].hideOn
            : translations[currentLanguage].hideOff;

    renderChecklist();
});

// ==========================================
// START WEBSITE
// ==========================================

changeLanguage(currentLanguage);
