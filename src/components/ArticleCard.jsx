import { Link } from "react-router";

function ArticleCard({ article, estFavori, onBasculer }) {
  return (
    <article className="article-card">
      <h3>
        <Link to={`/articles/${article.id}`}>{article.title}</Link>
      </h3>
      <p>{article.body.slice(0, 80)}...</p>
      <button type="button" onClick={onBasculer}>
        {estFavori ? "Retirer des favoris" : " Ajouter aux favoris"}
      </button>
    </article>
  );
}

export default ArticleCard;