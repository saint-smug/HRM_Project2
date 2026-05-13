export const anchors = {
  technical: {
    id: 'technical',
    name: 'Technical/Functional Competence',
    shortName: 'Technical',
    description:
      'Motivated by mastery, expertise, and recognition for specialized professional capability.',
    summary:
      'Your strongest career energy is directed toward becoming highly competent in a specialized domain. You are likely to value roles where expertise is respected, problems are intellectually substantial, and progress is measured by quality of craft rather than title alone.',
    strengths: [
      'Deep subject-matter learning and disciplined problem analysis',
      'High standards for technical quality, precision, and credibility',
      'Ability to translate complex expertise into practical organizational value'
    ],
    frictions: [
      'Broad managerial roles may feel diluted if they remove you from core expertise',
      'Low-standards environments can quickly reduce motivation',
      'You may resist advancement paths that reward visibility over competence'
    ],
    environments: [
      'Expert-led teams with rigorous peer review',
      'Consulting, engineering, analytics, research, or specialist advisory settings',
      'Organizations that maintain clear professional standards and development ladders'
    ],
    paths: ['Principal specialist', 'Senior analyst', 'Research scientist', 'Solution architect'],
    pivots: [
      'Move from execution into expert advisory work',
      'Build a niche consulting practice around your strongest domain',
      'Shift toward product, quality, or enablement roles that still preserve technical depth'
    ],
    development:
      'Protect time for deep practice while building executive communication. Your influence will grow when stakeholders can see how your expertise changes business outcomes.'
  },
  managerial: {
    id: 'managerial',
    name: 'General Managerial Competence',
    shortName: 'Managerial',
    description:
      'Motivated by integrating people, functions, strategy, and accountability at scale.',
    summary:
      'Your responses indicate a strong pull toward organizational responsibility. You are likely energized by aligning teams, making tradeoffs, and carrying accountability for broader performance rather than contributing only through individual output.',
    strengths: [
      'Comfort with ambiguity, prioritization, and cross-functional coordination',
      'Ability to integrate people, resources, and strategy',
      'Drive to influence outcomes beyond a narrow functional boundary'
    ],
    frictions: [
      'Highly isolated specialist roles may feel too narrow',
      'Environments without decision authority can become frustrating',
      'You may underinvest in technical depth if the leadership track advances quickly'
    ],
    environments: [
      'Matrixed organizations with complex stakeholder needs',
      'Rotational leadership programs and general management tracks',
      'Growth-stage businesses that need operating discipline'
    ],
    paths: ['Operations manager', 'Business unit leader', 'Program director', 'Chief of staff'],
    pivots: [
      'Move from specialist leadership into broader operational ownership',
      'Seek stretch assignments with budget, people, and delivery accountability',
      'Develop a portfolio of cross-functional transformation projects'
    ],
    development:
      'Balance your appetite for responsibility with listening systems. The best next step is often a role where you can practice influence before formal authority expands.'
  },
  autonomy: {
    id: 'autonomy',
    name: 'Autonomy/Independence',
    shortName: 'Autonomy',
    description:
      'Motivated by discretion, self-direction, and freedom from unnecessary constraints.',
    summary:
      'You appear to place high value on autonomy and discretion. Your ideal role gives you room to structure your work, make independent judgments, and be evaluated on results rather than constant supervision.',
    strengths: [
      'Self-directed execution and strong ownership of outcomes',
      'High tolerance for independent problem solving',
      'Ability to create momentum without heavy managerial scaffolding'
    ],
    frictions: [
      'Micromanagement and rigid procedures may sharply reduce engagement',
      'Highly political environments can feel inefficient',
      'You may resist useful governance if it feels like control rather than alignment'
    ],
    environments: [
      'Consulting, freelance, remote-first, or project-based work',
      'Organizations with clear goals and flexible execution norms',
      'Roles where decision rights are close to the work'
    ],
    paths: ['Independent consultant', 'Product strategist', 'Research lead', 'Senior individual contributor'],
    pivots: [
      'Shift toward advisory or project-based roles with defined outcomes',
      'Negotiate decision rights and operating boundaries before changing roles',
      'Consider portfolio careers if one employer cannot provide enough latitude'
    ],
    development:
      'Convert independence into visible reliability. Clear commitments, concise updates, and documented decisions will help others trust your autonomy.'
  },
  security: {
    id: 'security',
    name: 'Security/Stability',
    shortName: 'Security',
    description:
      'Motivated by predictability, continuity, dependable rewards, and institutional trust.',
    summary:
      'Your profile suggests that career decisions are strongly shaped by stability and dependable structure. You are likely to perform best when expectations, risk levels, and long-term commitments are clear.',
    strengths: [
      'Reliability, consistency, and disciplined follow-through',
      'Careful risk assessment before major commitments',
      'Strong fit with environments that depend on continuity and trust'
    ],
    frictions: [
      'Frequent reorganizations or unclear expectations may create stress',
      'High-risk entrepreneurial settings may feel misaligned',
      'You may stay too long in stable roles after growth has plateaued'
    ],
    environments: [
      'Established companies, public institutions, and regulated industries',
      'Roles with transparent performance criteria and career ladders',
      'Teams that value continuity, compliance, and operational reliability'
    ],
    paths: ['HR partner', 'Compliance manager', 'Operations analyst', 'Public sector specialist'],
    pivots: [
      'Use lateral moves to gain growth without excessive instability',
      'Target mature organizations undergoing measured modernization',
      'Build portable credentials to reduce the risk of future transitions'
    ],
    development:
      'Maintain your preference for stability while practicing measured experimentation. Small reversible risks can expand opportunity without compromising security.'
  },
  entrepreneurial: {
    id: 'entrepreneurial',
    name: 'Entrepreneurial Creativity',
    shortName: 'Entrepreneurial',
    description:
      'Motivated by building, inventing, owning, and turning ideas into viable ventures.',
    summary:
      'Your answers point toward an entrepreneurial orientation. You are likely energized by creating something new, testing ideas quickly, and having visible ownership of outcomes.',
    strengths: [
      'Opportunity recognition and willingness to challenge existing models',
      'Bias toward action, experimentation, and value creation',
      'Resilience when building from uncertain starting points'
    ],
    frictions: [
      'Slow approval cycles may feel overly constraining',
      'Maintenance-only roles can reduce your energy',
      'You may underestimate operational discipline after the initial idea phase'
    ],
    environments: [
      'Startups, venture studios, innovation teams, and intrapreneurship programs',
      'Commercial settings with room for rapid testing',
      'Cultures that reward initiative and calculated risk'
    ],
    paths: ['Founder', 'Product innovation lead', 'Growth strategist', 'Venture builder'],
    pivots: [
      'Move into product discovery, market expansion, or new venture roles',
      'Pilot a side venture before making a full transition',
      'Seek innovation mandates inside established organizations'
    ],
    development:
      'Pair creativity with operating cadence. Your ideas will travel further when experimentation, metrics, and execution discipline are visible.'
  },
  service: {
    id: 'service',
    name: 'Service/Dedication',
    shortName: 'Service',
    description:
      'Motivated by contribution, values alignment, and meaningful impact on people or society.',
    summary:
      'Your career motivation appears closely tied to purpose and contribution. You are likely to ask whether work has a meaningful human or societal impact, not only whether it advances status or compensation.',
    strengths: [
      'Strong values orientation and commitment to constructive impact',
      'Empathy for stakeholders and ethical decision making',
      'Persistence when the mission feels personally meaningful'
    ],
    frictions: [
      'Profit-only cultures may feel emotionally thin',
      'Values misalignment can create disengagement even in prestigious roles',
      'You may overextend when mission needs are high'
    ],
    environments: [
      'Healthcare, education, social impact, public service, and mission-led companies',
      'People-centered HR, learning, coaching, or organizational development roles',
      'Cultures that connect daily work to a credible purpose'
    ],
    paths: ['Organizational development consultant', 'Learning leader', 'Healthcare administrator', 'Social impact strategist'],
    pivots: [
      'Translate functional skills into mission-led sectors',
      'Move toward roles with direct stakeholder improvement',
      'Evaluate employers for lived values, not only stated values'
    ],
    development:
      'Keep purpose central while setting sustainable boundaries. Your contribution is strongest when values and capacity are both protected.'
  },
  challenge: {
    id: 'challenge',
    name: 'Pure Challenge',
    shortName: 'Challenge',
    description:
      'Motivated by solving difficult problems, competition, and overcoming substantial obstacles.',
    summary:
      'Your profile suggests that difficulty itself is energizing. You are likely to be at your best when goals are demanding, stakes are meaningful, and success requires persistence and strategic problem solving.',
    strengths: [
      'High resilience in complex or high-pressure assignments',
      'Motivation to master difficult problems and outperform benchmarks',
      'Comfort with stretch goals and demanding learning curves'
    ],
    frictions: [
      'Routine or maintenance work may feel stale quickly',
      'Low-accountability cultures can reduce engagement',
      'You may pursue difficulty even when simpler solutions would serve the business'
    ],
    environments: [
      'Turnaround teams, strategy consulting, crisis response, and competitive markets',
      'Roles with measurable goals and ambitious performance expectations',
      'Organizations that value rigorous problem solving'
    ],
    paths: ['Strategy consultant', 'Transformation lead', 'Crisis program manager', 'Competitive sales leader'],
    pivots: [
      'Seek roles with explicit stretch mandates',
      'Move into transformation, performance improvement, or strategic problem portfolios',
      'Rotate into high-priority initiatives when current work becomes too routine'
    ],
    development:
      'Use challenge as a filter, but define what success costs. Sustainable high performance comes from choosing the right hard problems.'
  },
  lifestyle: {
    id: 'lifestyle',
    name: 'Lifestyle',
    shortName: 'Lifestyle',
    description:
      'Motivated by integrating work with personal priorities, relationships, and whole-life design.',
    summary:
      'Your results indicate that career fit depends on integration with the rest of life. You are likely to value work that supports energy, relationships, flexibility, and personal commitments alongside professional contribution.',
    strengths: [
      'Balanced decision making across career and personal priorities',
      'Awareness of energy, sustainability, and long-term wellbeing',
      'Ability to design work patterns that support consistent performance'
    ],
    frictions: [
      'Always-on cultures may conflict with your definition of success',
      'Roles with unpredictable demands can create persistent strain',
      'You may need to clarify boundaries early to avoid hidden expectations'
    ],
    environments: [
      'Flexible, hybrid, remote, or outcomes-based organizations',
      'Teams with mature workload planning and respect for boundaries',
      'Roles where productivity is measured by impact rather than hours online'
    ],
    paths: ['Remote program manager', 'People operations specialist', 'UX researcher', 'Portfolio consultant'],
    pivots: [
      'Prioritize employers with evidence of flexible work practices',
      'Move toward outcome-based consulting or project roles',
      'Redesign responsibilities before assuming a full career change is necessary'
    ],
    development:
      'Make your operating model explicit. Clear boundaries, planning rituals, and performance metrics help lifestyle alignment look professional rather than informal.'
  }
};

export const anchorOrder = Object.keys(anchors);
