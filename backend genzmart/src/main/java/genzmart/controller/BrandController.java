package genzmart.controller;

import genzmart.dto.BrandRequest;
import genzmart.entity.Brand;
import genzmart.service.BrandService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RequestMapping("/api")
@RestController
public class BrandController {

    private final BrandService brandService;


    public BrandController(BrandService brandService) {
        this.brandService = brandService;
    }

    @PostMapping("/saveBrand")
    public Brand saveBrand(@RequestBody BrandRequest brandRequest) {
       return brandService.insertBrand(brandRequest);
    }

    @PostMapping("/saveBrands")
    public List<Brand> saveBrands(@RequestBody List<BrandRequest> brandRequests) {
       return brandService.insertBrands(brandRequests);
    }

    @GetMapping("/getBrands")
    public List<Brand> fetchAllBrands() {
        return brandService.getAllBrands();
    }

    @GetMapping("/getBrand/{id}")
    public Optional<Brand> fetchBrand(@PathVariable Integer id) {
        return brandService.getBrandById(id);
    }

    @PutMapping("/updateBrand")
    public Brand updateBrand(@RequestBody BrandRequest brandRequest) {
        return brandService.updateBrand(brandRequest);
    }

    @PutMapping("/updateBrands")
    public List<Brand> updateBrands(@RequestBody List<BrandRequest> brandRequests) {
        return brandService.updateBrands(brandRequests);
    }

    @DeleteMapping("/deleteBrand/{id}")
    public void deleteById(@PathVariable Integer id){
        brandService.deleteBrandById(id);
    }
}