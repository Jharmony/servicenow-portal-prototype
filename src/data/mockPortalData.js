const accounts = [
  {
    id: 'global-logistics',
    name: 'Global Enterprise Logistics',
    title: 'Operational Integrity Overview',
    description:
      'A client-facing snapshot of compliance health, detected drift, and recommended remediation work across logistics operations.',
    lastUpdated: '4 minutes ago',
    summaryCards: [
      {
        label: 'Integrity score',
        value: '94%',
        trend: '+2.4%',
        trendTone: 'tone-positive',
        status: { label: 'Healthy posture', tone: 'tone-positive' }
      },
      {
        label: 'Open findings',
        value: '12',
        trend: '3 critical',
        trendTone: 'tone-danger'
      },
      {
        label: 'Security summary',
        value: '08',
        trend: 'threat clusters',
        trendTone: 'tone-neutral'
      },
      {
        label: 'Recommended actions',
        value: '04',
        trend: 'prioritized',
        trendTone: 'tone-neutral'
      }
    ],
    score: {
      value: 94,
      label: 'Global index',
      narrative: 'Strong control alignment with isolated drift pockets.'
    },
    breakdown: [
      { label: 'Policy compliance', value: 98, note: 'Mandatory controls in policy are mapped and passing.' },
      { label: 'Drift monitoring', value: 89, note: 'A few critical assets have unresolved configuration drift.' },
      { label: 'Patch management', value: 92, note: 'Latest patch campaign is mostly deployed.' },
      { label: 'Identity security', value: 96, note: 'Privileged access reviews are current.' }
    ],
    securitySummary: [
      {
        label: 'Vulnerable assets',
        value: '14 high risk',
        note: 'Concentrated in database and edge infrastructure.',
        icon: 'report_problem',
        tone: 'tone-danger-soft'
      },
      {
        label: 'Missing patches',
        value: '32 pending',
        note: 'Pending rollout windows across two maintenance groups.',
        icon: 'system_update',
        tone: 'tone-primary-soft'
      },
      {
        label: 'Access anomalies',
        value: '02 critical',
        note: 'Unexpected role elevation events require investigation.',
        icon: 'person_alert',
        tone: 'tone-neutral-soft'
      }
    ],
    findings: [
      {
        id: 'finding-ssh',
        title: 'Unauthorized SSH key insertion',
        summary: 'Privilege drift detected on production database infrastructure.',
        severity: 'Critical',
        severityTone: 'pill--danger',
        asset: 'srv-prod-db-04',
        detectedAt: 'Mar 24, 14:20',
        status: 'Open',
        statusTone: 'status-dot--danger'
      },
      {
        id: 'finding-patch',
        title: 'Out-of-cycle OS patch drift',
        summary: 'Edge load balancer is outside the approved patch baseline.',
        severity: 'High',
        severityTone: 'pill--warning',
        asset: 'lb-external-edge',
        detectedAt: 'Mar 24, 12:15',
        status: 'Investigating',
        statusTone: 'status-dot--warning'
      },
      {
        id: 'finding-policy',
        title: 'Non-compliant storage policy',
        summary: 'Object storage policy grants broader public read than approved.',
        severity: 'Medium',
        severityTone: 'pill--neutral',
        asset: 'bucket-static-assets',
        detectedAt: 'Mar 23, 16:45',
        status: 'Acknowledged',
        statusTone: 'status-dot--blue'
      }
    ],
    actions: [
      {
        id: 'action-rotate-keys',
        title: 'Rotate production database keys',
        meta: 'Impact: High · Urgency: Immediate · Owner: Platform security',
        cta: 'Remediate',
        tone: 'danger'
      },
      {
        id: 'action-patch',
        title: 'Apply KB502391 security patch',
        meta: 'Impact: Medium · Urgency: Next 24h · Owner: Endpoint operations',
        cta: 'Schedule',
        tone: 'primary'
      }
    ]
  },
  {
    id: 'emea-cluster',
    name: 'EMEA Regional Cluster',
    title: 'Regional Compliance Overview',
    description:
      'A portfolio-level view for regional leaders who need a clean summary of risk, control hygiene, and remediation throughput.',
    lastUpdated: '11 minutes ago',
    summaryCards: [
      {
        label: 'Integrity score',
        value: '91%',
        trend: '+1.1%',
        trendTone: 'tone-positive',
        status: { label: 'Stable posture', tone: 'tone-positive' }
      },
      {
        label: 'Open findings',
        value: '09',
        trend: '1 critical',
        trendTone: 'tone-danger'
      },
      {
        label: 'Security summary',
        value: '05',
        trend: 'threat clusters',
        trendTone: 'tone-neutral'
      },
      {
        label: 'Recommended actions',
        value: '03',
        trend: 'prioritized',
        trendTone: 'tone-neutral'
      }
    ],
    score: {
      value: 91,
      label: 'Regional index',
      narrative: 'Healthy baseline with a narrower margin around patch latency.'
    },
    breakdown: [
      { label: 'Policy compliance', value: 95, note: 'Regional controls are mostly current.' },
      { label: 'Drift monitoring', value: 86, note: 'Cross-region telemetry is slightly delayed.' },
      { label: 'Patch management', value: 88, note: 'Several endpoints missed the last maintenance window.' },
      { label: 'Identity security', value: 94, note: 'Privileged review cadence is acceptable.' }
    ],
    securitySummary: [
      {
        label: 'Vulnerable assets',
        value: '09 high risk',
        note: 'Mostly aging Linux workloads in a legacy fleet.',
        icon: 'report_problem',
        tone: 'tone-danger-soft'
      },
      {
        label: 'Missing patches',
        value: '17 pending',
        note: 'Delayed due to an active release freeze.',
        icon: 'system_update',
        tone: 'tone-primary-soft'
      },
      {
        label: 'Access anomalies',
        value: '01 critical',
        note: 'One emergency role escalation needs retrospective approval.',
        icon: 'person_alert',
        tone: 'tone-neutral-soft'
      }
    ],
    findings: [
      {
        id: 'emea-vpn',
        title: 'VPN certificate nearing expiration',
        summary: 'Certificate chain expires within five days for one regional gateway.',
        severity: 'High',
        severityTone: 'pill--warning',
        asset: 'vpn-emea-02',
        detectedAt: 'Mar 24, 09:10',
        status: 'Open',
        statusTone: 'status-dot--warning'
      },
      {
        id: 'emea-sod',
        title: 'Segregation of duties exception',
        summary: 'Temporary dual-role approval exceeds intended timebox.',
        severity: 'Medium',
        severityTone: 'pill--neutral',
        asset: 'user-approval-9981',
        detectedAt: 'Mar 23, 17:35',
        status: 'Acknowledged',
        statusTone: 'status-dot--blue'
      }
    ],
    actions: [
      {
        id: 'emea-cert',
        title: 'Renew gateway certificate chain',
        meta: 'Impact: High · Urgency: Next 12h · Owner: Network engineering',
        cta: 'Assign',
        tone: 'danger'
      },
      {
        id: 'emea-review',
        title: 'Review emergency access approvals',
        meta: 'Impact: Medium · Urgency: This week · Owner: IAM governance',
        cta: 'Review',
        tone: 'primary'
      }
    ]
  }
];

