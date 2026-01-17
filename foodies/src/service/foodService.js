import axios from 'axios';

const API_URL = 'http://localhost:8080/api/foods';
const CATEGORY_API_URL = 'http://localhost:8080/api/categories';

// Get basic food list without images
export const fetchFoodListBasic = async () => {
    try {   
        const response = await axios.get(API_URL);          
        return response.data;
    } catch (error) {
        console.error('Error fetching food list:', error);  
        throw error;
    }       
};

// Get food list with images - optimized version
export const fetchFoodList = async () => {
    try {   
        const response = await axios.get(API_URL);          
        return response.data;
    } catch (error) {
        console.error('Error fetching food list:', error);  
        throw error;
    }       
};

// Get image for a specific food item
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

// Get multiple images at once
export const fetchFoodImagesBatch = async (ids) => {
    try {
        const imagePromises = ids.map(id => 
            axios.get(`${API_URL}/${id}/image-base64`, {
                responseType: 'text'
            }).then(response => ({ id, image: response.data }))
            .catch(error => {
                console.error(`Error fetching image for food ${id}:`, error);
                return { id, image: null };
            })
        );
        
        const results = await Promise.all(imagePromises);
        const imageMap = {};
        results.forEach(({ id, image }) => {
            if (image) imageMap[id] = image;
        });
        return imageMap;
    } catch (error) {
        console.error('Error fetching images batch:', error);
        return {};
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

export const fetchCategories = async () => {
    try {
        const response = await axios.get(CATEGORY_API_URL);
        // Fetch images for each category in batch
        const categoriesWithImages = await Promise.all(
            response.data.map(async (category) => {
                if (category.id) {
                    try {
                        const imageResponse = await axios.get(`${CATEGORY_API_URL}/${category.id}/image-base64`, {
                            responseType: 'text'
                        });
                        return {
                            ...category,
                            icon: imageResponse.data
                        };
                    } catch (imageError) {
                        console.error(`Error fetching image for category ${category.id}:`, imageError);
                        return { ...category, icon: null };
                    }
                }
                return category;
            })
        );
        return categoriesWithImages;
    } catch (error) {
        console.error('Error fetching categories:', error);
        throw error;
    }
};