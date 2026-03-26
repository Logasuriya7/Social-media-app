import { Box, TextField, Button } from "@mui/material";
function UpdatePostForm({
  postid,
  updateTitle,
  setUpdateTitle,
  setUpdateDescription,
  updateDescription,
  setUpdateImage,
  UpdatePost,
}) {
  return (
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
      <Box sx={{ display: "flex", gap: 1 }}>
        <TextField
          fullWidth
          value={updateTitle}
          onChange={(e) => setUpdateTitle(e.target.value)}
          variant="outlined"
          sx={{ borderRadius: 1 }}
        />

        <TextField
          fullWidth
          value={updateDescription}
          onChange={(e) => setUpdateDescription(e.target.value)}
          variant="outlined"
          sx={{ borderRadius: 1 }}
        />
      </Box>

      <input type="file" onChange={(e) => setUpdateImage(e.target.files[0])} />

      <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
        <Button
          variant="contained"
          onClick={() => UpdatePost(postid)}
          sx={{
            px: 2,
            py: 1,
            borderRadius: 2,
            textTransform: "none",
            backgroundColor: "#ff9800",
            "&:hover": { backgroundColor: "#fb8c00" },
          }}
        >
          Save
        </Button>
      </Box>
    </Box>
  );
}
export default UpdatePostForm;
