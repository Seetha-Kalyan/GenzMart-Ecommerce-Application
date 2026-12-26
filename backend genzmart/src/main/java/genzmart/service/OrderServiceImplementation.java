package genzmart.service;

import genzmart.dao.OrderDAO;
import genzmart.dao.ProductDAO;
import genzmart.dto.OrderItemRequest;
import genzmart.dto.OrderRequest;
import genzmart.entity.Order;
import genzmart.entity.OrderItem;
import genzmart.entity.Product;
import genzmart.entity.User;
import genzmart.repository.CustomerRepository;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
public class OrderServiceImplementation implements OrderService {

    private final OrderDAO orderDAO;
    private final CustomerRepository customerRepository;
    private final ProductDAO productDAO;

    public OrderServiceImplementation(
            OrderDAO orderDAO,
            CustomerRepository customerRepository,
            ProductDAO productDAO) {

        this.orderDAO = orderDAO;
        this.customerRepository = customerRepository;
        this.productDAO = productDAO;
    }

    @Override
    public Order fetchOrderById(Integer id) {
        return orderDAO.fetchOrderById(id);
    }

    @Override
    public List<Order> fetchOrders() {
        return List.of();
    }

    @Override
    public List<Order> fetchOrdersByUserId(Integer id) {
        Authentication authentication = SecurityContextHolder
                .getContext()
                .getAuthentication();

        if (authentication == null
                || !authentication.isAuthenticated()
                || "anonymousUser".equals(authentication.getPrincipal())) {

            throw new IllegalStateException(
                    "No authenticated user found"
            );
        }

        String email = authentication.getName();

        User user = customerRepository.findUserByEmail(email);
        if (user == null) {
            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Authenticated user was not found"
            );
        }
        if (!user.getId().equals(id)) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "You can only view your own orders"
            );
        }

        return orderDAO.fetchOrdersByUserId(id);
    }

    @Override
    public Order insertOrder(OrderRequest orderRequest) {

        Order order = new Order();

        List<OrderItem> orderItemList = new ArrayList<>();

        BigDecimal total = BigDecimal.ZERO;

        List<OrderItemRequest> items = orderRequest.getItems();

        if (items == null || items.isEmpty()) {
            throw new IllegalArgumentException(
                    "Order must contain at least one item"
            );
        }

        for (OrderItemRequest item : items) {

            OrderItem orderItem = new OrderItem();

            Product product = productDAO.findByProductId(item.getProductId())
                    .orElseThrow(() -> new IllegalArgumentException(
                            "Product not found: " + item.getProductId()
                    ));


            if (item.getQuantity() == null || item.getQuantity() <= 0) {
                throw new IllegalArgumentException(
                        "Quantity must be greater than zero"
                );
            }

            orderItem.setQuantity(item.getQuantity());
            orderItem.setProduct(product);
            orderItem.setUnitPrice(product.getPrice());

            BigDecimal subTotal = product.getPrice()
                    .multiply(BigDecimal.valueOf(item.getQuantity()));

            orderItem.setSubTotal(subTotal);
            orderItem.setOrder(order);

            total = total.add(subTotal);

            orderItemList.add(orderItem);
        }



        BigDecimal gst = total.multiply(BigDecimal.valueOf(0.03));

        BigDecimal deliveryCharge = BigDecimal.valueOf(10);

        BigDecimal totalCost = total.add(gst).add(deliveryCharge);


        Authentication authentication = SecurityContextHolder
                .getContext()
                .getAuthentication();

        if (authentication == null
                || !authentication.isAuthenticated()
                || "anonymousUser".equals(authentication.getPrincipal())) {

            throw new IllegalStateException(
                    "No authenticated user found"
            );
        }

        String email = authentication.getName();

        User user = customerRepository.findUserByEmail(email);


        order.setOrderDate(LocalDateTime.now());
        order.setUser(user);
        order.setShippingAddress(orderRequest.getShippingAddress());
        order.setPaymentStatus(orderRequest.getPaymentStatus());
        order.setOrderStatus("Shipped in 4 days to"+ orderRequest.getShippingAddress());
        order.setOrderItems(orderItemList);
        order.setTotalAmount(totalCost);

        return orderDAO.insertOrder(order);
    }

    @Override
    public List<Order> insertOrders(List<OrderRequest> orderRequests) {
        return List.of();
    }

    @Override
    public Order updateOrder(OrderRequest orderRequest) {
        return null;
    }

    @Override
    public List<Order> updateOrder(List<OrderRequest> orderRequests) {
        return List.of();
    }

    @Override
    @Transactional
    public void deleteOrderById(Integer id) {
        Authentication authentication = SecurityContextHolder
                .getContext()
                .getAuthentication();

        if (authentication == null
                || !authentication.isAuthenticated()
                || "anonymousUser".equals(authentication.getPrincipal())) {
            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Authentication is required"
            );
        }

        User user = customerRepository.findUserByEmail(authentication.getName());
        if (user == null) {
            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Authenticated user was not found"
            );
        }

        if (!orderDAO.existsByIdAndUserId(id, user.getId())) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Order not found"
            );
        }

        orderDAO.deleteOrderById(id);
    }

}
