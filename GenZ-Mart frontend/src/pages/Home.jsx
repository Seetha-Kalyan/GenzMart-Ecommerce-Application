import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import cart from "../Banners/Cart.png";
import Dressing from "../Banners/clothing.png";
import HomeAppliances from "../Banners/Home.png";
import electronics from "../Banners/Electronics.png";
import TrendingProducts from "../components/TrendingProducts";
const Home = () => {
  const [banners, setBanners] = useState([
    Dressing,
    HomeAppliances,
    electronics,
    cart,
  ]);

  return (
    <>
      <div
        id="carouselExampleDark"
        className="carousel carousel-overlay slide"
        data-bs-theme="dark"
      >
        <div className="carousel-inner">
          {banners.map((banner, index) => {
            return (
              <div
                className={`carousel-item ${index === 0 ? "active" : ""}`}
                data-bs-interval="5000"
                data-bs-ride="carousel"
                key={index}
              >
                <img
                  src={banner}
                  className="d-block"
                  alt={`Banner ${index + 1}`}
                />

                <Link className="btn btn-primary home-shop-button" to="/store">
                  Shop Now
                </Link>
              </div>
            );
          })}
        </div>
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleDark"
          data-bs-slide="prev"
          aria-label="previous banner"
        >
          <span className="carousel-control-prev-icon"></span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleDark"
          data-bs-slide="next"
          aria-label="next banner"
        >
          <span className="carousel-control-next-icon"></span>
        </button>
        <div className="carousel-indicators">
          {banners.map((banner, index) => {
            return (
              <button
                key={index}
                data-bs-target="#carouselExampleDark"
                data-bs-slide-to={index}
                className={index === 0 ? "active" : ""}
                aria-label={`Slide ${index + 1}`}
                aria-current={index === 0 ? "true" : undefined}
              />
            );
          })}
        </div>
      </div>
      <div className="container-fluid">
        <h1
          className="ms-0 py-2 text-center"
          style={{
            color: "#ffffff",
            fontFamily: "roboto",
            backgroundColor: "rgb(12, 11, 30)",
          }}
        >
          Trending Products
        </h1>
        <TrendingProducts />
      </div>
    </>
  );
};

export default Home;
