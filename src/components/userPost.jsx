import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
// import { useSelector } from "react-redux";
import Loader from "./loader";
import leftArrow from "../assets/back.png";
import rightArrow from "../assets/next(1).png";
import Private from "../assets/private.png";
import {
  Button,
  Backdrop,
  CircularProgress,
  Container,
  Box,
  Stack,
  Typography,
} from "@mui/material";

const api_url = "http://localhost:8000";

export default function AdminUserView() {
  const location = useLocation();
  const navigate = useNavigate();
  const userId = location.state?.userId;
  const [posts, setposts] = useState([]);
  const [updatePostId, setUpdatePostId] = useState("");
  const [updateTitle, setUpdateTitle] = useState("");
  const [updateDescription, setUpdateDescription] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [updateImage, setUpdateImage] = useState(null);

  const limit = 6;
  const totalPages = Math.max(1, Math.ceil(posts.length / limit));
  const start = (page - 1) * limit;
  const end = start + limit;
  const currentPosts = posts.slice(start, end);
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!userId) return;
    fetchUserPosts();
  }, [userId]);

  async function fetchUserPosts() {
    setLoading(true);
    const res = await fetch(`${api_url}/posts/user/${userId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();

    if (Array.isArray(data)) {
      setposts(data);
    } else {
      setposts([]);
    }
    setLoading(false);
  }

  async function UpdatePost(post_id) {
    const formdata = new FormData();
    formdata.append("title", updateTitle);
    formdata.append("description", updateDescription);
    if (updateImage) {
      formdata.append("image", updateImage);
    }
    setLoading(true);
    const response = await fetch(`${api_url}/posts/update/${post_id}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formdata,
    });
    const data = await response.json();
    console.log("updated post:  ", data);
    fetchUserPosts();
    setUpdatePostId("");
    setLoading(false);
  }

  async function DeletePost(post_id) {
    const response = await fetch(`${api_url}/posts/${post_id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    fetchUserPosts();
  }

  return (
    <Container
      sx={{
        minHeight: "100vh",
        padding: "40px",
        position: "relative",
      }}
    >
      <Backdrop open={loading} sx={{ zIndex: 10 }}>
        <CircularProgress color="inherit" />
      </Backdrop>

      {currentPosts.length === 0 && !loading ? (
        <Typography
          align="center"
          sx={{ mt: 6, fontSize: 28, color: "#151212" }}
        >
          There are no posts right now.
        </Typography>
      ) : (
        currentPosts.map((post) => (
          <Box
            key={post.id}
            sx={{
              bgcolor: "#fff",
              borderRadius: 2,
              p: 3,
              my: 3,
              width: "60%",
              mx: "auto",
              boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
              border: post.status ? "5px solid red" : "2px solid transparent",
            }}
          >
            {post.image_url && (
              <Box
                component="img"
                src={`${api_url}${post.image_url}`}
                alt="post"
                sx={{
                  width: "100%",
                  maxHeight: 400,
                  objectFit: "cover",
                  borderRadius: 2,
                  mb: 2,
                }}
              />
            )}

            <Typography
              variant="h6"
              sx={{ fontSize: 22, textAlign: "center", mb: 1 }}
            >
              {post.title.length > 25
                ? `${post.title.slice(0, 25)}...`
                : post.title}
              {post.title.length > 25 && (
                <Box
                  component="span"
                  onClick={() => navigate(`/post/${post.id}`)}
                  sx={{
                    cursor: "pointer",
                    fontWeight: "normal",
                    fontSize: 15,
                    color: "blue",
                  }}
                >
                  read more
                </Box>
              )}
            </Typography>

            <Typography
              sx={{
                color: "#666",
                mb: 1,
                whiteSpace: "pre-line",
                lineHeight: 1.7,
              }}
            >
              {post.description.split(" ").slice(0, 20).join(" ")}
              {post.description.split(" ").length > 20 && "..."}
              {post.description.split(" ").length > 20 && (
                <Box
                  component="span"
                  onClick={() => navigate(`/post/${post.id}`)}
                  sx={{ cursor: "pointer", color: "blue" }}
                >
                  read more
                </Box>
              )}
            </Typography>

            <Stack direction="row" spacing={1} mt={1} alignItems="center">
              <Button
                variant="contained"
                onClick={() => {
                  setUpdatePostId(post.id);
                  setUpdateTitle(post.title);
                  setUpdateDescription(post.description);
                }}
                sx={{
                  px: 1.5,
                  py: 0.8,
                  borderRadius: 1.5,
                  textTransform: "none",
                  bgcolor: "#2196f3",
                  "&:hover": { bgcolor: "#1e88e5" },
                }}
              >
                Update
              </Button>

              <Button
                variant="contained"
                onClick={() => DeletePost(post.id)}
                sx={{
                  px: 1.5,
                  py: 0.8,
                  borderRadius: 1.5,
                  textTransform: "none",
                  bgcolor: "#f44336",
                  "&:hover": { bgcolor: "#e53935" },
                }}
              >
                Delete
              </Button>

              {post.status && (
                <Box sx={{ ml: "auto" }}>
                  <Box
                    component="img"
                    src={Private}
                    alt="private"
                    sx={{ width: 30, height: 30 }}
                  />
                </Box>
              )}
            </Stack>
            {updatePostId === post.id && (
              <Box
                sx={{
                  mt: 2,
                  borderTop: "1px solid #ddd",
                  pt: 2,
                  display: "flex",
                  flexDirection: "column",
                  gap: 2,
                }}
              >
                <Stack direction="row" spacing={1}>
                  <TextField
                    fullWidth
                    value={updateTitle}
                    onChange={(e) => setUpdateTitle(e.target.value)}
                    placeholder="New Title"
                    size="small"
                  />
                  <TextField
                    fullWidth
                    value={updateDescription}
                    onChange={(e) => setUpdateDescription(e.target.value)}
                    placeholder="New Description"
                    size="small"
                  />
                </Stack>

                <input
                  type="file"
                  onChange={(e) => setUpdateImage(e.target.files[0])}
                />

                <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
                  <Button
                    variant="contained"
                    onClick={() => UpdatePost(post.id)}
                    sx={{
                      px: 1.5,
                      py: 0.75,
                      borderRadius: 2,
                      bgcolor: "#ff9800",
                      "&:hover": { bgcolor: "#fb8c00" },
                      textTransform: "none",
                    }}
                  >
                    Save
                  </Button>
                </Box>
              </Box>
            )}
          </Box>
        ))
      )}

      {totalPages > 1 && (
        <Box
          sx={{
            mt: 5,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 3,
          }}
        >
          {page !== 1 && (
            <IconButton onClick={() => setPage(page - 1)} sx={{ p: 0 }}>
              <img src={leftArrow} alt="Previous" width="40" height="40" />
            </IconButton>
          )}

          <Typography sx={{ mx: 6, fontWeight: "bold" }}>
            {page} of {totalPages}
          </Typography>

          {page !== totalPages && (
            <IconButton onClick={() => setPage(page + 1)} sx={{ p: 0 }}>
              <img src={rightArrow} alt="Next" width="40" height="40" />
            </IconButton>
          )}
        </Box>
      )}
    </Container>
  );
}
