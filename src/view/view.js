/**
 * ==========================================
 * VIEW (Visualização)
 * Responsável exclusivamente por GERAR HTML e manipular o DOM.
 * Não guarda dados e não toma decisões de rota.
 * ==========================================
 */
export default class BlogView {
  constructor() {
    // Seleciona o elemento raiz onde tudo será desenhado
    this.appRoot = document.getElementById("app-root");
  }

  // Limpa a tela atual e renderiza o novo conteúdo
  render(htmlString) {
    this.appRoot.innerHTML = htmlString;
    // Rola para o topo sempre que renderizar uma nova tela
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  renderHome(posts) {
    let html = `
              <div class="mb-12">
                  <h1 class="text-4xl font-extrabold text-slate-900 mb-3">Blog de Desenvolvimento</h1>
                  <p class="text-xl text-slate-600">Padrões de projeto, código limpo e tecnologias.</p>
              </div>
              <div class="grid gap-8 md:grid-cols-2">
          `;

    posts.forEach((post) => {
      html += `
                  <article class="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 border border-slate-100 flex flex-col h-full overflow-hidden">
                      <div class="p-8 flex flex-col flex-grow">
                          <div class="flex items-center text-sm mb-4">
                              <span class="text-indigo-600 font-bold bg-indigo-50 px-3 py-1 rounded-full">${post.category}</span>
                              <span class="text-slate-400 mx-2">•</span>
                              <time class="text-slate-500">${post.date}</time>
                          </div>
                          <h2 class="text-2xl font-bold text-slate-900 mb-3 leading-tight">
                              <a href="#post-${post.id}" class="hover:text-indigo-600 transition-colors">${post.title}</a>
                          </h2>
                          <p class="text-slate-600 mb-6 flex-grow leading-relaxed">${post.excerpt}</p>
                          <div class="mt-auto pt-4 border-t border-slate-100">
                              <a href="#post-${post.id}" class="inline-flex items-center text-indigo-600 font-semibold hover:text-indigo-800 transition-colors group">
                                  Ler artigo completo
                                  <svg class="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                              </a>
                          </div>
                      </div>
                  </article>
              `;
    });

    html += `</div>`;
    this.render(html);
  }

  renderPost(post) {
    const html = `
              <article class="max-w-3xl mx-auto bg-white p-8 sm:p-12 rounded-3xl shadow-sm border border-slate-100">
                  <a href="#home" class="inline-flex items-center text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors mb-10 group">
                      <svg class="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                      Voltar para listagem
                  </a>
                  
                  <header class="mb-12 text-center sm:text-left">
                      <div class="flex items-center justify-center sm:justify-start text-sm font-medium text-slate-500 mb-4">
                          <span class="text-indigo-600 uppercase tracking-widest">${post.category}</span>
                          <span class="mx-3 text-slate-300">|</span>
                          <time>${post.date}</time>
                      </div>
                      <h1 class="text-4xl sm:text-5xl font-extrabold text-slate-900 leading-tight mb-6">${post.title}</h1>
                  </header>
                  
                  <div class="article-content text-lg">
                      ${post.content}
                  </div>
              </article>
          `;
    this.render(html);
  }

  renderAbout() {
    const html = `
              <div class="max-w-2xl mx-auto text-center py-16 bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
                  <div class="w-24 h-24 bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-full flex items-center justify-center mx-auto mb-8 text-3xl font-bold shadow-lg">
                      JS
                  </div>
                  <h1 class="text-4xl font-extrabold text-slate-900 mb-6">Sobre o Autor</h1>
                  <p class="text-xl text-slate-600 leading-relaxed mb-8">
                      Desenvolvedor focado em criar arquiteturas limpas e interfaces agradáveis. Este blog é um experimento de como criar um sistema reativo robusto usando apenas Javascript Vanilla.
                  </p>
                  <a href="#home" class="inline-block bg-indigo-600 text-white font-semibold px-8 py-3 rounded-full hover:bg-indigo-700 transition-colors shadow-md hover:shadow-lg">
                      Ler Meus Artigos
                  </a>
              </div>
          `;
    this.render(html);
  }

  renderError() {
    const html = `
              <div class="text-center py-24">
                  <p class="text-indigo-600 font-bold text-xl mb-2">Erro 404</p>
                  <h1 class="text-5xl font-extrabold text-slate-900 mb-6">Página não encontrada</h1>
                  <p class="text-lg text-slate-600 mb-10">Parece que o artigo que você tentou acessar não existe ou foi movido.</p>
                  <a href="#home" class="bg-slate-900 text-white px-8 py-3 rounded-full font-medium hover:bg-slate-800 transition-colors">Voltar para o Início</a>
              </div>
          `;
    this.render(html);
  }
}
