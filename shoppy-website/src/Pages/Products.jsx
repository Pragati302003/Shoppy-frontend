
import React, { useEffect, useState } from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import axios from 'axios'
import './CSS/Products.css'

const Products = () => {

  const [products, setProducts] = useState([])

  const [showModal, setShowModal] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(null)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  })

  const fetchProducts = async () => {
    try {
      const res = await axios.get('http://localhost:4000/api/product/get-all')
      setProducts(res.data.products)
      console.log(res.data.products)



    } catch (error) {
      console.log(error)
    }

  }




  useEffect(() => {
    fetchProducts()
  }, [])

  // Buy Button Function
  const handleBuy = (product) => {
    setSelectedProduct(product)
    setShowModal(true)
  }

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  // Place Order Function
  const handlePlaceOrder = async(e) => {
    e.preventDefault()

    console.log("Product ID:", selectedProduct._id)
    console.log("Customer Details:", formData)
    console.log("Total Amount:", selectedProduct.productPrice)

    // Before modal closes
    
    const res = await axios.post('http://localhost:4000/api/order/create',{
      productId:selectedProduct._id,
      name:formData.name,
      email:formData.email,
      phone:formData.phone,
      address:formData.address,
    })

    console.log(res);

    const opt = {
      key:res.data.key,
      amount:res.data.order.amount,
      currency:'INR',
      name:"My Store",
      description:"Order Payment",
      order_id:res.data.order.id,
      handler:async(response)=>{
        const res = await axios.post('http://localhost:4000/api/order/verify',response)
        console.log(res.data);

        
        
      }
    }

    const payment = new window.Razorpay(opt)
    payment.open()
    

    // setShowModal(false)

    

    setFormData({
      name: '',
      email: '',
      phone: '',
      address: ''
    })

    setSelectedProduct(null)
  }

  return (
    <>
      <Header />

      <div className="products-page">

        <div className="products-heading">
          <h1>Our Products</h1>
          <p>Explore our latest collection</p>
        </div>

        <div className="products-container">

          {products.length > 0 ? (
            products.map((item, index) => (

              <div className="product-card" key={item._id || index}>

                <div className="product-image">
                  <img
                    src={`http://localhost:4000/${item.image?.[0]}`}
                    alt={item.productName}
                  />
                </div>

                <div className="product-info">

                  <h3>{item.productName}</h3>
                  

                  <p className="product-description">
                    {item.productDescription}
                  </p>

                  <p>{item.productCategory.categoryName}</p><br/>

                  <h2 className="product-price">
                    ₹{item.productPrice}
                  </h2>


                  <button
                    className="buy-btn"
                    onClick={() => handleBuy(item)}
                  >
                    Buy Now
                  </button>

                </div>

              </div>

            ))
          ) : (
            <p className="no-products">No Products Available</p>
          )}

        </div>

      </div>

      {/* Order Modal */}

      {showModal && selectedProduct && (

        <div className="order-modal-overlay">

          <div className="order-modal">

            <button
              className="modal-close"
              onClick={() => {
                setShowModal(false)
                setSelectedProduct(null)
              }}
            >
              &times;
            </button>

            <h2>Place Your Order</h2>

            <p className="modal-subtitle">
              Enter your details to continue
            </p>

            <div className="modal-product-info">
              <h3>{selectedProduct.productName}</h3>
              <h3>₹{selectedProduct.productPrice}</h3>
            </div>

            <form onSubmit={handlePlaceOrder}>

              <input
                type="text"
                name="name"
                placeholder="Enter Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Enter Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <input
                type="tel"
                name="phone"
                placeholder="Enter Phone Number"
                value={formData.phone}
                onChange={handleChange}
                pattern="[0-9]{10}"
                maxLength="10"
                required
              />

              <textarea
                name="address"
                placeholder="Enter Your Address"
                value={formData.address}
                onChange={handleChange}
                required
              />

              <div className="modal-total">
                <span>Total Amount</span>
                <strong>₹{selectedProduct.productPrice}</strong>
              </div>

              <button type="submit" className="place-order-btn">
                Place Order
              </button>

            </form>

          </div>

        </div>

      )}

      <Footer />
    </>
  )
}

export default Products
