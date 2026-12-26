package genzmart.dao;

import genzmart.entity.Brand;

import java.util.List;
import java.util.Optional;

public interface BrandDAO {
    List<Brand> findAllBrands();
    Optional<Brand> findBrandById(Integer id);
    Brand insertBrand(Brand brand);
    List<Brand> insertBrands(List<Brand> brands);
    Brand updateBrand(Brand brand);
    List<Brand> updateBrands(List<Brand> brands);
    void deleteBrandById(Integer id);
}
