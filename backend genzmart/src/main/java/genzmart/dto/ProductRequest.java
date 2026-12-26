package genzmart.dto;

import java.math.BigDecimal;

public class ProductRequest {
    private Integer id;
    private String productName;
    private String description;
    private BigDecimal price;
    private String image;
    private Double rating;
    private boolean isTrending;
    private Integer brandId;
    private Integer categoryId;

    public ProductRequest() {

    }

    //Setter and getter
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
    public Double getRating() {
        return rating;
    }
    public void setRating(Double rating) {
        this.rating = rating;
    }
    public boolean getIsTrending() {
        return isTrending;
    }
    public void setIsTrending(boolean isTrending) {
        this.isTrending = isTrending;
    }
    public Integer getBrandId() {
        return brandId;
    }
    public void setBrandId(Integer brandId) {
        this.brandId = brandId;
    }
    public Integer getCategoryId() {
        return categoryId;
    }
    public void setCategoryId(Integer categoryId) {
        this.categoryId = categoryId;
    }


}
