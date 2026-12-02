function ListeCommentaires({ commentaires }){
  if (commentaires.Length === 0) return <p>Aucun commentaire.</p>;

  return (
    <ul>
      {commentaires.map((c) =>(<li Key={c.id}>
        <strong>{c.name}</strong>
        <p>{c.body}</p>
      </li>
    ))}
    </ul>
  );
}
export default ListeCommentaires;