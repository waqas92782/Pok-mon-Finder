import React, { useEffect, useState } from 'react';
import PocomoanCard from './PocomoanCard';
import './App.css';

const Pocomaon = () => {
    const [pokoData, setpokoData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [err, setErr] = useState(null);
    const [search, setSearch] = useState('');

    const Api = "https://pokeapi.co/api/v2/pokemon?limit=100";

    const fetchData = async () => {
        try {
            const res = await fetch(Api);
            const Data = await res.json();

            const detailspoko = Data.results.map(async (CurrentPoko) => {
                const res = await fetch(CurrentPoko.url);
                const data = await res.json();
                return data;
            });

            const finlepocodta = await Promise.all(detailspoko);
            setpokoData(finlepocodta);
            setLoading(false);
        } catch (error) {
            // correct property is message (not massage)
            setErr(error.message || "Something went wrong");
            setLoading(false);
        }
    };

    const SearchData = pokoData.filter((current) => current.name.toLowerCase().includes(search.toLocaleLowerCase()))

    useEffect(() => {
        fetchData();
    }, []);

    if (loading) {
        return (
            <div className="center-fullscreen">
                <div className="spinner" aria-hidden="true"></div>
                <p>Loading Pokémons…</p>
            </div>
        );
    }

    if (err) {
        return (
            <div className="center-fullscreen error-box">
                <h2>Ooops — an error occurred</h2>
                <p>{err}</p>
            </div>
        );
    }

    return (
        <>
            <div>
                <header>
                    <h1>Pokémon Cards Hub</h1>
                </header>
                <div className="search-box">
                    <input
                        type="text"
                        placeholder="Search Pokémon..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <ul className='pokemon-container'>
                    {SearchData.map((Current) => (
                        <PocomoanCard key={Current.id} pokemonData={Current} />
                    ))}
                </ul>
            </div>
        </>
    );
};

export default Pocomaon;
