import React, { useEffect, useState, useContext } from "react";
import { UserContext } from "./UserContext";
import { BrandService, CatergoryService, ProductService } from "./Service";
import Product from "./Product";
import { useNavigate, useLocation } from "react-router-dom";
import storeImage from "../asserts/storeimg.png";
import { useCart } from "./CartContext";

const PRODUCTS_PER_PAGE = 8;

const Store = ({ search }) => {
  const userContext = useContext(UserContext);
  const [brands, setBrands] = useState([]);
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [productsToShow, setProductsToShow] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const { addToCart } = useCart();

  useEffect(() => {
    (async () => {
      let brandsResp = await BrandService.getProductsByBrands();
      if (brandsResp.status) {
        let brandsBody = brandsResp.data;
        brandsBody.forEach((brand) => {
          brand.isChecked = false;
        });
        setBrands(brandsBody);

        let categoryResp = await CatergoryService.getProductsByCategory();
        if (categoryResp.status) {
          let categoryBody = categoryResp.data;
          categoryBody.forEach((cate) => {
            cate.isChecked = false;
          });
          setCategories(categoryBody);

          let productResponse = await ProductService.getProducts();
          let productsBody = await productResponse.data;

          productsBody.forEach((product) => {
            product.isOrdered = false;
          });

          setProducts(productsBody);
        }
      }
    })();
    document.title = "Store - eCommerce";
  }, []);

  const onCartClick = (product) => {
    addToCart(product);
  };

  const updateBrandsIsChecked = (brand_id) => {
    const updatedBrands = brands.map((brand) =>
      Number(brand.id) === Number(brand_id)
        ? { ...brand, isChecked: !brand.isChecked }
        : brand,
    );

    setBrands(updatedBrands);
  };

  const updateCategoryIsChecked = (id) => {
    const updatedCategories = categories.map((category) =>
      Number(category.id) === Number(id)
        ? { ...category, isChecked: !category.isChecked }
        : category,
    );

    setCategories(updatedCategories);
  };

  //updateProductsToShow
  useEffect(() => {
    const query = search.trim().toLowerCase();
    const selectedBrands = brands.filter((brand) => brand.isChecked);
    const selectedCategories = categories.filter(
      (category) => category.isChecked,
    );

    setProductsToShow(
      products.filter(
        (product) =>
          product.productName.toLowerCase().includes(query) &&
          (selectedBrands.length === 0 ||
            selectedBrands.some(
              (brand) => Number(brand.id) === Number(product.brand.id),
            )) &&
          (selectedCategories.length === 0 ||
            selectedCategories.some(
              (category) => Number(category.id) === Number(product.category.id),
            )),
      ),
    );
  }, [products, brands, categories, search]);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, brands, categories]);

  const totalPages = Math.ceil(productsToShow.length / PRODUCTS_PER_PAGE);
  const paginatedProducts = productsToShow.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE,
  );

  return (
    <>
      <div className="container-fluid m-0 p-0">
        <h2 className="store-heading bg-white p-2 my-2 ">
          GenZ-Store
          <i className="fa-solid fa-bag-shopping store-bag"></i>
        </h2>

        <div className="row">
          <div className="col-lg-3 py-2">
            <div className="my-0">
              <h3
                className="fw-bold text-center py-2"
                style={{ backgroundColor: "#020627", color: "#ffff" }}
              >
                Brands
              </h3>
              <ul className="list-group list-group-flush">
                {brands.map((brand) => {
                  return (
                    <li className="list-group-item" key={brand.id}>
                      <div className="form-check">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          checked={brand.isChecked}
                          onChange={() => updateBrandsIsChecked(brand.id)}
                          id={`brand${brand.id}`}
                        />
                        <label
                          className="form-check-label"
                          htmlFor={`brand${brand.id}`}
                        >
                          {brand.brandName}
                        </label>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="my-2">
              <h3
                className="fw-bold text-center py-2 "
                style={{ backgroundColor: "#020627", color: "#ffff" }}
              >
                Category
              </h3>
              <ul className="list-group list-group-flush">
                {categories.map((category) => {
                  return (
                    <li className="list-group-item" key={category.id}>
                      <div className="form-check">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          checked={category.isChecked}
                          onChange={() => updateCategoryIsChecked(category.id)}
                          id={`category${category.id}`}
                        />
                        <label
                          className="form-check-label"
                          htmlFor={`category${category.id}`}
                        >
                          {category.categoryName}
                        </label>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
          <div className="col-lg-9 py-0 rounded-2  mt-2 bg-white">
            <div className="row ">
              <img
                className="image-fluid m-1 py-0"
                src={storeImage}
                alt="storeImage"
                style={{ width: "100%", height: "180px" }}
              />
              {paginatedProducts.map((product) => (
                <Product
                  key={product.id}
                  product={product}
                  onCartClick={onCartClick}
                />
              ))}
            </div>
            {productsToShow.length === 0 ? (
              <p className="text-center text-muted my-4">
                No products match your search and filters.
              </p>
            ) : (
              <nav
                className="d-flex justify-content-center align-items-center gap-2 my-3"
                aria-label="Store pagination"
              >
                <button
                  type="button"
                  className="btn btn-outline-primary"
                  onClick={() => setCurrentPage((page) => page - 1)}
                  disabled={currentPage === 1}
                >
                  Previous
                </button>
                {Array.from(
                  { length: totalPages },
                  (_, index) => index + 1,
                ).map((page) => (
                  <button
                    type="button"
                    key={page}
                    className={`btn ${
                      currentPage === page
                        ? "btn-primary"
                        : "btn-outline-primary"
                    }`}
                    aria-current={currentPage === page ? "page" : undefined}
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </button>
                ))}
                <button
                  type="button"
                  className="btn btn-outline-primary"
                  onClick={() => setCurrentPage((page) => page + 1)}
                  disabled={currentPage === totalPages}
                >
                  Next
                </button>
              </nav>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Store;
