import BlogModel from "../model/model.js";
import BlogView from "../view/view.js";
import BlogController from "../controller/controller.js";

/**
 * ==========================================
 * INICIALIZAÇÃO DA APLICAÇÃO
 * Instanciamos as classes e damos a partida
 * ==========================================
 */
const model = new BlogModel();
const view = new BlogView();
// O Controller recebe o Model e a View, iniciando o sistema
const app = new BlogController(model, view);
