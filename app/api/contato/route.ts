import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

const DESTINO = 'lukaodogame@gmail.com';
const ASSUNTO = 'Mensagem do Portfolio';
const SITE = 'https://gabriel-suenaga.vercel.app';

function escaparHtml(valor: string): string {
  return valor
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function montarHtml(nome: string, email: string, mensagem: string, dataHora: string): string {
  const nomeSeguro = escaparHtml(nome);
  const emailSeguro = escaparHtml(email);
  const mensagemSegura = escaparHtml(mensagem).replace(/\n/g, '<br />');
  const dataSegura = escaparHtml(dataHora);

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /><title>${ASSUNTO}</title></head>
<body style="margin:0;padding:0;background-color:#f1f2f6;font-family:Arial,Helvetica,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f1f2f6;padding:32px 12px;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background-color:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 10px 30px rgba(15,10,40,0.12);">
        <tr>
          <td style="background-color:#1c1747;background:linear-gradient(90deg,#141033 0%,#2b2160 55%,#4c2a85 100%);padding:26px 32px;">
            <table role="presentation" cellpadding="0" cellspacing="0"><tr>
              <td style="width:42px;height:42px;border-radius:50%;background-color:#6d4bd8;color:#ffffff;font-size:15px;font-weight:bold;text-align:center;vertical-align:middle;">GS</td>
              <td style="padding-left:14px;color:#ffffff;font-size:20px;font-weight:bold;">Gabriel Suenaga &mdash; Portf&oacute;lio</td>
            </tr></table>
          </td>
        </tr>
        <tr>
          <td align="center" style="padding:18px 32px 0 32px;">
            <span style="display:inline-block;background-color:#241b52;color:#ffffff;font-size:12px;font-weight:bold;padding:7px 16px;border-radius:999px;">&#10022; Novo Contato via Portf&oacute;lio</span>
          </td>
        </tr>
        <tr>
          <td style="padding:20px 32px 8px 32px;color:#333344;font-size:15px;line-height:1.6;">
            Voc&ecirc; recebeu uma nova mensagem atrav&eacute;s do formul&aacute;rio de contato!
          </td>
        </tr>
        <tr>
          <td style="padding:12px 32px 0 32px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e4e4ee;border-radius:12px;background-color:#fbfbfe;">
              <tr><td style="padding:16px 20px;">
                <div style="color:#8a8aa3;font-size:12px;">&#128100; Nome</div>
                <div style="color:#1c1c2e;font-size:18px;font-weight:bold;padding-top:4px;">${nomeSeguro}</div>
              </td></tr>
            </table>
          </td>
        </tr>
        <tr>
          <td style="padding:20px 32px 0 32px;">
            <div style="color:#8a8aa3;font-size:12px;">&#9993; E-mail</div>
            <div style="padding-top:4px;font-size:15px;"><a href="mailto:${emailSeguro}" style="color:#2f5fd0;text-decoration:underline;">${emailSeguro}</a></div>
          </td>
        </tr>
        <tr>
          <td style="padding:20px 32px 0 32px;">
            <div style="color:#8a8aa3;font-size:12px;">&#128172; Mensagem</div>
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:8px;border:1px solid #e4e4ee;border-left:4px solid #241b52;border-radius:10px;background-color:#fbfbfe;">
              <tr><td style="padding:16px 20px;color:#333344;font-size:15px;line-height:1.65;">&ldquo;${mensagemSegura}&rdquo;</td></tr>
            </table>
          </td>
        </tr>
        <tr>
          <td style="padding:20px 32px 0 32px;">
            <div style="color:#8a8aa3;font-size:12px;">&#128279; Origem</div>
            <div style="padding-top:4px;color:#333344;font-size:15px;">Formul&aacute;rio de contato do portf&oacute;lio (<a href="${SITE}" style="color:#2f5fd0;text-decoration:underline;">gabriel-suenaga.vercel.app</a>)</div>
          </td>
        </tr>
        <tr>
          <td style="padding:20px 32px 26px 32px;">
            <div style="color:#8a8aa3;font-size:12px;">&#128197; Data e Hora</div>
            <div style="padding-top:4px;color:#1c1c2e;font-size:15px;font-weight:bold;">${dataSegura}</div>
          </td>
        </tr>
        <tr>
          <td style="background-color:#f6f6fa;border-top:1px solid #e9e9f2;padding:18px 32px;">
            <div style="color:#8a8aa3;font-size:12px;line-height:1.6;">Enviado de forma segura atrav&eacute;s do formul&aacute;rio do portf&oacute;lio &bull; Gabriel Suenaga</div>
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:12px;"><tr>
              <td style="color:#8a8aa3;font-size:11px;"><span style="border:1px solid #dcdce8;border-radius:999px;padding:4px 10px;">Vercel &bull; Portf&oacute;lio v2</span></td>
              <td align="right" style="font-size:12px;">
                <a href="${SITE}" style="color:#2f5fd0;text-decoration:none;">[Acessar Portf&oacute;lio]</a>
                &nbsp;
                <a href="mailto:${emailSeguro}" style="color:#2f5fd0;text-decoration:none;">[Responder por E-mail]</a>
              </td>
            </tr></table>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

async function enviarViaResend(nome: string, email: string, mensagem: string, dataHora: string, chave: string) {
  const resposta = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${chave}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'Portfólio Gabriel Suenaga <onboarding@resend.dev>',
      to: [DESTINO],
      reply_to: email,
      subject: ASSUNTO,
      html: montarHtml(nome, email, mensagem, dataHora),
      text: `Você recebeu uma nova mensagem através do formulário de contato!\n\nNome: ${nome}\nE-mail: ${email}\nMensagem: ${mensagem}\nOrigem: Formulário de contato do portfólio (${SITE})\nData e Hora: ${dataHora}`,
    }),
  });
  return resposta.ok;
}

