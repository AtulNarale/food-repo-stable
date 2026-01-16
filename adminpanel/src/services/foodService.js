import axios from "axios";

const API_URL = 'http://localhost:8080/api/foods';

export const addFood = async (foodData, image) => {
    const formData = new FormData();
    formData.append('food', JSON.stringify(foodData));
    formData.append('file', image);

    try {
        const response = await axios.post(API_URL, formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    } catch (error) {
        console.log('Error adding food:', error);
        throw error;
    }
}

export const getFoodList = async () => {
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
        console.log('Error fetching food list:', error);
        throw error;
    }
}

// Alternative: Get food list without images (for better performance)
export const getFoodListWithoutImages = async () => {
    try {
        const response = await axios.get(API_URL);
        return response.data;
    } catch (error) {
        console.log('Error fetching food list:', error);
        throw error;
    }
}

// Get food item with image
export const getFoodWithImage = async (id) => {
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
        console.log('Error fetching food with image:', error);
        throw error;
    }
}

export const deleteFood = async (id) => {
    try {
        const response = await axios.delete(API_URL + `/${id}`);
        return response.status === 204;
    } catch (error) {
        console.log('Error while deleting food item', error);
        throw error;
    }
}