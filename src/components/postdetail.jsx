import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import likeIcon from "../assets/like.png";
import likedIcon from "../assets/liked.png";
import { Spinner } from "react-bootstrap";
import { toast } from "react-toastify";
import Loader from "./loader";
import { useNavigate } from "react-router-dom";
import {
  Button,
  Backdrop,
  CircularProgress,
  Box,
  Typography,
  TextField,
} from "@mui/material";

const api_url = "http://localhost:8000";

function PostDetail() {
  const { id } = useParams();

  const { token, isAuthenticated } = useSelector((state) => state.auth);
  const [post, setpost] = useState(null);
  const [openComment, setopenComment] = useState(null);
  const [seeComment, setSeeComment] = useState([]);
  const [comment, setComment] = useState("");
  const [visibleComments, setVisibleComments] = useState(5);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function fetchpost() {
    if (!isAuthenticated) {
      toast.info("Please login first");
      navigate("/");
    }
    setLoading(true);
    const response = await fetch(`${api_url}/posts/all`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const postdata = await response.json();
    const selectedPost = postdata.find((item) => item.id == id);
    setpost(selectedPost);
    setLoading(false);
  }

  async function see_and_comment(post_id) {
    if (openComment === post_id) {
      setopenComment(null);
      return;
    }
    const response = await fetch(
      `${api_url}/comment/${post_id}/view_comments`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "content-Type": "application/json",
        },
      },
    );
    const commentdata = await response.json();
    setopenComment(post_id);
    setSeeComment(commentdata);
    setVisibleComments(5);
    // console.log("Comment : ", commentdata)
    // console.log("seecomment: ", seeComment)
  }

  async function handlelike(post_id) {
    if (!isAuthenticated) {
      toast.info("Please login to like posts");
      return;
    }

    const response = await fetch(`${api_url}/likes/${post_id}`, {
      method: "Post",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    fetchpost();
  }

  async function add_comments(post_id) {
    if (!isAuthenticated) {
      toast.info("Please login to like posts");
      return;
    }
    const response = await fetch(`${api_url}/comment/${post_id}/comments`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "content-Type": "application/json",
      },
      body: JSON.stringify({
        description: comment,
      }),
    });
    setComment("");

    fetchpost();
    see_and_comment(post_id);
  }
  useEffect(() => {
    fetchpost();
    see_and_comment(id);
  }, []);
  return (
    <Box
      sx={{
        mx: 12.5,
        position: "relative",
      }}
    >
      <Backdrop open={loading} sx={{ zIndex: 10 }}>
        <CircularProgress color="inherit" />
      </Backdrop>

      <Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "13px",
            mt: "20px",
          }}
        >
          <Typography variant="subtitle1" fontWeight="bold" fontSize={20}>
            {post?.owner?.name || "Deleted user"}
          </Typography>

          <Typography variant="subtitle2" fontSize={20}>
            {new Date(post?.created_at).toLocaleDateString()}
          </Typography>
        </Box>
        <Typography variant="h3" align="center" sx={{ mb: 6, fontSize: 40 }}>
          {post?.title}
        </Typography>
        {post?.image_url && (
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
          variant="body1"
          sx={{
            fontSize: 20,
            lineHeight: 1.7,
            mt: 2,
            textAlign: "justify",
            whiteSpace: "pre-line",
          }}
        >
          {post?.description}
        </Typography>

        <Box sx={{ display: "flex", gap: "15px", mt: "60px" }}>
          <Button
            variant="contained"
            onClick={() => handlelike(post.id)}
            sx={{
              px: 1.5,
              py: 0.5,
              borderRadius: 1.5,
              fontWeight: 500,
              textTransform: "none",
              backgroundColor: "#2196f3",
              "&:hover": { backgroundColor: "#1976d2" },
              display: "flex",
              alignItems: "center",
              gap: 0.5, // reduce gap between icon and number
              minWidth: 0,
            }}
          >
            <Box
              component="img"
              src={
                isAuthenticated
                  ? post?.current_user_liked
                    ? likedIcon
                    : likeIcon
                  : likeIcon
              }
              alt="like"
              sx={{ width: 25, height: 25 }}
            />

            {post?.likes}
          </Button>
        </Box>
        <Box
          sx={{
            mt: "20px",
            borderTop: "1px solid #ddd",
            pt: "15px",
          }}
        >
          <Box
            sx={{
              display: "flex",
              gap: 2,
              mb: "15px",
            }}
          >
            <TextField
              fullWidth
              placeholder="Write your comment..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              variant="outlined"
              size="small"
            />

            <Button
              variant="contained"
              onClick={() => add_comments(post.id)}
              sx={{
                px: 2,
                py: 1,
                borderRadius: 1.5,
                fontWeight: 500,
                textTransform: "none",
                backgroundColor: "#ff9800",
                "&:hover": { backgroundColor: "#f57c00" },
              }}
            >
              Post
            </Button>
          </Box>

          <Box
            onScroll={(e) => {
              const bottom =
                e.target.scrollHeight - e.target.scrollTop <=
                e.target.clientHeight + 5;

              if (bottom && visibleComments < seeComment.length) {
                setVisibleComments((prev) => prev + 5);
              }
            }}
            sx={{
              maxHeight: 350,
              overflowY: "auto",
              pr: 0.625,
            }}
          >
            {seeComment.slice(0, visibleComments).map((commentObj) => (
              <Box
                key={commentObj.id}
                sx={{
                  py: 1.5,
                  borderBottom: "1px solid #eee",
                }}
              >
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontWeight: 600,
                    fontSize: 14,
                    mb: 0.5,
                  }}
                >
                  {commentObj.user.name}
                </Typography>

                <Typography
                  variant="body2"
                  sx={{
                    fontSize: 15,
                    color: "#444",
                  }}
                >
                  {commentObj.description}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
export default PostDetail;
