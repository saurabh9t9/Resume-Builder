import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '2mb' }));

function buildDeterministicTemplate(promptText: string) {
  const lower = promptText.toLowerCase();
  const isSidebar = lower.includes('sidebar') || lower.includes('two-column') || lower.includes('split') || lower.includes('column') || lower.includes('architect');
  const isRightSidebar = lower.includes('right');
  const isSerif = lower.includes('serif') || lower.includes('editorial') || lower.includes('academic') || lower.includes('classic') || lower.includes('law') || lower.includes('executive');
  const isMono = lower.includes('mono') || lower.includes('tech') || lower.includes('engineer') || lower.includes('terminal') || lower.includes('minimal') || lower.includes('nordic');
  const isCompact = lower.includes('compact') || lower.includes('dense') || lower.includes('tight');
  const isSpacious = lower.includes('airy') || lower.includes('spacious') || lower.includes('minimal');

  let accentColor = '#1E3A8A';
  let sidebarBg = '#F1F5F9';
  let headerBg = '#FFFFFF';
  let headerText = '#0F172A';

  if (lower.includes('emerald') || lower.includes('green') || lower.includes('forest')) {
    accentColor = '#065F46';
    sidebarBg = '#ECFDF5';
  } else if (lower.includes('terracotta') || lower.includes('rust') || lower.includes('warm') || lower.includes('amber') || lower.includes('copper')) {
    accentColor = '#9A3412';
    sidebarBg = '#FFF7ED';
  } else if (lower.includes('crimson') || lower.includes('red') || lower.includes('burgundy') || lower.includes('swiss')) {
    accentColor = '#991B1B';
    sidebarBg = '#FEF2F2';
  } else if (lower.includes('slate') || lower.includes('monochrome') || lower.includes('black') || lower.includes('ink')) {
    accentColor = '#0F172A';
    sidebarBg = '#F8FAFC';
  } else if (lower.includes('cobalt') || lower.includes('blue') || lower.includes('navy')) {
    accentColor = '#1D4ED8';
    sidebarBg = '#EFF6FF';
  } else if (lower.includes('dark header') || lower.includes('bold')) {
    accentColor = '#1E293B';
    headerBg = '#0F172A';
    headerText = '#F8FAFC';
  }

  const cleanTitle = promptText
    .replace(/[^a-zA-Z0-9\s-]/g, '')
    .trim()
    .split(/\s+/)
    .slice(0, 4)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ') || 'Custom Studio Layout';

  return {
    name: `${cleanTitle}`,
    description: `AI-designed layout tailored for: "${promptText.slice(0, 90)}"`,
    category: isSerif ? 'Editorial' : isMono ? 'Technical' : 'Architectural',
    layout: {
      columns: isSidebar ? 'sidebar-split' : 'single',
      sidebarPosition: isRightSidebar ? 'right' : 'left',
      sidebarWidthPercent: 32,
      headerStyle: lower.includes('center') ? 'centered' : isSidebar ? 'split' : 'left-aligned',
      sectionDivider: isSerif ? 'double-line' : isMono ? 'bracket' : 'hairline',
      density: isCompact ? 'compact' : isSpacious ? 'spacious' : 'comfortable',
      fontPairing: isSerif ? 'editorial-serif' : isMono ? 'technical-mono' : 'swiss-sans',
      accentColor,
      sidebarBg,
      headerBg,
      headerText,
      showSkillBars: lower.includes('bar') || lower.includes('meter') || isSidebar,
      dateAlignment: 'right',
      pageMarginMm: isCompact ? 12 : 16,
    },
  };
}

