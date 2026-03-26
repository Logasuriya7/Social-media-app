import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setToken } from "../services/authSlice";
import "@fontsource/montserrat";
import socialMedia from "../assets/socialMedia.png";
import { loginUser } from "../services/authservice";
import {
  Button,
  Backdrop,
  CircularProgress,
  Container,
  Box,
  Typography,
  TextField,
} from "@mui/material";
function LoginPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isAuthenticated, role } = useSelector((state) => state.auth);

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/post");
    }
    if (role === "super admin") {
      navigate("/admin");
    }
  }, [isAuthenticated, role]);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await loginUser(email, password);
      // console.log("Login Successful:", data);
      dispatch(setToken({ token: data.access_token, role: data.role }));
      localStorage.setItem("token", data.access_token);
      localStorage.setItem("role", data.role);
      toast.success("login successfully");
      navigate("/post");
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.detail || "Login failed");
    } finally {
      setLoading(false);
    }
  };
  // if (loading) {
  //   return <Loader />;
  // }

  return (
    <>
      <Box
        minHeight="100vh"
        display="flex"
        flexDirection="row"
        justifyContent="center"
        alignItems="center"
        sx={{
          background: "linear-gradient(#667eea, #764ba2)",
        }}
      >
        <Backdrop open={loading} sx={{ zIndex: 10 }}>
          <CircularProgress color="inherit" />
        </Backdrop>

        <Container
          maxWidth="xs"
          sx={{
            bgcolor: "#fff",
            p: 5,
            borderRadius: 3,
            boxShadow: 3,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 3,
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              mb: "10px",
            }}
          >
            <Box
              component="img"
              src={socialMedia}
              alt="logo"
              sx={{ width: "60px", height: "60px" }}
            />
          </Box>
          <Typography variant="h5" textAlign="center">
            Login to SocialConnect
          </Typography>
          <Box
            component="form"
            onSubmit={handleLogin}
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 2.5,
              width: "100%",
            }}
          >
            <TextField
              fullWidth
              type="email"
              label="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              variant="outlined"
              sx={{
                borderRadius: "20px",
                "& .MuiOutlinedInput-root": {
                  borderRadius: "20px",
                },
              }}
            />

            <TextField
              fullWidth
              type="password"
              label="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              variant="outlined"
              sx={{
                borderRadius: "20px",
                "& .MuiOutlinedInput-root": {
                  borderRadius: "20px",
                },
              }}
            />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{
                py: 1.2,
                borderRadius: 2,
                fontWeight: "bold",
                backgroundColor: "#667eea",
                mt: 1.5,
                "&:hover": { backgroundColor: "#5a6fd6" },
              }}
            >
              Login
            </Button>

            <Typography
              sx={{
                mt: 2,
                fontWeight: 500,
                cursor: "pointer",
                "& span": { color: "blue" },
              }}
              onClick={() => navigate("/register")}
            >
              if don't have an account? <span>register</span>
            </Typography>
          </Box>
        </Container>
      </Box>
    </>
  );
}
export default LoginPage;

{
  /* <button
                type="button"
                onClick={() => navigate("/post")}
                style={{
                  width: "150px",
                  padding: "10px",
                  borderRadius: "8px",
                  border: "1px solid #667eea",
                  backgroundColor: "white",
                  color: "#667eea",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                login as guest
              </button> */
}

{
  /* <button
                type="button"
                onClick={() => navigate("/register")}
                style={{
                  width: "150px",
                  padding: "10px",
                  borderRadius: "8px",
                  border: "1px solid #667eea",
                  backgroundColor: "white",
                  color: "#667eea",
                  fontWeight: "bold",
                  cursor: "pointer",
                  // marginRight: "50px",
                  // marginLeft: "50px"
                }}
              >
                register
              </button> */
}
