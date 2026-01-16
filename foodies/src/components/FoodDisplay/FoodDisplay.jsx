import React, { useContext } from 'react';
import { StoreContext } from '../../context/StoreContext';
import FoodItem from '../FoodItem/FoodItem';

const FoodDisplay = ({ category, searchText }) => {
  const { foodList, loading } = useContext(StoreContext);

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
      <div className="row">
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
          <div className="text-center mt-4 col-12">
            <div className="card">
              <div className="card-body">
                <h4 className="text-muted">No food items found</h4>
                <p className="text-muted">Try selecting a different category or search term</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FoodDisplay;