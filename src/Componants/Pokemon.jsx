import { useEffect, useState } from "react";

export const Pokemon = () => {
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("")

  const API = "https://pokeapi.co/api/v2/pokemon?limit=50";

  const fetchPokemon = async () => {
    try {
      const res = await fetch(API);
      const data = await res.json();
      // console.log(data)

      const detailedPokemonData = data.results.map(async (curPokemon) => {
        const res = await fetch(curPokemon.url);
        const data = await res.json();
        return data;
      });

      const detailedResponce = await Promise.all(detailedPokemonData);
      console.log(detailedResponce);

      setPokemon(detailedResponce);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
      setError(error);
    }
  };

  useEffect(() => {
    fetchPokemon();
  }, []);

  // Search Functionlity
  const searchData = pokemon.filter((curPokemon)=>
    curPokemon.name.toLowerCase().includes(search.toLowerCase())
  )

  if (loading) {
    return (
      <div>
        <h2>Loading....</h2>
      </div>
    );
  }

    if (error) {
    return (
      <div>
        <h1>{error.message} </h1>
      </div>
    );
  }
  return (
    <div>
      <h1>Helloo Pokemon Sirr GG</h1>
      <div>
        <input type="text" name="search" value={search} onChange={(event)=>setSearch(event.target.value)} />
      </div>
      <section>
        <ul >
          {searchData.map((curPokemon) => {
            return pokemonCards(curPokemon);
          })}
        </ul>
      </section>
    </div>
  );
};

const pokemonCards = (curPokemon) => {
  return (
    <li key={curPokemon.id} style={{display:"flex"}}>
      <figure>
        <img src={curPokemon.sprites.other.dream_world.front_default} alt={curPokemon.name} />
      </figure>
      {curPokemon.name}
    </li>
  );
};

