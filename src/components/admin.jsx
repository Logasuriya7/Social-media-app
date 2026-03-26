import { Container, Button, Typography, Box } from "@mui/material";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Admin() {
  const api_url = "http://localhost:8000";
  const token = localStorage.getItem("token");
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    all_user();
  }, []);

  async function all_user() {
    const response = await fetch(`${api_url}/auth/all/user`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const user_data = await response.json();
    console.log("userdata", user_data);
    setUsers(user_data);
  }
  async function DeleteUser(user_id) {
    const response = await fetch(
      `${api_url}/auth/delete_user_by_id/${user_id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
    if (response.ok) {
      toast.success("User deleted successfully");
      all_user();
    } else {
      toast.error(data.detail || "Failed to delete user");
    }
    all_user();
  }
  return (
    <Container sx={{ px: 3 }}>
      {users.length === 0 ? (
        <Typography>No users found</Typography>
      ) : (
        users.map((u) => (
          <Box
            key={u.user_id}
            sx={{
              border: "1px solid #ccc",
              p: 2,
              mb: 2,
              borderRadius: 1,
            }}
          >
            <Typography>
              <Typography component="span" fontWeight="bold">
                ID:
              </Typography>{" "}
              {u.user_id}
            </Typography>
            <Typography>
              <Typography compo nent="span" fontWeight="bold">
                Name:
              </Typography>{" "}
              {u.name}
            </Typography>
            <Typography>
              <Typography component="span" fontWeight="bold">
                Email:
              </Typography>{" "}
              {u.email}
            </Typography>
            <Typography>
              <Typography component="span" fontWeight="bold">
                Role:
              </Typography>{" "}
              {u.role}
            </Typography>

            <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
              <Button
                variant="contained"
                color="success"
                onClick={() =>
                  navigate("/admin/user-posts", {
                    state: { userId: u.user_id },
                  })
                }
                sx={{
                  px: "2",
                  py: "1",
                  borderRadius: "6px",
                  fontWeight: "600",
                }}
              >
                Posts
              </Button>

              <Button
                variant="contained"
                color="error"
                onClick={() => DeleteUser(u.user_id)}
                sx={{
                  px: 2,
                  py: 1,
                  borderRadius: "6px",
                  fontWeight: 600,
                }}
              >
                Delete
              </Button>
            </Box>
          </Box>
        ))
      )}
    </Container>
  );
}
