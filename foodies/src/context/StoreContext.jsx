import React, { createContext, useState, useEffect, useCallback } from 'react';
import { fetchFoodListBasic, fetchFoodImage } from '../service/foodService.js';

export const StoreContext = createContext(null);

export const StoreContextProvider = (props) => {

 const [foodList, setFoodList] = useState([]);
 const [foodImages, setFoodImages] = useState({}); // Cache for images
 const [quantities, setQuantities] = useState({});
 const [loading, setLoading] = useState(false);

 const removeFromCart = (foodId) => {
   setQuantities((prevQuantities) => {
     const updatedQuantities = { ...prevQuantities };
     delete updatedQuantities[foodId];
     return updatedQuantities;
   });
 };

 const incrementQuantity = (foodId) => {
    setQuantities((prevQuantities) => ({
      ...prevQuantities,
      [foodId]: (prevQuantities[foodId] || 0) + 1,
    }));
  }

  const decrementQuantity = (foodId) => {
    setQuantities((prevQuantities) => {
      const currentQuantity = prevQuantities[foodId] || 0;    
      if (currentQuantity > 0) {
        return {
          ...prevQuantities,    
          [foodId]: currentQuantity - 1,
        };
      }
      return prevQuantities;
    });
  }

  // Load image for a specific food item
  const loadFoodImage = useCallback(async (foodId) => {
    if (!foodImages[foodId]) {
      try {
        const image = await fetchFoodImage(foodId);
        setFoodImages(prev => ({ ...prev, [foodId]: image }));
        return image;
      } catch (error) {
        console.error('Error loading image:', error);
        return null;
      }
    }
    return foodImages[foodId];
  }, [foodImages]);

  // Get image URL for a food item
  const getFoodImage = useCallback((foodId) => {
    return foodImages[foodId] || null;
  }, [foodImages]);

  // Preload images for first few items
  const preloadImages = useCallback(async (foods) => {
    const firstFew = foods.slice(0, 5); // Preload first 5 images
    const imagePromises = firstFew.map(food => loadFoodImage(food.id));
    await Promise.all(imagePromises);
  }, [loadFoodImage]);

  const contextValue = {
    foodList,
    foodImages,
    quantities,
    loading,
    incrementQuantity,
    decrementQuantity,
    removeFromCart,
    loadFoodImage,
    getFoodImage
  };

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const data = await fetchFoodListBasic();
        setFoodList(data);
        // Preload first few images
        await preloadImages(data);
      } catch (error) {
        console.error('Error loading food data:', error);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);    

  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};