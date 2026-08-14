# victorino-site

Site institucional de **Victoria Victorino — Advocacia** (fase 1; vira "Victorino Advogados" na fase 2, pós-SLU).

## Stack
Next.js (App Router) · deploy Vercel · leads em Supabase via REST · notificação via Resend (transacional).

## Rodar localmente
```bash
npm install
npm run dev
```

## Deploy (Vercel)
1. Importar este repo na Vercel (conta da firma)
2. Configurar env vars (ver `.env.example`) — o form funciona sem elas, mas retorna 503 até o Supabase existir
3. Domínio: `victorino.adv.br` (DNS no Registro.br → CNAME/A da Vercel)

## Supabase — tabela de leads
```sql
create table leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  nome text not null,
  empresa text,
  email text not null,
  telefone text,
  mensagem text not null
);
alter table leads enable row level security;
-- sem policies públicas: só a service role (usada pela API) escreve/lê
```

## Compliance (não remover)
- Rodapé com OAB e aviso Provimento 205/2021
- Proibido no conteúdo: promessa de resultado, valores/tabelas, depoimentos de clientes, título de "especialista"
