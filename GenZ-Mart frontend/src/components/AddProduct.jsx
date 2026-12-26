import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BrandService, CatergoryService, ProductService } from "./Service";

const AddProduct = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    productName: "",
    description: "",
    price: "",
    image: "",
    categoryId: "",
    brandId: "",
    rating: "",
    isTrending: false,
  });
  const [brands, setBrands] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loadError, setLoadError] = useState("");
  const [saveError, setSaveError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    let isCurrent = true;

    Promise.all([
      BrandService.getProductsByBrands(),
      CatergoryService.getProductsByCategory(),
    ])
      .then(([brandsResponse, categoriesResponse]) => {
        if (!isCurrent) return;
        setBrands(brandsResponse.data);
        setCategories(categoriesResponse.data);
      })
      .catch((error) => {
        console.error("Unable to load product options:", error);
        if (isCurrent) {
          setLoadError("Unable to load brands and categories. Please try again.");
        }
      });

    return () => {
      isCurrent = false;
    };
  }, []);

  const handleChange = (event) => {
    const { name, value, checked, type } = event.target;
    setForm((currentForm) => ({
      ...currentForm,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaveError("");
    setIsSaving(true);

    const productRequest = {
      productName: form.productName.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      image: form.image.trim(),
      rating: Number(form.rating),
      isTrending: form.isTrending,
      brandId: Number(form.brandId),
      categoryId: Number(form.categoryId),
    };

    try {
      await ProductService.saveProduct(productRequest);
      navigate("/products", { replace: true });
    } catch (error) {
      console.error("Unable to add product:", error);
      setSaveError("Unable to add the product. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <main className="container my-4">
      <div className="card col-lg-8 mx-auto p-4">
        <h1 className="h3 mb-4">Add Product</h1>
        {loadError ? (
          <p className="alert alert-danger" role="alert">
            {loadError}
          </p>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="productName" className="form-label">
                Product name
              </label>
              <input
                id="productName"
                name="productName"
                className="form-control"
                value={form.productName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="description" className="form-label">
                Description
              </label>
              <textarea
                id="description"
                name="description"
                className="form-control"
                value={form.description}
                onChange={handleChange}
                rows="3"
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="price" className="form-label">
                Price
              </label>
              <input
                id="price"
                name="price"
                type="number"
                min="0"
                step="0.01"
                className="form-control"
                value={form.price}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="image" className="form-label">
                Image URL
              </label>
              <input
                id="image"
                name="image"
                type="url"
                className="form-control"
                value={form.image}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="categoryId" className="form-label">
                Category
              </label>
              <select
                id="categoryId"
                name="categoryId"
                className="form-select"
                value={form.categoryId}
                onChange={handleChange}
                required
              >
                <option value="">Select a category</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.categoryName ?? category.categoryname}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-3">
              <label htmlFor="brandId" className="form-label">
                Brand
              </label>
              <select
                id="brandId"
                name="brandId"
                className="form-select"
                value={form.brandId}
                onChange={handleChange}
                required
              >
                <option value="">Select a brand</option>
                {brands.map((brand) => (
                  <option key={brand.id} value={brand.id}>
                    {brand.brandName ?? brand.brandname}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-3">
              <label htmlFor="rating" className="form-label">
                Rating
              </label>
              <input
                id="rating"
                name="rating"
                type="number"
                min="0"
                max="5"
                step="0.1"
                className="form-control"
                value={form.rating}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-check mb-4">
              <input
                id="isTrending"
                name="isTrending"
                type="checkbox"
                className="form-check-input"
                checked={form.isTrending}
                onChange={handleChange}
              />
              <label htmlFor="isTrending" className="form-check-label">
                Trending product
              </label>
            </div>

            {saveError && (
              <p className="alert alert-danger" role="alert">
                {saveError}
              </p>
            )}

            <div className="d-flex gap-2">
              <button
                type="submit"
                className="btn btn-success"
                disabled={isSaving}
              >
                {isSaving ? "Adding..." : "Add Product"}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate("/products")}
                disabled={isSaving}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </main>
  );
};

export default AddProduct;
