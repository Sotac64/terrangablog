import { useEffect, useState } from "react";
import { useOutletContext } from "react-router";
import EtatRequete from "../components/EtatRequete";
import BarreRecherche from "../components/BarreRecherche";
import ListeArticles from "../components/ListeArticles";
import { API_URL } from "../constants";

export default function Articles(){
  const {favoris, basculerFavori} = useOutletContext();
  const [articles, setArticles] = useState([]);
  const[chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState("");
  const[recherche, setRecherche] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${API_URL}/posts?_limit=12`, {signal: controller.signal})
    .then((res) => {
      if (!res.ok) throw new Error("Impossible de charger les articles.");
      return res.json();
    })
    .then((data) => setArticles(data))
    .catch ((err) => {
      if(err.name !== "AbortError") setChargement(false);
    })
    .finally(() => {
        if (!controller.signal.aborted) setChargement(false);
      });

    return () => controller.abort();
  }, []);

  const articlesFiltres = articles.filter((a) =>
    a.title.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <section>
      <h1>Articles</h1>
      <BarreRecherche valeur={recherche} onChange={setRecherche} />
      <EtatRequete chargement={chargement} erreur={erreur}>
        <ListeArticles
          articles={articlesFiltres}
          favoris={favoris}
          onBasculer={basculerFavori}
        />
      </EtatRequete>
    </section>
  );
}