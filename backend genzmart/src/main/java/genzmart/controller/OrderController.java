package genzmart.controller;

import genzmart.dto.OrderRequest;
import genzmart.entity.Order;
import genzmart.service.OrderService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping("/placeOrder")
    public Order placeOrder(@RequestBody OrderRequest orderRequest){
        return orderService.insertOrder(orderRequest);
    }

    @GetMapping("/ordersByUserId/{id}")
    public List<Order> getOrdersByUserId(@PathVariable Integer id){
        return orderService.fetchOrdersByUserId(id);
    }

    @DeleteMapping("deleteOrderById/{id}")
    public  void deleteOrderById(@PathVariable Integer id){
        orderService.deleteOrderById(id);
    }

}
