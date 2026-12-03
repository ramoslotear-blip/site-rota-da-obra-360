"use client";

import { useState, type FormEvent } from "react";

const whatsapp = "https://wa.me/5531982369447";

const perguntas = [
  {
    titulo: "Qual é sua atuação atual na construção civil?",
    descricao: "Queremos compreender sua experiência prática e o estágio da sua atividade.",
    opcoes: [
      "Estou começando e ainda não tenho obras em andamento.",
      "Já executo serviços ou pequenas obras, mas de forma irregular.",
      "Executo obras com frequência e tenho clientes recorrentes.",
      "Tenho uma operação ativa, equipe e obras em andamento."
    ]
  },
  {
    titulo: "Como está estruturada sua atividade profissional ou empresa?",
    descricao: "Considere organização, processos, responsabilidades e estrutura.",
    opcoes: [
      "Trabalho de forma improvisada, sem estrutura definida.",
      "Tenho alguma organização, mas dependo muito de mim.",
      "Tenho processos básicos, funções e responsabilidades definidas.",
      "Tenho estrutura organizada e processos que funcionam com regularidade."
    ]
  },
  {
    titulo: "Como você controla o planejamento e a execução das obras?",
    descricao: "Pense em cronogramas, acompanhamento, produtividade e prazos.",
    opcoes: [
      "Não tenho controle organizado das etapas e dos prazos.",
      "Faço controles pontuais, geralmente quando surge algum problema.",
      "Utilizo planejamento e acompanho boa parte da execução.",
      "Tenho rotina de planejamento, acompanhamento e correção de desvios."
    ]
  },
  {
    titulo: "Como você calcula custos, preços e margem de lucro?",
    descricao: "Considere materiais, mão de obra, despesas indiretas, riscos e lucro.",
    opcoes: [
      "Defino preços principalmente pela experiência ou pelo mercado.",
      "Faço alguns levantamentos, mas não controlo todos os custos.",
      "Tenho critérios de orçamento e acompanho os resultados.",
      "Conheço meus custos, margem, fluxo financeiro e rentabilidade por obra."
    ]
  },
  {
    titulo: "Qual é o principal impacto dos problemas de gestão na sua vida e no negócio?",
    descricao: "Considere retrabalho, prejuízos, conflitos, atrasos e desgaste pessoal.",
    opcoes: [
      "Ainda não percebo impactos relevantes.",
      "Tenho dificuldades pontuais, mas consigo administrar.",
      "Os problemas afetam resultados, rotina e tranquilidade.",
      "Os problemas são recorrentes e comprometem o negócio e minha qualidade de vida."
    ]
  },
  {
    titulo: "Como você avalia atualmente seu bem-estar como empreendedor?",
    descricao: "Esta pergunta é apenas reflexiva. Não constitui avaliação ou diagnóstico psicológico ou médico.",
    opcoes: [
      "Estou bem, consigo manter equilíbrio entre trabalho e vida pessoal.",
      "Tenho momentos de pressão, mas consigo me recuperar.",
      "Sinto sobrecarga frequente, preocupação ou dificuldade para descansar.",
      "Estou muito sobrecarregado, desmotivado ou sinto que estou no limite."
    ]
  },
  {
    titulo: "Qual é a urgência de organizar e melhorar sua gestão?",
    descricao: "Considere o que pode acontecer se você continuar trabalhando da mesma maneira.",
    opcoes: [
      "Não tenho urgência; estou apenas conhecendo o assunto.",
      "Quero melhorar, mas posso esperar.",
      "Preciso organizar a gestão nos próximos meses.",
      "Preciso agir agora, pois a situação já compromete meus resultados."
    ]
  },
  {
    titulo: "Qual é seu nível de compromisso para implementar mudanças?",
    descricao: "Acompanhamento exige participação, disciplina e aplicação prática.",
    opcoes: [
      "Ainda não sei se estou disposto a mudar minha rotina.",
      "Tenho interesse, mas precisaria avaliar minha disponibilidade.",
      "Estou disposto a seguir orientações e implementar melhorias.",
      "Estou comprometido em agir, medir resultados e corrigir o que for necessário."
    ]
  },
  {
    titulo: "Como funciona sua autonomia para tomar decisões no negócio?",
    descricao: "Considere quem decide sobre gestão, investimentos e mudanças.",
    opcoes: [
      "Não tenho autonomia para tomar as decisões necessárias.",
      "Divido decisões com outras pessoas e preciso alinhar tudo.",
      "Tenho autonomia na maior parte das decisões.",
      "Sou responsável pelas decisões e posso conduzir as mudanças."
    ]
  },
  {
    titulo: "Você tem disponibilidade para investir em um acompanhamento individual?",
    descricao: "Não estamos perguntando um valor. Queremos entender sua abertura para investir em orientação especializada.",
    opcoes: [
      "Neste momento, não tenho disponibilidade para esse tipo de investimento.",
      "Tenho interesse, mas preciso organizar minhas condições.",
      "Posso avaliar um investimento se houver clareza sobre o valor e a entrega.",
      "Estou preparado para investir em acompanhamento individual se identificar que faz sentido."
    ]
  },
  {
    titulo: "Qual é sua área de atuação profissional?" ,
    descricao: "Identifique a atividade que melhor representa sua atuação atual.",
    opcoes: [
      "Empreiteiro / empresário da construção civil",
      "Engenheiro civil",
      "Arquiteto / urbanista",
      "Mestre de obras / encarregado",
      "Reformas e manutenção",
      "Projetista / consultor",
      "Incorporador / loteador",
      "Outra atividade"
    ]
  },
  {
    titulo: "Você gostaria de realizar também um diagnóstico de gestão empresarial?",
    descricao: "Além da gestão de obras, podemos avaliar a organização e a gestão do seu negócio como um todo.",
    opcoes: [
      "Sim, gostaria de um diagnóstico empresarial.",
      "Tenho interesse, mas gostaria de entender melhor.",
      "No momento, meu interesse é somente na gestão de obras."
    ]
  }
];

