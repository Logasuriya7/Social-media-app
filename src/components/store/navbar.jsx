import {
  Box,
  Container,
  Button,
  Toolbar,
  AppBar,
  Typography,
  TextField,
  IconButton,
  MenuItem,
  Select
} from "@mui/material";
import LocationPinIcon from "@mui/icons-material/LocationPin";
import SearchIcon from "@mui/icons-material/Search";
import logo from "/home/francium/socia-media-project/src/assets/amazon logo.png";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import MenuIcon from "@mui/icons-material/Menu";
function Navbar() {
  return (
    <AppBar>
      <Toolbar
        sx={{
          display: "flex",
          // alignItems: "center",
          justifyContent: "space-between",
          // gap: 3,
          bgcolor: "black",
          minHeight: "60px !important",
          height: 60,
          // px: "12px !important"
        }}
      >
        <Box component="img" src={logo} alt="logo" sx={{ height: 35 }}></Box>
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <LocationPinIcon />

          <Box>
            <Typography sx={{ fontSize: 12, lineHeight: 1.4 }}>
              Delivering to Chennai 600009
            </Typography>
            <Typography sx={{ fontWeight: "bold", fontSize: 14, lineHeight: 0.9 }}>
              Update location
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: "flex", width: "53%" }}>
          <TextField
            select
            defaultValue="all"
            size="small"
            sx={{
              width: 55,
              bgcolor: "#dbd9d9",
              "& .MuiSelect-select": {
                fontSize: 12,
                paddingRight: "22px",
                paddingLeft: "6px",
                display: "flex",
                alignItems: "center",
              },
            }}
          >
            <MenuItem value="all">All</MenuItem>
            <MenuItem>Electronics</MenuItem>
            <MenuItem>Fashion</MenuItem>
            <MenuItem>Books</MenuItem>
          </TextField>

          <TextField
            fullWidth
            placeholder="Search Amazon.in"
            size="small"
            variant="outlined"
            sx={{ bgcolor: "white"}}
          />
          <IconButton
            sx={{
              bgcolor: "#febd69",
              borderRadius: "0 8px 8px 0",
              height: 40,
              width: 45,
              "&:hover": { bgcolor: "#f3a847" },
            }}
          >
            <SearchIcon />
          </IconButton>
        </Box>

        <TextField
          select
          defaultValue="EN"
          size="small"
          sx={{
            width: 70,
            bgcolor: "#000000",
            "& .MuiSelect-select": {
              fontSize: 13,
              fontWeight:"bold",
              color: "white",
              paddingRight: "22px",
              paddingLeft: "6px",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            },
            "& .MuiSvgIcon-root": {
              color: "white",
            },
          }}
        >
          <MenuItem value="EN">🇮🇳 EN</MenuItem>
          <MenuItem>Tamil</MenuItem>
          <MenuItem>hindi</MenuItem>
          <MenuItem>urudu</MenuItem>
        </TextField>


<Select
  // defaultValue=""
  displayEmpty
  renderValue={() => (
    <Box>
      <Typography sx={{ fontSize: 12, lineHeight: 1.2 }}>
        Hello, sign in
      </Typography>
      <Typography sx={{ fontSize: 13, fontWeight: "bold", lineHeight: 1.2 }}>
        Account & Lists
      </Typography>
    </Box>
  )}
  sx={{
    color: "white",
    "& .MuiSelect-icon": { color: "white" },
    "& fieldset": { border: "none" },
  }}
>
  <MenuItem value="">Sign In</MenuItem>
  <MenuItem value="account">Your Account</MenuItem>
  <MenuItem value="orders">Orders</MenuItem>
  <MenuItem value="logout">Logout</MenuItem>
</Select>

        <Box>
          <Typography sx={{ fontSize: 12, lineHeight:1.2 }}>Returns</Typography>
          <Typography sx={{ fontWeight: "bold",fontSize:13, lineHeight:1.2 }}>& Orders</Typography>
        </Box>

        <Box sx={{ display: "flex", alignItems: "flex-end", gap: 0.5 }}>
          <AddShoppingCartIcon fontSize="large" />
          <Typography sx={{ fontSize: 15, fontWeight: "bold" }}>
            Cart
          </Typography>
        </Box>
      </Toolbar>

      <Box
        sx={{
          display: "flex",
          bgcolor: "#2a3849",
          height: 40,
          gap: 0.5,
          // p: 1,
        }}
      >
        <Button
          variant="text"
          sx={{
            color: "white",
            fontSize: 12,
            gap: 0.5,
            display: "flex",
            alignItems: "center",
            fontWeight:"bold"
          }}
        >
          {" "}
          <MenuIcon /> <span>All</span>
        </Button>
        <Button variant="text" sx={{ color: "white", fontSize: 10, fontWeight:"bold" }}>
          Customer Service
        </Button>
        <Button variant="text" sx={{ color: "white", fontSize: 10, fontWeight:"bold" }}>
          Registry
        </Button>
        <Button variant="text" sx={{ color: "white", fontSize: 10, fontWeight:"bold" }}>
          Gift Cards
        </Button>
        <Button variant="text" sx={{ color: "white", fontSize: 10, fontWeight:"bold"}}>
          Sell
        </Button>
        <Button variant="text" sx={{ color: "white", fontSize: 10, fontWeight:"bold" }}>
          Today's Deals
        </Button>
        <Button variant="text" sx={{ color: "white", fontSize: 10, fontWeight:"bold" }}>
          Customer Service
        </Button>
        <Button variant="text" sx={{ color: "white", fontSize: 10, fontWeight:"bold" }}>
          Registry
        </Button>
        <Button variant="text" sx={{ color: "white", fontSize: 10, fontWeight:"bold"}}>
          Gift Cards
        </Button>
        <Button variant="text" sx={{ color: "white", fontSize: 11, fontWeight:"bold" }}>
          Sell all
        </Button>
         <Button variant="text" sx={{ color: "white", fontSize: 10, fontWeight:"bold" }}>
          Customer Service
        </Button>

        <Box
          component="img"
          alt="Apay Travel"
          src="https://m.media-amazon.com/images/G/31/img21/APAY/FEB26/travel/Flight_SMW_400x39._CB784869875_.jpg"
          sx={{
            height: "100%",
            width: "auto",
            objectFit: "contain",
            ml: "auto",
          }}
        />
      </Box>

      {/* </Box> */}
    </AppBar>
  );
}
export default Navbar;
