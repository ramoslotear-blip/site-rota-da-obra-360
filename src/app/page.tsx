const whatsapp = "https://wa.me/5531982369447?text=Ol%C3%A1%21%20Tenho%20interesse%20no%20Diagn%C3%B3stico%20360%C2%B0%20da%20ROTA%20DA%20OBRA.";

const pilares = [
  {
    numero: "01",
    titulo: "Diagnóstico e Precificação",
    descricao: "Identifique falhas na gestão, compreenda seus custos e desenvolva orçamentos com critérios, segurança e margem."
  },
  {
    numero: "02",
    titulo: "Planejamento",
    descricao: "Organize escopo, prazos, recursos, equipes e compras para antecipar problemas e reduzir improvisos."
  },
  {
    numero: "03",
    titulo: "Gestão e Controle",
    descricao: "Acompanhe custos, produtividade, fluxo financeiro e execução para decidir com base em informações."
  },
  {
    numero: "04",
    titulo: "Entrega e Lucratividade",
    descricao: "Conclua suas obras com controle, qualidade e clareza sobre o resultado financeiro de cada projeto."
  }
];

export default function Home() {
  return (
    <main>
      <header className="header">
        <a className="logo" href="#inicio" aria-label="ROTA DA OBRA 360 graus">
          <span className="logo-mark">R<span>360°</span></span>
          <span className="logo-name">ROTA DA OBRA<small>GESTÃO E INTELIGÊNCIA</small></span>
        </a>
        <nav>
          <a href="#metodo">O método</a>
          <a href="#diagnostico">Diagnóstico 360°</a>
          <a href="#sobre">Sobre</a>
          <a className="nav-button" href={whatsapp} target="_blank" rel="noopener noreferrer">Quero avançar ↗</a>
        </nav>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-content">
          <span className="eyebrow"><i /> GESTÃO ESTRATÉGICA NA CONSTRUÇÃO CIVIL</span>
          <h1>Sua experiência constrói obras. <em>Sua gestão constrói resultados.</em></h1>
          <p className="hero-description">
            Você já sabe construir. Agora precisa administrar sua obra como negócio.
            Desenvolva uma gestão organizada, tome decisões com mais segurança e
            construa operações sustentáveis e rentáveis.
          </p>
          <div className="hero-actions">
            <a className="button-primary" href="/diagnostico">QUERO MEU DIAGNÓSTICO 360° <span>→</span></a>
            <a className="button-secondary" href="#metodo">Conheça o método ↓</a>
          </div>
          <div className="hero-note">
            <span>360°</span>
            <p>Uma visão integrada da empresa, da operação e de quem está à frente do negócio.</p>
          </div>
        </div>
        <div className="hero-visual">
          <div className="visual-grid"></div>
          <div className="visual-card">
            <span className="visual-label">GESTÃO DE OBRAS</span>
            <div className="visual-number">360°</div>
            <div className="visual-line"></div>
            <p>DA EXECUÇÃO À LUCRATIVIDADE</p>
            <div className="visual-bottom">
              <span>PLANEJAR</span><span>CONTROLAR</span><span>EVOLUIR</span>
            </div>
          </div>
          <div className="floating-tag">OBRA ORGANIZADA<br/><strong>NEGÓCIO RENTÁVEL</strong></div>
        </div>
      </section>

      <section className="problem section">
        <div className="section-heading">
          <span className="eyebrow">O CENÁRIO ATUAL</span>
          <h2>Uma obra movimentada <em>não significa uma obra lucrativa.</em></h2>
          <p>Muitos profissionais dominam a execução, mas enfrentam dificuldades para administrar o negócio que existe por trás de cada obra.</p>
        </div>
        <div className="problem-grid">
          <article><span>01</span><h3>Preço sem segurança</h3><p>Orçamentos que deixam custos, riscos, impostos ou margem de lucro fora da conta.</p></article>
          <article><span>02</span><h3>Falta de planejamento</h3><p>Compras, equipes e prazos conduzidos sem uma visão integrada da execução.</p></article>
          <article><span>03</span><h3>Dinheiro sem controle</h3><p>Movimentação financeira intensa, mas pouca clareza sobre custos, caixa e lucro real.</p></article>
          <article><span>04</span><h3>Empreendedor sobrecarregado</h3><p>Decisões concentradas em uma pessoa, pressão constante e dificuldade para se organizar.</p></article>
        </div>
      </section>

      <section className="diagnostic-band" id="diagnostico">
        <div>
          <span className="eyebrow">DIAGNÓSTICO 360°</span>
          <h2>Uma obra pode revelar problemas. Mas a origem deles pode estar <em>na gestão do negócio.</em></h2>
          <p>Antes de propor soluções, precisamos compreender o cenário completo. Uma empresa não depende apenas da execução: seus resultados também são influenciados pela organização, pelos processos e pelas condições de quem toma as decisões.</p>

          <div className="diagnostic-areas">
            <article>
              <strong>01 · EMPRESA</strong>
              <span>Organização administrativa, objetivos, finanças, estrutura de custos, capacidade de gestão e rentabilidade do negócio.</span>
            </article>
            <article>
              <strong>02 · OPERAÇÃO</strong>
              <span>Orçamentos, precificação, contratos, planejamento, compras, equipes, prazos, produtividade e controle dos resultados das obras.</span>
            </article>
            <article>
              <strong>03 · EMPREENDEDOR</strong>
              <span>Sobrecarga, pressão, organização pessoal, clareza nas decisões, concentração de responsabilidades e bem-estar emocional.</span>
            </article>
          </div>

          <div className="diagnostic-insight">
            <strong>POR QUE AVALIAR AS TRÊS DIMENSÕES?</strong>
            <p>Uma gestão pode parecer organizada no papel, mas um empreendedor constantemente sobrecarregado pode ter dificuldades para decidir, planejar e acompanhar o negócio. Da mesma forma, alguém preparado pode encontrar limites em uma empresa sem processos, controles ou rentabilidade.</p>
            <p>Por isso, o Diagnóstico 360° busca identificar onde estão os pontos fortes, as fragilidades e as prioridades de evolução.</p>
          </div>

          <p className="diagnostic-note">A avaliação do empreendedor tem caráter orientativo. Não realiza diagnóstico psicológico ou médico e não substitui avaliação ou acompanhamento de profissional de saúde.</p>
        </div>
        <a href="/diagnostico">QUERO ENTENDER MEU CENÁRIO <span>→</span></a>
      </section>

      <section className="method section" id="metodo">
        <div className="section-heading">
          <span className="eyebrow">NOSSA METODOLOGIA</span>
          <h2>Direção para começar. <em>Organização para executar. Controle para acompanhar.</em></h2>
          <p>Uma jornada estruturada para desenvolver a gestão do seu negócio na construção civil.</p>
        </div>
        <div className="pillar-grid">
          {pilares.map((pilar) => (
            <article className="pillar" key={pilar.numero}>
              <span className="pillar-number">{pilar.numero}</span>
              <div className="pillar-line"></div>
              <h3>{pilar.titulo}</h3>
              <p>{pilar.descricao}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="audience section">
        <div className="audience-content">
          <span className="eyebrow">PARA QUEM É</span>
          <h2>Para quem já executa obras e quer <em>evoluir na gestão.</em></h2>
          <p>Engenheiros civis, empreiteiros e proprietários de pequenas construtoras que desejam sair do improviso e conduzir suas operações com mais método, clareza e controle.</p>
        </div>
        <div className="audience-list">
          <p><span>✓</span> Já executa obras e quer profissionalizar a gestão.</p>
          <p><span>✓</span> Precisa melhorar orçamentos e precificação.</p>
          <p><span>✓</span> Quer controlar custos, prazos e resultados.</p>
          <p><span>✓</span> Sente que centraliza decisões demais.</p>
          <p><span>✓</span> Busca mais organização e menos improviso.</p>
        </div>
      </section>

      <section className="about section" id="sobre">
        <div className="about-mark">R<span>360°</span></div>
        <div>
          <span className="eyebrow">ENGENHEIRO CIVIL · SIDNEI OLIVEIRA</span>
          <h2>Vivência prática na construção. <em>Visão de gestão de negócio.</em></h2>
          <p>Minha trajetória na construção civil começou na prática, com a mão na massa e a vivência direta de diferentes etapas e atividades da obra. Essa experiência, somada à minha formação em Engenharia Civil, PNL e Gestão Executiva, fundamenta uma abordagem que integra conhecimento técnico, comportamento, planejamento, controle e resultados.</p>
          <p>Meu propósito é ajudar engenheiros, empreiteiros e empresários da construção civil a enxergar a obra além do canteiro: como um negócio que exige planejamento, organização, gestão eficiente e acompanhamento financeiro.</p>
          <p>Acredito que construir bem é fundamental. Mas transformar essa capacidade em uma operação organizada, sustentável e lucrativa é o que permite crescer com segurança e consistência.</p>
        </div>
      </section>

      <section className="contact" id="contato">
        <span className="eyebrow">SEU PRÓXIMO PASSO</span>
        <h2>Sua obra precisa de mais do que experiência. <em>Precisa de direção.</em></h2>
        <p>Solicite uma conversa estratégica e descubra como o Diagnóstico 360° pode ajudar você a identificar os pontos que precisam evoluir na gestão do seu negócio.</p>

        <div className="contact-points">
          <div>
            <strong>EMPRESA</strong>
            <span>Estrutura, organização e saúde financeira.</span>
          </div>
          <div>
            <strong>OPERAÇÃO</strong>
            <span>Orçamentos, planejamento, execução e controle.</span>
          </div>
          <div>
            <strong>EMPREENDEDOR</strong>
            <span>Sobrecarga, clareza nas decisões e bem-estar.</span>
          </div>
        </div>

        <p className="contact-outcome">Ao final, você terá uma visão mais clara dos principais pontos que precisam evoluir e das prioridades para avançar.</p>
        <p className="contact-close">Não se trata de trabalhar mais. Trata-se de conduzir melhor o seu negócio.</p>

        <a className="button-primary" href="/diagnostico">QUERO SOLICITAR MEU DIAGNÓSTICO 360° <span>→</span></a>
        <small>Atendimento individual e orientação estratégica · (31) 98236-9447</small>
      </section>

      <footer className="footer">
        <a className="logo" href="#inicio">
          <span className="logo-mark">R<span>360°</span></span>
          <span className="logo-name">ROTA DA OBRA<small>GESTÃO E INTELIGÊNCIA</small></span>
        </a>
        <p>© 2026 ROTA DA OBRA 360° · Gestão estratégica na construção civil.</p>
        <a className="footer-instagram" href="https://www.instagram.com/obravertice360/" target="_blank" rel="noopener noreferrer">Instagram: @obravertice360 ↗</a>
      </footer>
    </main>
  );
}
