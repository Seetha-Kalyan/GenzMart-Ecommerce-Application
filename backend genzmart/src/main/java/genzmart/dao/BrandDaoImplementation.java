package genzmart.dao;

import genzmart.entity.Brand;
import genzmart.repository.BrandRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public class BrandDaoImplementation implements BrandDAO {
    private final BrandRepository brandRepository;

    public BrandDaoImplementation(BrandRepository brandRepository) {
        this.brandRepository = brandRepository;
    }

    @Override
    public List<Brand> findAllBrands() {
        return brandRepository.findAll();
    }

    @Override
    public Optional<Brand> findBrandById(Integer id) {
        return brandRepository.findById(id);
    }

    @Override
    public Brand insertBrand(Brand brand) {
        return brandRepository.save(brand);
    }

    @Override
    public List<Brand> insertBrands(List<Brand> brands) {
        return brandRepository.saveAll(brands);
    }

    @Override
    public Brand updateBrand(Brand brand) {
        return brandRepository.save(brand);
    }

    @Override
    public List<Brand> updateBrands(List<Brand> brands) {
        return brandRepository.saveAll(brands);
    }

    @Override
    public void deleteBrandById(Integer id) {
        brandRepository.deleteById(id);
    }
}
