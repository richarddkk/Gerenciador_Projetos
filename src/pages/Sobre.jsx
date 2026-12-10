import { Link } from "react-router-dom";
import Icon from "../components/Icon";

export default function Sobre() {
  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">
            POR TRÁS DO PRONTO
          </p>

          <h1>
            Menos ideias perdidas.
            <br />
            Mais projetos acontecendo.
          </h1>

          <p>Um gerenciador pessoal de projetos.</p>
        </div>
      </div>

      <div className="about-grid">
        <section className="panel about-copy">
          <span className="square-icon">
            <Icon name="folder" />
          </span>

          <h2>
            Um espaço para organizar o que você quer criar.
          </h2>

          <p>
            Uma maneira de reunir projetos de forma organizada:
            um portfólio que falta terminar, um aplicativo para
            testar uma ideia ou o próximo trabalho da faculdade.
          </p>

          <p>
            Você cadastra um projeto, define a estimativa de horas,
            escolhe o status e indica se ele tem prioridade alta.
            O quadro da página Início reúne os projetos por status.
          </p>

          <p>
            A API do JSON Server grava os cadastros, as prioridades
            e as exclusões no arquivo db.json. O Pronto também pode
            ser instalado pelo navegador.
          </p>

          <Link to="/cadastro" className="text-link">
            Cadastrar meu projeto
            <Icon name="arrow" size={17} />
          </Link>
        </section>

        <section className="panel stage-panel">
          <p className="eyebrow">O PROJETO</p>
          <h2>Uma etapa de cada vez</h2>

          <div className="stage-item">
            <span className="stage-number">01</span>

            <div>
              <h3>Cadastro e organização</h3>

              <p>
                React, rotas, formulário controlado e validação
                dos campos.
              </p>

              <span className="current-label">Concluída</span>
            </div>
          </div>

          <div className="stage-item">
            <span className="stage-number">02–04</span>

            <div>
              <h3>API e instalação</h3>

              <p>
                Consulta, cadastro, atualização e exclusão pela API.
                A Etapa 4 reúne essas operações em um serviço e
                permite instalar o app pelo navegador.
              </p>

              <span className="current-label">Etapa final</span>
            </div>
          </div>

          <div className="author">
            <strong>Richard Gabriel Vasconcelos Martins</strong>
            <strong>Murilo Soares Maciel</strong>

            <span>
              Análise e Desenvolvimento de Sistemas S4 · IFCE
            </span>
          </div>
        </section>
      </div>
    </>
  );
}
