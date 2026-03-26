import { useState } from "react";
import { register } from "../services/authservice";
import { useNavigate } from "react-router-dom";
import Loader from "../components/loader";
// import { Toast } from "react-bootstrap";
import { toast } from "react-toastify";
import {
  Button,
  Backdrop,
  CircularProgress,
  Container,
  TextField,
  Typography,
  Box,
} from "@mui/material";

function RegisterUser() {
  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Name should not be empty");
      return;
    }

    if (!email.trim()) {
      toast.error("Email should not be empty");
      return;
    }

    if (!password.trim()) {
      toast.error("Password should not be empty");
      return;
    }
    setLoading(true);

    try {
      const data = await register(name, email, password);
      // console.log("Registered Successfully", data);
      toast.success("Registered successful");
      // navigate("/");
      setTimeout(() => {
        navigate("/");
      }, 1500);
    } catch (error) {
      console.error("-----------------------------------------", error);

      const detail = error?.detail[0].msg;

      console.log("detail  ", detail);
      console.log(error.detail);
      toast.error(!detail ? error.detail : detail || "Registration failed");
    } finally {
      setLoading(false);
    }
  };
  // if (loading) {
  //   return <Loading />;
  // }
  return (
    <>
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "linear-gradient(#667eea, #764ba2)",
        }}
      >
        <Backdrop open={loading} sx={{ zIndex: 10 }}>
          <CircularProgress color="inherit" />
        </Backdrop>
        <Container
          maxWidth="xs"
          sx={{
            bgcolor: "white",
            borderRadius: 3,
            boxShadow: 3,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: "30px",
          }}
        >
          <Typography
            variant="h5"
            align="center"
            sx={{ fontSize: "25px", fontWeight: 600 }}
          >
            Register Form
          </Typography>
          <Box
            component="form"
            onSubmit={handleRegister}
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              p: "10px",
            }}
          >
            <TextField
              label="name"
              value={name}
              onChange={(e) => setname(e.target.value)}
              variant="outlined"
              sx={{ mt: 1 }}
            />
            <TextField
              label="email"
              value={email}
              onChange={(e) => setemail(e.target.value)}
              variant="outlined"
              sx={{ mt: 2 }}
            />
            <TextField
              label="password"
              value={password}
              onChange={(e) => setpassword(e.target.value)}
              variant="outlined"
              sx={{ mt: 2 }}
            />
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Button
                type="submit"
                variant="contained"
                onClick={handleRegister}
                sx={{
                  width: 90,
                  py: 1.2,
                  borderRadius: 2,
                  fontWeight: "bold",
                  textTransform: "none",
                  mt: 3,
                  mb: 1,
                  backgroundColor: "#667eea",
                  "&:hover": {
                    backgroundColor: "#5a6fd6",
                  },
                }}
              >
                Register
              </Button>

              <Box
                onClick={() => navigate("/")}
                sx={{
                  borderRadius: 1,
                  fontSize: 15,
                  fontWeight: "bold",
                  cursor: "pointer",
                  mb: 1,
                  "& span": { color: "blue" },
                }}
              >
                Already have an account? <span>login</span>
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>
    </>
  );
}
export default RegisterUser;
