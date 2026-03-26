import { useNavigate, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../services/authSlice";
import socialMedia from "../assets/socialMedia.png";
import post from "..//assets/post.png";
import login from "../assets/login.png";
import user1 from "../assets/user-profile.png";
import logouticon from "../assets/logouticon.png";
import LogoutIcon from "@mui/icons-material/Logout";
import { AppBar, Toolbar, Box, Typography, Button } from "@mui/material";

function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const { isAuthenticated, role } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };
  const getButtonStyle = (path) => ({
    display: "flex",
    alignItems: "center",
    gap: "8px",
    flexDirection: "column",
    padding: "15px 30px",
    margin: "10px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    fontSize: "20px",
    backgroundColor: "transparent",
    color: location.pathname === path ? "#2196f3" : "white",
  });

  return (
    <Box sx={{ bgcolor: "black" }}>
      <Box sx={{ display: "flex", alignItems: "center" }}>
        <Box sx={{ display: "flex", alignItems: "center", ml: 2 }}>
          <Box
            component="img"
            src={socialMedia}
            alt="logo"
            sx={{ width: 60, height: 60 }}
          />
          <Typography
            variant="h5"
            sx={{
              color: "white",
              ml: 1,
              fontSize: 30,
              fontFamily: "Montserrat, sans-serif",
            }}
          >
            social connect
          </Typography>
        </Box>
        <Box sx={{ ml: "auto", display: "flex", gap: 1 }}>
          {isAuthenticated && role !== "super admin" && (
            <Button
              onClick={() => navigate("/user")}
              sx={getButtonStyle("/user")}
            >
              <Box
                component="img"
                src={user1}
                alt="user"
                sx={{ width: 30, height: 30, mr: 0.5 }}
              />
              User
            </Button>
          )}

          {role !== "super admin" && (
            <Button
              onClick={() => navigate("/post")}
              sx={getButtonStyle("/post")}
            >
              <Box
                component="img"
                src={post}
                alt="post"
                sx={{ width: 30, height: 30, mr: 0.5 }}
              />
              Post
            </Button>
          )}

          {role === "super admin" && location.pathname !== "/admin" && (
            <Button
              onClick={() => navigate("/admin")}
              sx={getButtonStyle("/post")}
            >
              <Box
                component="img"
                src={user1}
                alt="user"
                sx={{ width: 30, height: 30, mr: 0.5 }}
              />
              Users
            </Button>
          )}

          {!isAuthenticated && (
            <Button onClick={() => navigate("/")} sx={getButtonStyle("/")}>
              <Box
                component="img"
                src={login}
                alt="login"
                sx={{ width: 30, height: 30, mr: 0.5 }}
              />
              Login
            </Button>
          )}

          {isAuthenticated && (
            <Button onClick={handleLogout} sx={getButtonStyle("/logout")}>
              <Box
                component="img"
                src={logouticon}
                alt="logout"
                sx={{ width: 30, height: 30, mr: 0.5 }}
              />
              Logout
            </Button>
          )}
        </Box>
      </Box>
    </Box>
  );
}

export default Header;
