
import React, { useEffect, useState } from "react";
import "./CSS/Category.css";
import DashboardLayout from "../Components/DashboardLayout";
import axios from 'axios'

const AllCategories = () => {

  const [showModal, setShowModal] = useState(false);
  const [categoryName, setCategoryName] = useState("");


  //sc
  const [image,setImage] = useState(null)

  const [category,setCategory] = useState([])
  


  //   jis nam se backedn se data gyaa vo likho
//   While sending image we neeed to use this
// Jitne bhi fields frontend se bhejne hai
    const formData = new FormData()

    formData.append('categoryName',categoryName)
    formData.append('image',image)



  const handleAddCategory = async(e) => {
    e.preventDefault();
   try {
    const res = await axios.post('http://localhost:4000/api/category/add',formData,{
        headers:{
            'Authorization':localStorage.getItem('token')
        }
    })
    console.log(res);
    alert('Category added successfully') 
   } catch (error) {
    console.log(error); 
   }

   

    setCategoryName("");
    setShowModal(false);
  };

  // To show all categories
  const fetchCategory = async()=>{
    try {
      const res = await axios.get('http://localhost:4000/api/category/get-all',{
        headers:{
          'Authorization':localStorage.getItem('token')
        }
      })
      console.log(res);
      setCategory(res.data.category)      //res ke andr data ke andr category ke andr sare category(data) ki arrays hai
    } catch (error) {
      console.log(error);  
    }
  }

  

  useEffect(()=>{
    if(!localStorage.getItem('token')){
      window.location.href='/'
    }else{
      fetchCategory()
    }
    
  },[])

  return (
    <>
    <DashboardLayout>
        <div className="categories-page">

      <div className="categories-header">
        <h2>All Categories</h2>

        <button
          className="add-category-btn"
          onClick={() => setShowModal(true)}
        >
          + Add Category
        </button>
      </div>
      <br/><br/>
      <table border='1' cellSpacing='0' cellPadding='0' width='100%'>
        <tr>
          <th>Sr.No</th>
          <th>Category Name</th>
          <th>Category Image</th>
          <th colSpan={2}>Action</th>
        </tr>
        <tbody>
          {/* Fetch data...and show on ui..pass data and index...and i made a key to uniqely indentify data */}
           {  
              category.map((data,i)=>(
                  <tr key={i}>
                  <td>{i+1}</td>
                  <td>{data.categoryName}</td>
                  <td><img src={data.image} width='100px' height='100px' alt="" /></td>
                  <td>
                    <button>Edit</button>
                    <button>Delete</button>
                  </td>
                </tr>
              ))
            }

            

          
        </tbody>
      </table>

      {showModal && (
        <div className="category-modal-overlay">

          <div className="category-modal">

            <div className="modal-header">
              <h3>Add New Category</h3>

              <button
                className="modal-close"
                onClick={() => setShowModal(false)}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleAddCategory}>

              <label>Category Name</label>

              <input
                type="text"
                placeholder="Enter category name"
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
                required
              /><br/><br/>

              <label>Category Image</label>

              <input
                type="file"
                placeholder="Enter category image"
                onChange={(e) => setImage(e.target.files[0])}
                required
              />

              <div className="modal-buttons">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="save-category-btn">
                  Add Category
                </button>
              </div>

            </form>

          </div>

        </div>
      )}

    </div>

    
    </DashboardLayout>
    </>
  );
};

export default AllCategories;
