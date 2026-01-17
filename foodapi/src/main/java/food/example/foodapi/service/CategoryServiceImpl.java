package food.example.foodapi.service;

import food.example.foodapi.Repository.CategoryRepository;
import food.example.foodapi.entity.CategoryEntity;
import food.example.foodapi.io.CategoryRequest;
import food.example.foodapi.io.CategoryResponse;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class CategoryServiceImpl implements CategoryService {

    private final CategoryRepository categoryRepository;

    public CategoryServiceImpl(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    @Override
    public CategoryResponse addCategory(CategoryRequest categoryRequest, MultipartFile file) throws IOException {
        // Validate file
        if (file == null || file.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Image file is required");
        }

        String contentType = file.getContentType();
        if (contentType == null || !contentType.startsWith("image/")) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "File must be an image");
        }

        // Check if category with same name already exists
        boolean exists = categoryRepository.findAll()
                .stream()
                .anyMatch(category -> category.getName().equalsIgnoreCase(categoryRequest.getName()));

        if (exists) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Category with this name already exists");
        }

        // Convert file to byte array
        byte[] imageData = file.getBytes();

        // Build entity
        CategoryEntity entity = CategoryEntity.builder()
                .name(categoryRequest.getName())
                .description(categoryRequest.getDescription())
                .imageData(imageData)
                .imageContentType(contentType)
                .build();

        CategoryEntity saved = categoryRepository.save(entity);
        return convertToResponse(saved);
    }

    @Override
    public List<CategoryResponse> getAllCategories() {
        return categoryRepository.findAll()
                .stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public CategoryResponse getCategoryById(String id) {
        CategoryEntity category = categoryRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Category not found"));
        return convertToResponse(category);
    }

    @Override
    public void deleteCategory(String id) {
        if (!categoryRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Category not found");
        }
        categoryRepository.deleteById(id);
    }

    private CategoryResponse convertToResponse(CategoryEntity entity) {
        return CategoryResponse.builder()
                .id(entity.getId())
                .name(entity.getName())
                .description(entity.getDescription())
                .imageContentType(entity.getImageContentType())
                .imageSize(entity.getImageData() != null ? (long) entity.getImageData().length : 0)
                .build();
    }

    public byte[] getCategoryImage(String id) {
        CategoryEntity category = categoryRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Category not found"));
        return category.getImageData();
    }

    public CategoryEntity getCategoryWithImage(String id) {
        return categoryRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Category not found"));
    }
}