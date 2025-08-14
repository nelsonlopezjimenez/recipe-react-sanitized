//!! William McLaughlin - 348949
const imageUrl = '/api/images/';

function fileSelected(e) {
  const inpFile=e.target;
  const file = e.target.files[0];
  const image=e.target.parentElement.parentElement.children[0];
  const txtImage=e.target.parentElement.children[2];
  txtImage.value = /^image/.test(file.type) ? file.name : 'Invalid file type';
  if (txtImage.value === 'Invalid file type') {
    inpFile.value = '';
    return;
  }
  image.src = URL.createObjectURL(this.files[0]);
  image.alt = image.title = file;
  image.style.display = 'unset';
}

function dismiss(evt){
  console.log("dismiss");
  if(evt.target.classList.contains("edit")){
    evt.target.classList.remove("edit");
    evt.target.toggleAttribute("popover");
  }
}

function recipeTemplate(recipe={_id: 'newRecipe', title: 'New Recipe', instructions: ' ', ingredients: [''], image:''}) {
  let div = document.createElement('div');
  div.className = `recipeCard ${recipe._id}`;
  div.id = recipe._id;
  let cancelSpan=document.createElement('span');
  cancelSpan.style.position="fixed";
  cancelSpan.style.alignSelf="end";
  cancelSpan.style.cursor="pointer";
  cancelSpan.className="cancel hidden";
  cancelSpan.innerText="❌";
  div.appendChild(cancelSpan);
  let img = document.createElement('img');
  if (recipe?.image) {
    img.src = imageUrl + recipe._id;
  } else { 
    img.style.display='none'
  };
  div.appendChild(img);

  let title = document.createElement('h3');
  title.className=`title ${recipe._id}`
  title.textContent = recipe.title;
  div.appendChild(title);

  let instHeader = document.createElement('h4');
  instHeader.innerText = 'Instructions:';
  div.appendChild(instHeader);
  let instructions = document.createElement('p');
  instructions.innerText = recipe.instructions;
  div.appendChild(instructions);
  let ingHeader = document.createElement('h4');
  ingHeader.innerText = 'Ingredients:';
  div.appendChild(ingHeader);

  let ingredients = document.createElement('ul');
  recipe.ingredients.forEach(ingredient => {
    let ingLi = document.createElement('li');
    ingLi.innerText = ingredient;
    ingredients.appendChild(ingLi);
  });
  div.appendChild(ingredients);

  let inpLabel=document.createElement('label');
  inpLabel.classList.add('inpLabel')
  let span=document.createElement('span');
  span.classList.add('btnImage');
  span.classList.add('button');
  span.innerText='IMAGE'
  inpLabel.appendChild(span);
  let inpFile=document.createElement('input');
  inpFile.setAttribute('type','file');
  inpFile.onchange=fileSelected;
  inpFile.toggleAttribute('hidden',true);
  inpLabel.appendChild(inpFile);
  let input=document.createElement('input');
  input.classList.add('inpImage');
  if (recipe.img) input.value=recipe.img;
  inpLabel.appendChild(input);
  div.appendChild(inpLabel);

  let ctrlDiv = document.createElement('div');
  ctrlDiv.className='ctrlDiv';
  let btnDelete = document.createElement('button');
  btnDelete.className = `delete button ${recipe._id}`;
  btnDelete.innerText=recipe._id!='newRecipe'?'Delete':'Cancel';
  let btnEdit = document.createElement('button');
  btnEdit.className = `edit button ${recipe._id}`;
  let spanEdit = document.createElement('span');
  spanEdit.innerText="Edit";
  spanEdit.classList.add("editSpan");
  spanEdit.classList.add("button")
  btnEdit.appendChild(spanEdit);
  let spanSave = document.createElement('span');
  spanSave.innerText="Save";
  spanSave.classList.add("saveSpan");
  spanSave.classList.add("button")
  spanSave.classList.add("hidden");
  btnEdit.appendChild(spanSave);
  ctrlDiv.appendChild(btnEdit);
  ctrlDiv.appendChild(btnDelete);
  div.appendChild(ctrlDiv);

  div.recipe=recipe;
  return div;
}

export default recipeTemplate;
