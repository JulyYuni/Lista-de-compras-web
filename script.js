// ===================== VARIABLES INITIALIZATION =====================

let quantityItems = 0;

let cart = [];


// ===================== GETTING DATA =====================

const openAddMenuButton = document.getElementById("open-add-menu-button");
const list = document.querySelector(".cart-with-items");
const closeButtons = document.querySelectorAll(".close-button");
const addItemButton = document.getElementById("add-item-button");
const openEditMenuButton = document.getElementById("open-edit-menu-button");
const editItemsList = document.querySelector(".edit-items-list");


// ===================== UPDATE SCREENS =====================

function updateScreens(){

    document.getElementById("quantity-items").innerText =`${quantityItems} itens`;

    updatePrincipalScreen();
    updateEditScreen();

}


// ===================== PRINCIPAL SCREEN =====================

function updatePrincipalScreen(){

    if(quantityItems === 0){

        document.querySelector(".empty-cart").style.display = "flex";
        document.querySelector(".cart-with-items").style.display = "none";

        return;
    }

    document.querySelector(".empty-cart").style.display = "none";
    document.querySelector(".cart-with-items").style.display = "flex";

    list.innerHTML = "";

    cart.forEach(item => {
        list.innerHTML += `
            <div class="cart-item">

                <img class="image" src="assets/images/yellow-dot.png">

                <span class="name-item">${item.name}</span>
                <span class="quantity-item"> ${item.quantity} </span>
            </div>
        `;
    });
}


// ===================== ADD MENU =====================

function openAddItemMenu(){

    document.getElementById("overlay").style.display = "block";
    document.querySelector(".add-items-screen").style.display = "flex";

}


// ===================== EDIT MENU =====================

function openEditItemMenu(){

    updateEditScreen();
    document.getElementById("overlay").style.display = "block";
    document.querySelector(".edit-items-screen").style.display = "flex";

}


// ===================== CLOSE MENUS =====================

function closeMenu(){

    document.getElementById("overlay").style.display = "none";
    document.querySelector(".add-items-screen").style.display = "none";
    document.querySelector(".edit-items-screen").style.display = "none";

}


// ===================== FORMAT NAME =====================

function formatName(name){

    name = name.trim().toLowerCase();

    return name.charAt(0).toUpperCase() + name.slice(1);

}


// ===================== SPLIT QUANTITY =====================

function splitQuantity(str){

    const match = str.trim().match(/^(\d+(?:[.,]\d+)?)\s*(.*)$/);

    if(!match){
        return {
            quantity:0,
            type:""
        };
    }

    return {
        quantity:Number(match[1].replace(",", ".")),
        type:match[2].trim().toLowerCase()
    };
}


// ===================== ADD ITEM =====================

function addItem(){

    const inputName = document.getElementById("name-item");
    const inputQuantity = document.getElementById("quantity-item");
    let name = inputName.value.trim();

    if(name === ""){
        alert("Digite um nome para o item.");
        return;
    }

    name = formatName(name);
    let quantity = inputQuantity.value.trim();

    if(quantity === ""){
        quantity = "1";
    }

    const newQuantity = splitQuantity(quantity);
    const existing = cart.find(item => {
        const oldQuantity = splitQuantity(item.quantity);
        return (item.name.toLowerCase() === name.toLowerCase() && oldQuantity.type === newQuantity.type);
    });

    if(existing){
        const oldQuantity = splitQuantity(existing.quantity);
        const sum = oldQuantity.quantity + newQuantity.quantity;
        existing.quantity = `${sum}${newQuantity.type}`;
    }

    else{
        cart.push({
            name:name,
            quantity:quantity
        });
        quantityItems++;
    }

    inputName.value = "";
    inputQuantity.value = "";
    updateScreens();
    closeMenu();

}

// ===================== EDIT SCREEN =====================

function updateEditScreen(){
    editItemsList.innerHTML = "";

    cart.forEach((item,index)=>{
        editItemsList.innerHTML += `

        <div class="edit-item">

            <div class="edit-item-info">
                <img class="image" src="assets/images/blue-dot.png">

                <span class="name-item"> ${item.name} </span>
            </div>
            <div class="edit-item-left-info">
                <span class="quantity-item"> ${item.quantity} </span>
                <button class="remove-item-button" data-index="${index}" >
                    <img class="image" src="assets/images/remove-button.svg">
                </button>
            </div>
        </div>
        `;
    });

    document.querySelectorAll(".remove-item-button").forEach(button=>{
        button.addEventListener("click",function(){
            removeItem(Number(this.dataset.index));
        });
    });
}


// ===================== REMOVE ITEM =====================

function removeItem(index){
    cart.splice(index,1);
    quantityItems--;
    updateScreens();
}


// ===================== RUNNING =====================

updateScreens();


openAddMenuButton.addEventListener("click",openAddItemMenu);

openEditMenuButton.addEventListener("click",openEditItemMenu);

addItemButton.addEventListener("click",addItem);

closeButtons.forEach(button=>{

    button.addEventListener("click",closeMenu);
});