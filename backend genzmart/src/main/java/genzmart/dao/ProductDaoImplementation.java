package genzmart.dao;


import genzmart.entity.Product;
import genzmart.repository.ProductRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public class ProductDaoImplementation implements ProductDAO{

   private final ProductRepository productRepo;

    public  ProductDaoImplementation(ProductRepository productRepository){
       this.productRepo = productRepository;
   }


    @Override
    public List<Product> findAllProducts() {
         return productRepo.findAll();
    }
     @Override
    public Optional<Product> findByProductId(Integer id){
        return productRepo.findById(id);
    }
    @Override
    public  Product insertProduct(Product product){
        return productRepo.save(product);
    }

    @Override
    public  List<Product> insertProducts(List<Product> products){
        return productRepo.saveAll(products);
    }
    @Override
    public  Product updateProduct(Product product){
           return productRepo.save(product);
    }
    @Override
    public  List<Product> updateProducts(List<Product> products){

        return productRepo.saveAll(products);
    }
    @Override
    public void deleteProduct(Integer id){
         productRepo.deleteById(id);
    }

    @Override
    public List<Product> findProductsByTrending() {
        return productRepo.findByIsTrendingTrue();
    }


}
