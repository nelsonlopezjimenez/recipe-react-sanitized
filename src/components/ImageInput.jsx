//!! ---- William M
import { useRef } from "react";

export default function ImageInput({recipeCopy}) {
const imageNameRef = useRef(null);

  function fileSelected(e) {
    const inpFile=e.target;
    const file = e.target.files[0];
    const image=e.target.parentElement.parentElement.children[1];
    const txtImage=e.target.parentElement.children[2];
    txtImage.value = /^image/.test(file.type) ? file.name : 'Invalid file type';
    if (txtImage.value === 'Invalid file type') {
      inpFile.value = '';
      return;
    }
    image.src = URL.createObjectURL(e.target.files[0]);
    image.alt = image.title// = file;
    image.style.display = 'unset';
  }

  function imageNameChange(e){
    if (!e.target.value){
      e.target.parentElement.children[1].value='';
    }
  }

  return (
    <label className='image w-full flex flex-row'><span className="button dark:bg-[#1a1a1a] font-bold cursor-pointer border-1 border-transparent border-double transition-colors hover:border-[#646cff]">
      Image: </span><input type='file' onChange={fileSelected}/>
      <input ref={imageNameRef} className='imageName grow' type='search' defaultValue={recipeCopy.image} onChange={imageNameChange}></input>
    </label>
  );
}
