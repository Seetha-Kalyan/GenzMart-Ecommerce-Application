package genzmart.service;

import genzmart.dto.CategoryRequest;
import genzmart.entity.Category;
import genzmart.dao.CategoryDAO;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class CategoryService {

    private final CategoryDAO categoryDAO;

    public CategoryService(CategoryDAO categoryDAO) {
        this.categoryDAO = categoryDAO;
    }

    public  List<Category> getAllCategories(){
        return categoryDAO.findAllCategories();
    }

    public Optional<Category> getCategoryById(Integer id) {
        return categoryDAO.findCategoryById(id);
    }

    public Category insertCategory(CategoryRequest categoryRequest) {
        Category category = new Category();
        category.setCategoryName(categoryRequest.getCategoryName());
        return categoryDAO.insertCategory(category);
    }

    public List<Category> insertCategories(List<CategoryRequest> categoryRequests) {

        List<Category> categories = new ArrayList<>();
        for (CategoryRequest categoryRequest : categoryRequests) {
            Category category = new Category();
            category.setCategoryName(categoryRequest.getCategoryName());
            categories.add(category);
        }
        return categoryDAO.insertCategories(categories);
    }

    @Transactional
    public Category updateCategory(CategoryRequest categoryRequest) {
        if (categoryRequest.getId() == null) {
            throw new IllegalArgumentException("Category ID is required for update");
        }

        Category category = categoryDAO.findCategoryById(categoryRequest.getId())
                .orElseThrow(() -> new IllegalArgumentException(
                        "No Category found with ID: " + categoryRequest.getId()
                ));
        category.setCategoryName(categoryRequest.getCategoryName());
        return categoryDAO.updateCategory(category);
    }

    @Transactional
    public List<Category> updateCategories(List<CategoryRequest> categoryRequests) {

        List<Category> categories = new ArrayList<>();
        for (CategoryRequest categoryRequest : categoryRequests) {
            if (categoryRequest.getId() == null) {
                throw new IllegalArgumentException("Category ID is required for update");
            }
            Category category = categoryDAO.findCategoryById(categoryRequest.getId())
                    .orElseThrow(() -> new IllegalArgumentException(
                            "No Category found with ID: " + categoryRequest.getId()
                    ));
            category.setCategoryName(categoryRequest.getCategoryName());
            categories.add(category);
        }

        return categoryDAO.updateCategories(categories);
    }

    public void deleteCategoryById(Integer id){
        if (categoryDAO.findCategoryById(id).isEmpty()) {
            throw new RuntimeException("No Category found with this ID:" + id);
        }

        categoryDAO.deleteCategoryById(id);

    }
}
