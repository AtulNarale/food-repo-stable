package food.example.foodapi.io;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class FoodResponse {

    private String id;
    private String name;
    private String description;
    private double price;
    private String category;
    // We'll create a separate endpoint to get the image
    // This will contain the base64 encoded image or just the image info
    private String imageContentType;
    private Long imageSize; // Optional: size in bytes

}