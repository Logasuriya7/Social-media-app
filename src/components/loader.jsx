import Spinner from "react-bootstrap/Spinner";

function Loader() {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "60vh",
      }}
    >
      <Spinner animation="border" variant="primary" />
    </Box>
  );
}

export default Loader;
