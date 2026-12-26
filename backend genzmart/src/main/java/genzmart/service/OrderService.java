package genzmart.service;

import genzmart.dto.OrderRequest;
import genzmart.entity.Order;

import java.util.List;

public interface OrderService {
    Order fetchOrderById(Integer id);

    List<Order> fetchOrders();

    List<Order> fetchOrdersByUserId(Integer id);

    Order insertOrder(OrderRequest orderRequest);

    List<Order> insertOrders(List<OrderRequest> orderRequests);

    Order updateOrder(OrderRequest orderRequest);

    List<Order> updateOrder(List<OrderRequest> orderRequests);

    void deleteOrderById(Integer id);

}
