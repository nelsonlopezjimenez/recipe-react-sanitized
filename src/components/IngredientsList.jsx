//!! ---- William M

export default function IngredientsList({recipeCopy, setRecipeCopy}){

  function editIngredient(e){
    if (!e.target.parentElement.parentElement.parentElement.classList.contains('edit')) return;
    const recipeTemp=structuredClone(recipeCopy);
    recipeTemp.ingredients[e.target.getAttribute('index')]=e.target.value;
    setRecipeCopy(recipeTemp);
  }

  function ingKeyUp(e){
    if(e.key==='Enter'){
      setRecipeCopy({...recipeCopy, ingredients: [...recipeCopy.ingredients,'']});
    } else {
      if (e.key==='Backspace') {
        console.log(e.target);
      }
      }

  }

  return (
    <>
      <h3 className="ingredients text-xl pl-1">Ingredients:</h3>
      <ul className="pl-7 pb-2">
        {recipeCopy?.ingredients?recipeCopy.ingredients.map((ingredient, index)=><li  key={index} className=" list-disc text-left w-full h-1em">
          <input className="ingredients w-full" name='ingredients' index={index} value={ingredient} onChange={editIngredient} onKeyUp={ingKeyUp}/></li>):<p>Data Error</p>}
      </ul>
    </>
  )
}