package genzmart.dao;

import genzmart.entity.Order;

import java.util.List;

public interface OrderDAO {

    Order fetchOrderById(Integer id);

    List<Order> fetchOrdersByUserId(Integer id);

    boolean existsByIdAndUserId(Integer orderId, Integer userId);

    Order insertOrder(Order order);

    List<Order> insertOrders(List<Order> orders);

    Order updateOrder(Order order);

    List<Order> updateOrder(List<Order> orders);

    void deleteOrderById(Integer id);

    
}
