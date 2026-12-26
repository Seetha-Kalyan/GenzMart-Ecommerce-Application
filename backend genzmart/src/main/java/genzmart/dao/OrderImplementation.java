package genzmart.dao;

import genzmart.entity.Order;
import genzmart.repository.OrderRepository;
import org.springframework.stereotype.Repository;


import java.util.List;

@Repository
public class OrderImplementation implements OrderDAO {

private  final OrderRepository orderRepository;

    public OrderImplementation(OrderRepository orderRepository) {
        this.orderRepository = orderRepository;
    }

    @Override
    public Order fetchOrderById(Integer id) {
        return orderRepository.getReferenceById(id);
    }

    @Override
    public List<Order> fetchOrdersByUserId(Integer userId) {
        return orderRepository.findAllByUser_Id(userId);
    }

    @Override
    public boolean existsByIdAndUserId(Integer orderId, Integer userId) {
        return orderRepository.existsByIdAndUser_Id(orderId, userId);
    }


    @Override
    public Order insertOrder(Order order) {
        return orderRepository.save(order);
    }

    @Override
    public List<Order> insertOrders(List<Order> orders) {
        return orderRepository.saveAll(orders);
    }

    @Override
    public Order updateOrder(Order order) {
        return orderRepository.save(order);
    }

    @Override
    public List<Order> updateOrder(List<Order> orders) {
        return orderRepository.saveAll(orders);
    }

    @Override
    public void deleteOrderById(Integer id) {
        orderRepository.deleteById(id);

    }
}
