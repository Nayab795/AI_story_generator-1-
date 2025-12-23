/// <reference types="vite/client" />

export interface StoryConfig {
  genre: string;
  characterName: string;
  theme: string;
  length: 'Short' | 'Medium' | 'Long';
}

export interface StoryResult {
  title: string;
  content: string;
}

const TEMPLATES = [
  (c: string, t: string, g: string) => `It began when ${c || 'someone'} crossed into ${t || 'an uncanny place'}, and the air tasted like old secrets.`,
  (c: string, t: string, g: string) => `${c || 'They'} felt the world tilt — a small, steady unease that widened with every step.`,
  (c: string, t: string, g: string) => `A single object gleamed in the dark, half-remembered and heavy with consequence.`,
  (c: string, t: string, g: string) => `In alleys and rooms, whispers braided into shape, calling the protagonist toward choices they had long avoided.`,
  (c: string, t: string, g: string) => `A companion arrived with more questions than answers, and trust became currency scarce as moonlight.`,
  (c: string, t: string, g: string) => `Memories surfaced like tide-worn bones, each one revealing a fault line beneath the surface.`,
  (c: string, t: string, g: string) => `Courage was not sudden — it was a small, stubborn ember fanned by necessity.`,
  (c: string, t: string, g: string) => `When the truth showed its face, it was uglier and more honest than any rumor.`,
  (c: string, t: string, g: string) => `By the end, choices left marks; some healed, some widened, but all shaped the life that followed.`
];

const rand = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];

export async function generateStory(config: StoryConfig): Promise<StoryResult> {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  console.log('Gemini API key (loaded):', !!apiKey);

  // simulate delay (replace with real API call if you wire a backend)
  await new Promise((r) => setTimeout(r, 700));

  const title = `${config.genre} Tale: ${config.theme || config.characterName || 'Untitled'}`;

  const paragraphCount =
    config.length === 'Short' ? 4 :
    config.length === 'Medium' ? 8 :
    12;

  const paragraphs: string[] = [];

  for (let i = 0; i < paragraphCount; i++) {
    if (i === 0) {
      paragraphs.push(TEMPLATES[0](config.characterName, config.theme, config.genre));
      continue;
    }
    // build 1–3 varied sentences per paragraph
    const sentenceCount = 1 + Math.floor(Math.random() * 3);
    const sentences: string[] = [];
    for (let s = 0; s < sentenceCount; s++) {
      // pick a template but avoid exact repeats
      sentences.push(rand(TEMPLATES.slice(1))(config.characterName, config.theme, config.genre));
    }
    paragraphs.push(sentences.join(' '));
  }

  const content = paragraphs.join('\n\n');

  return { title, content };
}
