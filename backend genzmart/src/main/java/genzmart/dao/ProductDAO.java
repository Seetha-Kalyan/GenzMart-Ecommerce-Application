package genzmart.dao;


import genzmart.entity.Product;

import java.util.List;
import java.util.Optional;

public interface ProductDAO {

   List<Product> findAllProducts();

   Optional<Product> findByProductId(Integer id);

   Product insertProduct(Product product);

   List<Product> insertProducts(List<Product> products);

   Product updateProduct(Product product);

   List<Product> updateProducts(List<Product> products);

   void deleteProduct(Integer id);

   List<Product> findProductsByTrending();



}
