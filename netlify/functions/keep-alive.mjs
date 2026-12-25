// Runs every 3 days to keep Supabase (7-day inactivity pause) and Upstash Redis active.
export default async (req) => {
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "https://princessanabia.com"
  ).replace(/\/+$/, "");
  const pingUrl = `${baseUrl}/api/ping`;

  try {
    const body = await req.json().catch(() => ({}));
    const res = await fetch(pingUrl, {
      method: "GET",
      headers: {
        "User-Agent": "princess-anabia-keep-alive/1.0",
        "Cache-Control": "no-cache",
      },
      signal: AbortSignal.timeout(15000),
    });

    const text = await res.text();
    console.log(
      `[keep-alive] ${pingUrl} -> ${res.status} | next_run=${body?.next_run ?? "unknown"} | body=${text}`
    );

    return new Response(text, { status: res.ok ? 200 : res.status });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error(`[keep-alive] failed calling ${pingUrl}: ${message}`);
    return new Response(JSON.stringify({ ok: false, error: message }), {
      status: 500,
    });
  }
};

export const config = {
  schedule: "0 6 */3 * *",
};
