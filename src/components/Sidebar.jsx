//!! ---- William M
import { useRef, useState } from "react";
import db from "../scripts/dbFunctions";

export default function Sidebar({recipeList,  getCardMap, recipes, setRecipes, setRecipeList, setModal}) {
  const [ search, setSearch ] = useState({title: '', instructions: '', ingredients: ''});

  const [searchTitle, setSearchTitle]=useState('');
  const [searchInstructions, setSearchInstructions]=useState('');
  const [searchIngredients, setSearchIngredients]=useState('');

  function recipeButtonClick(e){
    const cardMap=getCardMap();
    const node = cardMap.get(e.target.name);
    if(!node) return;
    
    node.scrollIntoView({
      behavior: "smooth",
      block: "center",
      inline: "nearest",
    });
    node.setAttribute('popover','manual');
    node.togglePopover();
    setModal('block');
  }

  function newRecipeClick(){
    setRecipes([...recipes,{_id: 'newRecipe',title: 'new recipe', instructions: 'instructions', ingredients: ['an ingredient'] }]);
  }

  function onBlur(e){
    onSearch();
  }

  function onKeyUp(e){
    if(e.key==='Enter') {onSearch();}
  }

  async function onSearch(){
    if (search.title==searchTitle && search.instructions==searchInstructions && search.ingredients==searchIngredients) {return}
    let searchTemp={title: searchTitle, instructions: searchInstructions, ingredients: searchIngredients}
    let query='';

    for (let key of Object.keys(searchTemp)){
      query+=query.length?`&${key}=${searchTemp[key]}`:`?${key}=${searchTemp[key]}`
    }
    
    setRecipes(await db.getRecipes(query, true))
    setRecipeList(await db.getRecipeList(query, true))
    setSearch(searchTemp);
  }

  return (
    <div id='sidebar'>
      <details className='searchButton box-content button mb-[2px] dark:bg-[#1a1a1a] font-bold cursor-pointer border-1 border-transparent border-double transition-colors hover:border-[#646cff] w-full'>
        <summary className="text-xl cursor-pointer">Search</summary>
        <input className="" type='search' id='searchTitle' placeholder='title' value={searchTitle} onBlur={onBlur} onKeyUp={onKeyUp} onChange={(e)=>setSearchTitle(e.target.value)}/><br />
        <input type='search' id='searchInstructions' placeholder='instructions' value={searchInstructions} onBlur={onBlur} onKeyUp={onKeyUp} onChange={(e)=>setSearchInstructions(e.target.value)} /><br />
        <input type='search' is='searchIngredients' placeholder='ingredients' value={searchIngredients} onBlur={onBlur} onKeyUp={onKeyUp} onChange={(e)=>setSearchIngredients(e.target.value)} />
      </details>
      <button onClick={newRecipeClick}>New Recipe</button>
      {recipeList.length>0?recipeList.map(recipe=><button key={recipe._id} name={recipe._id} onClick={recipeButtonClick}>{recipe.title}</button>):<p className=" text-center">No Data</p>}
    </div>
  );
}
