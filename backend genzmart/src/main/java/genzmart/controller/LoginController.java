package genzmart.controller;


import genzmart.dto.LoginRequest;
import genzmart.dto.LoginResponse;
import genzmart.entity.User;
import genzmart.repository.CustomerRepository;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.context.HttpSessionSecurityContextRepository;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class LoginController {

    private  final CustomerRepository customerRepository;

    private final AuthenticationManager authenticationManager;

    public LoginController(AuthenticationManager authenticationManager, CustomerRepository customerRepository) {
        this.authenticationManager = authenticationManager;
        this.customerRepository = customerRepository;
    }

    @PostMapping("/login")
    public LoginResponse userLogin(@RequestBody LoginRequest  loginRequest, HttpServletRequest request, HttpServletResponse response){
        Authentication authentication = new UsernamePasswordAuthenticationToken(
                loginRequest.getEmail(),
                loginRequest.getPassword()

        );

      Authentication authentication1 =   authenticationManager.authenticate(authentication);

        SecurityContext context = SecurityContextHolder.createEmptyContext();

        context.setAuthentication(authentication1);
        SecurityContextHolder.setContext(context);

        HttpSessionSecurityContextRepository session = new HttpSessionSecurityContextRepository();

     session.saveContext(context ,request,response);


     String email = authentication1.getName();

     User user = customerRepository.findUserByEmail(email);

     LoginResponse loginResponse;
        loginResponse = new LoginResponse(user.getId(),user.getFullName(),user.getEmail(),user.getRole());
        return loginResponse;

    }

    @GetMapping("/test")
    public  String authenticatedTest(Authentication authentication){
        return "Welcome" +authentication.getName();
    }

    @PostMapping("/logout")
    public String userLogout(HttpServletRequest request){

        HttpSession  session = request.getSession();

        if(session != null){
            session.invalidate();
        }
        SecurityContextHolder.clearContext();

        return "Logout Succesfully";
    }
}
