import { useNavigate } from "react-router";
import GoBack from '../../common/GoBack.jsx';
import MenuCard from './Cards/MenuCard.jsx';
import { DataContext } from '../../context/DataContext.jsx';
import { use, useState } from "react";
import ErrorPage from "./ErrorPage.jsx";


const CafeMenu = () => {
    const navigate = useNavigate();
    const { allMenuItems, menuItemsError } = use(DataContext);
    const [selectedCategory, setSelectedCategory] = useState("Espresso");

    
    const handleGoToHomePage = () => {
        navigate('/');
    };

    if (menuItemsError) {
        return (
            <ErrorPage>
                <p>{menuItemsError}</p>
                <GoBack text={'Return Home'} handleClick={handleGoToHomePage} />
            </ErrorPage>
        );
    } else {
        if(allMenuItems === null) {
            return <p>Loading menu items...</p>
        }
        
        // Filter menu items by the selected category
        const filteredMenu = allMenuItems.filter(
        item => item.category === selectedCategory
    );
        return (
            <main className="menu-page">
                <h1 className="menu-header">MENU</h1>
                <p className="menu-subtitle">Good coffee, cozy bites & plenty of purrs</p>

                <div className="menu-category-buttons">
                    <button onClick={() => setSelectedCategory("Espresso")}>Espresso</button>
                    <button onClick={() => setSelectedCategory("Latte")}>Latte</button>
                    <button onClick={() => setSelectedCategory("Tea")}>Tea</button>
                    <button onClick={() => setSelectedCategory("Pastries")}>Pastries</button>
                    <button onClick={() => setSelectedCategory("Breakfast")}>Breakfast</button>
                    <button onClick={() => setSelectedCategory("Lunch")}>Lunch</button>
                </div>

                <h2 className="menu-title">{selectedCategory}</h2>

                {filteredMenu.length ? (
                    <ul className="menu-card-container">
                        {filteredMenu.map((menu) => (
                            <li className="menu-card-item" key={menu.id}>
                                <MenuCard menu={menu} />
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p>
                        <em>We're sorry, there are no {selectedCategory} items to display at this time.</em>
                    </p>
                )}

            </main>
        );
    };
}


export default CafeMenu;