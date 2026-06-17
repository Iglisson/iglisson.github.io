/**
 * ==========================================
 * CONTROLLER (Controlador)
 * O cérebro da operação. Conecta o Model e a View.
 * Escuta as rotas da URL e dita o fluxo do programa.
 * ==========================================
 */
export default class BlogController {
  // O Controller recebe o Model e a View no momento em que é criado
  constructor(model, view) {
    this.model = model;
    this.view = view;

    // Configura os escutadores de eventos de Rota
    this.initRouter();
  }

  initRouter() {
    // Escuta mudanças de hash na URL
    window.addEventListener("hashchange", () => this.handleRoute());
    // Roda a rota na primeira vez que a página carrega
    window.addEventListener("DOMContentLoaded", () => this.handleRoute());
  }

  handleRoute() {
    // Limpa o hash (ex: "#post-1" vira "post-1")
    const hash = window.location.hash.replace("#", "");

    // Rota Home (Padrão)
    if (!hash || hash === "home") {
      const posts = this.model.getPosts(); // Pega dados
      this.view.renderHome(posts); // Manda desenhar
    }
    // Rota Sobre
    else if (hash === "sobre") {
      this.view.renderAbout(); // Manda desenhar
    }
    // Rota de Post Específico
    else if (hash.startsWith("post-")) {
      const postId = hash.replace("post-", "");
      const post = this.model.getPostById(postId); // Pega dado específico

      if (post) {
        this.view.renderPost(post); // Se achou, desenha post
      } else {
        this.view.renderError(); // Se não achou, desenha 404
      }
    }
    // Rota não identificada (404)
    else {
      this.view.renderError();
    }
  }
}
