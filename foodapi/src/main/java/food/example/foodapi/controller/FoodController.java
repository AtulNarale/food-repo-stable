package food.example.foodapi.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import food.example.foodapi.entity.FoodEntity;
import food.example.foodapi.io.FoodRequest;
import food.example.foodapi.io.FoodResponse;
import food.example.foodapi.service.FoodService;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpHeaders;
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
@RequestMapping("/api/foods")
@AllArgsConstructor
@CrossOrigin("*")
public class FoodController {

    private final FoodService foodService;
    private final ObjectMapper objectMapper = new ObjectMapper();

    @PostMapping
    public FoodResponse addFood(@RequestPart("food") String foodJson,
                                @RequestPart("file") MultipartFile file) throws IOException {
        try {
            FoodRequest foodRequest = objectMapper.readValue(foodJson, FoodRequest.class);
            return foodService.addFood(foodRequest, file);
        } catch (Exception ex) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid JSON format", ex);
        }
    }

    @GetMapping
    public List<FoodResponse> getAllFoods() {
        return foodService.readFoods();
    }

    @GetMapping("/{id}")
    public FoodResponse getFoodById(@PathVariable String id) {
        return foodService.readFood(id);
    }

    @GetMapping(value = "/{id}/image", produces = MediaType.IMAGE_JPEG_VALUE)
    public ResponseEntity<byte[]> getFoodImage(@PathVariable String id) {
        // Cast to FoodServiceImpl to access getFoodImage method
        // If you want to keep it clean, add this method to the FoodService interface
        FoodEntity food = ((food.example.foodapi.service.FoodServiceImpl) foodService).getFoodWithImage(id);

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.parseMediaType(food.getImageContentType()));
        headers.setContentLength(food.getImageData().length);
        headers.setCacheControl("max-age=3600");

        return new ResponseEntity<>(food.getImageData(), headers, HttpStatus.OK);
    }

    @GetMapping("/{id}/image-base64")
    public ResponseEntity<String> getFoodImageBase64(@PathVariable String id) {
        FoodEntity food = ((food.example.foodapi.service.FoodServiceImpl) foodService).getFoodWithImage(id);
        String base64Image = Base64.getEncoder().encodeToString(food.getImageData());
        String imageData = "data:" + food.getImageContentType() + ";base64," + base64Image;

        return ResponseEntity.ok(imageData);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteFood(@PathVariable String id) {
        foodService.DeleteFood(id);
    }
}