//!! William McLaughlin - 348949
import { getRecipeList, getRecipes, deleteRecipe, getRecipe, saveRecipe } from './dbFunctions.js';
import recipeTemplate from './recipeTemplate.js';

const editRecipe = document.getElementById('editRecipeDiv');
const search = document.getElementById('searchDiv');
const searchItems = document.getElementsByClassName('searchTerm');
const recipes = document.getElementById('recipes');
const recipeCardDiv = document.getElementById('recipeCardDiv');
const article = document.getElementById('article');
let maxScroll = 0;
let loading = true;

article.onscroll = checkScroll;
recipeCardDiv.onclick = buttonHandler;
search.onclick = toggleSearch;
document.getElementById('newRecipeBtn').onclick = newRecipe;

function newRecipe() {
  if(document.querySelector('div.edit')) return;
  const recipeCard = recipeTemplate();
  recipeCardDiv.appendChild(recipeCard);
  editHandler(recipeCard);
}

[...searchItems].forEach(searchItem =>
  searchItem.addEventListener('search', async evt => {
    if(document.querySelector('div.edit')) return;
    getRecipeList(true, buildSearch()).then(recipes => listRecipes(recipes));
    recipeCardDiv.innerHTML = '';
    maxScroll = 0;
    displayRecipes();
  })
);

function buildSearch() {
  let searchObj = {};
  if (searchItems[0].value) searchObj.title = searchItems[0].value;
  if (searchItems[1].value) searchObj.instructions = searchItems[1].value;
  if (searchItems[2].value) searchObj.ingredients = searchItems[2].value;
  return searchObj;
}

function toggleSearch(e) {
  if(document.querySelector('div.edit')) return;
  [...searchItems].forEach(search => search.classList.toggle('hidden'));
  if (!searchItems[0].classList.contains('hidden')) searchItems[0].focus;
}

async function displayRecipes() {
  let skip = 0,
    limit = 9;
  if (recipeCardDiv.children.length) {
    skip = recipeCardDiv.children.length;
    limit = 6;
  }
  loading = true;
  const allRecipes = await getRecipes(buildSearch(), true, skip, limit);
  const rcards = allRecipes.map(recipe => recipeTemplate(recipe));
  recipeCardDiv.append(...rcards);
  loading = false;
}

function liEdit(evt) {
  if (evt.key == 'Enter') {
    evt.preventDefault();
    evt.stopPropagation();
    let li = document.createElement('li');
    li.contentEditable = true;
    evt.target.parentElement.append(li);
    li.onkeydown = liEdit;
    li.focus();
  }
  if (evt.key == 'Backspace') {
    if (evt.target.innerText.length < 2) {
      evt.target.parentElement.removeChild(evt.target);
    }
  }
}

function toggleCard(rCard) {
  const editable = rCard.classList.contains('edit');
  if (editable) {
    rCard.setAttribute('popover', 'manual');
    rCard.showPopover();
  } else {
    rCard.removeAttribute('popover');
  }
  let i = 0;
  for (i = 0; i < rCard.children.length; i++) {
    if (rCard.children[i].tagName == 'H3') rCard.children[i].contentEditable = editable;
    if (rCard.children[i].tagName == 'P') rCard.children[i].contentEditable = editable;
    if (rCard.children[i].tagName == 'UL') {
      for (let j = 0; j < rCard.children[i].children.length; j++) {
        let li = rCard.children[i].children[j];
        li.contentEditable = editable;
        li.onkeydown = liEdit;
      }
    }
    if (rCard.children[i].tagName == 'LABEL') rCard.children[i].toggleAttribute('hidden');
    if (rCard.children[i].tagName == 'DIV') {
    }
  }
}

async function listRecipes(recipeList) {
  recipes.innerHTML = '';
  for (let recipe of await recipeList) {
    let btnRecipe = document.createElement('button');
    btnRecipe.textContent = recipe.title;
    btnRecipe.classList = `${recipe._id} button`;
    btnRecipe.addEventListener('click', async e => {
      if(document.querySelector('div.edit')) return;
      const id = e.target.classList[0];
      let rCard = document.getElementById(id);
      if (rCard === null) {
        const recipe = await getRecipe(id);
        rCard = recipeTemplate(recipe);
        recipeCardDiv.append(rCard);
      }
      rCard.classList.toggle('edit');
      toggleCard(rCard);
    });
    recipes.appendChild(btnRecipe);
  }
}

