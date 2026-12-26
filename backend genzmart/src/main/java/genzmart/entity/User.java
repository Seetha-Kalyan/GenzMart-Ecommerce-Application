package genzmart.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;

@Entity
@Table(name = "Customers")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "CustomerName", nullable = false, length = 45)
    private String fullName;

    @Column(name = "Email", nullable = false, unique = true, length = 55)
    private String email;

    @Column(name = "Password", nullable = false, length = 100)
    private String password;

    @Column(name = "Phone Number", nullable = false)
    private long phoneNumber;

    @Column(name = "Date Of Birth", nullable = false)
    private String dateOfBirth;

    @Column(nullable = false, name = "Gender")
    private String gender;

    @Column(name = "Country", nullable = false)
    private String country;

    @Column(name = "ReceiveNewsLetters", nullable = false)
    private boolean receiveNewsLetters;

    @Column(name = "UserRole", nullable = false)
    private String role;

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    @JsonIgnore
    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getDateOfBirth() {
        return dateOfBirth;
    }

    public void setDateOfBirth(String dateOfBirth) {
        this.dateOfBirth = dateOfBirth;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }

    public String getCountry() {
        return country;
    }

    public void setCountry(String country) {
        this.country = country;
    }

    public boolean isReceiveNewsLetters() {
        return receiveNewsLetters;
    }

    public void setReceiveNewsLetters(boolean receiveNewsLetters) {
        this.receiveNewsLetters = receiveNewsLetters;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public void setPhoneNumber(long phoneNumber) {
        this.phoneNumber = phoneNumber;
    }

    public long getPhoneNumber() {
        return phoneNumber;
    }


    @Override
    public String toString() {
        return "User[" +
                "id=" + id +
                ", fullName='" + fullName + '\'' +
                ", email='" + email + '\'' +
                ", password='" + password + '\'' +
                ", dateOfBirth='" + dateOfBirth + '\'' +
                ", PhoneNumber= '" + phoneNumber + '\'' +
                ", gender='" + gender + '\'' +
                ", country='" + country + '\'' +
                ", receiveNewsLetters=" + receiveNewsLetters +
                ", role='" + role + '\'' +
                ']';
    }

}
