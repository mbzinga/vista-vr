import { NextResponse } from "next/server";
import { z } from "zod";
import { adminDb } from "@/lib/firebaseAdmin";
import { FieldValue } from "firebase-admin/firestore";

const LeadSchema = z.object({
  name: z.string().min(2),
  organisation: z.string().min(2),
  role: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
  consent: z.literal(true),
  honey: z.string().optional().default(""),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = LeadSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, errors: parsed.error.flatten() },
        { status: 400 }
      );
    }
    const { honey, ...lead } = parsed.data as z.infer<typeof LeadSchema>;
    if (honey && honey.trim() !== "") {
      return NextResponse.json({ ok: true });
    }
    await adminDb.collection("leads").add({
      ...lead,
      source: "website",
      createdAt: FieldValue.serverTimestamp(),
    });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { ok: false, message: "Server error" },
      { status: 500 }
    );
  }
}


