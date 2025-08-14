//!! ---- William M
import { useState, useEffect, useRef, useCallback } from 'react';
import './App.css';
import Header from './components/Header.jsx';
import RecipeCard from './components/RecipeCard.jsx';
import Sidebar from './components/Sidebar.jsx';
import Footer from './components/Footer.jsx';
import db from './scripts/dbFunctions.js';

function App() {
  const [ modal, setModal ] = useState('none');
  const [ recipes, setRecipes ] = useState([]);
  const [ recipeList, setRecipeList ] = useState([])
  const rCardRefs = useRef(null)

  function getCardMap() {
    if (!rCardRefs.current) {
      // Initialize the Map on first usage.
      rCardRefs.current = new Map();
    }
    return rCardRefs.current;
  }

  async function initialLoad(){
    setRecipeList(await db.getRecipeList('', true));
    setRecipes(await db.getRecipes('', true));
  }

  
  useEffect(()=>{
    initialLoad()
  },[]);

  return (
    <>
    <div style={{display: modal}} className="w-full h-full z-40 fixed" onClick={(e)=>{e.stopPropagation();e.preventDefault()}}></div>
    <div id='pageDiv'>
      <Header />
      <div id='main' className='flex'>
        <div id='recipeCardsDiv' className=' place-content-between flex grow overflow-y-scroll p-0 pl-2 flex-row flex-wrap'>
          {recipes.length>0?recipes.map(recipe => (
            <RecipeCard key={recipe._id} setModal={setModal} recipe={recipe} getCardMap={getCardMap} recipes={recipes} setRecipes={setRecipes} />
          )):<p className="grow place-self-center">No Data</p>}
        </div>
        <Sidebar getCardMap={getCardMap} setModal={setModal} setRecipes={setRecipes} setRecipeList={setRecipeList} recipeList={recipeList} recipes={recipes} />
      </div>
      <Footer />
    </div>
    </>
  );
}

export default App;
