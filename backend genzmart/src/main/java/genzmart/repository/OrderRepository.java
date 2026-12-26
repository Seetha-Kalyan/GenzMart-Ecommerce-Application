package genzmart.repository;

import genzmart.entity.Order;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface OrderRepository extends JpaRepository<Order,Integer> {

    @EntityGraph(attributePaths = {
            "user",
            "orderItems",
            "orderItems.product",
            "orderItems.product.category",
            "orderItems.product.brand"
    })
    List<Order> findAllByUser_Id(Integer userId);

    boolean existsByIdAndUser_Id(Integer orderId, Integer userId);
}
