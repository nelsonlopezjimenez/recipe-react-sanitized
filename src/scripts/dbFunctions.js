
const serverUrl = 'http://localhost:3001/api';
const recipeUrl = serverUrl + '/recipe/';
const imageUrl = serverUrl + '/images/';
const listUrl = serverUrl + '/getRecipes/';
let lastSearch = '';

export async function deleteRecipe(id) {
  const url = recipeUrl + id;
  return await fetch(url, { method: 'DELETE' }).then(response => response.json());
}

export async function getRecipes(query = '', force = false, skip = 0, limit) {

  // Most parameters unused at this time... force=true forces a load, skip and limit do exactly what it sounds like
  const url = recipeUrl;

  if (query !== lastSearch || force === true) {
    lastSearch = query;
  } else {
    return;
  }

  const recipe = await fetch(url + query).then(response => response.json());

  return recipe;
}

export async function saveRecipe(recipe, image='') {
  if (!recipe) return;
  const tempRecipe = structuredClone(recipe);
  const method = recipe._id == 'newRecipe' ? 'POST' : 'PUT';

  let url = recipeUrl
  url += method == 'PUT' ? recipe._id : '';

  if (method==='POST') delete tempRecipe._id;

  let response = await fetch(url, {
    method: method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(tempRecipe),
    }).then(resp => resp.json()).catch((err)=>console.log(err));

  if (!image) return response;
  const imgMethod = image==='DELETE'?'DELETE':'POST';
  const uploadImage = `${imageUrl}${response._id}`

  let imgResponse = await fetch(uploadImage,{
    method: imgMethod,
    body: image,
  }).then(res=>res.json());

  response=await getRecipe(response._id);

  return response;
}

export async function getRecipe(id) {
  const response = await fetch(recipeUrl + id, { method: 'get' });
  if (response.status != 200) return 'db error';
  const recipe = await response.json();
  return recipe;
}

export async function getRecipeList(query = '', force = false) {

  const recipeList = await fetch(listUrl + query ).then(response => response.json());

  return recipeList;
}

export default { deleteRecipe, getRecipes, saveRecipe, getRecipe, getRecipes, getRecipeList };
