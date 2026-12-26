package genzmart.controller;

import genzmart.dto.UserRequest;
import genzmart.entity.User;
import genzmart.service.UserService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RequestMapping("/api")
@RestController
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/fetchUser/{id}")
    public Optional<User> fetchUserById(@PathVariable Integer id){
        return userService.fetchUserById(id);
    }

    @GetMapping("/fetchUsers")
    public List<User> fetchUsers(){
        return userService.fetchUsers();
    }

    @PostMapping("/saveUser")
    public User insertUser(@RequestBody  UserRequest userRequest) {
        return userService.insertUser(userRequest);
    }

    @PostMapping("/saveUsers")
    public List<User> insertUsers(@RequestBody List<UserRequest> userRequests){
        return userService.insertUsers(userRequests);
    }

    @PutMapping("/updateUser")
    public User updateUser(@RequestBody  UserRequest userRequest){
        return userService.updateUser(userRequest);
    }

    @PutMapping("/updateUsers")
    public List<User> updateUsers(@RequestBody List<UserRequest> userRequests){
        return userService.updateUsers(userRequests);
    }

    @DeleteMapping("/deleteUser/{id}")
    public void deleteUserById(@PathVariable Integer id){
         userService.deleteUserById(id);
    }

}
