/**
 * Sicchy Tours – Anthropic API helper
 * Wraps claude-sonnet-4-6 calls with error handling
 */
export async function callClaude(messages, systemPrompt = '', maxTokens = 1000) {
  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: maxTokens,
        system: systemPrompt,
        messages,
      }),
    });
    if (!response.ok) throw new Error(`API error ${response.status}`);
    const data = await response.json();
    return data.content?.map(b => b.text || '').join('') || '';
  } catch (err) {
    console.error('Claude API error:', err);
    return 'Sorry, I could not connect right now. Please try again.';
  }
}

export async function getAITips(expTitle, city) {
  return callClaude(
    [{ role: 'user', content: `Give 3 specific insider tips for: "${expTitle}" in ${city}. Each tip in one sentence. Use • bullets. Be practical and specific.` }],
    'You are Sicchy Tours AI travel expert. Give concise, genuinely useful traveller tips. No filler.',
    400
  );
}

export async function getAIReviewSummary(expTitle, highlights) {
  return callClaude(
    [{ role: 'user', content: `Summarise what travellers love about "${expTitle}". Key themes: ${highlights.join(', ')}. Write 2 warm sentences.` }],
    'You are Sicchy Tours AI review analyst. Be specific, warm, and concise.',
    200
  );
}

export async function getAIConciergeReply(messages, lang = 'en') {
  const langNote = lang !== 'en' ? `Please respond in the same language as the user's message.` : '';
  return callClaude(
    messages,
    `You are Sicchy Tours AI concierge — a warm, expert travel assistant on a premium experience marketplace. Help users find experiences, plan trips, and get destination advice. Be concise (under 120 words), specific, and helpful. ${langNote}`,
    800
  );
}

export async function getAIItinerary(dest, days, budget, lang = 'en') {
  const langNote = lang !== 'en' ? `Respond in the same language as the interface (language code: ${lang}).` : '';
  return callClaude(
    [{ role: 'user', content: `Plan a ${days}-day ${budget}-budget trip to ${dest}. Return ONLY valid JSON (no markdown). Schema: { destination, summary, days: [{ day, theme, morning:{activity,location,tip}, afternoon:{activity,location,tip}, evening:{activity,location,tip}, meals:[string], budget_est }] }` }],
    `You are Sicchy Tours AI planner. Generate specific, practical itineraries with real place names. ${langNote}`,
    1000
  );
}
