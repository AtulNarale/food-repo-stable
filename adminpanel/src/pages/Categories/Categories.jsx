import React, { useState, useEffect } from 'react';
import { assets } from '../../assets/assets';
import { toast } from 'react-toastify';
import { addCategory, getCategoryList, deleteCategory } from '../../services/categoryService';
import './Categories.css';

const Categories = () => {
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [categoryList, setCategoryList] = useState([]);
  const [data, setData] = useState({
    name: '',
    description: ''
  });

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const categories = await getCategoryList();
      setCategoryList(categories);
    } catch (error) {
      toast.error('Error fetching categories');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setData(data => ({ ...data, [name]: value }));
  };

  const validateForm = () => {
    if (!image) {
      toast.error("Please upload an image for the category");
      return false;
    }
    if (!data.name.trim()) {
      toast.error("Please enter category name");
      return false;
    }
    if (!data.description.trim()) {
      toast.error("Please enter category description");
      return false;
    }
    return true;
  };

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      await addCategory(data, image);
      toast.success("Category added successfully!");
      setData({
        name: '',
        description: ''
      });
      setImage(null);
      await fetchCategories(); // Refresh the list
    } catch (error) {
      console.error('Error adding category:', error);
      const errorMessage = error.response?.data?.message || "Error while adding category";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        toast.error("Please upload an image file");
        return;
      }
      // Validate file size (2MB limit for category images)
      if (file.size > 2 * 1024 * 1024) {
        toast.error("Image size should be less than 2MB");
        return;
      }
      setImage(file);
    }
  };

  const handleDeleteCategory = async (id) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      try {
        await deleteCategory(id);
        toast.success('Category deleted successfully');
        await fetchCategories(); // Refresh the list
      } catch (error) {
        toast.error('Error deleting category');
        console.error('Error:', error);
      }
    }
  };

  return (
    <div className="container-fluid">
      <div className="row">
        {/* Left side - Add Category Form */}
        <div className="col-md-4">
          <div className="card mt-2">
            <div className="card-body">
              <h2 className="mb-4">Add Category</h2>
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
                          style={{ maxWidth: '150px', maxHeight: '150px', objectFit: 'cover' }}
                          className="rounded"
                        />
                      ) : (
                        <div className="text-center">
                          <img src={assets.upload} alt="Upload" width={64} className="mb-2" />
                          <div className="text-muted">Click to upload image</div>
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
                  <label htmlFor="name" className="form-label">Category Name</label>
                  <input 
                    type="text" 
                    placeholder="e.g., Biryani" 
                    className="form-control" 
                    id="name" 
                    required 
                    name="name"
                    onChange={onChangeHandler} 
                    value={data.name}
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="description" className="form-label">Description</label>
                  <textarea 
                    className="form-control" 
                    placeholder="Enter category description..." 
                    id="description" 
                    rows="3" 
                    required 
                    name="description"
                    onChange={onChangeHandler} 
                    value={data.description}
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Adding...
                    </>
                  ) : 'Add Category'}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Right side - Categories List */}
        <div className="col-md-8">
          <div className="mt-2">
            <div className="card">
              <div className="card-header d-flex justify-content-between align-items-center">
                <h4 className="mb-0">Categories List</h4>
                <span className="badge bg-primary">{categoryList.length} categories</span>
              </div>
              <div className="card-body">
                {loading && categoryList.length === 0 ? (
                  <div className="text-center py-5">
                    <div className="spinner-border text-primary" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                    <p className="mt-3">Loading categories...</p>
                  </div>
                ) : categoryList.length === 0 ? (
                  <div className="text-center py-5">
                    <i className="bi bi-tags text-muted" style={{ fontSize: '3rem' }}></i>
                    <h5 className="mt-3">No categories found</h5>
                    <p className="text-muted">Add your first category to get started</p>
                  </div>
                ) : (
                  <div className="table-responsive">
                    <table className="table table-hover">
                      <thead>
                        <tr>
                          <th>Image</th>
                          <th>Name</th>
                          <th>Description</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {categoryList.map((category) => (
                          <tr key={category.id}>
                            <td>
                              <div style={{ 
                                width: '50px', 
                                height: '50px',
                                overflow: 'hidden',
                                borderRadius: '4px'
                              }}>
                                {category.imageUrl ? (
                                  <img 
                                    src={category.imageUrl} 
                                    alt={category.name}
                                    style={{ 
                                      objectFit: 'cover',
                                      width: '100%',
                                      height: '100%'
                                    }}
                                  />
                                ) : (
                                  <div className="d-flex justify-content-center align-items-center h-100 bg-light">
                                    <i className="bi bi-image text-secondary"></i>
                                  </div>
                                )}
                              </div>
                            </td>
                            <td>
                              <strong>{category.name}</strong>
                            </td>
                            <td>
                              <p className="mb-0" style={{ maxWidth: '300px' }}>
                                {category.description.length > 100 
                                  ? `${category.description.substring(0, 100)}...` 
                                  : category.description}
                              </p>
                            </td>
                            <td>
                              <button 
                                className="btn btn-danger btn-sm"
                                onClick={() => handleDeleteCategory(category.id)}
                              >
                                <i className="bi bi-trash"></i> Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Categories;