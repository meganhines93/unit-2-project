import { createContext, useEffect, useState } from "react";

export const DataContext = createContext();

export function DataContextProvider({ children }){
    const [allCats, setAllCats] = useState(null);
    const [catsError, setCatsError] = useState('');

    const [allEvents, setAllEvents] = useState(null);
    const [eventsError, setEventsError] = useState('');

    const [allMenuItems, setAllMenuItems] = useState(null);
    const [menuItemsError, setMenuItemsError] = useState('');

    const [allAdoptions, setAllAdoptions] = useState(null);
    const [adoptionsError, setAdoptionsError] = useState('');

    const [allVolunteers, setAllVolunteers] = useState(null);
    const [volunteersError, setVolunteersError] = useState('');

    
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

    async function fetchEvents(){
        setEventsError('');

        try {
            const response = await fetch('http://localhost:8080/api/events');

            if (!response.ok){
                throw new Error('Could not load events.');
            }
            const events = await response.json();
            setAllEvents(events);
        } catch (error) {
            setEventsError(error.message);
        }
    }

    async function fetchMenuItems(){
        setMenuItemsError('');

        try {
            const response = await fetch('http://localhost:8080/api/menuitems');

            if (!response.ok){
                throw new Error('Could not load menu items.');
            }
            const menuItems = await response.json();
            setAllMenuItems(menuItems);
        } catch (error) {
            setMenuItemsError(error.message);
        }
    }

   async function fetchAdoptions(){
        setAdoptionsError('');

        try {
            const response = await fetch('http://localhost:8080/api/adoptions');

            if (!response.ok){
                throw new Error('Could not load adoption applications.');
            }
            const adoptions = await response.json();
            setAllAdoptions(adoptions);
        } catch (error) {
            setAdoptionsError(error.message);
        }
    }

    async function fetchVolunteers(){
        setVolunteersError('');

        try {
            const response = await fetch('http://localhost:8080/api/volunteers');

            if (!response.ok){
                throw new Error('Could not load volunteers.');
            }
            const volunteers = await response.json();
            setAllVolunteers(volunteers);
        } catch (error) {
            setVolunteersError(error.message);
        }
    }

    useEffect(() =>{
        fetchCats();
        fetchEvents();
        fetchMenuItems();
        fetchAdoptions();
        fetchVolunteers();
    }, []);

    return (
        <DataContext.Provider value={{ 
            allCats, 
            catsError, 
            fetchCats,
            allEvents, 
            eventsError, 
            fetchEvents,
            allMenuItems, 
            menuItemsError, 
            fetchMenuItems,
            allAdoptions, 
            adoptionsError, 
            fetchAdoptions,
            allVolunteers, 
            volunteersError, 
            fetchVolunteers
            }}>
            {children}
        </DataContext.Provider>

    )
}