package genzmart.controller;

import genzmart.dto.CategoryRequest;
import genzmart.entity.Category;
import genzmart.service.CategoryService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RequestMapping("/api")
@RestController
public class CategoryController {

    private final CategoryService categoryService;

    public CategoryController(CategoryService categoryService) {
        this.categoryService = categoryService;
    }

    @PostMapping("/saveCategory")
    public Category saveCategory(@RequestBody CategoryRequest categoryRequest) {
       return categoryService.insertCategory(categoryRequest);
    }

    @PostMapping("/saveCategories")
    public List<Category> saveCategory(@RequestBody List<CategoryRequest> categoryRequests) {
       return categoryService.insertCategories(categoryRequests);
    }

    @GetMapping("/getCategories")
    public List<Category> fetchAllCategories() {
        return categoryService.getAllCategories();
    }

    @GetMapping("/getCategory/{id}")
    public Optional<Category> fetchCategory(
            @PathVariable Integer id) {
        return categoryService.getCategoryById(id);
    }

    @PutMapping("/updateCategory")
    public Category updateCategory(@RequestBody CategoryRequest categoryRequest) {
        return categoryService.updateCategory(categoryRequest);
    }

    @PutMapping("/updateCategories")
    public List<Category> updateCategories(@RequestBody List<CategoryRequest> categoryRequests) {
        return categoryService.updateCategories(categoryRequests);
    }

    @DeleteMapping("/deleteCategory/{id}")
    public void deleteById(@PathVariable Integer id){
        categoryService.deleteCategoryById(id);
    }
}