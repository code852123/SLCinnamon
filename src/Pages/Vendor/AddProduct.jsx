import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function AddProduct() {
  const [product, setProduct] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    image: null
  });
  
  const [preview, setPreview] = useState(null);
  
  const handleChange = (e) => {
    const { id, value } = e.target;
    setProduct({
      ...product,
      [id]: value
    });
  };
  
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProduct({
        ...product,
        image: file
      });
      
      // Create a preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Product to submit:', product);
    // Reset form after submission
    setProduct({
      name: '',
      description: '',
      price: '',
      category: '',
      image: null
    });
    setPreview(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="container mx-auto px-4 py-3">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <Link to="/vendor/dashboard" className="text-gray-500 hover:text-primary-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
                </svg>
              </Link>
              <h1 className="text-xl font-bold text-gray-800">Add New Product</h1>
            </div>
            <div>
              <Link to="/vendor/products" className="text-sm text-primary-600 hover:text-primary-700">
                View All Products
              </Link>
            </div>
          </div>
        </div>
      </nav>
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white shadow-md rounded-lg overflow-hidden">
            <div className="p-6">
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="md:col-span-2 space-y-6">
                    <div>
                      <label className="form-label" htmlFor="name">
                        Product Name
                      </label>
                      <input
                        className="form-input"
                        id="name"
                        type="text"
                        placeholder="Enter product name"
                        value={product.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="form-label" htmlFor="description">
                        Description
                      </label>
                      <textarea
                        className="form-input"
                        id="description"
                        placeholder="Enter product description"
                        rows="4"
                        value={product.description}
                        onChange={handleChange}
                        required
                      ></textarea>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="form-label" htmlFor="price">
                          Price ($)
                        </label>
                        <input
                          className="form-input"
                          id="price"
                          type="number"
                          placeholder="Enter price"
                          step="0.01"
                          min="0"
                          value={product.price}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      
                      <div>
                        <label className="form-label" htmlFor="category">
                          Category
                        </label>
                        <select
                          className="form-input"
                          id="category"
                          value={product.category}
                          onChange={handleChange}
                          required
                        >
                          <option value="">Select a category</option>
                          <option value="electronics">Electronics</option>
                          <option value="clothing">Clothing</option>
                          <option value="furniture">Furniture</option>
                          <option value="books">Books</option>
                          <option value="toys">Toys & Games</option>
                          <option value="beauty">Beauty & Personal Care</option>
                          <option value="sports">Sports & Outdoors</option>
                          <option value="food">Food & Beverages</option>
                        </select>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="form-label" htmlFor="stock">
                          Stock Quantity
                        </label>
                        <input
                          className="form-input"
                          id="stock"
                          type="number"
                          placeholder="Enter quantity"
                          min="0"
                        />
                      </div>
                      
                      <div>
                        <label className="form-label" htmlFor="sku">
                          SKU (Optional)
                        </label>
                        <input
                          className="form-input"
                          id="sku"
                          type="text"
                          placeholder="Enter SKU"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <label className="form-label" htmlFor="image">
                      Product Image
                    </label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                      {preview ? (
                        <div className="mb-3">
                          <img src={preview} alt="Preview" className="mx-auto h-40 object-contain" />
                        </div>
                      ) : (
                        <div className="py-8">
                          <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                          </svg>
                        </div>
                      )}
                      <input
                        className="hidden"
                        id="image"
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                      />
                      <label htmlFor="image" className="btn btn-outline mt-2 inline-block cursor-pointer">
                        {preview ? 'Change Image' : 'Upload Image'}
                      </label>
                      <p className="text-xs text-gray-500 mt-1">
                        Supported formats: JPG, PNG, GIF. Max size: 5MB
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-8 border-t border-gray-200 pt-6 flex justify-between">
                  <Link
                    to="/vendor/products"
                    className="btn btn-outline"
                  >
                    Cancel
                  </Link>
                  <button
                    className="btn btn-primary"
                    type="submit"
                  >
                    Add Product
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddProduct;
