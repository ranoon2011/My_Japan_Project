let button = document.getElementById("submit");
button.addEventListener("click", function(){
let nameInput= document.getElementById("name").value;
let addressInput =document.getElementById("address").value;

   console.log("Name:", nameInput);
   console.log("Address:", addressInput);
});

let submitBtn = document.getElementById("submit");
let taskCount = document.getElementById("taskCount");
let taskInput = document.getElementById("taskInput");
let message = document.getElementById("message");

let count = 0;

submitBtn.addEventListener("click", function() {
   let taskText = taskInput.value;
   if(taskText === "") {
        message.textContent = "Please Enter New Task";
      return;

   }
let li = document.createElement("li");

let taskSpan = document.createElement("span");
 taskSpan.textContent = taskText;
let noteInput = document.createElement("input");
noteInput.type = "text";
noteInput.placeholder = "Add a note";

let deleteBtn = document.createElement("button");
deleteBtn.textContent= "Delete";

li.appendChild(taskSpan);
li.appendChild(noteInput);
li.appendChild(deleteBtn);
taskList.appendChild(li);

count++;
taskCount.textContent= count;
message.textContent = "Task Added Successfully";

taskInput.value ="";

deleteBtn.addEventListener("click" , function() {
   li.remove();
   count--;
   taskCount.textContent = count;
   message.textContent= "Task Deleted";
});
});

let productName = document.getElementById("productName");
let productPrice = document.getElementById("productPrice");
let productQuantity = document.getElementById("productQuantity");
let productList = document.getElementById("productList");
let saveBtn = document.getElementById("saveBtn");
let productMessage= document.getElementById("productMessage");

let products =[];
let editindex = null;


let saveData = localStorage.getItem("products");

if(saveData !== null) {
   products = JSON.parse(saveData);
}

function saveproducts() {
  localStorage.setItem("products", JSON.stringify(products));
}

function displayproducts() {
   let productList = document.getElementById("productList");
   if(!productList) return;

productList.innerHTML="";

products.forEach(function(product, index) {
   productList.innerHTML += `
<div class="product-card">
<h3>${product.name}</h3>
<p>Price: ${product.price}</p>
<p>Quantity: ${product.quantity}</p>
<button onclick="editproduct(${index})">Edit</button>
<button onclick="deleteproduct(${index})">Delete</button>
</div>
`;
});
}
saveBtn.addEventListener("click", function() {
   let product = {
      name : productName.value,
      price: productPrice.value,
      quantity: productQuantity.value
   };

if (product.name === "" || product.price === "" || product.quantity === "") {
message.textContent = "Please fill all fields";
return;
}

if(editindex === null){
   products.push(product);
   message.textContent = "product Added Successfully";
} else {
products[editindex]= product;
editindex= null;
saveBtn.textContent = "Save product";
message.textContent ="Product Updated Successfully";
}
 localStorage.setItem("products", JSON.stringify(products));
displayproducts();

productName.value ="";
productPrice.value ="";
productQuantity.value ="";
});

function editproduct(index) {
   productName.value = products[index].name;
   productPrice.value=products[index].price;
   productQuantity.value=products[index].quantity;

   editindex = index;
   saveBtn.textContent = "Update product";
}
function deleteproduct (index) {
   products.splice(index,1);
   localStorage.setItem("products", JSON.stringify(products));
   displayproducts();
   message.textContent = "product Deleted";
}
   displayproducts();