package genzmart.repository;

import genzmart.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CustomerRepository extends JpaRepository<User , Integer> {

    User findUserByEmail(String email);


}
