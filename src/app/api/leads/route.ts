
export async function POST(request: Request) {
  const url = process.env.GOOGLE_APPS_SCRIPT_URL;

  if (!url) {
    return Response.json(
      { ok: false, mensagem: "Integração de cadastro ainda não configurada." },
      { status: 500 }
    );
  }

  try {
    const dados = await request.json();

    const nome = typeof dados.nome === "string" ? dados.nome.trim() : "";
    const whatsapp = typeof dados.whatsapp === "string" ? dados.whatsapp.trim() : "";
    const telefoneNumeros = whatsapp.replace(/\D/g, "");

    if (
      nome.length < 2 ||
      nome.length > 120 ||
      telefoneNumeros.length < 10 ||
      telefoneNumeros.length > 15 ||
      dados.consentimento !== true
    ) {
      return Response.json(
        { ok: false, mensagem: "Confira seu nome, WhatsApp e autorização." },
        { status: 400 }
      );
    }

    const respostasEntrada =
      dados.respostas &&
      typeof dados.respostas === "object" &&
      !Array.isArray(dados.respostas)
        ? dados.respostas as Record<string, unknown>
        : {};

    const respostasSeguras = Object.fromEntries(
      Object.entries(respostasEntrada).filter(
        ([indice, valor]) =>
          /^(0|1|2|3|4|6|7|8|9|10|11)$/.test(indice) &&
          Number.isInteger(valor) &&
          Number(valor) >= 0 &&
          Number(valor) <= 10
      )
    );

    const payload = {
      nome,
      whatsapp,
      consentimento: true,
      area: String(dados.area || "").slice(0, 150),
      interesse: String(dados.interesse || "").slice(0, 200),
      pontos: Math.min(21, Math.max(0, Number(dados.pontos) || 0)),
      nivel: Math.min(4, Math.max(1, Number(dados.nivel) || 1)),
      classificacao: String(dados.classificacao || "").slice(0, 120),
      respostas: respostasSeguras,
    };

    const resposta = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      cache: "no-store",
      redirect: "follow",
    });

    const texto = await resposta.text();

    let resultado: { ok?: boolean; mensagem?: string };

    try {
      resultado = JSON.parse(texto);
    } catch {
      throw new Error("O serviço de cadastro não retornou uma resposta válida.");
    }

    if (!resposta.ok || resultado.ok !== true) {
      return Response.json(
        {
          ok: false,
          mensagem: resultado.mensagem || "Não foi possível registrar seus dados.",
        },
        { status: 502 }
      );
    }

    return Response.json({ ok: true, mensagem: "Lead registrado." });
  } catch (erro) {
    return Response.json(
      {
        ok: false,
        mensagem:
          erro instanceof Error
            ? erro.message
            : "Falha ao comunicar com o serviço de cadastro.",
      },
      { status: 502 }
    );
  }
}
