import React, { useContext, useState, useEffect } from 'react';
import './Cart.css';
import { StoreContext } from '../../context/StoreContext.jsx';
import { Link, useNavigate } from 'react-router-dom';
import { calculateCartTotals } from '../../util/CartUtils';

const Cart = () => {
    const navigate = useNavigate();
    const { foodList, quantities, incrementQuantity, decrementQuantity, removeFromCart, loadFoodImage } = useContext(StoreContext);
    const [cartImages, setCartImages] = useState({});
    
    const cartItems = foodList.filter(food => quantities[food.id] > 0);
    
    const { subtotal, shipping, tax, total } = calculateCartTotals(cartItems, quantities);

    // Load images for cart items using context method
    useEffect(() => {
        const loadCartImages = async () => {
            const newImages = {};
            for (const item of cartItems) {
                if (!cartImages[item.id]) {
                    try {
                        const image = await loadFoodImage(item.id);
                        if (image) {
                            newImages[item.id] = image;
                        }
                    } catch (error) {
                        console.error(`Error loading image for ${item.id}:`, error);
                    }
                }
            }
            if (Object.keys(newImages).length > 0) {
                setCartImages(prev => ({ ...prev, ...newImages }));
            }
        };

        if (cartItems.length > 0) {
            loadCartImages();
        }
    }, [cartItems, loadFoodImage]);

    return (
        <div className="container py-5">
            <h1 className="mb-5">Your Shopping Cart</h1>
            <div className="row">
                <div className="col-lg-8">
                    {
                        cartItems.length === 0 ? (
                            <div className="card mb-4">
                                <div className="card-body text-center py-5">
                                    <i className="bi bi-cart-x text-muted" style={{ fontSize: '3rem' }}></i>
                                    <h4 className="mt-3">Your cart is empty</h4>
                                    <p className="text-muted">Add some delicious food items to your cart!</p>
                                </div>
                            </div>
                        ) : (
                            <div className="card mb-4">
                                <div className="card-body">
                                    {cartItems.map((food) => (
                                        <div key={food.id} className="row cart-item mb-3 align-items-center">
                                            <div className="col-md-3">
                                                <div style={{ 
                                                    width: '100px', 
                                                    height: '100px',
                                                    overflow: 'hidden',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    backgroundColor: '#f8f9fa',
                                                    borderRadius: '4px'
                                                }}>
                                                    {cartImages[food.id] ? (
                                                        <img
                                                            src={cartImages[food.id]}
                                                            alt={food.name}
                                                            className="img-fluid rounded"
                                                            style={{ 
                                                                objectFit: 'cover',
                                                                width: '100%',
                                                                height: '100%'
                                                            }}
                                                        />
                                                    ) : (
                                                        <div 
                                                            className="text-center"
                                                            style={{ cursor: 'pointer' }}
                                                            onClick={async () => {
                                                                try {
                                                                    const image = await loadFoodImage(food.id);
                                                                    if (image) {
                                                                        setCartImages(prev => ({ ...prev, [food.id]: image }));
                                                                    }
                                                                } catch (error) {
                                                                    console.error('Error loading image:', error);
                                                                }
                                                            }}
                                                        >
                                                            <i className="bi bi-image text-secondary"></i>
                                                            <small className="d-block text-muted">Click to load</small>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="col-md-5">
                                                <h5 className="card-title">{food.name}</h5>
                                                <p className="text-muted">Category: {food.category}</p>
                                                <p className="text-muted mb-0">₹{food.price} each</p>
                                            </div>
                                            <div className="col-md-2">
                                                <div className="input-group" style={{ maxWidth: '120px' }}>
                                                    <button
                                                        className="btn btn-outline-secondary btn-sm"
                                                        type="button"
                                                        onClick={() => decrementQuantity(food.id)}
                                                    >
                                                        -
                                                    </button>

                                                    <input
                                                        type="text"
                                                        className="form-control form-control-sm text-center"
                                                        value={quantities[food.id]}
                                                        readOnly
                                                        style={{ width: '40px' }}
                                                    />
                                                    <button
                                                        className="btn btn-outline-secondary btn-sm"
                                                        type="button"
                                                        onClick={() => incrementQuantity(food.id)}
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="col-md-2 text-end">
                                                <p className="fw-bold">₹{(food.price * quantities[food.id]).toFixed(2)}</p>
                                                <button 
                                                    className="btn btn-sm btn-outline-danger" 
                                                    type="button" 
                                                    onClick={() => removeFromCart(food.id)}
                                                >
                                                    <i className="bi bi-trash"></i> Remove
                                                </button>
                                            </div>
                                            <hr className="mt-3" />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )
                    }

                    <div className="text-start mb-4">
                        <Link to="/" className="btn btn-outline-primary">
                            <i className="bi bi-arrow-left me-2"></i>
                            Continue Shopping
                        </Link>
                    </div>
                </div>

                <div className="col-lg-4">
                    <div className="card cart-summary sticky-top" style={{ top: '20px' }}>
                        <div className="card-body">
                            <h5 className="card-title mb-4">Order Summary</h5>
                            <div className="d-flex justify-content-between mb-3">
                                <span>Subtotal ({cartItems.length} items)</span>
                                <span>₹{subtotal.toFixed(2)}</span>
                            </div>
                            <div className="d-flex justify-content-between mb-3">
                                <span>Shipping</span>
                                <span>₹{subtotal === 0 ? 0.0 : shipping.toFixed(2)}</span>
                            </div>
                            <div className="d-flex justify-content-between mb-3">
                                <span>Tax (10%)</span>
                                <span>₹{tax.toFixed(2)}</span>
                            </div>
                            <hr />
                            <div className="d-flex justify-content-between mb-4">
                                <strong>Total</strong>
                                <strong>₹{subtotal === 0 ? 0.0 : total.toFixed(2)}</strong>
                            </div>
                            <button
                                className="btn btn-primary w-100 py-2"
                                disabled={cartItems.length === 0} 
                                onClick={() => navigate('/order')}
                            >
                                <i className="bi bi-credit-card me-2"></i>
                                Proceed to Checkout
                            </button>
                            {cartItems.length === 0 && (
                                <p className="text-muted text-center mt-2 small">
                                    Add items to your cart to checkout
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;