app.post('/api/templates/generate', async (req, res) => {
  const prompt = typeof req.body?.prompt === 'string' ? req.body.prompt.trim() : '';
  if (!prompt) {
    res.status(400).json({ error: 'Please describe the template style or role you want to generate.' });
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    const generated = buildDeterministicTemplate(prompt);
    res.json({ template: generated, source: 'studio-synthesizer' });
    return;
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: `Design a distinct, high-craft A4 resume template configuration based on this user request: "${prompt}".
Ensure high typographic contrast, clean readability on white A4 paper, and intentional layout choices.`,
      config: {
        systemInstruction:
          'You are a senior typographer and editorial print designer. Return a JSON configuration for an A4 resume template that matches the requested aesthetic, industry, and structure.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: {
              type: Type.STRING,
              description: 'Concise 2-4 word name for the template (e.g. "Zurich Grid Mono", "Oxford Editorial Serif").',
            },
            description: {
              type: Type.STRING,
              description: 'One short sentence explaining the visual style and ideal use case.',
            },
            category: {
              type: Type.STRING,
              description: 'One of: Editorial, Technical, Architectural, Executive.',
            },
            layout: {
              type: Type.OBJECT,
              properties: {
                columns: {
                  type: Type.STRING,
                  description: 'Either "single" or "sidebar-split".',
                },
                sidebarPosition: {
                  type: Type.STRING,
                  description: 'Either "left" or "right".',
                },
                sidebarWidthPercent: {
                  type: Type.INTEGER,
                  description: 'Width of the sidebar column between 28 and 36.',
                },
                headerStyle: {
                  type: Type.STRING,
                  description: 'One of: "left-aligned", "centered", "split", "banner".',
                },
                sectionDivider: {
                  type: Type.STRING,
                  description: 'One of: "hairline", "thick-rule", "double-line", "bracket", "minimal".',
                },
                density: {
                  type: Type.STRING,
                  description: 'One of: "compact", "comfortable", "spacious".',
                },
                fontPairing: {
                  type: Type.STRING,
                  description: 'One of: "swiss-sans", "editorial-serif", "technical-mono", "geometric-modern".',
                },
                accentColor: {
                  type: Type.STRING,
                  description: 'Hex color code with strong contrast on white paper, e.g. "#1E3A8A", "#991B1B", "#065F46", "#9A3412", "#0F172A".',
                },
                sidebarBg: {
                  type: Type.STRING,
                  description: 'Light hex background color for sidebar if used, e.g. "#F8FAFC", "#F1F5F9", "#FFFBEB", "#FEF2F2".',
                },
                headerBg: {
                  type: Type.STRING,
                  description: 'Hex background for the header area, usually "#FFFFFF" or a deep slate "#0F172A" for banner style.',
                },
                headerText: {
                  type: Type.STRING,
                  description: 'Hex text color for header, "#0F172A" on light headerBg or "#F8FAFC" on dark headerBg.',
                },
                showSkillBars: {
                  type: Type.BOOLEAN,
                  description: 'Whether to show visual proficiency bars for skills.',
                },
                dateAlignment: {
                  type: Type.STRING,
                  description: 'Either "right" or "inline".',
                },
                pageMarginMm: {
                  type: Type.INTEGER,
                  description: 'Page margin in millimeters between 12 and 20.',
                },
              },
              required: [
                'columns',
                'sidebarPosition',
                'sidebarWidthPercent',
                'headerStyle',
                'sectionDivider',
                'density',
                'fontPairing',
                'accentColor',
                'sidebarBg',
                'headerBg',
                'headerText',
                'showSkillBars',
                'dateAlignment',
                'pageMarginMm',
              ],
            },
          },
          required: ['name', 'description', 'category', 'layout'],
        },
      },
    });

    const rawText = (response.text ?? '').trim();
    const parsed = JSON.parse(rawText);
    res.json({ template: parsed, source: 'gemini' });
  } catch (error: unknown) {
    const fallback = buildDeterministicTemplate(prompt);
    const errMsg = error instanceof Error ? error.message : 'AI generation fallback applied';
    res.json({
      template: fallback,
      source: 'studio-synthesizer',
      warning: errMsg,
    });
  }
});

async function startServer() {
  const port = Number(process.env.PORT) || 3000;

  if (process.env.NODE_ENV === 'production') {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`FolioPress server listening on http://localhost:${port}`);
  });
}

startServer();
