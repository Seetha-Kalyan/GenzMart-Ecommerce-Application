package genzmart.dao;

import genzmart.entity.Category;

import java.util.List;
import java.util.Optional;

public interface CategoryDAO {
    List<Category> findAllCategories();
    Optional<Category> findCategoryById(Integer id);
    Category insertCategory(Category category);
    List<Category> insertCategories(List<Category> categories);
    Category updateCategory(Category category);
    List<Category> updateCategories(List<Category> categories);
    void deleteCategoryById(Integer id);
}
