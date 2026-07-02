const API_URL = '/api/products';
const productsDiv = document.getElementById('products');
const form = document.getElementById('productForm');

// Fetch and display all products
async function loadProducts() {
  try {
    const res = await fetch(API_URL);
    const products = await res.json();

    productsDiv.innerHTML = '';

    if (products.length === 0) {
      productsDiv.innerHTML = '<p>No products yet. Add one above!</p>';
      return;
    }

    products.forEach((product) => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.innerHTML = `
        <img src="${product.image || 'https://via.placeholder.com/200'}" alt="${product.name}" />
        <h3>${product.name}</h3>
        <p>${product.description || ''}</p>
        <p class="price">₹${product.price}</p>
        <p>Stock: ${product.stock}</p>
        <button onclick="deleteProduct('${product._id}')">Delete</button>
      `;
      productsDiv.appendChild(card);
    });
  } catch (error) {
    console.error('Error loading products:', error);
    productsDiv.innerHTML = '<p>Failed to load products.</p>';
  }
}

// Add new product
form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const newProduct = {
    name: document.getElementById('name').value,
    description: document.getElementById('description').value,
    price: Number(document.getElementById('price').value),
    stock: Number(document.getElementById('stock').value) || 0,
    image: document.getElementById('image').value,
  };

  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newProduct),
    });

    if (!res.ok) throw new Error('Failed to add product');

    form.reset();
    loadProducts();
  } catch (error) {
    console.error('Error adding product:', error);
    alert('Failed to add product');
  }
});

// Delete product
async function deleteProduct(id) {
  if (!confirm('Delete this product?')) return;

  try {
    const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete product');
    loadProducts();
  } catch (error) {
    console.error('Error deleting product:', error);
    alert('Failed to delete product');
  }
}

// Initial load
loadProducts();