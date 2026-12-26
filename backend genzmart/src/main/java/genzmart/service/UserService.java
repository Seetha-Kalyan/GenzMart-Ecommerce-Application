package genzmart.service;

import genzmart.dto.UserRequest;
import genzmart.entity.User;

import java.util.List;
import java.util.Optional;

public interface UserService {

    User insertUser(UserRequest userRequest);

    List<User> insertUsers(List<UserRequest> userRequests);

    Optional<User> fetchUserById(Integer id);

    List<User> fetchUsers();


    User updateUser(UserRequest userRequest);

    List<User> updateUsers(List<UserRequest> userRequests);



    void deleteUser(UserRequest userRequest);

    void  deleteUserById(Integer id);
}
