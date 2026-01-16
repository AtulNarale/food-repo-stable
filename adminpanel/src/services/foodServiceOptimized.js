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
        return response.data;
    } catch (error) {
        console.log('Error fetching food list:', error);
        throw error;
    }
}

// Get image separately (lazy loading)
export const getFoodImage = async (id) => {
    try {
        const response = await axios.get(`${API_URL}/${id}/image-base64`, {
            responseType: 'text'
        });
        return response.data;
    } catch (error) {
        console.error(`Error fetching image for food ${id}:`, error);
        return null;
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