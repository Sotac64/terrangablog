import { useOutletContext } from "react-router";
import ArticleCard from "../components/ArticleCard";
import { articlesTest } from "../donnees-test";

function Accueil() {
  const { favoris, basculerFavori } = useOutletContext();

  return (
    <section>
      <h1> Derniers articles </h1>
      <p>{favoris.length} article(s) favori</p>
      <ArticleCard
        article={articlesTest[0]}
        estFavori={favoris.some((f) => f.id === articlesTest[0].id)}
        onBasculer={() => basculerFavori(articlesTest[0])}
      />
      <ArticleCard
        article={articlesTest[1]}
        estFavori={favoris.some((f) => f.id === articlesTest[1].id)}
        onBasculer={() => basculerFavori(articlesTest[1])}
      />
      <ArticleCard
        article={articlesTest[2]}
        estFavori={favoris.some((f) => f.id === articlesTest[2].id)}
        onBasculer={() => basculerFavori(articlesTest[2])}
      />
    </section>
  );
}
export default Accueil;