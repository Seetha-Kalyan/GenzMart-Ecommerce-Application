import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ProductService } from "./Service";

const ProductsList = ({ search }) => {
  const navigate = useNavigate();
  const [originalProducts, setOriginalProducts] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState("");
  const [sortBy, setSortBy] = useState("productName");
  const [sortOrder, setSortOrder] = useState("ASC");
  const [deletingProductId, setDeletingProductId] = useState(null);
  const [deleteError, setDeleteError] = useState("");
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let isCurrent = true;

    const loadProducts = async () => {
      try {
        const productsResponse = await ProductService.getProducts();

        if (!isCurrent) return;

        setOriginalProducts(productsResponse.data);
      } catch (error) {
        console.error("Unable to load products:", error);
        if (isCurrent) {
          setLoadError("Unable to load products. Please try again.");
        }
      }
    };

    loadProducts();

    return () => {
      isCurrent = false;
    };
  }, []);

  const brands = useMemo(
    () =>
      Array.from(
        new Map(
          originalProducts
            .filter((product) => product.brand)
            .map((product) => [product.brand.id, product.brand]),
        ).values(),
      ),
    [originalProducts],
  );

  const filterProducts = useMemo(() => {
    const query = String(search ?? "")
      .trim()
      .toLowerCase();
    return originalProducts.filter(
      (prod) =>
        (selectedBrand === "" || prod.brand?.brandName === selectedBrand) &&
        prod.productName.toLowerCase().includes(query),
    );
  }, [originalProducts, selectedBrand, search]);

  const onSortColumnNameClick = (e, columnName) => {
    e.preventDefault();
    setSortBy(columnName);
    setSortOrder((currentOrder) => (currentOrder === "ASC" ? "DESC" : "ASC"));
  };

  const products = useMemo(() => {
    const getSortValue = (product) => {
      if (sortBy === "brandName") return product.brand?.brandName ?? "";
      if (sortBy === "categoryName")
        return product.category?.categoryName ?? "";
      return product[sortBy];
    };

    return [...filterProducts].sort((first, second) => {
      const firstValue = getSortValue(first);
      const secondValue = getSortValue(second);
      const comparison =
        typeof firstValue === "number" && typeof secondValue === "number"
          ? firstValue - secondValue
          : String(firstValue ?? "")
              .toLowerCase()
              .localeCompare(String(secondValue ?? "").toLowerCase());

      return sortOrder === "DESC" ? -comparison : comparison;
    });
  }, [filterProducts, sortBy, sortOrder]);

  let getColumnHeader = (columnName, displayName) => {
    return (
      <>
        <a
          href="/# "
          onClick={(e) => {
            onSortColumnNameClick(e, columnName);
          }}
        >
          {displayName}
        </a>
        {""}
        {sortBy === columnName && sortOrder === "ASC" ? (
          <i className="fa fa-sort-up"></i>
        ) : (
          ""
        )}
        {sortBy === columnName && sortOrder === "DESC" ? (
          <i className="fa fa-sort-down"></i>
        ) : (
          ""
        )}
      </>
    );
  };

  const onClickDelete = async (product) => {
    setDeleteError("");
    setDeletingProductId(product.id);

    try {
      await ProductService.deleteProduct(product.id);
      setOriginalProducts((currentProducts) =>
        currentProducts.filter(
          (currentProduct) => Number(currentProduct.id) !== Number(product.id),
        ),
      );
    } catch (error) {
      console.error("Unable to delete product:", error);
      setDeleteError("Unable to delete this product. Please try again.");
    } finally {
      setDeletingProductId(null);
    }
  };
  const onClickEdit = (product) => {
    navigate(`/products/${product.id}/edit`, { state: { product } });
  };
  return (
    <>
      <div className="container-fluid">
        <div
          className="row my-1"
          style={{ backgroundColor: "#06071a", color: "#fff" }}
        >
          <div className="col-lg-6">
            <h4 className="py-2 ms-4">
              {" "}
              <i className="fa-solid fa-suitcase"></i> Products{" "}
              <span className="badge badge-secondary">{}</span>
            </h4>
          </div>
          <div className="col-lg-4 ms-auto py-2">
            <select
              className="form-control"
              value={selectedBrand}
              onChange={(e) => {
                setSelectedBrand(e.target.value);
              }}
            >
              <option value="">All Brands</option>
              {brands.map((brand) => {
                const brandName = brand.brandName;
                return (
                  <option key={brand.id} value={brandName}>
                    {brandName}
                  </option>
                );
              })}
            </select>
          </div>
        </div>
      </div>
      <div className=" container-fluid">
        {loadError && (
          <p className="alert alert-danger mt-3" role="alert">
            {loadError}
          </p>
        )}
        {deleteError && (
          <p className="alert alert-danger mt-3" role="alert">
            {deleteError}
          </p>
        )}
        <div className="col-lg-11 my-2 mx-auto card-body">
          <table className="table">
            <thead>
              <tr style={{ textDecoration: "none" }}>
                <th>{getColumnHeader("productName", "Product Name")}</th>
                <th>{getColumnHeader("price", "Price")}</th>
                <th>{getColumnHeader("brandName", "BrandName")}</th>
                <th>{getColumnHeader("categoryName", "CategoryName")}</th>
                <th>{getColumnHeader("rating", "Rating")}</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => {
                return (
                  <tr key={product.id}>
                    <td>{product.productName}</td>
                    <td>{product.price}</td>
                    <td>{product.brand?.brandName}</td>
                    <td>{product.category?.categoryName}</td>
                    <td>
                      {[...Array(Math.floor(product.rating)).keys()].map(
                        (n) => {
                          return (
                            <i
                              key={`filled-${n}`}
                              className="fa fa-star text-warning"
                            ></i>
                          );
                        },
                      )}
                      {[...Array(5 - Math.floor(product.rating)).keys()].map(
                        (n) => {
                          return (
                            <i
                              key={`filled-${n}`}
                              className="fa-regular fa-star text-warning"
                            ></i>
                          );
                        },
                      )}
                    </td>
                    <td className="d-flex align-items-center justofy-content-center">
                      <button
                        className="btn btn-sm btn-primary"
                        onClick={() => onClickEdit(product)}
                      >
                        edit
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => onClickDelete(product)}
                        disabled={deletingProductId === product.id}
                      >
                        {deletingProductId === product.id
                          ? "deleting..."
                          : "delete"}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <div className="d-flex justify-content-end mt-3">
            <button
              type="button"
              className="btn btn-success"
              onClick={() => navigate("/products/add")}
            >
              Add Product
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductsList;
