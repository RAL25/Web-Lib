import axios from "axios";

// 1. Cria a instância base do Axios
export const api = axios.create({
  baseURL: "http://localhost:3001/api/lib",
});

// 2. Configura o Interceptor de Requisição (Request Interceptor)
api.interceptors.request.use(
  (config) => {
    // Busca o token salvo no navegador
    const token = localStorage.getItem("token");

    // Se o token existir, adiciona o cabeçalho de Autorização
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Retorna a configuração modificada para a requisição seguir
    return config;
  },
  (error) => {
    // Repassa o erro caso algo dê errado antes mesmo de enviar
    return Promise.reject(error);
  },
);

// Interceptor de Resposta (Response Interceptor)
api.interceptors.response.use(
  (response) => {
    return response;
  },

  (error) => {
    const status = error.response?.status;

    // Identifica se o erro ocorreu durante o login
    const isLoginRequest = error.config?.url === "/login";

    // Redireciona somente se o erro 401 não veio do login
    if (status === 401 && !isLoginRequest) {
      console.warn("Sessão expirada. Redirecionando para o login...");

      localStorage.removeItem("token");
      localStorage.removeItem("role");
      localStorage.removeItem("usuario");

      window.location.href = "/login";
    }

    return Promise.reject(error);
  },
);
