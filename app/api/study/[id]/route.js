import { NextResponse } from "next/server";
import { getStudy } from "../../../../lib/ctgov.mjs";
import { readSnapshot } from "../../../../lib/snapshot.mjs";

export async function GET(_request, { params }) {
  const { id } = await params;
  try {
    const study = await getStudy(id);
    return NextResponse.json({ source: "live", study });
  } catch (e) {
    const snapshot = await readSnapshot();
    for (const list of Object.values(snapshot.conditions || {})) {
      const found = list.find((s) => s.nctId === id);
      if (found) return NextResponse.json({ source: "snapshot", study: found });
    }
    return NextResponse.json({ error: "Studio non trovato o registro non raggiungibile." }, { status: 404 });
  }
}
