import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  app.use(express.json());

  // Real-time AI Assistant API proxying for TELC B2 Essay Correction
  app.post('/api/evaluate-essay', async (req, res) => {
    try {
      const { text, taskType, topic } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(200).json({
          offlineMode: true,
          score: "Nicht bewertet",
          grammatikFehler: [],
          stilKritik: "الرجاء توفير مفتاح GEMINI_API_KEY في إعدادات التطبيق (Secrets) لتتمكن من استخدام المصحح الآلي المدعوم بالذكاء الاصطناعي.",
          b2Alternativen: [
            { einfach: "Ich finde das gut", gehoben: "Meines Erachtens ist diese Maßnahme von großer Bedeutung", erklärung: "مثال على صياغة B2 متقدمة بدلاً من المبتدئة." }
          ],
          fazit: "يمكنك استخدام النماذج والعبارات الجاهزة في الأقسام الأخرى من التطبيق للتدوير الذاتي والتحسين."
        });
      }

      const ai = new GoogleGenAI({ apiKey });
      const prompt = `Du bist ein erfahrener TELC B2 Prüfer und Experte für den schriftlichen Ausdruck.
Bewerte folgenden Aufsatz und gib detailliertes Feedback.

Aufgabentyp: ${taskType || 'Schriftlicher Ausdruck'}
Thema: ${topic || 'Allgemein/Freie Themenwahl'}

Aufsatz des Teilnehmers:
"${text}"

Erwartetes Feedback im JSON-Format. Antworte AUSSCHLIESSLICH im puren JSON-Format (keine Markdown-Spezifizierer wie \`\`\`json).
Die Antwort muss folgendes Format haben und flüssiges Arabisch für Erklärungen enthalten:
{
  "score": "Grob geschätzte Note (z.B. 12/15 oder Bestanden/Sehr gut)",
  "grammatikFehler": [
    { "original": "fehlerhafter Satz", "korrektur": "korrigierter Satz", "erklärung": "Kurze Erklärung auf Arabisch" }
  ],
  "stilKritik": "Kritik zum Stil und Ausdruck auf Arabisch",
  "b2Alternativen": [
    { "einfach": "einfache Formulierung", "gehoben": "gehobene B2-Formulierung mit einem passenden Redemittel", "erklärung": "Erklärung auf Arabisch" }
  ],
  "fazit": "Gesamtfazit und exklusive Tipps für die TELC Prüfung auf Arabisch"
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      const responseText = response.text || '';
      // Parse JSON safely by removing markdown ticks
      const cleanJson = responseText.replace(/```json/gi, '').replace(/```/g, '').trim();
      try {
        const parsed = JSON.parse(cleanJson);
        res.json(parsed);
      } catch (parseErr) {
        console.warn("JSON parsing failed, returning raw text inside an object", responseText);
        res.json({
          score: "Verfügbar",
          grammatikFehler: [],
          stilKritik: "لم نتمكن من تحليل الاستجابة كبنية JSON مخصصة.",
          b2Alternativen: [],
          fazit: responseText
        });
      }
    } catch (error: any) {
      console.error(error);
      res.status(500).json({ error: error.message || 'Möglicherweise gab es ein Verbindungsproblem beim KI-Modell.' });
    }
  });

  // Real-time AI speaking simulator route
  app.post('/api/simulate-speaking', async (req, res) => {
    try {
      const { messages, taskPart, topic } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(200).json({
          text: "Hallo! Ich bin dein TELC B2 Prüfer-Simulator. Bitte hinterlege einen GEMINI_API_KEY in deinen Secrets, um eine interaktive, KI-gestützte Gesprächssimulation mit ausführlichem Echtzeit-Feedback zu starten.",
          feedback: {
            hinweise: "الخدمة غير متصلة بالذكاء الاصطناعي بسبب غياب المفتاح.",
            bessereFormulierung: "Bitte fügen Sie den API-Schlüssel hinzu!"
          }
        });
      }

      const ai = new GoogleGenAI({ apiKey });
      const systemInstruction = `Du bist ein freundlicher, erfahrener TELC B2 Prüfer.
Wir simulieren den mündlichen Teil: Teil ${taskPart || '2'} zum Thema: "${topic || 'Arbeit'}".
Antworte auf Deutsch. Deine Antworten müssen kurz sein (maximal 3 Sätze) und eine Frage enthalten, um das Gespräch im Fluss zu halten.
Reagiere auf das, was der Prüfling sagt, korrigiere ihn aber NICHT direkt im Text des Gesprächs.
Füge am Ende deines Antworttextes IMMER einen vordefinierten Trenner hinzu: "---FEEDBACK---", gefolgt von einem JSON-Objekt, das nützliche Grammatik-Hinweise oder bessere Formulierungen liefert.
Beispiel für deine Antwort:
"Das ist ein fesselndes Argument. Besonders der Aspekt bezüglich der Arbeitszeit finde ich sehr wichtig. Glauben Sie, dass das auch für Handwerker möglich ist?
---FEEDBACK---
{
  \"hinweise\": \"أصبت في صياغة الفكرة ولكن لديك خطأ بسيط في حرف الجر مع الفعل.\",
  \"bessereFormulierung\": \"Ich stimme Ihnen zu, allerdings hängt das von der Berufsbranche ab (statt vom Berufsbranche).\"
}"`;

      // Format messages for gemini sdk
      const formattedContents = messages.map((m: any) => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.text }]
      }));

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: formattedContents,
        config: {
          systemInstruction: systemInstruction,
        }
      });

      const responseText = response.text || '';
      let textPart = responseText;
      let feedback = null;

      if (responseText.includes('---FEEDBACK---')) {
        const parts = responseText.split('---FEEDBACK---');
        textPart = parts[0].trim();
        const feedbackStr = parts[1].trim();
        try {
          const cleanFeedbackStr = feedbackStr.replace(/```json/gi, '').replace(/```/g, '').trim();
          feedback = JSON.parse(cleanFeedbackStr);
        } catch (e) {
          console.warn("Feedback parsing failed:", e);
        }
      }

      res.json({
        text: textPart,
        feedback: feedback
      });
    } catch (error: any) {
      console.error(error);
      res.status(500).json({ error: error.message });
    }
  });

  // Serve static files in production, use Vite in dev
  if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  const port = process.env.PORT || 3000;
  app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
  });
}

startServer();