async function enviarViaFormSubmit(nome: string, email: string, mensagem: string, dataHora: string) {
  const resposta = await fetch(`https://formsubmit.co/ajax/${DESTINO}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      Referer: `${SITE}/`,
      Origin: SITE,
    },
    body: JSON.stringify({
      nome,
      email_de_contato: email,
      mensagem,
      origem: 'Formulário de contato do portfólio (gabriel-suenaga.vercel.app)',
      data_e_hora: dataHora,
      _subject: ASSUNTO,
      _replyto: email,
      _template: 'box',
      _captcha: 'false',
    }),
  });
  const dados = await resposta.json().catch(() => null);
  return resposta.ok && !(dados && dados.success === false);
}

export async function POST(request: Request) {
  let corpo: { nome?: unknown; email?: unknown; mensagem?: unknown };
  try {
    corpo = await request.json();
  } catch {
    return NextResponse.json({ success: false, error: 'Dados inválidos.' }, { status: 400 });
  }

  const nome = typeof corpo.nome === 'string' ? corpo.nome.trim() : '';
  const email = typeof corpo.email === 'string' ? corpo.email.trim() : '';
  const mensagem = typeof corpo.mensagem === 'string' ? corpo.mensagem.trim() : '';

  if (!nome || nome.length > 120 || !mensagem || mensagem.length > 4000) {
    return NextResponse.json({ success: false, error: 'Preencha nome e mensagem.' }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160) {
    return NextResponse.json({ success: false, error: 'E-mail inválido.' }, { status: 400 });
  }

  const dataHora = new Intl.DateTimeFormat('pt-BR', {
    timeZone: 'America/Sao_Paulo',
    dateStyle: 'full',
    timeStyle: 'short',
  }).format(new Date());

  const chaveResend = process.env.RESEND_API_KEY;
  let enviado = false;
  try {
    enviado = chaveResend
      ? await enviarViaResend(nome, email, mensagem, dataHora, chaveResend)
      : await enviarViaFormSubmit(nome, email, mensagem, dataHora);
  } catch {
    enviado = false;
  }

  if (!enviado) {
    return NextResponse.json({ success: false, error: 'Falha no envio.' }, { status: 502 });
  }
  return NextResponse.json({ success: true });
}
