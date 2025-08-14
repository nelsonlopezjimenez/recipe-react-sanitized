//!! ---- William McLaughlin - 348949
const recipeUrl = '/api/recipe/';
const imageUrl = '/api/images/';
let lastSearch = ''; //track last search to ensure no duplicate searches sent

export async function saveRecipe(recipe, image) {
  if (!recipe) return;
  // console.log(recipe);
  let method = recipe._id=='newRecipe' ? 'post' : 'put';
  let fetchUrl = recipeUrl;
  if (method == 'put') {
    fetchUrl += recipe._id;}
    else {
      delete recipe._id;
    }

  try {
    let response = await fetch(fetchUrl, {
      method: method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(recipe),
    }).then(resp => resp.json());

    if (!response._id) {
      return 'error saving recipe';
    }

    if (!image) return response._id;
    let imgMethod = image=='delete'?'delete':'post';
    const id = response._id;
    const uploadImage = `${imageUrl}${id}`;
    response = await fetch(uploadImage, {
      method: imgMethod,
      body: image,
    }).then(res => res.json());

    return id;
  } catch (err) {
    console.log("images",err);
    return;
  }
}

export async function getRecipe(id) {
  const response = await fetch(recipeUrl + id, { method: 'get' });
  if (response.status != 200) return 'db error';
  const recipe = await response.json();
  return recipe;
}

function buildQueryString(searchObj, skip=0, limit) {
  let searchParams = '';
  for (let key of Object.keys(searchObj)) {
    if (searchObj[key]) searchParams += (searchParams ? `&${key}=` : `?${key}=`) + searchObj[key];
  }
  if (skip) searchParams += (searchParams ? '&':'?')+ `skip=${skip}`;
  if (limit) searchParams += (searchParams ? '&':'?')+ `limit=${limit}`;
  return searchParams;
}

export async function getRecipeList(force = false, searchObj = {}) {
  const url = '/api/getRecipes';
  let searchParams = buildQueryString(searchObj);

  if (searchParams !== lastSearch || force === true) {
    lastSearch = searchParams;
  } else {
    return;
  }
  // console.log(`${url}${searchParams}`);
  const recipeList = await fetch(url + searchParams).then(response => response.json());

  return recipeList;
}

export async function getRecipes  (searchObj={}, force=false, skip=0, limit) {
  const url = '/api/recipe';
  let searchParams = buildQueryString(searchObj, skip, limit);

  if (searchParams !== lastSearch || force === true) {
    lastSearch = searchParams;
  } else {
    return;
  }
  // console.log(`${url}${searchParams}`);
  const recipeList = await fetch(url + searchParams).then(response => response.json());

  return recipeList;
}

export async function deleteRecipe(id){
  const url ='/api/recipe/'+id;
  return await fetch(url,{ method: 'DELETE'}).then(response => response.json());
}

export default { saveRecipe, getRecipe, getRecipeList, getRecipes, deleteRecipe };
