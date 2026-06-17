/**
 * ==========================================
 * MODEL (Modelo)
 * Responsável exclusivamente pelos DADOS e lógica de negócios.
 * Não sabe nada sobre HTML ou Interface.
 * ==========================================
 */
export default class BlogModel {
  constructor() {
    // Banco de dados simulado
    this.posts = [
      {
        id: "office-2016",
        title: "Pacote Office 2016",
        date: "16 de Junho de 2026",
        category: "Ferramentas",
        excerpt:
          "Pacote Office 2016 completo com ativador e alternativas a ele.",
        content: `
                    <p>O <strong>Pacote Office</strong> é um programa pago da Microsoft, comprar a assinatura dele é a forma mais segura de obte-lo.</p>

                    <h2>Piratear/Crackear</h2>
                    <p>A forma <em>alternativa</em> de obte-lo é <em>crackear/piratear</em>, mas cuidado com a origem de onde você encontra os ativadores pois pode vir acompanhado de virús.</p>
                    <h2>Virús</h2>
                    <p>Por padrão o Windows (todas a versões) reconhecem os instaladores como virús e por conta disso é necessário desativar o(s) ativirus da sua máquina, o que colabora com o risco de seu computador ser infectado.</p>

                    <h2>Alternativas ao Pacote Office da Microsoft</h2>
                    <p>Existe alguns projetos que disponibilizam ferramentas semelhantes ao Microsoft Office de forma gratuita, fortemente recomendado para pessoas que não querem correr o risco de instalar um virús no computador por baixar um arquivo de origem duvida e também não querem comprar nada, as que eu recomendo são:</p>
                    <ul>
                      <li><strong><a href="https://pt-br.libreoffice.org/">Libre Office:</a></strong> Um conjunto de ferramentas 100% gratuita e de codigo aberto, apresenta varios programas que são alternativos ao pacote da Microsoft como por exemplo o Writer que é a alternativa ao Word, o Draw que é alternativa ao PowerPoint e assim por diante. Entretanto seu design já é considerado mais antigo e não possui uma compatibilidade com os arquivo proprietários da Microsoft, por exemplo: desconfigurar a formatação de documento word.</li>
                      <li><strong><a href="https://www.onlyoffice.com/pt">Only Office:</a></strong> Um conjunto de ferramentas com um visual mais moderno e com compatibilidade nativa com os arquivos proprietário da Microsoft podendo abrir documentos Word mantendo a formatação original. Ele apresenta um versão paga com muitos recursos incluindo IA, mas a versão gratuita já apresenta o <em>Word</em>, <em>Excel</em>, <em>PowerPoint</em> e um Editor de PDF que já é o suficiente para a maioria das pessoas.</li>
                    </ul>

                    <h2>Download do Office 2016 + Ativadador</h2>
                    
                    <a href="https://drive.google.com/file/d/12vrWLAsIqk3TpE1BH0u22qvJ84kcafNo/view?usp=sharing"  
                      class="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800 transition-colors duration-200">
                      
                      <!-- Ícone de Download SVG (Opcional, mas melhora o visual) -->
                      <svg class="h-4 w-4 text-white" aria-hidden="true" xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
                      </svg>

                      Baixar Arquivo
                    </a>
                `,
      },
      {
        id: "js-classes",
        title: "Por que usar Classes no JavaScript?",
        date: "12 de Junho de 2026",
        category: "JavaScript",
        excerpt:
          "Um guia rápido sobre Orientação a Objetos no JavaScript moderno e suas vantagens.",
        content: `
                    <p>Desde o ES6, o JavaScript introduziu a sintaxe de <code>class</code>. Embora por baixo dos panos ainda use protótipos, a sintaxe de classes torna o código muito mais legível, especialmente para quem vem de linguagens como Java ou C#.</p>
                    <ul>
                        <li><strong>Encapsulamento:</strong> Agrupar dados e métodos juntos.</li>
                        <li><strong>Herança:</strong> Criar classes baseadas em outras.</li>
                        <li><strong>Organização:</strong> Facilita a aplicação de padrões como o MVC.</li>
                    </ul>
                `,
      },
    ];
  }

  // Métodos que o Controller pode chamar para buscar dados
  getPosts() {
    return this.posts;
  }

  getPostById(id) {
    return this.posts.find((post) => post.id === id);
  }
}
