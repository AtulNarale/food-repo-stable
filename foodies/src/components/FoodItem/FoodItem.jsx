import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { StoreContext } from '../../context/StoreContext.jsx';

const FoodItem = ({ name, description, id, price }) => {
    const { incrementQuantity, decrementQuantity, quantities, loadFoodImage, getFoodImage } = useContext(StoreContext);
    const [imageSrc, setImageSrc] = useState(null);
    const [imageLoading, setImageLoading] = useState(false);

    useEffect(() => {
        // Try to get image from cache first
        const cachedImage = getFoodImage(id);
        if (cachedImage) {
            setImageSrc(cachedImage);
        } else {
            // Load image if not cached
            loadImage();
        }
    }, [id, getFoodImage]);

    const loadImage = async () => {
        if (!imageSrc && !imageLoading) {
            setImageLoading(true);
            try {
                const image = await loadFoodImage(id);
                setImageSrc(image);
            } catch (error) {
                console.error('Error loading image:', error);
            } finally {
                setImageLoading(false);
            }
        }
    };

    const handleImageClick = (e) => {
        if (!imageSrc) {
            e.preventDefault();
            loadImage();
        }
    };

    return (
        <div className='col-12 col-sm-6 col-md-4 col-lg-3 mb-4 d-flex justify-content-center'>
            <div className='card' style={{ maxWidth: '320px' }}>
                <Link to={`/food/${id}`} onClick={handleImageClick}>
                    <div style={{ 
                        height: '200px', 
                        overflow: 'hidden',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: '#f8f9fa'
                    }}>
                        {imageSrc ? (
                            <img
                                src={imageSrc}
                                className='card-img-top'
                                alt={name}
                                style={{ 
                                    objectFit: 'cover',
                                    width: '100%',
                                    height: '100%'
                                }}
                            />
                        ) : imageLoading ? (
                            <div className="d-flex justify-content-center align-items-center h-100">
                                <div className="spinner-border spinner-border-sm text-secondary" role="status">
                                    <span className="visually-hidden">Loading...</span>
                                </div>
                            </div>
                        ) : (
                            <div 
                                className="d-flex flex-column justify-content-center align-items-center h-100"
                                style={{ cursor: 'pointer' }}
                                onClick={(e) => {
                                    e.preventDefault();
                                    loadImage();
                                }}
                            >
                                <i className="bi bi-image text-secondary mb-2" style={{ fontSize: '2rem' }}></i>
                                <small className="text-muted">Click to load image</small>
                            </div>
                        )}
                    </div>
                </Link>
                <div className='card-body'>
                    <h5 className='card-title'>{name}</h5>
                    <p className='card-text text-truncate' style={{ maxHeight: '3em' }}>{description}</p>
                    <div className='d-flex justify-content-between align-items-center'>
                        <span className='h5 mb-0'>₹{price}</span>
                        <div>
                            <i className='bi bi-star-fill text-warning'></i>
                            <i className='bi bi-star-fill text-warning'></i>
                            <i className='bi bi-star-fill text-warning'></i>
                            <i className='bi bi-star-fill text-warning'></i>
                            <i className='bi bi-star-half text-warning'></i>
                            <small className='text-muted'>(4.5)</small>
                        </div>
                    </div>
                </div>
                <div className='card-footer d-flex justify-content-between bg-light'>
                    <Link className='btn btn-primary btn-sm' to={`/food/${id}`}>View Food</Link>
                   {quantities[id] > 0 ? (
                        <div className='d-flex align-items-center'>
                            <button className='btn btn-danger btn-sm' onClick={() => decrementQuantity(id)}>-</button>
                            <span className='mx-2'>{quantities[id]}</span>
                            <button className='btn btn-success btn-sm' onClick={() => incrementQuantity(id)}>+</button>
                        </div>
                    ) : (
                        <button className='btn btn-success btn-sm' onClick={() => incrementQuantity(id)}>Add to Cart</button>
                    )}
                </div>
            </div>
        </div>
    )
}

export default FoodItem;