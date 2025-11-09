
const input = document.getElementById('itemInput');
const addBtn = document.getElementById('addBtn');
const list = document.getElementById('itemList');
const API_URL = '/api/items';

async function fetchItems() {
  const res = await fetch(API_URL);
  const data = await res.json();
  list.innerHTML = '';
  data.forEach(item => {
    const li = document.createElement('li');
    const span = document.createElement('span');
    span.textContent = item.name;
    li.appendChild(span);
    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.onclick = () => editItem(item.id, prompt('Edit item:', item.name));
    const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.onclick = () => deleteItem(item.id);
    li.appendChild(editBtn);
    li.appendChild(delBtn);
    list.appendChild(li);
  });
}

async function addItem() {
  const name = input.value.trim();
  if (!name) return;
  await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name })
  });
  input.value = '';
  fetchItems();
}

async function editItem(id, newName) {
  if (!newName) return;
  await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: newName })
  });
  fetchItems();
}

async function deleteItem(id) {
  await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  fetchItems();
}

addBtn.onclick = addItem;
fetchItems();
