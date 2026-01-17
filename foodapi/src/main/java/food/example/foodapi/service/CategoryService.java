package food.example.foodapi.service;

import food.example.foodapi.io.CategoryRequest;
import food.example.foodapi.io.CategoryResponse;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

public interface CategoryService {
    CategoryResponse addCategory(CategoryRequest categoryRequest, MultipartFile file) throws IOException;
    List<CategoryResponse> getAllCategories();
    CategoryResponse getCategoryById(String id);
    void deleteCategory(String id);
}