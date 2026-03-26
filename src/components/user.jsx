import { useEffect, useState, useRef } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import UpdatePostForm from "./updatePost";
import CreatePost from "./createPost";
import Private from "../assets/private.png";
import leftArrow from "../assets/back.png";
import rightArrow from "../assets/next(1).png";
import { toast } from "react-toastify";
import EditProfile from "./editProfile";
import {
  Box,
  IconButton,
  Typography,
  Button,
  Backdrop,
  Stack,
  CircularProgress,
} from "@mui/material";

const api_url = "http://localhost:8000";

function User() {
  const token = localStorage.getItem("token");

  const { isAuthenticated } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const [posts, setposts] = useState([]);
  const [updatePostId, setUpdatePostId] = useState("");
  const [title, setTitle] = useState("");
  const [updateTitle, setUpdateTitle] = useState("");
  const [description, setDescription] = useState("");
  const [updateDescription, setUpdateDescription] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState(null);
  const [updateImage, setUpdateImage] = useState(null);
  const fileInputRef = useRef(null);
  const [isPrivate, setIsPrivate] = useState(false);
  const [expand, setExpand] = useState("");

  const limit = 6;
  const totalPages = Math.ceil(posts.length / limit);
  const start = (page - 1) * limit;
  const end = start + limit;
  const currentPosts = posts.slice(start, end);

  const textAreaRef = useRef();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/");
      return;
    }
    Fetchuserpost();
  }, [isAuthenticated]);

  useEffect(() => {
    window.scrollTo({
      top: 1,
    });
  }, [page]);

  async function Fetchuserpost() {
    setLoading(true);
    const response = await fetch(`${api_url}/posts/post`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const postData = await response.json();
    console.log("owner post :", postData);
    if (Array.isArray(postData)) {
      setposts(postData);
    } else {
      setposts([]);
    }
    setLoading(false);
  }

  useEffect(() => {
    if (posts.length > 0) {
      setFormData({
        name: posts[0]?.owner?.name || "NA",
        email: posts[0]?.owner?.email || "NA",
      });
    }
  }, [posts]);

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
    Fetchuserpost();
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
    Fetchuserpost();
  }

  async function handleCreatePost() {
    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    if (image) {
      formData.append("image", image);
    }
    formData.append("status", isPrivate);

    if (description.trim().split(/\s+/).length > 512) {
      toast.error("description should be bellow 512 words");
      return;
    }

    const response = await fetch(`${api_url}/posts/`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });
    const data = await response.json();
    console.log("created post :", data);
    await Fetchuserpost();
    setTitle("");
    setDescription("");
    setImage(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  const handleSaveClick = async () => {
    if (!formData.name || formData.name.trim() === "") {
      toast.error("Email cannot be empty");
      return;
    }
    if (!formData.email || formData.email.trim() === "") {
      toast.error("Email cannot be empty");
      return;
    }
    try {
      const response = await fetch("http://localhost:8000/auth/update/user", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
        }),
      });
      const data = await response.json();
      if (response.ok) {
        console.log("Updated User:", data);
        toast.success("Update success");
        setIsEditing(false);
      } else {
        console.log("Error:", data);
      }
    } catch (error) {
      console.error("Update failed:", error);
      toast.error("Update failed");
    }
    console.log("Saved Data:", formData);
  };
  return (
    <Box
      sx={{
        minHeight: "100vh",
        p: 5,
      }}
    >
      {/* <Header /> */}
      <Backdrop open={loading} sx={{ zIndex: 10 }}>
        <CircularProgress color="inherit" />
      </Backdrop>

      <EditProfile
        isEditing={isEditing}
        setIsEditing={setIsEditing}
        handleSaveClick={handleSaveClick}
        formData={formData}
        setFormData={setFormData}
        posts={posts}
      />

      <CreatePost
        title={title}
        setTitle={setTitle}
        description={description}
        setDescription={setDescription}
        image={image}
        setImage={setImage}
        isPrivate={isPrivate}
        setIsPrivate={setIsPrivate}
        onCreate={handleCreatePost}
        expand={expand}
        setExpand={setExpand}
      />

      {currentPosts.map((post) => (
        <Box
          key={post.id}
          sx={{
            bgcolor: "#fff",
            borderRadius: 2,
            p: 3,
            m: "20px auto",
            width: "60%",
            boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
            border: post.status ? "5px solid red" : "2px solid transparent",
          }}
        >
          {post.image_url && (
            <Box
              component="img"
              src={`${api_url}${post.image_url}`}
              alt="image"
              sx={{
                width: "100%",
                maxHeight: 400,
                objectFit: "cover",
                borderRadius: 2,
                mb: 2,
              }}
            />
          )}

          <Typography variant="h5" textAlign="center" mb={1}>
            {post.title.split("").slice(0, 25).join("")}{" "}
            {post.title.split("").length > 25 && "..."}{" "}
            {post.title.split("").length > 25 && (
              <Box
                component="span"
                onClick={() => navigate(`/post/${post.id}`)}
                sx={{
                  cursor: "pointer",
                  fontWeight: "normal",
                  fontSize: "0.875rem",
                  ml: 0.5,
                  color: "primary.main",
                }}
              >
                read more
              </Box>
            )}
          </Typography>

          <Typography
            color="text.secondary"
            mb={2}
            sx={{ whiteSpace: "pre-line" }}
          >
            {post.description.split(" ").slice(0, 20).join(" ")}
            {post.description.split(" ").length > 20 && " "}
            {post.description.split(" ").length > 20 && (
              <Box
                component="span"
                onClick={() => navigate(`/post/${post.id}`)}
                sx={{ cursor: "pointer", color: "primary.main" }}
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
              <Box ml="auto">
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
            <UpdatePostForm
              postid={post.id}
              updateTitle={updateTitle}
              setUpdateTitle={setUpdateTitle}
              setUpdateDescription={setUpdateDescription}
              updateDescription={updateDescription}
              setUpdateImage={setUpdateImage}
              UpdatePost={UpdatePost}
            />
          )}
        </Box>
      ))}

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
    </Box>
  );
}
export default User;
