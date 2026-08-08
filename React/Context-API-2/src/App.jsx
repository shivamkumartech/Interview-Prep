import Login from "./components/Login";
import Profile from "./components/Profile";
import { UserContextProvider } from "./context/UserContext";

function App() {
  return (
    <UserContextProvider >
      <div>App</div>
      <Login />
      <Profile />
    </UserContextProvider>
  );
}

export default App;
