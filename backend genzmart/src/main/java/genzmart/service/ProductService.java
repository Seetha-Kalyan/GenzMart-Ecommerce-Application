package genzmart.service;

import genzmart.dto.ProductRequest;
import genzmart.entity.Product;

import java.util.List;
import java.util.Optional;

public interface ProductService {


    List<Product> findAllProducts();

    Optional<Product> findByProductId(Integer id);

    Product insertProduct(ProductRequest productRequest);

    List<Product> insertProducts(List<ProductRequest> productRequests);

   Product updateProduct(ProductRequest productRequest);

    List<Product> updateProducts(List<ProductRequest> productRequests);

    void deleteProduct(Integer id);

    List<Product> findProductsByTrending();
}
