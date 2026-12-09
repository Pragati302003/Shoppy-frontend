
import React, { useEffect, useState } from 'react'
import './CSS/Products.css'
import { IoAdd, IoClose, IoCloudUploadOutline, IoTrashOutline } from "react-icons/io5";
import axios from 'axios';
import DashboardLayout from '../Components/DashboardLayout';

const Products = () => {

  const [showModal, setShowModal] = useState(false);
  const [categories, setCategories] = useState([]);
  const [images, setImages] = useState([]);

   

  const [product, setProduct] = useState({
    productName: '',
    productDescription: '',
    productPrice: '',
    category: '',
    images:[]
  });

    const fetchCategories = async () => {
      try {
        const res = await axios.get('http://localhost:4000/api/category/get-all',{
          headers:{
            'Authorization':localStorage.getItem('token')
          }
        });
        setCategories(res.data.category||res.data);
      } catch (error) {
        console.log(error);
      }
    };
  // Fetch Categories From API
  useEffect(() => {
    fetchCategories();
  },[]);

  // Handle Input Changes
  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value
    });
  };

  // Handle Multiple Images
  const handleImages = (e) => {
    const selectedImages = Array.from(e.target.files);
    setImages([...images, ...selectedImages]);
  };

  // Remove Image
  const removeImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
  };

  

  // Add Product
  const handleSubmit = async(e) => {
    e.preventDefault();


    try {
      const formData = new FormData()
      formData.append('productName',product.productName)
      formData.append('productDescription',product.productDescription)
      formData.append('productPrice',product.productPrice)
      formData.append('productCategory',product.category)
      
      images.forEach((img)=>{
        formData.append('productImage',img)
      })

      const res = await axios.post('http://localhost:4000/api/product/add',formData,{
        headers:{
          'Authorization':localStorage.getItem('token')
        }
      })
      console.log(res);
      
      
      
    } catch (error) {
      console.log(error);
      
      
    }


    const productData = {
      ...product,
      images
    };

    console.log("Product Details:", productData);

    setProduct({
      productName: '',
      productDescription: '',
      productPrice: '',
      category: '',
      images:[]
    });

    setImages([]);
    setShowModal(false);
  };

  return (
    <DashboardLayout>
      <div className="products-page">

      <div className="products-header">
        <h2>All Products</h2>

        <button
          className="add-product-btn"
          onClick={() => setShowModal(true)}
        >
          <IoAdd />
          Add Product
        </button>
      </div>

      {showModal && (
        <div className="product-modal-overlay">
          <div className="product-modal">

            <div className="product-modal-header">
              <div>
                <h2>Add New Product</h2>
                <p>Enter product details below</p>
              </div>

              <button
                className="close-modal-btn"
                onClick={() => setShowModal(false)}
              >
                <IoClose />
              </button>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="product-form-group">
                <label>Product Name</label>
                <input
                  type="text"
                  name="productName"
                  placeholder="Enter product name"
                  value={product.productName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="product-form-group">
                <label>Product Description</label>
                <textarea
                  name="productDesc"
                  placeholder="Enter product description"
                  value={product.productDescription}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="product-form-row">

                <div className="product-form-group">
                  <label>Product Price (₹)</label>
                  <input
                    type="number"
                    name="productPrice"
                    placeholder="Enter price"
                    min="0"
                    value={product.productPrice}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="product-form-group">
                  <label>Category</label>
                  <select
                    name="category"
                    value={product?.category?.categoryName}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Category</option>

                    {categories.map((cat, index) => (
                      <option key={cat._id || index} value={cat._id || cat.categoryName}>
                        {cat.categoryName}
                      </option>
                    ))}
                  </select>
                </div>

              </div>

              <div className="product-form-group">
                <label>Product Images</label>

                <label className="image-upload-box">
                  <IoCloudUploadOutline />
                  <span>Click to upload images</span>
                  <small>You can select multiple images</small>

                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImages}
                  />
                </label>

                <div className="product-image-preview">
                  {images.map((img, index) => (
                    <div className="preview-image" key={index}>
                      <img src={URL.createObjectURL(img)} alt="Product" />

                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                      >
                        <IoTrashOutline />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="product-modal-actions">
                <button
                  type="button"
                  className="cancel-product-btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="save-product-btn">
                  Add Product
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
    </DashboardLayout>
  )
}

export default Products
