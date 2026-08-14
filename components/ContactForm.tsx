"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "ok" | "err";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    setStatus("sending");
    try {
      const res = await fetch("/api/contato", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("ok");
      form.reset();
    } catch {
      setStatus("err");
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="field">
          <label htmlFor="nome">Nome*</label>
          <input id="nome" name="nome" required maxLength={120} />
        </div>
        <div className="field">
          <label htmlFor="empresa">Empresa</label>
          <input id="empresa" name="empresa" maxLength={120} />
        </div>
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="email">E-mail*</label>
          <input id="email" name="email" type="email" required maxLength={160} />
        </div>
        <div className="field">
          <label htmlFor="telefone">Telefone / WhatsApp</label>
          <input id="telefone" name="telefone" maxLength={40} />
        </div>
      </div>
      <div className="field">
        <label htmlFor="mensagem">Relate brevemente a situação*</label>
        <textarea id="mensagem" name="mensagem" rows={6} required maxLength={4000} />
      </div>

      {/* honeypot anti-spam — humanos não veem este campo */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        style={{ position: "absolute", left: "-9999px" }}
        aria-hidden="true"
      />

      <p className="form-note">
        Os dados enviados são utilizados exclusivamente para retorno do seu
        contato, nos termos da LGPD (Lei nº 13.709/2018).
      </p>

      {status === "ok" && (
        <p className="form-status ok">
          Mensagem recebida. Retornaremos em breve.
        </p>
      )}
      {status === "err" && (
        <p className="form-status err">
          Não foi possível enviar agora. Escreva para contato@victorino.adv.br.
        </p>
      )}

      <div>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={status === "sending"}
        >
          {status === "sending" ? "Enviando..." : "Enviar mensagem"}
        </button>
      </div>
    </form>
  );
}
