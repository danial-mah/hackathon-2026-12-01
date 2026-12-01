import { NextResponse } from "next/server";
import { searchStudies } from "../../../lib/ctgov.mjs";
import { CONDITIONS } from "../../../lib/data";
import { readSnapshot } from "../../../lib/snapshot.mjs";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const conditionId = searchParams.get("condition");
  const condition = CONDITIONS.find((c) => c.id === conditionId);
  if (!condition) {
    return NextResponse.json({ error: "Condizione non riconosciuta" }, { status: 400 });
  }

  try {
    const studies = await searchStudies(condition.query);
    return NextResponse.json({ source: "live", studies });
  } catch (e) {
    const snapshot = await readSnapshot();
    const cached = snapshot.conditions?.[conditionId];
    if (cached && cached.length) {
      return NextResponse.json({ source: "snapshot", savedAt: snapshot.savedAt, studies: cached });
    }
    return NextResponse.json(
      { error: "Il registro pubblico non è raggiungibile in questo momento. Riprova tra poco." },
      { status: 502 }
    );
  }
}
