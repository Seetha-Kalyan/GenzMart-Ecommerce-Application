package genzmart.dao;

import genzmart.entity.User;
import genzmart.repository.CustomerRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public class CustomerDaoImplementation implements  CustomerDAO{

    private final CustomerRepository customerRepository;

    public CustomerDaoImplementation(CustomerRepository customerRepository) {
        this.customerRepository = customerRepository;
    }

    @Override
   public User insertUser(User user){
        return customerRepository.save(user);
    }

    @Override
   public List<User> insertUsers(List<User> users){
        return customerRepository.saveAll(users);
    }

    @Override
    public Optional<User> fetchUserById(Integer id){
        return customerRepository.findById(id);
    }

    @Override
     public List<User> fetchUsers(){
        return customerRepository.findAll();
    }

    @Override
    public User updateUser(User user){
       return customerRepository.save(user);
    }

    @Override
    public List<User> updateUsers(List<User> users){
        return customerRepository.saveAll(users);

    }

    @Override
    public void deleteUserById(Integer id){
       customerRepository.deleteById(id);
    }

    @Override
    public void deleteUser(User user){
       customerRepository.delete(user);
    }

    @Override
    public User findUserByEmail(String email) {
        return customerRepository.findUserByEmail(email);
    }


}


