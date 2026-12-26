import axios from "axios";
import api from "../../api";

export const OrderService = {
  getOrdersByUserId: (userId) => {
    return api.get(`/ordersByUserId/${userId}`);
  },
  getPreviousOrders: (orders) => {
    return orders.filter((order) => order.isPaymentCompleted === true);
  },
  getCart: (orders) => {
    return orders.filter((order) => order.isPaymentCompleted === false);
  },
};

export const ProductService = {
  getProducts: () => {
    return api.get("/fetchProducts");
  },
  saveProduct: (productRequest) => {
    return api.post("/saveProduct", productRequest);
  },
  updateProduct: (productRequest) => {
    return api.put("/updateProduct", productRequest);
  },
  deleteProduct: (productId) => {
    return api.delete(`/deleteProduct/${productId}`);
  },
  getTrendingProducts: () => {
    return api.get("/trendingProducts");
  },

  getProductById: (products, productId) => {
    return products.find((prod) => Number(prod.id) === Number(productId));
  },
};

export const UserService = {
  updateUser: (userRequest) => {
    return api.put("/updateUser", userRequest);
  },
};

export const BrandService = {
  getProductsByBrands: () => {
    return api.get("/getBrands");
  },
  getBrandsById: (brands, brand_id) => {
    return brands.find((brand) => Number(brand.id) === Number(brand_id));
  },
};

export const CatergoryService = {
  getProductsByCategory: () => {
    return api.get("/getCategories");
  },
  getCategoryById: (category, categoryid) => {
    return category.find((cate) => Number(cate.id) === Number(categoryid));
  },
};

export const SortService = {
  getSortByColumnName: (elements, sortBy, sortOrder) => {
    if (!elements) return elements;

    let array = [...elements];

    array.sort((a, b) => {
      let valueA = a[sortBy];
      let valueB = b[sortBy];

      if (valueA == null || valueB == null) {
        return 0;
      }

      if (typeof valueA === "number" && typeof valueB === "number") {
        return valueA - valueB;
      }

      return String(valueA)
        .toLowerCase()
        .localeCompare(String(valueB).toLowerCase());
    });

    if (sortOrder === "DESC") {
      array.reverse();
    }

    return array;
  },
};
