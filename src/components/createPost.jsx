import { useRef, useState } from "react";
import { toast } from "react-toastify";
import {
  Box,
  Button,
  Container,
  Typography,
  Checkbox,
  FormControlLabel,
  TextField,
} from "@mui/material";

function CreatePost({
  title,
  setTitle,
  description,
  setDescription,
  image,
  setImage,
  isPrivate,
  setIsPrivate,
  onCreate,
  expand,
  setExpand,
}) {
  // const [isDisabled, setIsDisabled] = useState(false);
  const fileInputRef = useRef(null);
  const handleDescriptionLength = (e) => {
    const text = e.target.value;
    const word = text.trim().split("");
    //     if (text.length > 513) {
    //   toast.error("Character limit reached (512)");
    // }
    const isDisable = text.length > 512;
    if (word.length >= 512) {
      toast.error("Character limit reached (512)");
      setDescription(text.slice(0, 512));
      // setIsDisabled(true);
    } else {
      setDescription(text);
      // setIsDisabled(false);
    }
    // if (text.length > 512) {
    //     toast.error("Maximum 512 characters allowed");
    //     setDescription(text.slice(0, 512));
    //     return;
    // }
  };

  function handleImageChange(e) {
    const file = e.target.files[0];
    if (!file) return;

    if (!["image/jpeg", "image/jpg"].includes(file.type)) {
      toast.error("Only JPG/JPEG images are allowed");
      e.target.value = "";
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      toast.error("file must be smaller than 2 MB");
      e.target.value = "";
      return;
    }
    setImage(file);
  }

  return (
    <Container
      maxWidth="md"
      sx={{
        bgcolor: "#fff",
        p: 3,
        borderRadius: 2,
        mb: 5,
        boxShadow: 3,
      }}
    >
      <Typography variant="h5" sx={{ mb: 2 }}>
        Create your post in a minute
      </Typography>

      <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
        <TextField
          label="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          fullWidth
          multiline
          minRows={11}
          sx={{
            borderRadius: 1,
            "& .MuiOutlinedInput-root": {
              borderRadius: "6px",
            },
          }}
        />

        <TextField
          label="Description"
          value={description}
          onChange={handleDescriptionLength}
          fullWidth
          multiline
          minRows={11}
          sx={{
            borderRadius: 1,
            "& .MuiOutlinedInput-root": {
              borderRadius: "6px",
            },
          }}
        />
      </Box>

      {description.length >= 512 && (
        <Typography sx={{ color: "red", mt: 1, fontSize: "14px" }}>
          Character limit exceeded (Maximum 512 characters)
        </Typography>
      )}

      <Box>
        <Button
          variant="contained"
          type="button"
          sx={{
            px: 2,
            py: 1,
            borderRadius: "6px",
            fontWeight: 500,
            backgroundColor: image ? "#d32f2f" : "#1976d2",
            "&:hover": {
              backgroundColor: image ? "#b71c1c" : "#115293",
            },
          }}
          onClick={() => {
            if (image) {
              setImage(null);
              if (fileInputRef.current) fileInputRef.current.value = "";
            } else {
              fileInputRef.current.click();
            }
          }}
        >
          <input
            type="file"
            accept=".jpg,.jpeg"
            ref={fileInputRef}
            onChange={handleImageChange}
            hidden
          />
          {image ? "Cancel" : "Add File"}
        </Button>

        {image && (
          <Box mt={2} mb={2}>
            <Box
              component="img"
              src={URL.createObjectURL(image)}
              alt="image"
              onClick={() => setExpand(!expand)}
              sx={{
                width: expand ? "60%" : "20%",
                maxHeight: expand ? "60%" : "60px",
                objectFit: "cover",
                borderRadius: "10px",
                cursor: "pointer",
              }}
            />
          </Box>
        )}

        <FormControlLabel
          control={
            <Checkbox
              checked={isPrivate}
              onChange={(e) => setIsPrivate(e.target.checked)}
            />
          }
          label="Make this post Private"
          sx={{ display: "flex", justifyContent: "flex-end", mb: 2 }}
        />
      </Box>

      <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
        <Button variant="contained" color="success" onClick={onCreate}>
          Create Post
        </Button>
      </Box>
    </Container>
  );
}
export default CreatePost;
