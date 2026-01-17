import React, { useContext } from 'react';
import { StoreContext } from '../../context/StoreContext';
import FoodItem from '../FoodItem/FoodItem';

const FoodDisplay = ({ category, searchText }) => {
  const { foodList, loading, imagesLoading } = useContext(StoreContext);

  const filteredFoods = (foodList || []).filter(
    (food) =>
      (category === 'All' || food.category === category) &&
      food.name?.toLowerCase().includes(searchText.toLowerCase())
  );

  if (loading) {
    return (
      <div className="container mt-4">
        <div className="row justify-content-center">
          <div className="col-12 text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3">Loading food items...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
        {filteredFoods.length > 0 ? (
          filteredFoods.map((food, index) => (
            <FoodItem
              key={food.id || index}
              name={food.name}
              description={food.description}
              id={food.id}
              price={food.price}
            />
          ))
        ) : (
          <div className="col-12">
            <div className="card">
              <div className="card-body text-center py-5">
                <i className="bi bi-search text-muted" style={{ fontSize: '3rem' }}></i>
                <h4 className="text-muted mt-3">No food items found</h4>
                <p className="text-muted">Try selecting a different category or search term</p>
              </div>
            </div>
          </div>
        )}
      </div>
      {imagesLoading && filteredFoods.length > 0 && (
        <div className="row mt-3">
          <div className="col-12 text-center">
            <div className="alert alert-info d-inline-flex align-items-center" role="alert">
              <div className="spinner-border spinner-border-sm me-2" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              Loading images...
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FoodDisplay;