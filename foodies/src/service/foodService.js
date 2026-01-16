import axios from 'axios';

const API_URL = 'http://localhost:8080/api/foods';

export const fetchFoodList = async () => {
    try {   
        const response = await axios.get(API_URL);          
        // For each food item, we need to fetch the image separately
        const foodsWithImages = await Promise.all(
            response.data.map(async (food) => {
                if (food.id) {
                    try {
                        const imageResponse = await axios.get(`${API_URL}/${food.id}/image-base64`, {
                            responseType: 'text'
                        });
                        return {
                            ...food,
                            imageUrl: imageResponse.data
                        };
                    } catch (imageError) {
                        console.error(`Error fetching image for food ${food.id}:`, imageError);
                        return { ...food, imageUrl: null };
                    }
                }
                return food;
            })
        );
        return foodsWithImages;
    } catch (error) {
        console.error('Error fetching food list:', error);  
        throw error;
    }       
};

// Optimized version: Get food list without images first
export const fetchFoodListBasic = async () => {
    try {   
        const response = await axios.get(API_URL);          
        return response.data;
    } catch (error) {
        console.error('Error fetching food list:', error);  
        throw error;
    }       
};

// Get food image separately
export const fetchFoodImage = async (id) => {
    try {
        const response = await axios.get(`${API_URL}/${id}/image-base64`, {
            responseType: 'text'
        });
        return response.data;
    } catch (error) {
        console.error(`Error fetching image for food ${id}:`, error);
        throw error;
    }
};

export const fetchFoodDetails = async(id) => {
    try {
        const foodResponse = await axios.get(`${API_URL}/${id}`);
        const imageResponse = await axios.get(`${API_URL}/${id}/image-base64`, {
            responseType: 'text'
        });
        return {
            ...foodResponse.data,
            imageUrl: imageResponse.data
        };
    } catch (error) {
        console.error('Error fetching food details:', error);  
        throw error;
    }
}