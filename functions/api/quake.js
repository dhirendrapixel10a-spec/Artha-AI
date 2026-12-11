export async function onRequestPost(context) {
  try {
    const request = context.request;
    const env = context.env || {};
    const body = await request.json();
    const prompt = body && body.prompt ? String(body.prompt).trim() : "";
    const telemetry = body && body.telemetry ? body.telemetry : null;

    if (!prompt) {
      return new Response(JSON.stringify({ error: "Prompt is required" }), {
        status: 400,
        headers: { "Content-Type": "application/json" }
      });
    }

    if (!env.GEMINI_API_KEY) {
      return new Response(
        JSON.stringify({
          reply: "GEMINI_API_KEY is not configured yet on Cloudflare Pages. Add GEMINI_API_KEY in Settings -> Variables and Secrets and redeploy."
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }

    const geminiUrl =
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" +
      encodeURIComponent(env.GEMINI_API_KEY);

    let telemetrySummary = "";
    if (telemetry) {
      telemetrySummary =
        "Structure: " +
        (telemetry.building || "Unknown") +
        ", PGA: " +
        (telemetry.pga || "N/A") +
        ", ToF: " +
        (telemetry.tofDelta || "N/A") +
        ", SHI: " +
        (telemetry.shi || "N/A") +
        ". ";
    }

    const intro =
      "You are QUAKE AI inside ARTHA - THE LIFE SAVER (ESP32, dual MPU6050 at 0x68/0x69, VL53 ToF). Give short, practical technical guidance.";
    const fullText = intro + " " + telemetrySummary + "Query: " + prompt;

    const apiRes = await fetch(geminiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [{ text: fullText }]
          }
        ]
      })
    });

    const data = await apiRes.json();
    const reply =
      data &&
      data.candidates &&
      data.candidates[0] &&
      data.candidates[0].content &&
      data.candidates[0].content.parts &&
      data.candidates[0].content.parts[0] &&
      data.candidates[0].content.parts[0].text
        ? data.candidates[0].content.parts[0].text
        : "No response text returned by Gemini.";

    return new Response(JSON.stringify({ reply }), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  } catch (err) {
    const msg = err && err.message ? String(err.message) : "Unknown error";
    return new Response(JSON.stringify({ reply: "Proxy error: " + msg }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}
