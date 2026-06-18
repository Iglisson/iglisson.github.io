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
                    <p>O <strong>Microsoft Office</strong> é o principal pacote de programas de produtividade e escritório da Microsoft. Ele reúne ferrramentas essênciais para criação de textos, apresentações, planilhas e entre outros.</p>

                    <p>Você pode comprar ou fazer uma assinatura (mensal ou anual) oficialmente no site da Microsoft clicando <a href="https://www.microsoft.com/pt-br/microsoft-365/microsoft-office" class="underline text-blue-600 hover:text-blue-800" target="_blank">aqui</a>.</p>

                    <h2>Método Alternativo</h2>
                    
                    <blockquote class="border-l-4 border-gray-300 pl-4 italic text-gray-600 mb-6">Métodos alternativos possuem riscos (ainda que remoto) de ocasionar problemas ao seu computador, como ser infectado por vírus. Siga por sua conta e risco.</blockquote>

                    <ol class="list-decimal list-inside bg-white shadow-md rounded-lg p-6 text-gray-800 space-y-3">
                      <li class="font-semibold text-indigo-600">
                        <span class="text-gray-800">Desative <strong>todos</strong> os antivírus do seu computador.</span>
                      </li>
                      <li class="font-semibold text-indigo-600">
                        <span class="text-gray-800">Tenha instalado em seu computador um descompactador de arquivos, como <a href="https://www.win-rar.com/start.html?&L=9" class="underline text-blue-600 hover:text-blue-800" target="_blank">Winrar</a> ou <a href="https://www.7-zip.org/" class="underline text-blue-600 hover:text-blue-800" target="_blank">7-Zip</a>.</span>
                      </li>
                      <li class="font-semibold text-indigo-600">
                        <span class="text-gray-800">Baixe o Office 2016 + Ativador</span>
                        
                        <a href="https://drive.google.com/file/d/12vrWLAsIqk3TpE1BH0u22qvJ84kcafNo/view?usp=sharing"  
                          class="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800 transition-colors duration-200" target="_blank">
                          
                          <!-- Ícone de Download SVG (Opcional, mas melhora o visual) -->
                          <svg class="h-4 w-4 text-white" aria-hidden="true" xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
                          </svg>
    
                          Baixar Arquivo
                        </a>
                      </li>
                      <li class="font-semibold text-indigo-600">
                        <span class="text-gray-800">Desconecte o seu computador da internet.</span>
                      </li>
                      <li class="font-semibold text-indigo-600">
                        <span class="text-gray-800">Descompacte os arquivos em uma pasta.</span>
                      </li>
                      <li class="font-semibold text-indigo-600">
                        <span class="text-gray-800">Entre na pasta '64 bits'.</span>
                      </li>
                      <li class="font-semibold text-indigo-600">
                        <span class="text-gray-800">Clique com o botão direito em 'setup.exe' e escolha executar como administrador.</span>
                      </li>
                      <li class="font-semibold text-indigo-600">
                        <span class="text-gray-800">Aceite os termos e escolha instalar.</span>
                      </li>
                      <li class="font-semibold text-indigo-600">
                        <span class="text-gray-800">Entre a pasta 'ATIVADOR'.</span>
                      </li>
                      <li class="font-semibold text-indigo-600">
                        <span class="text-gray-800">Entre na pasta 'Re-Loader (v.14RC5)'.</span>
                      </li>
                      <li class="font-semibold text-indigo-600">
                        <span class="text-gray-800">Entre na pasta 'Ativador'.</span>
                      </li>
                      <li class="font-semibold text-indigo-600">
                        <span class="text-gray-800">Execute o programa 'Re-LoaderByR@1n.exe'.</span>
                      </li>
                      <li class="font-semibold text-indigo-600">
                        <span class="text-gray-800">Escolha a opção 'Active' abaixo do Office.</span>
                      </li>
                      <li class="font-semibold text-indigo-600">
                        <span class="text-gray-800">Espere e pronto, o Pacote Office está instalado e ativado.</span>
                      </li>
                    </ol>
                    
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
