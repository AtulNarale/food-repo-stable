import React, { useContext, useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom'; 
import { fetchFoodDetails } from '../../service/foodService';
import { toast } from 'react-toastify';
import { StoreContext } from '../../context/StoreContext';

const FoodDetails = () => {
  const navigate = useNavigate();
  const { incrementQuantity } = useContext(StoreContext);
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const loadFoodDetails = async () => {
      try {
        const foodData = await fetchFoodDetails(id);
        setData(foodData);
      } catch (error) {
        toast.error('Error loading food details');
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      loadFoodDetails();
    }
  }, [id]);   

  const addToCart = () => {
    if (data) {
      incrementQuantity(data.id);
      navigate("/cart");
    }
  };

  if (loading) {
    return (
      <section className="py-5">
        <div className="container px-4 px-lg-5 my-5">
          <div className="row justify-content-center">
            <div className="col-12 text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="mt-3">Loading food details...</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (!data) {
    return (
      <section className="py-5">
        <div className="container px-4 px-lg-5 my-5">
          <div className="row justify-content-center">
            <div className="col-12 text-center py-5">
              <h4>Food item not found</h4>
              <button className="btn btn-primary mt-3" onClick={() => navigate('/')}>
                Go Back to Home
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-5">
      <div className="container px-4 px-lg-5 my-5">
        <div className="row gx-4 gx-lg-5 align-items-center">
          <div className="col-md-6">
            <div style={{ 
              height: '400px', 
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#f8f9fa',
              borderRadius: '8px'
            }}>
              {data.imageUrl && !imageError ? (
                <img 
                  className="card-img-top" 
                  src={data.imageUrl}
                  alt={data.name}
                  style={{ 
                    objectFit: 'cover',
                    width: '100%',
                    height: '100%'
                  }}
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className="text-center">
                  <i className="bi bi-image text-secondary" style={{ fontSize: '4rem' }}></i>
                  <p className="mt-2 text-muted">Image not available</p>
                </div>
              )}
            </div>
          </div>
          <div className="col-md-6">
            <div className="fs-5 mb-1">
              Category: <span className='badge text-bg-warning'>{data.category}</span>
            </div>
            <h1 className="display-5 fw-bolder">{data.name}</h1>
            <div className="fs-5 mb-2">
              <span>₹{data.price}</span>
            </div>
            <p className="lead"> 
              {data.description}
            </p>
            <div className="d-flex gap-2">
              <button className="btn btn-outline-dark flex-shrink-0" type="button" onClick={addToCart}>
                <i className="bi-cart-fill me-1"></i>
                Add to cart
              </button>
              <button className="btn btn-outline-primary flex-shrink-0" type="button" onClick={() => navigate('/')}>
                <i className="bi-arrow-left me-1"></i>
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FoodDetails;