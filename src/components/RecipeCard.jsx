//!! ---- William M
import { useState, useRef, useEffect } from "react";
import IngredientsList from "./IngredientsList";
import ImageInput from './ImageInput.jsx';
import db from '../scripts/dbFunctions.js';

const imageUrl = 'api/images/';
const serverUrl='http://localhost:3001/';

export default function RecipeCard({ recipe, getCardMap, recipes, setRecipes, setModal }) {
  const [recipeCopy, setRecipeCopy] = useState(structuredClone(recipe));
  const recipeId = recipe._id;
  const cardMap=getCardMap();
  // if (recipe.title=="alphabet soup"){console.log(recipe);debugger}

  useEffect(()=>{
    if (recipeId!=='newRecipe') return;
    const newRecipe=cardMap.get('newRecipe');
    popupRecipe(newRecipe);
  },[recipe])

  function editRecipeButton(e){
    e.preventDefault();
    const node=cardMap.get(recipeId);
    popupRecipe(node);
  }

  function popupRecipe(node){
    node.classList.add('edit');
    node.setAttribute('popover','manual');
    node.togglePopover();
    setModal('block');
  }

  function cancelEdit(e){
    e.preventDefault();
    if(recipeCopy.title=='new recipe'){
      setRecipes(recipes.filter(recipe=>recipe.title!=='new recipe'))
      setModal('none');
      return;
    }
    const node=cardMap.get(recipeId);
    setRecipeCopy(structuredClone(recipe));
    if(!recipeCopy.image){
      node.children[1].src='';
      node.children[1].style.display='none';
      node.children[7].children[1].value='';
    }
    node.removeAttribute('popover');
    node.classList.remove('edit');
    setModal('none');
  }

  async function saveRecipe(e){
    e.preventDefault();
    const node=cardMap.get(recipeId);
    let image;
    if(!node.children[7].children[2].value){
      if(recipeCopy.image) if (confirm('Delete image file?')) image='DELETE';
    } else {
      image=node.children[7].children[1].files[0];
    }

    const result = await db.saveRecipe(recipeCopy, image);

    if(result._id===recipeCopy._id){
      if(!result.image){node.children[1].style.display='none'};
      setRecipes(recipes.map(mapRecipe=>mapRecipe._id===result._id?result:mapRecipe));
    } else {
      setRecipes([...recipes, result].sort((a,b)=>a.title>b.title?1:-1));
    }

    node.removeAttribute('popover');
    setModal('none');
  }

  async function deleteRecipe(e){
    e.preventDefault();
    const node=cardMap.get(recipeId);
    const result = await db.deleteRecipe(recipeId);
    setRecipes(recipes.filter((recipe)=>recipe._id!=recipeId));
  }

  function editRecipe(e){
    if (!e.target.parentElement.classList.contains('edit')) return;
    setRecipeCopy({...recipeCopy, [e.target.name]: e.target.value})
  }

  return (
    <form id={recipeCopy._id} ref={(node)=>{
      const cardMap=getCardMap();
      cardMap.set(recipeCopy._id,node);
      return ()=>cardMap.delete(recipeCopy._id);
    }} className='recipeCard text-left mt-2 flex flex-col justify-between overflow-y-auto border-double border-2 rounded-xl border-gray-500 mb-1'>
      
        <span className='cancelSpan fixed self-end cursor-pointer hidden' onClick={cancelEdit}>❌</span>
        <img src={recipeCopy.image ? serverUrl+imageUrl + recipeCopy._id : null} className={'recipeImg rounded-tl-md rounded-tr-md'+(recipeCopy.image?'':' hidden')} alt={'Image for: ' + recipe.title}></img>
        <input name='title' className='title text-xl capitalize text-center font-bold' value={recipeCopy.title} onChange={editRecipe}/>
        <h3 className="instructions text-xl pl-1">Instructions:</h3>
        <textarea name='instructions' className=" indent-2 resize-none ml-2 mr-2" value={recipeCopy.instructions} onChange={editRecipe}></textarea>
        <IngredientsList recipeCopy={recipeCopy} setRecipeCopy={setRecipeCopy}/>
        <ImageInput recipeCopy={recipeCopy} change={editRecipe}/>
        <div className='ctrlDiv flex flex-row flex-nowrap justify-between'>
          <span>
            <button className='editBtn' onClick={editRecipeButton}>Edit</button>
            <button className="saveBtn hidden" onClick={saveRecipe}>Save</button>
          </span>
          <span>
            <button className="deleteBtn" onClick={deleteRecipe}>Delete</button>
            <button className="cancelBtn hidden" onClick={cancelEdit}>Cancel</button>
          </span>
        </div>
      
    </form>
  );
}
