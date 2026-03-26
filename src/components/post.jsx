// import { url } from "node:inspector";
import { useEffect, useState, useRef } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import leftArrow from "../assets/back.png";
import rightArrow from "../assets/next(1).png";
import likeIcon from "../assets/like.png";
import likedIcon from "../assets/liked.png";
import userProfile from "../assets/user-profile.png";
import Loader from "./loader";
import calendar from "../assets/calendar.png";
import { toast } from "react-toastify";
import { Button, Typography } from "@mui/material";
import { IconButton, Box, Backdrop, CircularProgress } from "@mui/material";

const api_url = "http://localhost:8000";

function Post() {
  const { token, isAuthenticated } = useSelector((state) => state.auth);
  console.log("tokennn  :", token);
  const topRef = useRef(null);
  const [posts, setpost] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const limit = 6;
  const totalPages = Math.ceil(posts.length / limit);
  const start = (page - 1) * limit;
  const end = start + limit;
  const currentPosts = posts.slice(start, end);
  const navigate = useNavigate();
  const textAreaRef = useRef();

  async function fetchpost() {
    setLoading(true);
    const response = await fetch(`${api_url}/posts/all`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const postdata = await response.json();
    setpost(postdata);
    setLoading(false);
  }

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/");
    }
    fetchpost();
  }, []);

  useEffect(() => {
    window.scrollTo({
      top: 1,
    });
  }, [page]);

  async function handlelike(post_id) {
    if (!isAuthenticated) {
      toast.info("Please login to like posts");
      return;
    }

    const response = await fetch(`${api_url}/likes/${post_id}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });

    if (response.ok) {
      setpost((prevPosts) =>
        prevPosts.map((post) =>
          post.id === post_id
            ? {
                ...post,
                likes: post.current_user_liked
                  ? post.likes - 1
                  : post.likes + 1,
                current_user_liked: !post.current_user_liked,
              }
            : post,
        ),
      );
    }
  }

  return (
    <Box
      ref={topRef}
      sx={{
        display: "flex",
        flexDirection: "column",
        p: "40px",
      }}
    >
      <Backdrop open={loading} sx={{ zIndex: 10 }}>
        <CircularProgress color="inherit" />
      </Backdrop>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { md: "1fr 1fr" },
          gap: 6,
          px: { xs: 2, md: 5 },
          py: 5,
        }}
      >
        {currentPosts
          .filter((post) => post.status === false)
          .map((post) => (
            <Box
              key={post.id}
              sx={{
                bgcolor: "#fff",
                borderRadius: 3,
                p: 2,
                display: "flex",
                flexDirection: "column",
                height: "100%",
                boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  fontSize: 15,
                  mb: 1,
                }}
              >
                <Typography
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    fontWeight: "bold",
                    color: "#555",
                  }}
                >
                  <Box
                    component="img"
                    src={userProfile}
                    alt="user"
                    sx={{ width: 20, height: 20, mr: 1 }}
                  />
                  {post?.owner?.name || "Deleted user"}
                </Typography>

                <Typography
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    fontWeight: "bold",
                    color: "#555",
                  }}
                >
                  <Box
                    component="img"
                    src={calendar}
                    alt="date"
                    sx={{ width: 20, height: 20, mr: 1 }}
                  />
                  {new Date(post.created_at).toLocaleDateString()}
                </Typography>
              </Box>

              <Typography
                variant="h6"
                sx={{ textAlign: "center", fontSize: 22, mb: 1 }}
              >
                {post.title.length > 19
                  ? `${post.title.slice(0, 19)}`
                  : post.title}
                {post.title.length > 19 && (
                  <Box
                    component="span"
                    onClick={() => navigate(`/post/${post.id}`)}
                    sx={{
                      cursor: "pointer",
                      fontWeight: "normal",
                      fontSize: 17,
                      color: "blue",
                      ml: 0.5,
                    }}
                  >
                    read more
                  </Box>
                )}
              </Typography>

              {post.image_url && (
                <Box
                  component="img"
                  src={`${api_url}${post.image_url}`}
                  alt="post"
                  sx={{
                    width: "100%",
                    height: 250,
                    objectFit: "cover",
                    borderRadius: 2,
                    my: 1,
                  }}
                />
              )}

              <Typography
                sx={{
                  color: "#666",
                  lineHeight: 1.7,
                  mb: 2,
                  whiteSpace: "pre-line",
                }}
              >
                {post.description.split(" ").slice(0, 25).join(" ")}
                {post.description.split(" ").length > 25 && (
                  <Box
                    component="span"
                    onClick={() => navigate(`/post/${post.id}`)}
                    sx={{
                      cursor: "pointer",
                      color: "blue",
                      ml: 0.5,
                      whiteSpace: "nowrap",
                    }}
                  >
                    ...read more
                  </Box>
                )}
              </Typography>

              {/* Buttons */}
              <Box sx={{ display: "flex", gap: 2, mt: "auto" }}>
                <Button
                  variant="contained"
                  onClick={() => handlelike(post.id)}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    px: 2,
                    py: 1,
                    borderRadius: 2,
                    fontWeight: 500,
                    textTransform: "none",
                    backgroundColor: "#2196f3",
                    "&:hover": { backgroundColor: "#1976d2" },
                  }}
                >
                  <Box
                    component="img"
                    src={
                      isAuthenticated
                        ? post.current_user_liked
                          ? likedIcon
                          : likeIcon
                        : likeIcon
                    }
                    alt="like"
                    sx={{ width: 20, height: 20 }}
                  />
                  <Box sx={{ mt: "2px" }}>{post?.likes}</Box>
                </Button>

                <Button
                  variant="contained"
                  onClick={() => navigate(`/post/${post.id}`)}
                  sx={{
                    px: 2,
                    py: 1,
                    borderRadius: 2,
                    fontWeight: 500,
                    textTransform: "none",
                  }}
                >
                  💬 Comment {post.comments}
                </Button>
              </Box>
            </Box>
          ))}
      </Box>
      <Box
        sx={{
          mt: "40px",
          display: "flex",
          bgcolor: "transparent",
          justifyContent: "center",
          alignItems: "center",
          gap: "20px",
        }}
      >
        {page !== 1 && (
          <IconButton
            onClick={() => {
              setPage((prev) => prev - 1);
            }}
            disabled={page === 1}
          >
            <Box
              component="img"
              src={leftArrow}
              alt="Next"
              sx={{ width: 40, height: 40 }}
            />
          </IconButton>
        )}

        <Typography sx={{ mx: 6, fontWeight: "bold" }}>
          {page} of {totalPages}
        </Typography>

        {page !== totalPages && (
          <IconButton
            onClick={() => setPage((prev) => prev + 1)}
            disabled={page === totalPages}
          >
            <Box
              component="img"
              src={rightArrow}
              alt="Next"
              sx={{ width: 40, height: 40 }}
            />
          </IconButton>
        )}
      </Box>
    </Box>
  );
}
export default Post;
