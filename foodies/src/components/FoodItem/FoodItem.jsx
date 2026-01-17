import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { StoreContext } from '../../context/StoreContext.jsx';
import './FoodItem.css'; // Import the CSS

const FoodItem = ({ name, description, id, price }) => {
    const { incrementQuantity, decrementQuantity, quantities, foodImages, loadFoodImage, imagesLoading } = useContext(StoreContext);
    const [imageLoading, setImageLoading] = useState(false);
    const [imageSrc, setImageSrc] = useState(null);
    const [imageError, setImageError] = useState(false);

    // Check if image is already loaded or load it
    useEffect(() => {
        const loadImage = async () => {
            // If image already exists in cache
            if (foodImages[id]) {
                setImageSrc(foodImages[id]);
                return;
            }
            
            // If image is not in cache and not already loading
            if (!foodImages[id] && !imageLoading) {
                setImageLoading(true);
                try {
                    const image = await loadFoodImage(id);
                    setImageSrc(image);
                } catch (error) {
                    console.error('Error loading image:', error);
                    setImageError(true);
                } finally {
                    setImageLoading(false);
                }
            }
        };

        loadImage();
    }, [id, foodImages, loadFoodImage]);

    return (
        <div className='col-12 col-sm-6 col-md-4 col-lg-3 mb-4'>
            <div className='card h-100 food-item-card'>
                {/* Image Container */}
                <Link to={`/food/${id}`} className='text-decoration-none'>
                    <div className='food-image-container'>
                        {imageSrc && !imageError ? (
                            <img
                                src={imageSrc}
                                className='card-img-top'
                                alt={name}
                                loading="lazy"
                                onError={() => setImageError(true)}
                            />
                        ) : (imageLoading || imagesLoading) ? (
                            <div className="d-flex justify-content-center align-items-center h-100 w-100">
                                <div className="spinner-border spinner-border-sm text-secondary" role="status">
                                    <span className="visually-hidden">Loading...</span>
                                </div>
                            </div>
                        ) : (
                            <div className="d-flex flex-column justify-content-center align-items-center h-100 w-100">
                                <i className="bi bi-image text-secondary mb-2" style={{ fontSize: '2rem' }}></i>
                                <small className="text-muted">Loading image...</small>
                            </div>
                        )}
                    </div>
                </Link>
                
                {/* Card Body */}
                <div className='card-body d-flex flex-column card-body-min-height'>
                    <h5 className='card-title mb-2 text-truncate-2'>
                        {name}
                    </h5>
                    
                    <p className='card-text text-muted mb-3 flex-grow-1 text-truncate-3'>
                        {description}
                    </p>
                    
                    <div className='d-flex justify-content-between align-items-center mt-auto'>
                        <span className='h5 mb-0 food-price'>₹{price}</span>
                        <div className='d-flex align-items-center rating-stars'>
                            <i className='bi bi-star-fill text-warning me-1'></i>
                            <i className='bi bi-star-fill text-warning me-1'></i>
                            <i className='bi bi-star-fill text-warning me-1'></i>
                            <i className='bi bi-star-fill text-warning me-1'></i>
                            <i className='bi bi-star-half text-warning me-1'></i>
                            <small className='text-muted'>(4.5)</small>
                        </div>
                    </div>
                </div>
                
                {/* Card Footer */}
                <div className='card-footer bg-light d-flex justify-content-between align-items-center'>
                    <Link className='btn btn-primary btn-sm' to={`/food/${id}`}>
                        View Food
                    </Link>
                   
                    {quantities[id] > 0 ? (
                        <div className='d-flex align-items-center quantity-controls'>
                            <button 
                                className='btn btn-sm p-0 border-0'
                                onClick={() => decrementQuantity(id)}
                            >
                                <i className='bi bi-dash text-danger'></i>
                            </button>
                            <span className='mx-2 fw-bold'>{quantities[id]}</span>
                            <button 
                                className='btn btn-sm p-0 border-0'
                                onClick={() => incrementQuantity(id)}
                            >
                                <i className='bi bi-plus text-success'></i>
                            </button>
                        </div>
                    ) : (
                        <button 
                            className='btn btn-success btn-sm d-flex align-items-center'
                            onClick={() => incrementQuantity(id)}
                        >
                            <i className='bi bi-cart-plus me-1'></i>
                            Add to Cart
                        </button>
                    )}
                </div>
            </div>
        </div>
    )
}

export default FoodItem;