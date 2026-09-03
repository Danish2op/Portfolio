import { describe, expect, it } from 'vitest';

import {
  resolveTechDormPosterSelection,
  techDormGalleryEnvironmentTexturePaths,
  techDormGalleryPosters,
} from './techDormGalleryModel';

describe('tech dorm gallery model', () => {
  it('curates Danish-specific posters instead of the reference site projects', () => {
    expect(
      techDormGalleryPosters.map((poster) => ({
        id: poster.id,
        title: poster.title,
      })),
    ).toEqual([
      { id: 'business-buddy', title: 'Business Buddy' },
      { id: 'code-onboard', title: 'CodeBase Onboarding' },
      { id: 'proofline', title: 'ProofLine' },
      { id: 'omni-agent-v2', title: 'Omni-Agent V2' },
      { id: 'for-friends-on-the-go', title: 'For Friends On The Go' },
      { id: 'lets-talk', title: 'LetsTalk' },
      { id: 'digi-vi', title: 'DIGI-VI' },
    ]);
  });

  it('anchors every poster in the user-provided project stack instead of placeholders', () => {
    expect(techDormGalleryPosters.map((poster) => poster.techStack.length)).toEqual([4, 4, 4, 5, 4, 4, 4]);
    expect(
      techDormGalleryPosters.flatMap((poster) => poster.techStack),
    ).toEqual(
      expect.arrayContaining([
        'Next.js 14',
        'Supabase',
        'Gemini API',
        'Tavily',
        'LangGraph',
        'FastAPI',
        'Tree-sitter',
        'ChromaDB',
        'Next.js 15',
        'TypeScript',
        'Edge Functions',
        'Django',
        'Google Sheets API',
        'Plotly',
        'PostgreSQL',
        'React Native',
        'Tamagui',
        'Maps API',
        'Python',
        'Firebase',
        'Streamlit',
        'Realtime DB',
      ]),
    );
  });

  it('preserves the timeline and deployment proof for each real project card', () => {
    expect(
      techDormGalleryPosters.map((poster) => ({
        title: poster.title,
        timeline: poster.timeline,
        proofHref: poster.proofHref,
      })),
    ).toEqual([
      {
        title: 'Business Buddy',
        timeline: 'Live product',
        proofHref: 'https://businessbuddy.danis.live/',
      },
      {
        title: 'CodeBase Onboarding',
        timeline: 'Live product',
        proofHref: 'https://codeonboard.danis.live/',
      },
      {
        title: 'ProofLine',
        timeline: 'Monorepo MVP',
        proofHref: 'https://proofline.danis.live/',
      },
      {
        title: 'Omni-Agent V2',
        timeline: 'Apr 2026',
        proofHref: 'https://omniagent.danis.live',
      },
      {
        title: 'For Friends On The Go',
        timeline: 'Live product build',
        proofHref: null,
      },
      {
        title: 'LetsTalk',
        timeline: 'Quick project',
        proofHref: 'https://github.com/Danish2op/LetsTalk',
      },
      {
        title: 'DIGI-VI',
        timeline: 'Jan 2024 - Jan 2025',
        proofHref: 'https://dv-portal.thapar.edu:8443',
      },
    ]);
  });

  it('matches the reference gallery interaction rule where clicking the same poster closes it', () => {
    expect(resolveTechDormPosterSelection(null, 'digi-vi')).toBe('digi-vi');
    expect(resolveTechDormPosterSelection('digi-vi', 'digi-vi')).toBeNull();
    expect(
      resolveTechDormPosterSelection('digi-vi', 'omni-agent-v2'),
    ).toBe('omni-agent-v2');
  });

  it('prepares the reference gallery environment textures needed to make the room feel like a room', () => {
    expect(techDormGalleryEnvironmentTexturePaths).toEqual([
      '/textures/gallery/floor.webp',
      '/textures/gallery/railing.webp',
      '/textures/gallery/domki.webp',
      '/textures/gallery/miastotlo.webp',
      '/textures/gallery/bird_gray.webp',
      '/textures/gallery/klamerka.webp',
    ]);
  });
});
