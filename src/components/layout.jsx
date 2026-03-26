import { Outlet } from "react-router-dom";
import Header from "./header";
import { Box } from "@mui/material";

export default function Layout() {
  return (
    <Box
      sx={{
        background:
          "linear-gradient(45deg, #ffeec0, #fbb581, #d94e8c, #d275f7, #97a0ff)",
        minHeight: "100vh",
        // padding: "20px"
      }}
    >
      <Header />
      <Outlet />
    </Box>
  );
}