async function deleteRcard(target) {
  console.log(target.recipe);
  let message = target.recipe._id != 'newRecipe' ? 'delete' : 'discard';
  if (confirm(`Are you sure you want to ${message} ${target.recipe.title}?`)) {
    if (target.recipe._id != 'newRecipe') console.log(await deleteRecipe(target.recipe._id));
    recipeCardDiv.removeChild(target);
    getRecipeList(true, buildSearch()).then(recipes => listRecipes(recipes));
  }
}

function checkForChanges(rCard) {
  return true;
}

async function updateRecipe(rCard) {
  if (!checkForChanges(rCard)) return;
  let image;
  for (let child of rCard.children) {
    if (child.tagName == 'H3') rCard.recipe.title = child.innerText.toLowerCase();
    if (child.tagName == 'P') rCard.recipe.instructions = child.innerText;
    if (child.tagName == 'UL') {
      rCard.recipe.ingredients = [];
      for (let subChild of child.children) {
        rCard.recipe.ingredients.push(subChild.innerText);
      }
    }
    if (child.tagName == 'LABEL') {
      if (child.children[2].value.length && child.children[1].files.length > 0) {
        image = child.children[1].files[0];
      } else if (child.children[2].value.length === 0 && rCard.children[0].src) {
        if (confirm('Delete image?')) {
          image = 'delete';
        }
      }
    }
  }
  if (image === 'delete') {
    rCard.children[0].style.display = 'none';
  }
  let Id = await saveRecipe(rCard.recipe, image);
  rCard.recipe._id = Id;
  rCard.id = Id;
  getRecipeList(true, buildSearch()).then(recipes => listRecipes(recipes));
}

async function buttonHandler(evt) {
  if (evt.target.tagName == 'SPAN' && evt.target.classList.contains('cancel')) {
    let rCard = evt.target.parentElement;
    if (rCard.recipe._id == 'newRecipe') {
      deleteRcard(rCard);
    } else {
      rCard.classList.remove('edit');
      toggleCard(rCard);
    }
    evt.stopPropagation();
    return;
  }
  if (!evt.target.classList.contains('button')) return;
  const editing = document.querySelector('div.edit');
  const rCard = evt.target.parentElement.parentElement.id ? 
    evt.target.parentElement.parentElement : 
    evt.target.parentElement.parentElement.parentElement;

  if (editing && editing.id != rCard.id) return;

  if (evt.target.classList.contains('edit')) {
    editHandler(rCard);
    evt.stopPropagation();
  }

  if (evt.target.parentElement.classList.contains('edit')) {
    editHandler(rCard);
    evt.stopPropagation();
  }

  if (evt.target.classList.contains('delete')) {
    deleteRcard(rCard);
    evt.stopPropagation();
    return;
  }
}

function sortCard(rCard) {
  let sorted = false;
  for (let i = 0; i < recipeCardDiv.childElementCount - 1; i++) {
    if (rCard.recipe.title < recipeCardDiv.children[i].recipe.title) {
      rCard.children[7].children[1].innerText = 'Delete';
      recipeCardDiv.children[i].before(rCard);
      sorted = true;
      break;
    }
  }
  if (!sorted) recipeCardDiv.removeChild(rCard);
  getRecipeList(true, buildSearch()).then(recipes => listRecipes(recipes));
}

function editHandler(rCard) {
  if (rCard.classList.contains('edit')) {
    updateRecipe(rCard);
    rCard.classList.remove('edit');
    toggleCard(rCard);
    sortCard(rCard);
  } else {
    rCard.classList.add('edit');
    toggleCard(rCard);
  }

  return;
}

function checkScroll() {
  if (loading) return;
  if (article.scrollTop <= maxScroll) return;

  if (article.scrollHeight < article.scrollTop + article.clientHeight * 2) {
    maxScroll = article.scrollTop;
    displayRecipes();
  }
}

(async function init() {
  getRecipeList(true).then(recipes => listRecipes(recipes));
  displayRecipes();
})();
