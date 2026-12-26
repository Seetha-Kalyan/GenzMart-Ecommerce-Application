package genzmart.service;

import genzmart.dto.BrandRequest;
import genzmart.entity.Brand;
import genzmart.dao.BrandDAO;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class BrandService {

    private final BrandDAO brandDAO;

    public BrandService(BrandDAO brandDAO) {
        this.brandDAO = brandDAO;
    }

    public  List<Brand> getAllBrands(){
        return brandDAO.findAllBrands();
    }

    public Optional<Brand> getBrandById(Integer id) {
        return brandDAO.findBrandById(id);
    }

    public Brand insertBrand(BrandRequest brandRequest) {
        Brand brand = new Brand();
        brand.setBrandName(brandRequest.getBrandName());
        return brandDAO.insertBrand(brand);
    }

    public List<Brand> insertBrands(List<BrandRequest> brandRequests) {

        List<Brand> brands = new ArrayList<>();
        for (BrandRequest brandRequest : brandRequests) {
            Brand brand = new Brand();
            brand.setBrandName(brandRequest.getBrandName());
            brands.add(brand);
        }
        return brandDAO.insertBrands(brands);
    }

    @Transactional
    public Brand updateBrand(BrandRequest brandRequest) {
        if (brandRequest.getId() == null) {
            throw new IllegalArgumentException("Brand ID is required for update");
        }

        Brand brand = brandDAO.findBrandById(brandRequest.getId())
                .orElseThrow(() -> new IllegalArgumentException(
                        "No Brand found with ID: " + brandRequest.getId()
                ));
        brand.setBrandName(brandRequest.getBrandName());
        return brandDAO.updateBrand(brand);
    }

    @Transactional
    public List<Brand> updateBrands(List<BrandRequest> brandRequests) {

        List<Brand> brands = new ArrayList<>();
        for (BrandRequest brandRequest : brandRequests) {
            if (brandRequest.getId() == null) {
                throw new IllegalArgumentException("Brand ID is required for update");
            }
            Brand brand = brandDAO.findBrandById(brandRequest.getId())
                    .orElseThrow(() -> new IllegalArgumentException(
                            "No Brand found with ID: " + brandRequest.getId()
                    ));
            brand.setBrandName(brandRequest.getBrandName());
            brands.add(brand);
        }

        return brandDAO.updateBrands(brands);
    }

    public void deleteBrandById(Integer id){
        if (brandDAO.findBrandById(id).isEmpty()) {
            throw new RuntimeException("No Brand found with this ID:" + id);
        }

        brandDAO.deleteBrandById(id);

    }
}
