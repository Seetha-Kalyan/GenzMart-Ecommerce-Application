package genzmart.repository;


import genzmart.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;


public interface ProductRepository extends JpaRepository<Product, Integer> {

//    List<Product> findProductsByCategory_Id(Integer categoryId);
//
//    List<Product> findProductsByBrand_Id(Integer brandId);
//
//    List<Product> findProductsByName(String productName);
//
//    List<Product> findProductsByCategoryName(String categoryName);
//
//    List<Product>  findProductsByBrandName(String brandName);

    List<Product> findByIsTrendingTrue();


}
