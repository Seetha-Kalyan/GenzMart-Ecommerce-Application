import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ProductService } from "./Service";

const TrendingProducts = () => {
  const [trendProducts, setTrendProducts] = useState([]);
  const [startIndex, setStartIndex] = useState(0);
  const navigate = useNavigate();

  const visibleProducts = trendProducts.slice(startIndex, startIndex + 4);

  const nextSlide = () => {
    if (startIndex < trendProducts.length - 4) setStartIndex(startIndex + 1);
  };
  const prevSlide = () => {
    if (startIndex > 0) setStartIndex(startIndex - 1);
  };

  useEffect(() => {
    (async () => {
      let productsResponse = await ProductService.getTrendingProducts();

      const products = productsResponse.data;

      setTrendProducts(products);
    })();
  }, []);

  return (
    <>
      <div
        className="col-lg-11 mx-auto rounded-4"
        style={{
          background: "linear-gradient(135deg, #203499, #79e8b4)",
        }}
      >
        <div className="d-flex align-items-center justify-content-center">
          <button className="btn btn-outline-dark" onClick={prevSlide}>
            <i className="fa fa-chevron-left"></i>
          </button>
          <div
            className="d-flex justify-content-center gap-3  my-3 p-3 rounded-4"
            style={{ backgroundColor: "#fff" }}
          >
            {visibleProducts.map((product) => (
              <div
                key={product.id}
                className="card-body rounded-4"
                style={{
                  border: "2px solid black",
                  width: "300px",
                  height: "320px",
                }}
              >
                <img
                  src={product.image}
                  alt={product.productName}
                  className="image-fluid "
                  style={{
                    width: "280px",
                    height: "200px",
                    borderRadius: "15px",
                    margin: "10px",
                  }}
                />
                <h5 className="text-center text-gold">{product.productName}</h5>
                <div className="d-flex justify-content-center mt-2">
                  <button
                    className="btn text-white"
                    style={{
                      backgroundColor: "#53c3c9",
                      borderColor: "#0a4b4f",
                    }}
                    onClick={() =>
                      navigate(`/product/${product.id}`, {
                        state: { product },
                      })
                    }
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
          <button className="btn btn-outline-dark" onClick={nextSlide}>
            <i className="fa fa-chevron-right"></i>
          </button>
        </div>
      </div>

    </>
  );
};

export default TrendingProducts;
