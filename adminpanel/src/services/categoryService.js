import axios from "axios";

const API_URL = 'http://localhost:8080/api/categories';

export const addCategory = async (categoryData, image) => {
    const formData = new FormData();
    formData.append('category', JSON.stringify(categoryData));
    formData.append('file', image);

    try {
        const response = await axios.post(API_URL, formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    } catch (error) {
        console.log('Error adding category:', error);
        throw error;
    }
}

export const getCategoryList = async () => {
    try {
        const response = await axios.get(API_URL);
        // Get images for each category
        const categoriesWithImages = await Promise.all(
            response.data.map(async (category) => {
                if (category.id) {
                    try {
                        const imageResponse = await axios.get(`${API_URL}/${category.id}/image-base64`, {
                            responseType: 'text'
                        });
                        return {
                            ...category,
                            imageUrl: imageResponse.data
                        };
                    } catch (imageError) {
                        console.error(`Error fetching image for category ${category.id}:`, imageError);
                        return { ...category, imageUrl: null };
                    }
                }
                return category;
            })
        );
        return categoriesWithImages;
    } catch (error) {
        console.log('Error fetching category list:', error);
        throw error;
    }
}

export const deleteCategory = async (id) => {
    try {
        const response = await axios.delete(API_URL + `/${id}`);
        return response.status === 204;
    } catch (error) {
        console.log('Error while deleting category', error);
        throw error;
    }
}