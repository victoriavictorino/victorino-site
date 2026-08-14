import { NextResponse } from "next/server";

export const runtime = "nodejs";

type Lead = {
  nome?: string;
  empresa?: string;
  email?: string;
  telefone?: string;
  mensagem?: string;
  website?: string; // honeypot
};

export async function POST(req: Request) {
  let lead: Lead;
  try {
    lead = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  // honeypot preenchido = bot; responde ok e descarta
  if (lead.website) return NextResponse.json({ ok: true });

  if (!lead.nome || !lead.email || !lead.mensagem) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !supabaseKey) {
    // infra ainda não configurada (fase pré-deploy)
    return NextResponse.json({ ok: false }, { status: 503 });
  }

  const insert = await fetch(`${supabaseUrl}/rest/v1/leads`, {
    method: "POST",
    headers: {
      apikey: supabaseKey,
      Authorization: `Bearer ${supabaseKey}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify({
      nome: lead.nome.slice(0, 120),
      empresa: (lead.empresa ?? "").slice(0, 120),
      email: lead.email.slice(0, 160),
      telefone: (lead.telefone ?? "").slice(0, 40),
      mensagem: lead.mensagem.slice(0, 4000),
    }),
  });

  if (!insert.ok) {
    return NextResponse.json({ ok: false }, { status: 502 });
  }

  // notificação por e-mail (transacional) — melhor esforço, não bloqueia o lead
  const resendKey = process.env.RESEND_API_KEY;
  const notifyTo = process.env.LEAD_NOTIFY_TO;
  if (resendKey && notifyTo) {
    try {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Site <site@victorino.adv.br>",
          to: [notifyTo],
          subject: `Novo contato pelo site: ${lead.nome}`,
          text: [
            `Nome: ${lead.nome}`,
            `Empresa: ${lead.empresa ?? "-"}`,
            `E-mail: ${lead.email}`,
            `Telefone: ${lead.telefone ?? "-"}`,
            "",
            lead.mensagem,
          ].join("\n"),
        }),
      });
    } catch {
      // silencioso: o lead já está salvo no Supabase
    }
  }

  return NextResponse.json({ ok: true });
}
