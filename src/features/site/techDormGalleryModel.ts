export type TechDormPosterId =
  | 'business-buddy'
  | 'code-onboard'
  | 'proofline'
  | 'omni-agent-v2'
  | 'for-friends-on-the-go'
  | 'lets-talk'
  | 'digi-vi';

export type TechDormGalleryPoster = {
  id: TechDormPosterId;
  title: string;
  kicker: string;
  summary: string;
  detail: string;
  techStack: readonly string[];
  accent: string;
  timeline?: string;
  proofHref?: string | null;
  githubHref?: string | null;
};

export const techDormGalleryEnvironmentTexturePaths = [
  '/textures/gallery/floor.webp',
  '/textures/gallery/railing.webp',
  '/textures/gallery/domki.webp',
  '/textures/gallery/miastotlo.webp',
  '/textures/gallery/bird_gray.webp',
  '/textures/gallery/klamerka.webp',
] as const;

export const techDormGalleryPosters: readonly TechDormGalleryPoster[] = [
  {
    id: 'business-buddy',
    title: 'Business Buddy',
    kicker: 'Autonomous Market Intelligence Engine',
    summary:
      'An autonomous 24/7 competitor war room for founders that continuously monitors market shifts, pricing changes, and rival moves before you think to ask.',
    detail:
      'Monitors your competitors across the web around the clock, delivering automated tactical briefs whenever rivals update pricing, launch features, or change positioning.',
    techStack: ['Next.js 14', 'Supabase', 'Gemini API', 'Tavily'],
    accent: '#f5e6ca',
    timeline: 'Live product',
    proofHref: 'https://businessbuddy.danis.live/',
    githubHref: 'https://github.com/Danish2op/BusinessBuddy',
  },
  {
    id: 'code-onboard',
    title: 'CodeBase Onboarding',
    kicker: 'Autonomous Repository Intelligence Agent',
    summary:
      'Transforms complex, multi-thousand-line GitHub codebases into senior-developer-level architectural onboarding guides and interactive module maps in seconds.',
    detail:
      'Turns complex code repositories into guided onboarding walkthroughs, architecture diagrams, and interactive module maps so developers can start contributing immediately.',
    techStack: ['LangGraph', 'FastAPI', 'Tree-sitter', 'ChromaDB'],
    accent: '#d2e8f8',
    timeline: 'Live product',
    proofHref: 'https://codeonboard.danis.live/',
    githubHref: 'https://github.com/Danish2op/CodeBaseOnboarding',
  },
  {
    id: 'proofline',
    title: 'ProofLine',
    kicker: 'Human-Agent Action Integrity Gateway',
    summary:
      'A security and action-integrity gateway for AI agents that binds execution strictly to human-approved passports—blocking tool parameter drift from staging to production.',
    detail:
      'Protects production environments by ensuring autonomous AI agents only execute tool actions that match human-verified security passports and strict safety policies.',
    techStack: ['Next.js 15', 'TypeScript', 'Supabase', 'Edge Functions'],
    accent: '#dbe5de',
    timeline: 'Monorepo MVP',
    proofHref: 'https://proofline.danis.live/',
    githubHref: 'https://github.com/Danish2op/ProofLine',
  },
  {
    id: 'omni-agent-v2',
    title: 'Omni-Agent V2',
    kicker: 'Cognitive AI System',
    summary:
      'A cognitive AI system that combines Python, FastAPI, Next.js, PostgreSQL, and Supabase into one product surface.',
    detail:
      'An all-in-one autonomous assistant that understands natural language goals, conducts web research, plans multi-step tasks, and executes workflows end-to-end.',
    techStack: ['Python', 'FastAPI', 'Next.js', 'PostgreSQL', 'Supabase'],
    accent: '#f7e5b2',
    timeline: 'Apr 2026',
    proofHref: 'https://omniagent.danis.live',
    githubHref: 'https://github.com/Danish2op/Omni-Assistant',
  },
  {
    id: 'for-friends-on-the-go',
    title: 'For Friends On The Go',
    kicker: 'Live mobile coordination tool',
    summary:
      'A React Native, Firebase, Tamagui, and Maps API build for friends coordinating plans while moving through the city.',
    detail:
      'Helps groups of friends coordinate impromptu meetups by sharing live location pings, suggesting meeting spots, and tracking real-time arrival estimates.',
    techStack: ['React Native', 'Firebase', 'Tamagui', 'Maps API'],
    accent: '#d6f3d2',
    timeline: 'Live product build',
    proofHref: null,
    githubHref: 'https://github.com/Danish2op/For-Friends-On-The-Go',
  },
  {
    id: 'lets-talk',
    title: 'LetsTalk',
    kicker: 'Real-time Chatroom App',
    summary:
      'A real-time chatroom based chat app built as a quick project that uses Streamlit for frontend and Firebase for backend.',
    detail:
      'A fast and lightweight real-time messaging application for creating instant chatrooms and talking with friends without any signup friction.',
    techStack: ['Streamlit', 'Firebase', 'Python', 'Realtime DB'],
    accent: '#f7dcd2',
    timeline: 'Quick project',
    proofHref: 'https://github.com/Danish2op/LetsTalk',
    githubHref: 'https://github.com/Danish2op/LetsTalk',
  },
  {
    id: 'digi-vi',
    title: 'DIGI-VI',
    kicker: 'Digital Village Intelligence Platform',
    summary:
      'A campus-facing intelligence dashboard for organizing operational data with Django, Python, Google Sheets API, and Plotly.',
    detail:
      'Collects daily village and campus field data into visual charts, automated reports, and operational dashboards to guide faster leadership decisions.',
    techStack: ['Django', 'Python', 'Google Sheets API', 'Plotly'],
    accent: '#c7e7ff',
    timeline: 'Jan 2024 - Jan 2025',
    proofHref: 'https://dv-portal.thapar.edu:8443',
    githubHref: null,
  },
] as const;

