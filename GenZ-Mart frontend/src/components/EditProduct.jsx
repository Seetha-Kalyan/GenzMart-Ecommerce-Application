import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { BrandService, CatergoryService, ProductService } from "./Service";

const EditProduct = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [brands, setBrands] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loadError, setLoadError] = useState("");
  const [saveError, setSaveError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    let isCurrent = true;

    const loadFormData = async () => {
      try {
        const [productsResponse, brandsResponse, categoriesResponse] =
          await Promise.all([
            ProductService.getProducts(),
            BrandService.getProductsByBrands(),
            CatergoryService.getProductsByCategory(),
          ]);
        const product = productsResponse.data.find(
          (item) => Number(item.id) === Number(productId),
        );

        if (!product) {
          throw new Error("Product not found.");
        }

        if (!isCurrent) return;

        setBrands(brandsResponse.data);
        setCategories(categoriesResponse.data);
        setForm({
          id: product.id,
          productName: product.productName ?? product.productname ?? "",
          description: product.description ?? "",
          price: product.price ?? "",
          image: product.image ?? "",
          categoryId:
            product.categoryId ??
            product.categoryid ??
            product.category?.id ??
            "",
          brandId:
            product.brandId ?? product.brandid ?? product.brand?.id ?? "",
          rating: product.rating ?? "",
          isTrending: Boolean(product.isTrending ?? product.trending),
        });
      } catch (error) {
        console.error("Unable to load product for editing:", error);
        if (isCurrent) {
          setLoadError("Unable to load this product. Please try again.");
        }
      }
    };

    loadFormData();

    return () => {
      isCurrent = false;
    };
  }, [productId]);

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
      id: Number(form.id),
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
      await ProductService.updateProduct(productRequest);
      navigate("/products", { replace: true });
    } catch (error) {
      console.error("Unable to update product:", error);
      setSaveError("Unable to update the product. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  if (loadError) {
    return (
      <main className="container mt-4">
        <p className="alert alert-danger" role="alert">
          {loadError}
        </p>
        <Link className="btn btn-secondary" to="/products">
          Back to products
        </Link>
      </main>
    );
  }

  if (!form) {
    return <p className="container mt-4">Loading product...</p>;
  }

  return (
    <main className="container my-4">
      <div className="card col-lg-8 mx-auto p-4">
        <h1 className="h3 mb-4">Edit Product</h1>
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
              className="btn btn-primary"
              disabled={isSaving}
            >
              {isSaving ? "Saving..." : "Save changes"}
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
      </div>
    </main>
  );
};

export default EditProduct;
