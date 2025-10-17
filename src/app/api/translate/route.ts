import { NextResponse } from "next/server";
import translate from "translate-google-api";

export async function POST(req: Request) {
  try {
    const { text, target_lang } = await req.json();

    if (!text || !target_lang)
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });

    const result = await translate(text, { to: target_lang });
    return NextResponse.json({ translated_text: result });
  } catch (error: any) {
    console.error("Translation error:", error);
    return NextResponse.json(
      { translated_text: "Error translating text." },
      { status: 500 }
    );
  }
}