export default function DiagnosticoPage() {
  const [respostas, setRespostas] = useState<Record<number, number>>({});
  const [etapa, setEtapa] = useState(0);
  const [concluido, setConcluido] = useState(false);
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [consentimento, setConsentimento] = useState(false);
  const [salvandoLead, setSalvandoLead] = useState(false);
  const [statusLead, setStatusLead] = useState("");

  const total = perguntas.length;
  const respondidas = Object.keys(respostas).length;
  const pontos = [0, 1, 2, 3, 7, 8, 9].reduce((soma, indice) => soma + (respostas[indice] ?? 0), 0);
  const progresso = (respondidas / total) * 100;

  const responder = (valor: number) => {
    setRespostas((anterior) => ({ ...anterior, [etapa]: valor }));
  };

  const finalizar = () => {
    if (respondidas === total) setConcluido(true);
  };


  const registrarLead = async (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault();

    if (!consentimento) {
      setStatusLead("É necessário autorizar o registro para continuar.");
      return;
    }

    setSalvandoLead(true);
    setStatusLead("");

    try {
      const resposta = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome,
          whatsapp: telefone,
          consentimento: true,
          area: perguntas[10].opcoes[respostas[10]],
          interesse: perguntas[11].opcoes[respostas[11]],
          pontos,
          nivel,
          classificacao,
          respostas: Object.fromEntries(
            Object.entries(respostas).filter(([indice]) => indice !== "5")
          ),
        }),
      });

      const resultado = await resposta.json();

      if (!resposta.ok || resultado.ok !== true) {
        throw new Error(resultado.mensagem || "Não foi possível registrar seus dados.");
      }

      setStatusLead("Cadastro registrado com sucesso. Obrigado!");
    } catch (erro) {
      setStatusLead(
        erro instanceof Error
          ? erro.message
          : "Não foi possível registrar seus dados. Tente novamente."
      );
    } finally {
      setSalvandoLead(false);
    }
  };
  const gates = [0, 7, 8, 9].every((indice) => (respostas[indice] ?? 0) >= 2);

  let nivel = 1;
  let classificacao = "Em estruturação";
  let explicacao = "Seu momento indica que é importante organizar os fundamentos da atividade antes de avançar para um acompanhamento mais complexo.";

  if (gates && pontos >= 18) {
    nivel = 4;
    classificacao = "Alta compatibilidade com High Ticket";
    explicacao = "Você demonstra experiência, autonomia, compromisso e abertura para um acompanhamento individual. Uma conversa aprofundada pode avaliar como conduzir sua evolução.";
  } else if (gates && pontos >= 14) {
    nivel = 3;
    classificacao = "Perfil compatível com High Ticket";
    explicacao = "Você apresenta características favoráveis para um acompanhamento individual. O próximo passo é compreender suas necessidades e avaliar a compatibilidade.";
  } else if (pontos >= 8) {
    nivel = 2;
    classificacao = "Em desenvolvimento";
    explicacao = "Você já apresenta alguns elementos de organização, mas ainda existem pontos importantes a estruturar antes de definir o melhor formato de acompanhamento.";
  }

  const mensagem = encodeURIComponent(
    `Olá! Concluí o Diagnóstico Inicial da ROTA DA OBRA 360°. Minha classificação foi: ${classificacao}. Pontuação: ${pontos}/21. Área de atuação: ${perguntas[10].opcoes[respostas[10]]}. Interesse em diagnóstico empresarial: ${perguntas[11].opcoes[respostas[11]]}. Gostaria de conversar sobre meu cenário.`
  );

  return (
    <main className="quiz-page">
      <div className="quiz-container">
        <a className="quiz-back" href="/">← Voltar ao site</a>

        <div className="quiz-brand">ROTA DA OBRA <span>360°</span></div>

        {!concluido ? (
          <>
            <div className="quiz-intro">
              <span className="quiz-eyebrow">DIAGNÓSTICO INICIAL</span>
              <h1>Entenda o momento da sua gestão.</h1>
              <p>
                Responda com sinceridade. Este diagnóstico ajuda a identificar
                seu estágio atual na gestão de obras e os pontos que merecem atenção.
              </p>
            </div>

            <div className="quiz-progress-info">
              <span>Etapa {etapa + 1} de {total}</span>
              <span>{Math.round(progresso)}% concluído</span>
            </div>

            <div className="quiz-progress">
              <div style={{ width: `${progresso}%` }} />
            </div>

            <section className="quiz-card">
              <span className="quiz-number">PERGUNTA {String(etapa + 1).padStart(2, "0")}</span>
              <h2>{perguntas[etapa].titulo}</h2>
              <p className="quiz-description">{perguntas[etapa].descricao}</p>

              <div className="quiz-options">
                {perguntas[etapa].opcoes.map((opcao, indice) => (
                  <button
                    type="button"
                    key={opcao}
                    className={`quiz-option ${respostas[etapa] === indice ? "selected" : ""}`}
                    onClick={() => responder(indice)}
                  >
                    <span className="quiz-option-letter">{String.fromCharCode(65 + indice)}</span>
                    <span>{opcao}</span>
                    <span className="quiz-check">{respostas[etapa] === indice ? "✓" : ""}</span>
                  </button>
                ))}
              </div>

              <div className="quiz-navigation">
                <button
                  type="button"
                  className="quiz-previous"
                  disabled={etapa === 0}
                  onClick={() => setEtapa((atual) => atual - 1)}
                >
                  Voltar
                </button>

                {etapa < total - 1 ? (
                  <button
                    type="button"
                    className="quiz-next"
                    disabled={respostas[etapa] === undefined}
                    onClick={() => setEtapa((atual) => atual + 1)}
                  >
                    Próxima pergunta →
                  </button>
                ) : (
                  <button
                    type="button"
                    className="quiz-next"
                    disabled={respondidas !== total}
                    onClick={finalizar}
                  >
                    Ver meu resultado →
                  </button>
                )}
              </div>
            </section>

            <p className="quiz-privacy">
              Suas respostas servem como referência para compreender seu cenário.
            </p>
          </>
        ) : (
          <section className="quiz-result">
            <span className="quiz-eyebrow">SEU RESULTADO</span>
            <h1>Diagnóstico concluído.</h1>

            <div className="quiz-score">
              <strong>{pontos}</strong>
              <span>/ 21 pontos</span>
            </div>

            <div className="quiz-level">NÍVEL {nivel}</div>
            <h2>{classificacao}</h2>
            <p>{explicacao}</p>

            <div className="quiz-result-note">
              <strong>O que acontece agora?</strong>
              <p>
                A pontuação é uma referência inicial, não uma aprovação automática
                para a mentoria. A compatibilidade será avaliada em uma conversa,
                considerando sua realidade, seus objetivos e suas necessidades.
              </p>
              {respostas[5] >= 2 && (
                <p>
                  <strong>Atenção ao seu bem-estar:</strong> suas respostas indicam
                  sinais de sobrecarga ou pressão. Esse aspecto merece atenção
                  específica na conversa, independentemente da maturidade da gestão.
                  Esta triagem não constitui avaliação clínica.
                </p>
              )}
            </div>

                        <form className="quiz-lead-form" onSubmit={registrarLead}>
              <h3>Deseja receber um contato sobre seu diagnóstico?</h3>
              <p>O registro é opcional. Seus dados serão utilizados para dar continuidade a esta conversa.</p>

              <label>
                Nome
                <input
                  type="text"
                  value={nome}
                  onChange={(evento) => setNome(evento.target.value)}
                  placeholder="Seu nome"
                  autoComplete="name"
                  required
                  minLength={2}
                />
              </label>

              <label>
                WhatsApp
                <input
                  type="tel"
                  value={telefone}
                  onChange={(evento) => setTelefone(evento.target.value)}
                  placeholder="(31) 99999-9999"
                  autoComplete="tel"
                  required
                />
              </label>

              <label className="quiz-consent">
                <input
                  type="checkbox"
                  checked={consentimento}
                  onChange={(evento) => setConsentimento(evento.target.checked)}
                />
                <span>Autorizo o registro dos meus dados para contato sobre a ROTA DA OBRA 360°.</span>
              </label>

              <button
                type="submit"
                className="quiz-lead-submit"
                disabled={!consentimento || salvandoLead}
              >
                {salvandoLead ? "Registrando..." : "Autorizar e registrar meus dados"}
              </button>

              {statusLead && (
                <p className="quiz-lead-status" role="status">
                  {statusLead}
                </p>
              )}

              <p className="quiz-lead-privacy">
                Seus dados não serão registrados se você não autorizar. Você também pode seguir diretamente pelo WhatsApp.
              </p>
            </form>
<a
              className="quiz-contact"
              href={`${whatsapp}?text=${mensagem}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Conversar sobre meu resultado →
            </a>

            <button
              type="button"
              className="quiz-restart"
              onClick={() => {
                setRespostas({});
                setEtapa(0);
                setConcluido(false);
                setNome("");
                setTelefone("");
                setConsentimento(false);
                setStatusLead("");
              }}
            >
              Refazer diagnóstico
            </button>

            <a className="quiz-back" href="/">Voltar ao site</a>
          </section>
        )}

        <footer className="quiz-footer">
          ROTA DA OBRA 360° · Gestão e inteligência na construção civil
        </footer>
      </div>
    </main>
  );
}
