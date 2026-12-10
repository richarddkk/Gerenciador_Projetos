import { useCallback, useState } from "react";
import { Route, Routes } from "react-router-dom";

import Layout from "./components/Layout";
import Home from "./pages/Home";
import Cadastro from "./pages/Cadastro";
import Sobre from "./pages/Sobre";
import NotFound from "./pages/NotFound";
import projetosService from "./services/projetosService";

export default function Rotas() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  const carregarProjetos = useCallback(async (consulta, signal) => {
    setLoading(true);
    setLoadError("");

    try {
      const dados = await consulta;
      if (!signal.aborted) setProjects(dados);
    } catch (error) {
      if (signal.aborted) return;

      console.error("Erro ao carregar projetos:", error);
      setProjects([]);
      setLoadError(
        "Não foi possível carregar os projetos. Verifique se o json-server está ligado na porta 3001 com o comando npm run api.",
      );
    } finally {
      if (!signal.aborted) setLoading(false);
    }
  }, []);

  function reloadProjects() {
    setReloadKey((current) => current + 1);
  }

  return (
    <Routes>
      <Route
        element={
          <Layout
            projects={projects}
            setProjects={setProjects}
            carregarProjetos={carregarProjetos}
            loading={loading}
            loadError={loadError}
            reloadKey={reloadKey}
            reloadProjects={reloadProjects}
          />
        }
      >
        <Route index element={<Home servico={projetosService} />} />
        <Route path="cadastro" element={<Cadastro servico={projetosService} />} />
        <Route path="sobre" element={<Sobre />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
