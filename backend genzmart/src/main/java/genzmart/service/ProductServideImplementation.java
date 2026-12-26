package genzmart.service;

import genzmart.dao.ProductDAO;
import genzmart.dto.ProductRequest;
import genzmart.entity.Brand;
import genzmart.entity.Category;
import genzmart.entity.Product;
import genzmart.repository.BrandRepository;
import genzmart.repository.CategoryRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.*;

@Service
 class ProductServiceImplementation implements ProductService {

    private final BrandRepository brandRepository;

    private  final CategoryRepository categoryRepository;

    private final ProductDAO productDao;

    public ProductServiceImplementation(ProductDAO productDao , BrandRepository brandRepository,CategoryRepository categoryRepository) {
        this.productDao = productDao;
        this.brandRepository = brandRepository;
        this.categoryRepository = categoryRepository;
    }

    @Transactional(readOnly = true)
    @Override
    public List<Product> findAllProducts() {
        List<Product> products = productDao.findAllProducts();
        if (products.isEmpty()) {
            throw new RuntimeException("No Products in the Database");
        }
        return products;
    }

    @Transactional(readOnly = true)
    @Override
    public Optional<Product> findByProductId(Integer id) {
        return productDao.findByProductId(id);
    }



    @Transactional
    @Override
    public List<Product> insertProducts(List<ProductRequest> productRequests) {
        Set<Integer> brandIds = new HashSet<>();
        Set<Integer> categoryIds = new HashSet<>();

        Map<Integer, Brand> brandMap = new HashMap<>();
        Map<Integer, Category> categoryMap = new HashMap<>();

        for(ProductRequest productRequest : productRequests) {
            brandIds.add(productRequest.getBrandId());
            categoryIds.add(productRequest.getCategoryId());

        }

        for(Integer brandId : brandIds){
            brandMap.put(brandId, brandRepository.findById(brandId)
                    .orElseThrow(() -> new RuntimeException(
                            "No Brand Found with ID: " + brandId
                    )));
        }
        for(Integer categoryId : categoryIds){
            categoryMap.put(categoryId,categoryRepository.findById(categoryId)
                    .orElseThrow(() -> new RuntimeException(
                            "No Category Found with ID:"+ categoryId
                    )));
        }

        List<Product> products = new ArrayList<>();
        for(ProductRequest productRequest : productRequests){
            Brand brand = brandMap.get(productRequest.getBrandId());
            Category category = categoryMap.get(productRequest.getCategoryId());

            Product product = new Product();
            product.setProductName(productRequest.getProductName());
            product.setDescription(productRequest.getDescription());
            product.setPrice(productRequest.getPrice());
            product.setImage(productRequest.getImage());
            product.setRating(productRequest.getRating());
            product.setTrending(productRequest.getIsTrending());
            product.setBrand(brand);
            product.setCategory(category);

            products.add(product);

        }


        return productDao.insertProducts(products);
    }

    @Transactional
    @Override
    public Product insertProduct(ProductRequest productRequest) {

        Brand brand = brandRepository.findById(productRequest.getBrandId())
                .orElseThrow(() -> new RuntimeException(
                        "No Brand Found with ID: " + productRequest.getBrandId()
                ));
        Category category = categoryRepository.findById(productRequest.getCategoryId())
                .orElseThrow(() -> new RuntimeException(
                        "No Category Found with ID:"+ productRequest.getCategoryId()
                ));

        Product product = new Product();
        product.setProductName(productRequest.getProductName());
        product.setDescription(productRequest.getDescription());
        product.setPrice(productRequest.getPrice());
        product.setImage(productRequest.getImage());
        product.setRating(productRequest.getRating());
        product.setTrending(productRequest.getIsTrending());
        product.setBrand(brand);
        product.setCategory(category);

        return productDao.insertProduct(product);
    }

    @Transactional
    @Override
    public List<Product> updateProducts(List<ProductRequest> productRequests) {
        Set<Integer> brandIds = new HashSet<>();
        Set<Integer> categoryIds = new HashSet<>();

        Map<Integer, Brand> brandMap = new HashMap<>();
        Map<Integer, Category> categoryMap = new HashMap<>();

        for(ProductRequest productRequest : productRequests) {


            brandIds.add(productRequest.getBrandId());
            categoryIds.add(productRequest.getCategoryId());

        }

        for(Integer brandId : brandIds){
            brandMap.put(brandId, brandRepository.findById(brandId)
                    .orElseThrow(() -> new RuntimeException(
                            "No Brand Found with ID: " + brandId
                    )));
        }
        for(Integer categoryId : categoryIds){
            categoryMap.put(categoryId,categoryRepository.findById(categoryId)
                    .orElseThrow(() -> new RuntimeException(
                            "No Category Found with ID:"+ categoryId
                    )));
        }

        List<Product> products = new ArrayList<>();
        for(ProductRequest productRequest : productRequests){

            if (productRequest.getId() == null) {
                throw new IllegalArgumentException("Product ID is required for update");
            }

            Product product = productDao.findByProductId(productRequest.getId())
                    .orElseThrow(() -> new IllegalArgumentException(
                            "No product found with ID: " + productRequest.getId()
                    ));
            Brand brand = brandMap.get(productRequest.getBrandId());
            Category category = categoryMap.get(productRequest.getCategoryId());

            product.setProductName(productRequest.getProductName());
            product.setDescription(productRequest.getDescription());
            product.setPrice(productRequest.getPrice());
            product.setImage(productRequest.getImage());
            product.setRating(productRequest.getRating());
            product.setTrending(productRequest.getIsTrending());
            product.setBrand(brand);
            product.setCategory(category);

            products.add(product);

        }

        return productDao.updateProducts(products);

    }

    @Transactional
    @Override
    public Product updateProduct(ProductRequest productRequest) {
        if (productRequest.getId() == null) {
            throw new IllegalArgumentException("Product ID is required for update");
        }

        Product product = productDao.findByProductId(productRequest.getId())
                .orElseThrow(() -> new IllegalArgumentException(
                        "No product found with ID: " + productRequest.getId()
                ));

        Brand brand = brandRepository.findById(productRequest.getBrandId())
                .orElseThrow(() -> new RuntimeException(
                        "No Brand Found with ID: " + productRequest.getBrandId()
                ));
        Category category = categoryRepository.findById(productRequest.getCategoryId())
                .orElseThrow(() -> new RuntimeException(
                        "No Category Found with ID:"+ productRequest.getCategoryId()
                ));

        product.setProductName(productRequest.getProductName());
        product.setDescription(productRequest.getDescription());
        product.setPrice(productRequest.getPrice());
        product.setImage(productRequest.getImage());
        product.setRating(productRequest.getRating());
        product.setTrending(productRequest.getIsTrending());
        product.setBrand(brand);
        product.setCategory(category);


        return productDao.updateProduct(product);
    }

    @Transactional
    @Override
    public void deleteProduct(Integer id) {
        if (findByProductId(id).isEmpty()) {
            throw new RuntimeException("No product found to delete");
        }
            productDao.deleteProduct(id);
        }

        @Transactional
    @Override
    public List<Product> findProductsByTrending() {
        return productDao.findProductsByTrending();

    }


}



