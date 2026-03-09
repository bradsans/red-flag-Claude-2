import { Flag } from './types';

export const demoFlags: Flag[] = [
  {
    id: 1,
    title: 'Onboarding drop-off is bleeding first-month revenue',
    category: 'Retention',
    owner: 'Product + CX',
    horizon: 'Immediate',
    score: 94,
    summary:
      'New customers abandon within 72 hours. The gap between expectation and first-use experience generates refunds, negative sentiment, and suppressed word-of-mouth.',
    why: 'This appears across every data source simultaneously — support tickets, reviews, NPS verbatims, and churn data. When an issue echoes this loudly across channels, it's structural.',
    actions: [
      { title: 'Compress onboarding to 3 steps max', reason: 'Every additional step reduces completion by ~15%.' },
      { title: 'Ship a 60-second video walkthrough', reason: 'Visual guidance outperforms text 4:1 in reducing setup tickets.' },
      { title: 'Deploy a day-1 check-in email', reason: 'Proactive outreach catches at-risk users before silent churn.' },
    ],
    evidence: [
      '31% of week-1 tickets mention confusion during setup',
      'NPS detractors reference onboarding 3.4× more than promoters',
      'Post-setup satisfaction jumps to 8.2/10 — the product isn't the issue',
    ],
    sources: [
      { name: 'Support tickets', rank: 1, mentions: '31%', trend: '↑ 9pts' },
      { name: 'NPS verbatims', rank: 1, mentions: '28%', trend: '↑ 6pts' },
      { name: 'Product reviews', rank: 3, mentions: '19%', trend: '↑ 4pts' },
      { name: 'Churn surveys', rank: 2, mentions: '24%', trend: '↑ 7pts' },
    ],
    breakdown: [
      { label: 'Cross-source agreement', value: 96 },
      { label: 'Severity', value: 91 },
      { label: 'Revenue leverage', value: 93 },
      { label: 'Recency', value: 88 },
    ],
    quotes: [
      'I was excited but gave up after 10 minutes of confusion.',
      'Once I figured it out, I loved it — getting there was painful.',
      'I almost returned it before I really used it.',
    ],
  },
  {
    id: 2,
    title: 'Trust gap between marketing claims and proof points',
    category: 'Conversion',
    owner: 'Marketing',
    horizon: 'Immediate',
    score: 89,
    summary:
      'Bold promises but the site lacks evidence. Prospects are interested but hesitating at purchase.',
    why: 'Pre-purchase inquiries and abandoned cart patterns both point to the same root: customers can't verify your claims.',
    actions: [
      { title: 'Add outcome timelines to product pages', reason: 'Customers want to know what to expect at 7, 14, 30 days.' },
      { title: 'Surface review language as conversion copy', reason: 'Your best customers write your ad copy already.' },
      { title: 'Create a comparison page for top objections', reason: 'Price and efficacy questions dominate pre-purchase tickets.' },
    ],
    evidence: [
      "Pre-purchase tickets cluster around 'does this actually work?'",
      "Top reviews use trust language: 'finally', 'actually works'",
      'Cart abandonment 23% higher without social proof',
    ],
    sources: [
      { name: 'Pre-sale tickets', rank: 1, mentions: '34%', trend: '↑ 5pts' },
      { name: 'Product reviews', rank: 2, mentions: '22%', trend: '↑ 3pts' },
      { name: 'Web analytics', rank: 1, mentions: 'High', trend: 'Stable' },
    ],
    breakdown: [
      { label: 'Cross-source agreement', value: 88 },
      { label: 'Severity', value: 82 },
      { label: 'Revenue leverage', value: 94 },
      { label: 'Recency', value: 81 },
    ],
    quotes: [
      "I liked the brand but couldn't tell if it would work.",
      'Reviews convinced me — but I had to find them myself.',
      "I hesitated for weeks because the site didn't prove anything.",
    ],
  },
  {
    id: 3,
    title: 'Preventable support contacts creating a hidden cost tax',
    category: 'CX / Operations',
    owner: 'CX',
    horizon: 'Next quarter',
    score: 83,
    summary: 'Customers opening tickets for issues solvable through better self-serve content.',
    why: "The same 5 topics account for 62% of all support volume. These aren't complex — they're information gaps.",
    actions: [
      { title: 'Build a searchable knowledge base', reason: 'Deflecting 30% of these contacts saves real CX bandwidth.' },
      { title: 'Add contextual help triggers in-product', reason: 'Answers at the moment of confusion prevent tickets.' },
      { title: 'Track effort-per-resolution, not just CSAT', reason: "CSAT hides the problem — customers shouldn't need to ask." },
    ],
    evidence: [
      '62% of tickets cluster around 5 recurring topics',
      'Avg resolution 4.2hrs for 2-minute-solvable issues',
      'Customers 45+ are 2.3× overrepresented in effort-heavy contacts',
    ],
    sources: [
      { name: 'Support tickets', rank: 2, mentions: '24%', trend: '↑ 3pts' },
      { name: 'Internal ops', rank: 1, mentions: '62%', trend: '↑ 8pts' },
    ],
    breakdown: [
      { label: 'Cross-source agreement', value: 80 },
      { label: 'Severity', value: 74 },
      { label: 'Revenue leverage', value: 85 },
      { label: 'Recency', value: 90 },
    ],
    quotes: [
      'Support was fine, but I wish I never had to reach out.',
      'This should have been easier to find on my own.',
      'I found the answer eventually, but too much work.',
    ],
  },
  {
    id: 4,
    title: 'Pricing perception suppressing upsell and referral',
    category: 'Revenue',
    owner: 'Marketing + Product',
    horizon: 'Next quarter',
    score: 78,
    summary:
      "Customers see value but can't articulate it — limiting upsell and referral, your cheapest growth channels.",
    why: "When customers can't explain why it's worth the price, they don't recommend it. Satisfaction without advocacy is a value communication problem.",
    actions: [
      { title: 'Post-purchase value breakdown emails', reason: 'Reinforce value during the honeymoon period.' },
      { title: 'Referral program with shareable proof', reason: 'Give customers language and incentive to advocate.' },
      { title: 'A/B test value-anchoring on pricing pages', reason: 'Frame price against outcomes, not cost.' },
    ],
    evidence: [
      'Referral rate 40% below benchmarks',
      'Upsell drops 18% without outcome context',
      'Promoters use vague praise, not specific value language',
    ],
    sources: [
      { name: 'Referral data', rank: 1, mentions: 'High', trend: '↓ 4pts' },
      { name: 'Upsell analytics', rank: 2, mentions: '18%', trend: 'Flat' },
    ],
    breakdown: [
      { label: 'Cross-source agreement', value: 76 },
      { label: 'Severity', value: 70 },
      { label: 'Revenue leverage', value: 86 },
      { label: 'Recency', value: 74 },
    ],
    quotes: [
      "It's good but I can't explain it to a friend.",
      "I think it's worth it? But I couldn't justify the price.",
      "I like it but it hasn't changed my life.",
    ],
  },
  {
    id: 5,
    title: 'Competitor messaging reframing your category position',
    category: 'Strategy',
    owner: 'Leadership',
    horizon: 'Watch',
    score: 72,
    summary:
      "Emerging competitors shifting how customers think about your category. Drifting from 'leader' to 'legacy' in perception.",
    why: "No single data point screams urgency, but the pattern across search, reviews, and prospect questions says your narrative is being rewritten.",
    actions: [
      { title: 'Audit competitor messaging quarterly', reason: 'Know the story being told about your category.' },
      { title: 'Publish a POV on where the category is headed', reason: 'Leaders define categories.' },
      { title: 'Update comparison content for new entrants', reason: "Prospects are already comparing — give them your frame." },
    ],
    evidence: [
      'Branded search flat while category search up 22%',
      'Comparison queries up 35% QoQ',
      'Reviews increasingly reference alternatives by name',
    ],
    sources: [
      { name: 'Search trends', rank: 1, mentions: 'High', trend: '↑ 22%' },
      { name: 'Product reviews', rank: 4, mentions: '14%', trend: '↑ 6pts' },
    ],
    breakdown: [
      { label: 'Cross-source agreement', value: 71 },
      { label: 'Severity', value: 65 },
      { label: 'Revenue leverage', value: 78 },
      { label: 'Recency', value: 73 },
    ],
    quotes: [
      "I almost went with [competitor] — their site made more sense.",
      'Are you still the best option? I keep seeing other brands.',
      'A friend recommended [competitor] — what makes you different?',
    ],
  },
];

export const demoSummary =
  'Analysis complete. Here are your top 5 red flags ranked by cross-source severity and revenue impact.';
