package genzmart.dao;

import genzmart.entity.User;

import java.util.List;
import java.util.Optional;

public interface CustomerDAO {

    User insertUser(User user);

    List<User> insertUsers(List<User> users);

    Optional<User> fetchUserById(Integer id);

    List<User> fetchUsers();

    User updateUser(User user);

    List<User> updateUsers(List<User> users);

    void deleteUserById(Integer id);

    void deleteUser(User user);

    User findUserByEmail(String email);






}
