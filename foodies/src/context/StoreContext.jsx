import React, { createContext, useState, useEffect, useCallback } from 'react';
import { fetchFoodListBasic, fetchCategories, fetchFoodImage } from '../service/foodService.js';

export const StoreContext = createContext(null);

export const StoreContextProvider = (props) => {

 const [foodList, setFoodList] = useState([]);
 const [categories, setCategories] = useState([]);
 const [foodImages, setFoodImages] = useState({});
 const [quantities, setQuantities] = useState({});
 const [loading, setLoading] = useState(false);
 const [imagesLoading, setImagesLoading] = useState(false);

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

  // Load images for all food items
  const loadAllFoodImages = useCallback(async (foods) => {
    setImagesLoading(true);
    try {
      const imagePromises = foods.map(async (food) => {
        try {
          const image = await fetchFoodImage(food.id);
          return { id: food.id, image };
        } catch (error) {
          console.error(`Error loading image for food ${food.id}:`, error);
          return { id: food.id, image: null };
        }
      });
      
      const images = await Promise.all(imagePromises);
      const newFoodImages = {};
      images.forEach(({ id, image }) => {
        if (image) newFoodImages[id] = image;
      });
      
      setFoodImages(prev => ({ ...prev, ...newFoodImages }));
    } catch (error) {
      console.error('Error loading food images:', error);
    } finally {
      setImagesLoading(false);
    }
  }, []);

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

  const contextValue = {
    foodList,
    categories,
    foodImages,
    quantities,
    loading,
    imagesLoading,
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
        // Load food list
        const foodData = await fetchFoodListBasic();
        setFoodList(foodData);
        
        // Load categories
        const categoryData = await fetchCategories();
        setCategories(categoryData);
        
        // Automatically load images for all food items
        if (foodData.length > 0) {
          loadAllFoodImages(foodData);
        }
        
      } catch (error) {
        console.error('Error loading data:', error);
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