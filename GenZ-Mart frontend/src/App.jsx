import React, { useReducer, useState } from "react";
import Routing from "./Routing";
import NavBar from "./components/NavBar/NavBar";
import { UserContext } from "./components/UserContext";
import Footer from "./footer";

const initialState = {
  isLoggedIn: false,
  currentUserId: null,
  currentUserName: null,
  currentUserRole: null,
  currentUserProfile: null,
};

let reducer = (state, action) => {
  switch (action.type) {
    case "login": {
      return {
        isLoggedIn: true,
        currentUserId: action.payload.currentUserId,
        currentUserName: action.payload.currentUserName,
        currentUserRole: action.payload.currentUserRole,
        currentUserProfile: action.payload.currentUserProfile,
      };
    }
    case "update-profile": {
      return {
        ...state,
        currentUserName: action.payload.fullName,
        currentUserProfile: action.payload,
      };
    }
    case "logout": {
      return {
        isLoggedIn: false,
        currentUserId: null,
        currentUserName: null,
        currentUserRole: null,
        currentUserProfile: null,
      };
    }
    default:
      return { isLoggedIn: false };
  }
};

const App = () => {
  const [user, dispatch] = useReducer(reducer, initialState);

  const [search, setSearch] = useState("");
  return (
    <div className="d-flex min-vh-100 flex-column">
      <UserContext.Provider value={{ user, dispatch }}>
        <NavBar search={search} setSearch={setSearch} />
        <main className="flex-grow-1">
          <Routing search={search} />
        </main>
        <Footer />
      </UserContext.Provider>
    </div>
  );
};

export default App;
