package genzmart.entity;

import jakarta.persistence.*;

import java.math.BigDecimal;

@Entity
@Table(name="Products")
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "Product_Name",nullable = false)
    private String productName;

    @Column(name = "Product_Description",nullable = false)
    private String description;

    @Column(name = "Price",nullable = false)
    private BigDecimal price;

    @Column(name = "Product_Image",nullable = false)
    private String image;

    @ManyToOne
    @JoinColumn(name = "categoryId",nullable = false)
    private Category category;

    @ManyToOne
    @JoinColumn(name = "brandId",nullable = false)
    private Brand brand;

    private Double rating;

    private Boolean isTrending;


    //no-arg constructor

    public Product() {
    }

    //setters and getters
    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getProductName() {
        return productName;
    }

    public void setProductName(String productName) {
        this.productName = productName;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public BigDecimal getPrice() {
        return price;
    }

    public void setPrice(BigDecimal price) {
        this.price = price;
    }

    public String getImage() {
        return image;
    }

    public void setImage(String image) {
        this.image = image;
    }

    public Category getCategory() {
        return category;
    }

    public void setCategory(Category category) {
        this.category = category;
    }

    public Brand getBrand() {
        return brand;
    }

    public void setBrand(Brand brand) {
        this.brand = brand;
    }

    public Double getRating() {
        return rating;
    }

    public void setRating(Double rating) {
        this.rating = rating;
    }

    public boolean isTrending() {
        return isTrending;
    }

    public void setTrending(boolean isTrending) {
        this.isTrending = isTrending;
    }

    @Override
    public String toString() {
        return "Product[" +
                "productId=" + id +
                ", productName='" + productName + '\'' +
                ", description='" + description + '\'' +
                ", price=" + price +
                ", image='" + image + '\'' +
                ", category=" + (category==null?null:category.getId() )+
                ", brand=" + (brand == null ? null :brand.getId()) +
                ", rating=" + rating +
                ", isTrending=" + isTrending +
                ']';
    }


}
