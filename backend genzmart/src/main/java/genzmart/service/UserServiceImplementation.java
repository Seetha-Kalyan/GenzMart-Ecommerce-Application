package genzmart.service;

import genzmart.dao.CustomerDAO;
import genzmart.dto.UserRequest;
import genzmart.entity.User;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class UserServiceImplementation implements UserService{
    private  final CustomerDAO customerDAO;

    private final PasswordEncoder passwordEncoder;

    public UserServiceImplementation(CustomerDAO customerDAO , PasswordEncoder passwordEncoder) {
        this.customerDAO = customerDAO;
        this.passwordEncoder = passwordEncoder;

    }

    @Override
  public  User insertUser(UserRequest userRequest){
        User user = new User();

        user.setFullName(userRequest.getFullName());
        user.setEmail(userRequest.getEmail());
        user.setPassword(passwordEncoder.encode(userRequest.getPassword()));
        user.setDateOfBirth(userRequest.getDateOfBirth());
        user.setGender(userRequest.getGender());
        user.setPhoneNumber(userRequest.getPhoneNumber());
        user.setCountry(userRequest.getCountry());
        user.setReceiveNewsLetters(userRequest.isReceiveNewsLetters());
        user.setRole(userRequest.getRole());

        IO.println("DTO country: " + userRequest.getCountry());
        IO.println("Entity country: " + user.getCountry());
      return customerDAO.insertUser(user);
  }

  @Override
   public List<User> insertUsers(List<UserRequest> userRequests){
        List<User> users = new ArrayList<>();
        for(UserRequest userRequest : userRequests){
            User user = new User();


            user.setFullName(userRequest.getFullName());
            user.setEmail(userRequest.getEmail());
            user.setPassword(passwordEncoder.encode(userRequest.getPassword()));
            user.setDateOfBirth(userRequest.getDateOfBirth());
            user.setGender(userRequest.getGender());
            user.setPhoneNumber(userRequest.getPhoneNumber());
            user.setCountry(userRequest.getCountry());
            user.setReceiveNewsLetters(userRequest.isReceiveNewsLetters());
            user.setRole(userRequest.getRole());

            users.add(user);
        }

        return  customerDAO.insertUsers(users);
   }

 public Optional<User> fetchUserById(Integer id){
     return customerDAO.fetchUserById(id);
 }

 @Override
   public List<User> fetchUsers(){
        return  customerDAO.fetchUsers();
 }


    @Transactional
    @Override
 public User updateUser(UserRequest userRequest){
        if (userRequest.getId() == null) {
            throw new IllegalArgumentException("User ID is required for update");
        }

        User user = customerDAO.fetchUserById(userRequest.getId())
                .orElseThrow(() -> new IllegalArgumentException(
                        "No User found with ID: " + userRequest.getId()
                ));

        user.setFullName(userRequest.getFullName());
        user.setEmail(userRequest.getEmail());
        if (userRequest.getPassword() != null
                && !userRequest.getPassword().isBlank()
                && !passwordEncoder.matches(userRequest.getPassword(), user.getPassword())) {
            if (!userRequest.getPassword().startsWith("$2")) {
                user.setPassword(passwordEncoder.encode(userRequest.getPassword()));
            }
        }
        user.setDateOfBirth(userRequest.getDateOfBirth());
        user.setGender(userRequest.getGender());
        user.setPhoneNumber(userRequest.getPhoneNumber());
        user.setCountry(userRequest.getCountry());
        user.setReceiveNewsLetters(userRequest.isReceiveNewsLetters());
        user.setRole(userRequest.getRole());

        return customerDAO.updateUser(user);
 }

 @Transactional
 @Override
  public List<User> updateUsers(List<UserRequest> userRequests){

        List<User> users = new ArrayList<>();

      for (UserRequest userRequest : userRequests) {

          if (userRequest.getId() == null) {
              throw new IllegalArgumentException("User ID is required for update");
          }

          User user = customerDAO.fetchUserById(userRequest.getId())
                  .orElseThrow(() -> new IllegalArgumentException(
                          "No User found with ID: " + userRequest.getId()
                  ));

          user.setFullName(userRequest.getFullName());
          user.setEmail(userRequest.getEmail());
          if (userRequest.getPassword() != null
                  && !userRequest.getPassword().isBlank()
                  && !passwordEncoder.matches(userRequest.getPassword(), user.getPassword())) {
              if (!userRequest.getPassword().startsWith("$2")) {
                  user.setPassword(passwordEncoder.encode(userRequest.getPassword()));
              }
          }
          user.setDateOfBirth(userRequest.getDateOfBirth());
          user.setGender(userRequest.getGender());
          user.setPhoneNumber(userRequest.getPhoneNumber());
          user.setCountry(userRequest.getCountry());
          user.setReceiveNewsLetters(userRequest.isReceiveNewsLetters());
          user.setRole(userRequest.getRole());

          users.add(user);
      }

        return customerDAO.updateUsers(users);
  }


    @Override
    public void deleteUser(UserRequest userRequest){
        User user = new User();

        user.setFullName(userRequest.getFullName());
        user.setEmail(userRequest.getEmail());
        user.setPassword(userRequest.getPassword());
        user.setDateOfBirth(userRequest.getDateOfBirth());
        user.setGender(userRequest.getGender());
        user.setPhoneNumber(userRequest.getPhoneNumber());
        user.setCountry(userRequest.getCountry());
        user.setReceiveNewsLetters(userRequest.isReceiveNewsLetters());
        user.setRole(userRequest.getRole());

        customerDAO.deleteUser(user);

     }
     @Override
     public void  deleteUserById(Integer id){
        if(fetchUserById(id).isEmpty()){
            throw new RuntimeException("No User To Delete by ID:"+id);
        }
        customerDAO.deleteUserById(id);
     }
}
