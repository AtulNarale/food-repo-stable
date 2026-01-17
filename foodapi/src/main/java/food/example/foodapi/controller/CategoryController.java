package food.example.foodapi.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import food.example.foodapi.entity.CategoryEntity;
import food.example.foodapi.io.CategoryRequest;
import food.example.foodapi.io.CategoryResponse;
import food.example.foodapi.service.CategoryService;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.util.Base64;
import java.util.List;

@RestController
@RequestMapping("/api/categories")
@AllArgsConstructor
@CrossOrigin("*")
public class CategoryController {

    private final CategoryService categoryService;
    private final ObjectMapper objectMapper = new ObjectMapper();

    @PostMapping
    public CategoryResponse addCategory(@RequestPart("category") String categoryJson,
                                        @RequestPart("file") MultipartFile file) throws IOException {
        try {
            CategoryRequest categoryRequest = objectMapper.readValue(categoryJson, CategoryRequest.class);
            return categoryService.addCategory(categoryRequest, file);
        } catch (Exception ex) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid JSON format", ex);
        }
    }

    @GetMapping
    public List<CategoryResponse> getAllCategories() {
        return categoryService.getAllCategories();
    }

    @GetMapping("/{id}")
    public CategoryResponse getCategoryById(@PathVariable String id) {
        return categoryService.getCategoryById(id);
    }

    @GetMapping(value = "/{id}/image", produces = MediaType.IMAGE_JPEG_VALUE)
    public ResponseEntity<byte[]> getCategoryImage(@PathVariable String id) {
        CategoryEntity category = ((food.example.foodapi.service.CategoryServiceImpl) categoryService).getCategoryWithImage(id);

        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(category.getImageContentType()))
                .body(category.getImageData());
    }

    @GetMapping("/{id}/image-base64")
    public ResponseEntity<String> getCategoryImageBase64(@PathVariable String id) {
        CategoryEntity category = ((food.example.foodapi.service.CategoryServiceImpl) categoryService).getCategoryWithImage(id);
        String base64Image = Base64.getEncoder().encodeToString(category.getImageData());
        String imageData = "data:" + category.getImageContentType() + ";base64," + base64Image;

        return ResponseEntity.ok(imageData);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteCategory(@PathVariable String id) {
        categoryService.deleteCategory(id);
    }
}