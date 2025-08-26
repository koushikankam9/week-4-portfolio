/* =======================
   To-Do List Logic
======================= */
const taskList = document.getElementById('taskList');
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function renderTasks() {
  taskList.innerHTML = '';
  tasks.forEach((task, index) => {
    let li = document.createElement('li');
    li.innerHTML = `${task} <button onclick="deleteTask(${index})">X</button>`;
    taskList.appendChild(li);
  });
}

function addTask() {
  const taskInput = document.getElementById('taskInput');
  if (taskInput.value) {
    tasks.push(taskInput.value);
    localStorage.setItem('tasks', JSON.stringify(tasks));
    taskInput.value = '';
    renderTasks();
  }
}

function deleteTask(index) {
  tasks.splice(index, 1);
  localStorage.setItem('tasks', JSON.stringify(tasks));
  renderTasks();
}

renderTasks();

/* =======================
   Product Listing Logic
======================= */
const products = [
  { name: "Laptop", category: "electronics", price: 700 },
  { name: "Shirt", category: "clothing", price: 30 },
  { name: "Phone", category: "electronics", price: 500 },
  { name: "Jeans", category: "clothing", price: 50 }
];

function displayProducts(items) {
  const productList = document.getElementById('productList');
  productList.innerHTML = '';
  items.forEach(p => {
    let card = document.createElement('div');
    card.className = 'card-product';
    card.innerHTML = `<h3>${p.name}</h3><p>Category: ${p.category}</p><p>Price: $${p.price}</p>`;
    productList.appendChild(card);
  });
}

function filterProducts() {
  let category = document.getElementById('categoryFilter').value;
  let sort = document.getElementById('sortPrice').value;
  let filtered = products.filter(p => category === 'all' || p.category === category);

  if (sort === 'low-high') filtered.sort((a, b) => a.price - b.price);
  if (sort === 'high-low') filtered.sort((a, b) => b.price - a.price);

  displayProducts(filtered);
}

filterProducts();