export function resolveTechDormPosterSelection(
  currentPosterId: TechDormPosterId | null,
  nextPosterId: TechDormPosterId,
) {
  return currentPosterId === nextPosterId ? null : nextPosterId;
}

function escapeSvgText(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function wrapSvgText(value: string, maxLineLength: number) {
  const words = value.split(' ');
  const lines: string[] = [];
  let currentLine = '';

  words.forEach((word) => {
    const nextLine = currentLine ? `${currentLine} ${word}` : word;
    if (nextLine.length <= maxLineLength) {
      currentLine = nextLine;
      return;
    }

    if (currentLine) {
      lines.push(currentLine);
    }

    currentLine = word;
  });

  if (currentLine) {
    lines.push(currentLine);
  }

  return lines;
}

function encodeSvg(svg: string) {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function renderStackPills(stack: readonly string[], startY = 612) {
  return stack
    .map((item, index) => {
      const x = 52 + (index % 2) * 260;
      const y = startY + Math.floor(index / 2) * 54;
      return `
        <rect x="${x}" y="${y}" width="212" height="38" rx="18" fill="#fffef8" stroke="#1d1d1d" stroke-width="3" />
        <text x="${x + 106}" y="${y + 25}" text-anchor="middle" font-family="'Cabin Sketch', 'Trebuchet MS', sans-serif" font-size="20" fill="#1d1d1d">${escapeSvgText(item)}</text>
      `;
    })
    .join('');
}

function renderWrappedTextBlock(
  lines: string[],
  x: number,
  y: number,
  width: number,
  fontSize: number,
  lineGap: number,
) {
  return lines
    .map(
      (line, index) => `
        <text x="${x}" y="${y + index * lineGap}" text-anchor="middle" font-family="'Cabin Sketch', 'Trebuchet MS', sans-serif" font-size="${fontSize}" fill="#1f1f1f" width="${width}">
          ${escapeSvgText(line)}
        </text>
      `,
    )
    .join('');
}

export function createTechDormPosterFrontSvg(
  poster: TechDormGalleryPoster,
  painted = false,
) {
  const summaryLines = wrapSvgText(poster.summary, 32).slice(0, 4);
  const accentOpacity = 0.12;
  const background = '#fcfbf7';
  const titleFill = '#1a1a1a';
  const titleFontSize = poster.title.length > 18 ? 44 : poster.title.length > 13 ? 54 : 64;
  const liveBadge = poster.proofHref
    ? `
      <rect x="526" y="86" width="168" height="34" rx="17" fill="#f0f7f3" stroke="#3d6b4c" stroke-width="2" />
      <text x="610" y="110" text-anchor="middle" font-family="'Cabin Sketch', 'Trebuchet MS', sans-serif" font-size="20" fill="#1b4d2e">● LIVE DEMO</text>
    `
    : '';

  return encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" width="768" height="1024" viewBox="0 0 768 1024">
      <rect width="768" height="1024" rx="34" fill="${background}" />
      <rect x="24" y="24" width="720" height="976" rx="30" fill="none" stroke="#1e1e1e" stroke-width="8" />
      <path d="M58 182 C188 118 314 104 710 146 L710 292 C524 334 204 370 58 352 Z" fill="${poster.accent}" opacity="${accentOpacity}" />
      <text x="72" y="114" font-family="'Cabin Sketch', 'Trebuchet MS', sans-serif" font-size="32" fill="#4a4a4a">${escapeSvgText(poster.kicker)}</text>
      ${liveBadge}
      <text x="72" y="208" font-family="'Cabin Sketch', 'Trebuchet MS', sans-serif" font-size="${titleFontSize}" fill="${titleFill}">${escapeSvgText(poster.title)}</text>
      <line x1="72" y1="236" x2="684" y2="236" stroke="#1d1d1d" stroke-width="4" stroke-linecap="round" />
      <rect x="68" y="278" width="632" height="258" rx="24" fill="#fffef8" stroke="#1d1d1d" stroke-width="3.5" />
      ${renderWrappedTextBlock(summaryLines, 384, 344, 560, 30, 42)}
      <text x="70" y="582" font-family="'Cabin Sketch', 'Trebuchet MS', sans-serif" font-size="28" fill="#3d3d3d">Stack</text>
      ${renderStackPills(poster.techStack, 606)}
      <rect x="70" y="890" width="628" height="74" rx="26" fill="#fffef8" stroke="#1d1d1d" stroke-width="3.5" />
      <text x="384" y="938" text-anchor="middle" font-family="'Cabin Sketch', 'Trebuchet MS', sans-serif" font-size="32" fill="#222222">Tap to inspect</text>
    </svg>
  `);
}

export function createTechDormPosterBackSvg(poster: TechDormGalleryPoster) {
  const detailLines = wrapSvgText(poster.detail, 42).slice(0, 3);
  const backTitleFontSize = poster.title.length > 18 ? 38 : poster.title.length > 13 ? 46 : 52;
  const hasLive = Boolean(poster.proofHref);
  const hasGithub = Boolean(poster.githubHref);

  let buttonsSvg = '';
  if (hasLive && hasGithub) {
    buttonsSvg = `
      <rect x="144" y="544" width="480" height="74" rx="22" fill="#f0f7f3" stroke="#1d1d1d" stroke-width="3" />
      <text x="384" y="580" text-anchor="middle" font-family="'Cabin Sketch', 'Trebuchet MS', sans-serif" font-size="28" font-weight="bold" fill="#1b4d2e">🚀 Visit Live Website</text>
      <text x="384" y="604" text-anchor="middle" font-family="'Trebuchet MS', sans-serif" font-size="18" fill="#3d6b4c">${escapeSvgText(poster.proofHref!.replace(/^https?:\/\//, '').replace(/\/$/, ''))}</text>

      <rect x="144" y="636" width="480" height="74" rx="22" fill="#f8f5ee" stroke="#1d1d1d" stroke-width="3" />
      <text x="384" y="672" text-anchor="middle" font-family="'Cabin Sketch', 'Trebuchet MS', sans-serif" font-size="28" fill="#1d1d1d">⌥ View on GitHub</text>
      <text x="384" y="696" text-anchor="middle" font-family="'Trebuchet MS', sans-serif" font-size="18" fill="#555555">${escapeSvgText(poster.githubHref!.replace('https://github.com/', ''))}</text>

      <rect x="144" y="728" width="480" height="58" rx="20" fill="#fffef9" stroke="#555555" stroke-width="2.5" />
      <text x="384" y="764" text-anchor="middle" font-family="'Cabin Sketch', 'Trebuchet MS', sans-serif" font-size="24" fill="#666666">Tap again to hang it back</text>
    `;
  } else if (hasLive) {
    buttonsSvg = `
      <rect x="144" y="580" width="480" height="78" rx="22" fill="#f0f7f3" stroke="#1d1d1d" stroke-width="3" />
      <text x="384" y="618" text-anchor="middle" font-family="'Cabin Sketch', 'Trebuchet MS', sans-serif" font-size="28" font-weight="bold" fill="#1b4d2e">🚀 Visit Live Platform</text>
      <text x="384" y="644" text-anchor="middle" font-family="'Trebuchet MS', sans-serif" font-size="18" fill="#3d6b4c">${escapeSvgText(poster.proofHref!.replace(/^https?:\/\//, '').replace(/\/$/, ''))}</text>

      <rect x="144" y="680" width="480" height="60" rx="20" fill="#fffef9" stroke="#555555" stroke-width="2.5" />
      <text x="384" y="718" text-anchor="middle" font-family="'Cabin Sketch', 'Trebuchet MS', sans-serif" font-size="24" fill="#666666">Tap again to hang it back</text>
    `;
  } else if (hasGithub) {
    buttonsSvg = `
      <rect x="144" y="580" width="480" height="78" rx="22" fill="#f8f5ee" stroke="#1d1d1d" stroke-width="3" />
      <text x="384" y="618" text-anchor="middle" font-family="'Cabin Sketch', 'Trebuchet MS', sans-serif" font-size="28" fill="#1d1d1d">⌥ View on GitHub</text>
      <text x="384" y="644" text-anchor="middle" font-family="'Trebuchet MS', sans-serif" font-size="18" fill="#555555">${escapeSvgText(poster.githubHref!.replace('https://github.com/', ''))}</text>

      <rect x="144" y="680" width="480" height="60" rx="20" fill="#fffef9" stroke="#555555" stroke-width="2.5" />
      <text x="384" y="718" text-anchor="middle" font-family="'Cabin Sketch', 'Trebuchet MS', sans-serif" font-size="24" fill="#666666">Tap again to hang it back</text>
    `;
  } else {
    buttonsSvg = `
      <rect x="144" y="680" width="480" height="60" rx="20" fill="#fffef9" stroke="#555555" stroke-width="2.5" />
      <text x="384" y="718" text-anchor="middle" font-family="'Cabin Sketch', 'Trebuchet MS', sans-serif" font-size="24" fill="#666666">Tap again to hang it back</text>
    `;
  }

  return encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" width="768" height="1024" viewBox="0 0 768 1024">
      <rect width="768" height="1024" rx="34" fill="#fcfbf7" />
      <rect x="24" y="24" width="720" height="976" rx="30" fill="none" stroke="#1e1e1e" stroke-width="8" />
      <rect x="60" y="56" width="648" height="88" rx="22" fill="#f5ede2" stroke="#1d1d1d" stroke-width="3" />
      <text x="384" y="114" text-anchor="middle" font-family="'Cabin Sketch', 'Trebuchet MS', sans-serif" font-size="${backTitleFontSize}" fill="#171717">${escapeSvgText(poster.title)}</text>
      <text x="384" y="174" text-anchor="middle" font-family="'Cabin Sketch', 'Trebuchet MS', sans-serif" font-size="26" fill="#444444">What it does</text>
      <rect x="70" y="194" width="628" height="162" rx="24" fill="#fffef8" stroke="#1d1d1d" stroke-width="3.5" />
      ${renderWrappedTextBlock(detailLines, 384, 246, 560, 26, 38)}
      <text x="70" y="392" font-family="'Cabin Sketch', 'Trebuchet MS', sans-serif" font-size="26" fill="#444444">Core tools</text>
      ${renderStackPills(poster.techStack, 412)}
      ${buttonsSvg}
    </svg>
  `);
}

export function createGithubBannerSvg(painted = false) {
  const background = painted ? '#fff8e9' : '#fcfbf4';
  const strokeColor = '#1d1d1d';
  return encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" width="512" height="160" viewBox="0 0 512 160">
      <rect width="512" height="160" rx="16" fill="${background}" />
      <rect x="8" y="8" width="496" height="144" rx="12" fill="none" stroke="${strokeColor}" stroke-width="4" />
      <g transform="translate(64, 80) scale(0.9)">
        <path d="M 0 -40 C -25 -40 -45 -20 -45 5 C -45 25 -30 42 -10 48 C -8 48 -9 45 -9 43 C -25 45 -30 30 -30 30 C -33 22 -38 20 -38 20 C -43 17 -37 17 -37 17 C -32 17 -29 22 -29 22 C -24 30 -16 28 -12 26 C -12 22 -10 19 -8 17 C -22 15 -36 10 -36 -14 C -36 -21 -33 -27 -29 -32 C -30 -34 -32 -41 -28 -50 C -28 -50 -23 -52 -12 -44 C -7 -46 0 -46 5 -46 C 10 -46 15 -46 20 -44 C 31 -52 36 -50 36 -50 C 40 -41 38 -34 37 -32 C 41 -27 44 -21 44 -14 C 44 10 30 15 16 17 C 18 19 20 23 20 29 C 20 37 19 43 19 45 C 19 47 18 48 20 48 C 40 42 55 25 55 5 C 55 -20 35 -40 0 -40 Z" fill="${strokeColor}" />
        <path d="M -30 -35 L -42 -55 L -20 -43 Z" fill="${strokeColor}" />
        <path d="M 30 -35 L 42 -55 L 20 -43 Z" fill="${strokeColor}" />
      </g>
      <text x="290" y="78" text-anchor="middle" font-family="'Cabin Sketch', 'Trebuchet MS', sans-serif" font-size="36" font-weight="bold" fill="#111">My GitHub Profile</text>
      <text x="290" y="122" text-anchor="middle" font-family="'Cabin Sketch', 'Trebuchet MS', sans-serif" font-size="28" fill="#444">github.com/Danish2op</text>
    </svg>
  `);
}
