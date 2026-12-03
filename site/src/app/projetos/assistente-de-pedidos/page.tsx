import type { Metadata } from "next";
import Link from "next/link";
import { contact, primaryContact } from "@/content/registry";
import { T } from "@/components/T";

export const metadata: Metadata = {
  title: "Case: assistente de pedidos para o comércio local",
  description:
    "Como transformar mensagens informais de clientes em pedidos estruturados, com IA para entender e regras para validar.",
};

const example = `{
  "itens": [
    { "produto": "x-salada",
      "qtd": 1,
      "obs": "sem cebola" }
  ],
  "origem": "pedido de sexta",
  "status": "aguardando confirmação"
}`;

export default function CaseAssistente() {
  return (
    <>
      <main className="wrap" style={{ paddingBlock: "40px 96px" }}>
        <article>
          <div className="stack" style={{ maxWidth: 820, gap: 22 }}>
            <Link className="back" href="/laboratorio/">Voltar para o Laboratório</Link>
            <h1 style={{ fontSize: "clamp(36px, 4.5vw, 58px)" }}>
              Quando o cliente diz &quot;aquela de sempre&quot;, o sistema precisa saber qual é.
            </h1>
            <p className="lead" style={{ maxWidth: 680 }}>
              Um assistente conversacional que transforma mensagens informais de clientes do comércio local em pedidos
              estruturados, resolvendo ambiguidade pelo histórico de compras.
            </p>
          </div>

          <dl className="facts">
            <div><dt>Estágio</dt><dd className="stage-prototype">Protótipo funcional</dd></div>
            <div><dt>Contexto</dt><dd>TCC do MBA, USP/ESALQ</dd></div>
            <div><dt>Tecnologia</dt><dd>Python, FastAPI, Pydantic, Gemini</dd></div>
            <div><dt>Código</dt><dd><a href={`${contact.github}/roger-tcc-usp`}>roger-tcc-usp</a></dd></div>
          </dl>

          <div className="case-body">
            <div className="case-text">
              <section>
                <h2>O problema</h2>
                <p>
                  Restaurantes, mercadinhos e lojas de bairro recebem pedidos pelo WhatsApp em linguagem solta:
                  abreviações, áudio transcrito, referências a compras anteriores. Alguém da equipe precisa interpretar
                  cada mensagem e digitar o pedido. Um chatbot comum responde, mas não garante que o pedido registrado é
                  o que o cliente quis.
                </p>
              </section>
              <section>
                <h2>A abordagem</h2>
                <p>
                  A IA cuida só do que ela faz bem: entender a intenção. Todo o resto é determinístico. A resposta do
                  modelo precisa caber num schema estrito, e regras de negócio validam itens, quantidades e endereço
                  antes de qualquer pedido existir. Quando a mensagem é ambígua, o histórico do cliente desempata;
                  quando nem assim dá, o assistente pergunta.
                </p>
                <p>
                  A IA fica separada das regras do negócio. Se amanhã surgir um modelo melhor ou mais barato, a troca
                  não mexe no resto do sistema.
                </p>
              </section>
              <section>
                <h2>O que foi construído</h2>
                <p>
                  Um simulador com FastAPI e WebSocket que reproduz a conversa de ponta a ponta, e três casos de teste
                  automatizados que verificam a desambiguação pelo histórico. A integração direta com o WhatsApp fica
                  para a próxima etapa.
                </p>
              </section>
              {/* TODO(Roger): seção "O que aprendi" com 2 ou 3 aprendizados reais. Fica fora até ser escrita. */}
            </div>

            <aside className="case-aside" aria-label="Exemplo de saída estruturada">
              <p className="caption" style={{ fontSize: 15 }}>Exemplo de pedido gerado</p>
              <div className="code-card">
                <div className="code-key">entrada</div>
                <div style={{ marginBottom: 14 }}>&quot;quero o mesmo de sexta, mas sem cebola&quot;</div>
                <div className="code-key">saída validada</div>
                <pre className="code-pre">{example}</pre>
              </div>
              <p className="caption">Exemplo ilustrativo do formato.</p>
            </aside>
          </div>

          <div className="cta-box">
            <p>Quer algo assim no seu negócio?</p>
            <a className="btn btn-primary" href={primaryContact.href}><T t={primaryContact.label} /></a>
          </div>
        </article>
      </main>
    </>
  );
}
