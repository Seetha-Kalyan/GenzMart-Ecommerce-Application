package genzmart.controller;

import genzmart.dto.ProductRequest;
import genzmart.entity.Product;
import genzmart.service.ProductService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RequestMapping("/api")
@RestController
public class ProductController {

    private final ProductService productService;

    public  ProductController(ProductService productService){
        this.productService = productService;
    }

    @PostMapping("/saveProduct")
   public Product saveProduct(@RequestBody ProductRequest productRequest){
       return productService.insertProduct(productRequest);
    }

    @PostMapping("/saveProducts")
    public List<Product> saveProducts(@RequestBody List<ProductRequest> productRequests){
       return productService.insertProducts(productRequests);
    }


    @GetMapping("/fetchProduct/{id}")
    public Optional<Product> getProductById(@PathVariable Integer id){
        return productService.findByProductId(id);
    }

    @GetMapping("/fetchProducts")
    public  List<Product> getProducts(){
        return productService.findAllProducts();
    }

    @GetMapping("/trendingProducts")
    public List<Product> trendingProducts(){
        return productService.findProductsByTrending();
    }


    @PutMapping("/updateProduct")
    public Product updateProduct(@RequestBody ProductRequest productRequest){
        return productService.updateProduct(productRequest);
    }

    @PutMapping("/updateProducts")
    public  List<Product> updateProducts(@RequestBody List<ProductRequest> productRequests){
        return productService.updateProducts(productRequests);
    }

    @DeleteMapping("/deleteProduct/{id}")
    public  void deleteProduct(@PathVariable Integer id){
        productService.deleteProduct(id);
    }




}
