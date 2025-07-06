import OpenAI from 'openai';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { text, format } = req.body;

  if (!text || !format) {
    return res.status(400).json({ error: 'Missing required fields: text, format' });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'OpenAI API key not configured' });
  }

  try {
    const openai = new OpenAI({
      apiKey: apiKey,
    });

    const formatPrompts = {
      'notion': `You are a text formatting expert. Format the following text to be perfect for Notion.\n\nRequirements for Notion format:\n- Keep markdown headers (# ## ### #### ##### ######) exactly as they are\n- Convert bullet points to use - (dash) for Notion compatibility\n- Keep numbered lists clean and properly formatted\n- Preserve markdown syntax for bold, italic, code blocks as Notion supports them\n- Ensure proper spacing between sections\n- Make it ready to paste into Notion as a well-structured page\n\nText to format:`,

      'whatsapp': `You are a text formatting expert. Format the following text to be perfect for WhatsApp messages.\n\nRequirements for WhatsApp format:\n- Convert headers to WhatsApp formatting:\n  - Main headers: *Bold text*\n  - Subheaders: _Italic text_\n- Use bullet points with • symbol\n- Keep numbered lists simple and clean\n- Remove complex markdown that WhatsApp doesn't support well\n- Make it readable in a chat/messaging context\n- Ensure it works well for WhatsApp's message formatting\n\nText to format:`,

      'msword': `You are a text formatting expert. Format the following text to be perfect for Microsoft Word.\n\nRequirements for MS Word format:\n- Keep ALL markdown syntax (preserve # ## ### symbols for headers)\n- Maintain markdown headers exactly as they are for Word compatibility\n- Keep markdown bold/italic syntax (**bold** and *italic*)\n- Use - (dash) for bullet points as Word handles these well\n- Keep numbered lists clean and properly formatted\n- Preserve code blocks and other markdown elements\n- Ensure proper spacing between sections\n- Make it ready to paste into Microsoft Word with full markdown support\n- Focus on professional document formatting that works with Word's markdown interpretation\n\nText to format:`,

      'gdocs': `You are a text formatting expert. Format the following text to be perfect for Google Docs.\n\nRequirements for Google Docs format:\n- Remove ALL markdown syntax (no # ## ### symbols)\n- Convert headers to plain text with proper capitalization:\n  - Main titles: ALL CAPS\n  - Subtitles: Title Case\n  - Section headers: Bold formatting indicators like **Header Text**\n- Use bullet points with • symbol\n- Use numbered lists (1. 2. 3.)\n- Remove markdown bold/italic syntax but keep the content\n- Clean paragraph structure with proper spacing\n- Make it ready to paste directly into Google Docs without any markdown\n- Focus on readability and document structure\n\nText to format:`,

      'plain': `You are a text formatting expert. Format the following text to be clean, readable plain text.\n\nRequirements for plain text format:\n- Remove ALL markdown syntax\n- Convert headers to simple text with proper capitalization\n- Use consistent • for bullet points\n- Clean up numbered lists\n- Remove formatting artifacts from AI-generated text\n- Make it universally readable and well-structured\n- Preserve the logical structure and hierarchy of information\n\nText to format:`
    };

    const prompt = formatPrompts[format] || formatPrompts['plain'];
    const fullPrompt = `${prompt}\n\n${text}\n\nFormatted output:`;

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "You are an expert text formatter. Always return ONLY the formatted text without any explanations, comments, or additional content."
        },
        {
          role: "user",
          content: fullPrompt
        }
      ],
      max_tokens: 2000,
      temperature: 0.1,
    });

    const formattedText = completion.choices[0]?.message?.content?.trim();

    if (!formattedText) {
      throw new Error('No formatted text received from OpenAI');
    }

    res.status(200).json({ formattedText });

  } catch (error) {
    console.error('OpenAI API error:', error);
    res.status(500).json({ 
      error: 'Failed to format text', 
      details: error.message 
    });
  }
} 