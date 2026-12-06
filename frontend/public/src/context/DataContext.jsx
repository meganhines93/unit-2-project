import { createContext, useEffect, useState } from "react";

export const DataContext = createContext();

export function DataContextProvider({ children }){
    const [allCats, setAllCats] = useState(null);
    const [catsError, setCatsError] = useState('');

    async function fetchCats(){
        setCatsError('');

        try {
            const response = await fetch('http://localhost:8080/api/cats');

            if (!response.ok){
                throw new Error('Could not load cats.');
            }
            const cats = await response.json();
            setAllCats(cats);
        } catch (error) {
            setCatsError(error.message);
        }
    }

    useEffect(() =>{
        fetchCats();
    }, []);

    return (
        <DataContext.Provider value={{ allCats, catsError, fetchCats}}>
            {children}
        </DataContext.Provider>

    )
}