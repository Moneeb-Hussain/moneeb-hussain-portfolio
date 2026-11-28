import { NextResponse } from "next/server";

function asTrimmedString(value: unknown, max = 300) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

export async function POST(request: Request) {
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
  if (!accessKey) {
    return NextResponse.json(
      { ok: false, error: "not-configured" },
      { status: 503 },
    );
  }

  let page = "";
  let referrer = "direct";
  try {
    const body = (await request.json()) as {
      page?: unknown;
      referrer?: unknown;
    };
    page = asTrimmedString(body.page, 400);
    referrer = asTrimmedString(body.referrer, 400) || "direct";
  } catch {
    /* empty body is fine */
  }

  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key: accessKey,
      subject: "Resume downloaded on your portfolio",
      from_name: "Portfolio resume tracker",
      name: "Resume download",
      email: "resume-alert@moneeb-hussain.vercel.app",
      message: [
        "Someone clicked Resume on your portfolio.",
        `Time: ${new Date().toISOString()}`,
        `Page: ${page || "unknown"}`,
        `Came from: ${referrer}`,
      ].join("\n"),
    }),
  });

  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return NextResponse.json({ ok: false, error: "upstream" }, { status: 502 });
  }

  try {
    const result = (await response.json()) as { success?: boolean };
    if (!response.ok || !result.success) {
      return NextResponse.json(
        { ok: false, error: "upstream" },
        { status: 502 },
      );
    }
  } catch {
    return NextResponse.json({ ok: false, error: "upstream" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
