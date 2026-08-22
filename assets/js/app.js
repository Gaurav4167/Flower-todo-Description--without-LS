var cl = console.log;

let flowerArr = [{
                    flowerName : "Rose",
                    flowerDescription : "Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis ea est dolorem, explicabo accusamus praesentium nam! Architecto doloremque reprehenderit quibusdam eius cum, assumenda facere culpa, in amet corrupti quam aliquid.",
                    flowerId : "111",
                 }, {
                    flowerName : "Sunflower",
                    flowerDescription : "Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis ea est dolorem, explicabo accusamus praesentium nam! Architecto doloremque reprehenderit quibusdam eius cum, assumenda facere culpa, in amet corrupti quam aliquid.",
                    flowerId : "112",
                 }];


const formControl = document.getElementById("formControl");

const flowerInput = document.getElementById("flowerInput");
const flowerDescription = document.getElementById("flowerDescription")

const addBtn = document.getElementById("addBtn")
const updateBtn = document.getElementById("updateBtn")

const resultDiv = document.getElementById("resultDiv")

// Templating
function oldFlowers(flowers){
   let result = "";
   flowers.forEach((ele) => {
      result += `<div id=${ele.flowerId} class="card mt-2 rounded-3 shadow select">
                    <div class="card-body bg-danger">
                        <h5 class="border-bottom rounded-2 p-2 text-white"> ${ele.flowerName} </h2>
                        <p class="fw-semibold text-white"> ${ele.flowerDescription} </p>
                        <div class="d-flex justify-content-end">
                            <i onClick="editFlower(this)" role="button" class="fa-regular fa-pen-to-square text-white fw-bold"></i>
                            <i onClick="deleteFlower(this)" role="button" class="fa-solid fa-trash ml-4 text-white"></i>
                        </div>
                    </div>
                 </div>`
   });

   resultDiv.innerHTML = result
}

oldFlowers(flowerArr)  // Calling Templating

// 1. Adding New Flower
function onAddNewFlower(eve){
   eve.preventDefault();

   if(updateBtn.hasAttribute("custome-id")){
      updateFlower();
      return;
   }

   if(!flowerInput.value){
      alert("Please Enter Flower")
   }

   let newFlower = {
      flowerName : flowerInput.value,
      flowerDescription : flowerDescription.value,
      flowerId : String(Date.now())
   }

   flowerArr.push(newFlower);

   resultDiv.innerHTML += `<div id=${newFlower.flowerId}  class="card mt-2 rounded-3 shadow select">
                               <div class="card-body bg-danger">
                                    <h5 class="border-bottom rounded-2 p-2 text-white"> ${newFlower.flowerName} </h2>
                                    <p class="fw-semibold text-white"> ${newFlower.flowerDescription} </p>
                                     <div class="d-flex justify-content-end">
                                         <i onClick="editFlower(this)" role="button" class="fa-regular fa-pen-to-square text-white fw-bold"></i>
                                         <i onClick="deleteFlower(this)" role="button" class="fa-solid fa-trash ml-4 text-white"></i>
                                     </div>
                               </div>
                           </div>`

   formControl.reset();
}

//2. Deleting flower
function deleteFlower(ele){
   let DELETE_ID = ele.closest(".select").id;

   let getIndex = flowerArr.findIndex((ele) => {
      return ele.flowerId === DELETE_ID
   });

   flowerArr.splice(getIndex, 1);

   ele.closest(".select").remove()
}

//3. Edit flower
function editFlower(ele){
   let EDIT_ID = ele.closest(".select").id
   // cl(EDIT_ID)

   let getFlowerObj = flowerArr.find((ele) => {
      return ele.flowerId === EDIT_ID
   })


   flowerInput.value = getFlowerObj.flowerName
   flowerDescription.value = getFlowerObj.flowerDescription

   let newUpdatedFlower = {
      flowerName : flowerInput.value,
      flowerDescription : flowerDescription.value,
      flowerId : EDIT_ID,
   }

   addBtn.classList.add("d-none");
   updateBtn.classList.remove("d-none")

   updateBtn.setAttribute("custome-id", EDIT_ID)
}


//4. Update Flower
function updateFlower(ele){
   let DELETE_ID = this.getAttribute("custome-id");
   this.removeAttribute("custome-id")
   // cl(DELETE_ID)

   let newUpdatedFlower = {
      flowerName : flowerInput.value,
      flowerDescription : flowerDescription.value,
      flowerId : DELETE_ID,
   }

   let getIndex = flowerArr.findIndex((ele) => {
      return ele.flowerId === DELETE_ID
   });

   flowerArr[getIndex] = newUpdatedFlower // Updation in array

   let div = document.getElementById(DELETE_ID);
   div.innerHTML = `<div class="card-body bg-danger">
                                    <h5 class="border-bottom rounded-2 p-2 text-white"> ${newUpdatedFlower.flowerName} </h2>
                                    <p class="fw-semibold text-white"> ${newUpdatedFlower.flowerDescription} </p>
                                     <div class="d-flex justify-content-end">
                                         <i onClick="editFlower(this)" role="button" class="fa-regular fa-pen-to-square text-white fw-bold"></i>
                                         <i onClick="deleteFlower(this)" role="button" class="fa-solid fa-trash ml-4 text-white"></i>
                                     </div>
                               </div>`

                               formControl.reset();


                               addBtn.classList.remove("d-none");
                               updateBtn.classList.add("d-none")
}

formControl.addEventListener("submit", onAddNewFlower)
updateBtn.addEventListener("click", updateFlower)



























