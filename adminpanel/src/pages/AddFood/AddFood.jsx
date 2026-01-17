import React, { useState, useEffect } from 'react';
import { assets } from '../../assets/assets';
import { addFood, getCategoryList } from '../../services/foodService';
import { toast } from 'react-toastify';

const AddFood = () => {
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [data, setData] = useState({
    name: '',
    description: '',
    category: '',
    price: ''
  });

  const fetchCategories = async () => {
    try {
      const categoryList = await getCategoryList();
      setCategories(categoryList);
      // Set default category if available
      if (categoryList.length > 0 && !data.category) {
        setData(prev => ({ ...prev, category: categoryList[0].name }));
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
      toast.error('Error loading categories');
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const onChangeHandler = (event) => {  
    const name = event.target.name;
    const value = event.target.value;
    setData(data => ({ ...data, [name]: value }));
  }

  const validateForm = () => {
    if (!image) {
      toast.error("Please upload an image");
      return false;
    }
    if (!data.name.trim()) {
      toast.error("Please enter food name");
      return false;
    }
    if (!data.description.trim()) {
      toast.error("Please enter description");
      return false;
    }
    if (!data.category) {
      toast.error("Please select a category");
      return false;
    }
    if (!data.price || parseFloat(data.price) <= 0) {
      toast.error("Please enter a valid price");
      return false;
    }
    return true;
  }

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      await addFood(data, image);
      toast.success("Food added successfully!");
      setData({
        name: '',
        description: '',
        category: categories.length > 0 ? categories[0].name : '',
        price: ''
      });
      setImage(null);
    } catch (error) {
      console.error('Error adding food:', error);
      toast.error(error.response?.data?.message || "Error while adding food");
    } finally {
      setLoading(false);
    }
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        toast.error("Please upload an image file");
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        toast.error("Image size should be less than 5MB");
        return;
      }
      setImage(file);
    }
  }

  return (
    <div className="mx-2 mt-2">
      <div className="row justify-content-center">
        <div className="card col-md-6">
          <div className="card-body">
            <h2 className="mb-4">Add Food</h2>
            <form onSubmit={onSubmitHandler}>
              <div className="mb-3 text-center">
                <label htmlFor="image" className="form-label d-block">
                  <div 
                    className="border rounded p-3 mb-2 d-inline-block" 
                    style={{ cursor: 'pointer' }}
                  >
                    {image ? (
                      <img 
                        src={URL.createObjectURL(image)} 
                        alt="Preview" 
                        style={{ maxWidth: '200px', maxHeight: '200px', objectFit: 'cover' }}
                        className="rounded"
                      />
                    ) : (
                      <div className="text-center">
                        <img src={assets.upload} alt="Upload" width={64} className="mb-2" />
                        <div className="text-muted">Click to upload food image</div>
                      </div>
                    )}
                  </div>
                </label>
                <input 
                  type="file" 
                  className="form-control" 
                  id="image" 
                  accept="image/*"
                  onChange={handleImageChange}
                  hidden 
                />
                {image && (
                  <div className="mt-2">
                    <small className="text-muted">{image.name} ({Math.round(image.size / 1024)} KB)</small>
                  </div>
                )}
              </div>

              <div className="mb-3">
                <label htmlFor="name" className="form-label">Name</label>
                <input 
                  type="text" 
                  placeholder="Chicken Biryani" 
                  className="form-control" 
                  id="name" 
                  required 
                  name='name'
                  onChange={onChangeHandler} 
                  value={data.name}
                />
              </div>
              
              <div className="mb-3">
                <label htmlFor="description" className="form-label">Description</label>
                <textarea 
                  className="form-control"
                  placeholder="Write description here..." 
                  id="description" 
                  rows="3" 
                  required 
                  name='description'
                  onChange={onChangeHandler} 
                  value={data.description}
                ></textarea>
              </div>

              <div className="mb-3">
                <label htmlFor="category" className="form-label">Category</label>
                <select 
                  name="category" 
                  id="category" 
                  className='form-control'
                  onChange={onChangeHandler} 
                  value={data.category}
                  disabled={categories.length === 0}
                >
                  {categories.length === 0 ? (
                    <option value="">Loading categories...</option>
                  ) : (
                    categories.map((category) => (
                      <option key={category.id} value={category.name}>
                        {category.name}
                      </option>
                    ))
                  )}
                </select>
                {categories.length === 0 && (
                  <div className="form-text">
                    No categories available. Please add categories first from the Categories page.
                  </div>
                )}
              </div>

              <div className="mb-3">
                <label htmlFor="price" className="form-label">Price (₹)</label>
                <input 
                  type="number" 
                  placeholder="200" 
                  name='price' 
                  id='price' 
                  className='form-control' 
                  min="1"
                  step="0.01"
                  onChange={onChangeHandler} 
                  value={data.price}
                />
              </div>

              <div className="d-flex gap-2">
                <button 
                  type="submit" 
                  className="btn btn-primary flex-grow-1"
                  disabled={loading || categories.length === 0}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Adding...
                    </>
                  ) : 'Save'}
                </button>
                <button 
                  type="button" 
                  className="btn btn-outline-secondary"
                  onClick={() => {
                    setData({
                      name: '',
                      description: '',
                      category: categories.length > 0 ? categories[0].name : '',
                      price: ''
                    });
                    setImage(null);
                  }}
                >
                  Reset
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AddFood;