const serviceNowNotes = [
  {
    title: 'Data layer',
    body:
      'In ServiceNow, these view models would come from Scripted REST APIs or Data Resources, with account and scenario selectors mapped to URL state or component state.'
  },
  {
    title: 'Component translation',
    body:
      'The cards, tables, alerts, and segmented controls are intentionally discrete so they can map to Next Experience UI components or portal widgets without redesigning the information architecture.'
  },
  {
    title: 'Operational hardening',
    body:
      'Server-side ACL checks, pagination, and telemetry fallbacks would be added around the findings feed before this moved beyond prototype quality.'
  }
];

export const accountOptions = accounts.map(({ id, name }) => ({ id, name }));

export const scenarioOptions = [
  { id: 'active', label: 'Active data' },
  { id: 'loading', label: 'Loading' },
  { id: 'empty', label: 'Empty' },
  { id: 'error', label: 'Error' }
];

function cloneAccount(account) {
  return JSON.parse(JSON.stringify(account));
}

export function buildPortalViewModel({ accountId, scenario }) {
  const base = cloneAccount(accounts.find((account) => account.id === accountId) ?? accounts[0]);

  const explanationByScenario = {
    active: 'Interactive mock data showing the intended happy path for the client portal.',
    loading: 'Loading state keeps layout stability while data resources resolve.',
    empty: 'Empty state reflects a healthy environment with no findings or remediation work.',
    error: 'Error state shows a degraded telemetry experience without collapsing the rest of the page.'
  };

  if (scenario === 'loading') {
    return {
      ...base,
      state: 'loading',
      summaryCards: base.summaryCards.map((card) => ({ ...card, trend: null, status: null })),
      findings: [],
      actions: [],
      stateExplanation: explanationByScenario.loading,
      serviceNowNotes
    };
  }

  if (scenario === 'empty') {
    return {
      ...base,
      state: 'empty',
      summaryCards: base.summaryCards.map((card, index) =>
        index === 1 || index === 3 ? { ...card, value: '0', trend: 'all clear', trendTone: 'tone-positive' } : card
      ),
      findings: [],
      actions: [],
      stateExplanation: explanationByScenario.empty,
      serviceNowNotes
    };
  }

  if (scenario === 'error') {
    return {
      ...base,
      state: 'error',
      stateExplanation: explanationByScenario.error,
      serviceNowNotes
    };
  }

  return {
    ...base,
    state: 'active',
    stateExplanation: explanationByScenario.active,
    serviceNowNotes
  };
}
