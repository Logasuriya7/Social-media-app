import user from "../assets/user.png";
import { Button, Container, Box, TextField, Stack } from "@mui/material";

function EditProfile({
  isEditing,
  setIsEditing,
  handleSaveClick,
  formData,
  setFormData,
  posts,
}) {
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleCancle = () => {
    setFormData({
      name: posts[0]?.owner?.name || "NA",
      email: posts[0]?.owner?.email || "NA",
    });
    setIsEditing(false);
  };

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      py={3}
      mb={6}
    >
      <Container
        maxWidth="sm"
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 4,
          bgcolor: "#fff",
          borderRadius: 3,
          p: 4,
          boxShadow: 3,
        }}
      >
        <Box
          component="img"
          src={user}
          alt="user icon"
          sx={{
            width: 120,
            height: 120,
            borderRadius: "50%",
            border: "3px solid #c49cfc",
          }}
        />

        <Stack spacing={2}>
          <TextField
            label="Name"
            name="name"
            value={formData.name || ""}
            onChange={handleChange}
            disabled={!isEditing}
            variant="outlined"
          />

          <TextField
            label="Email"
            name="email"
            value={formData.email || ""}
            onChange={handleChange}
            disabled={!isEditing}
            variant="outlined"
          />

          <TextField
            label="ID"
            value={posts[0]?.owner?.id || ""}
            disabled
            variant="outlined"
          />

          {!isEditing ? (
            <Button
              variant="contained"
              onClick={handleEditClick}
              sx={{
                mt: 1.5,
                px: 2.5,
                py: 1.2,
                borderRadius: 2,
                fontWeight: "bold",
                backgroundColor: "#4a148c",
                "&:hover": { backgroundColor: "#6a1b9a" },
              }}
            >
              Edit Profile
            </Button>
          ) : (
            <Stack direction="row" spacing={2} mt={1}>
              <Button
                variant="contained"
                color="success"
                onClick={handleSaveClick}
                sx={{ px: 2, py: 1, borderRadius: 2, fontWeight: "bold" }}
              >
                Save Changes
              </Button>

              <Button
                variant="contained"
                color="inherit"
                onClick={handleCancle}
                sx={{ px: 2.5, py: 1.2, borderRadius: 2, fontWeight: "bold" }}
              >
                Cancel
              </Button>
            </Stack>
          )}
        </Stack>
      </Container>
    </Box>
  );
}
export default EditProfile;
