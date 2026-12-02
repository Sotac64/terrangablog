import {useEffect, useState} from "react";
import {Link} from "react-router";
import EtatRequete from "../components/EtatRequete";
import { API_URL } from "../constants";

export default function Auteurs(){
  const [auteurs, setAuteurs] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur]= useState("");

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${API_URL}/users`, {signal: controller.signal})
    .then((res) =>{
      if(!res.ok) throw new Error("Impossible de charger les auteurs.");
    return res.json();
    })
    .then((data) => setAuteurs(data))
    .catch((err) => {
      if(err.name !== "AbortError") setErreur(err.message);

    })
    .finally(() => {
      if(!controller.signal.aborted) setChargement(false);
    });
    return() => controller.abort();
  }, []);

  return(
    <section>
      <h1>Auteurs</h1>
      <EtatRequete chargement = {chargement} erreur={erreur}>
        <ul>
          {auteurs.map((a) =>(
            <li key={a.id}>
              <Link to={`/auteurs/${a.id}`}>{a.name}</Link>
              <span>(@{a.username})</span>
            </li>
          ))}
        </ul>
      </EtatRequete>
    </section>
  );
}