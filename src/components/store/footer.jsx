import { Box, Button, Typography, FormControl, MenuItem, Select } from "@mui/material";
import logo from "/home/francium/socia-media-project/src/assets/amazon_logo-removebg-preview.png";
import LanguageIcon from "@mui/icons-material/Language";
import ArrowDropUpIcon from "@mui/icons-material/ArrowDropUp";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
function Footer() {
  const linkStyle = {
    fontSize: 13,
    mb: 0.7,
    color: "#e9e4e4",
    cursor: "pointer",
    "&:hover": {
      textDecoration: "underline",
    },
  };

  const textStyle = {
    fontSize: 10,
    cursor: "pointer",
    "&:hover": {
      textDecoration: "underline",
    },
  };
  return (
    <>
      <Box sx={{ bgcolor: "#232f3e", color: "white", mt: 4 }}>
        <Box
          sx={{
            bgcolor: "#37475a",
            textAlign: "center",
            p: 1.5,
            cursor: "pointer",
            fontSize: 12,
          }}
        >
          Back to top
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-around",
            p: 4,
            flexWrap: "wrap",
            bgcolor: "#232f3e",
            color: "white",
          }}
        >
          <Box sx={{ minWidth: 200, mb: 3 }}>
            <Typography sx={{ fontWeight: "bold", mb: 1 }}>
              Get to Know Us
            </Typography>

            <Typography sx={linkStyle}>About Amazon</Typography>
            <Typography sx={linkStyle}>Careers</Typography>
            <Typography sx={linkStyle}>Press Releases</Typography>
            <Typography sx={linkStyle}>Amazon Science</Typography>
          </Box>

          <Box sx={{ minWidth: 200, mb: 3 }}>
            <Typography sx={{ fontWeight: "bold", mb: 1 }}>
              Connect with Us
            </Typography>

            <Typography sx={linkStyle}>Facebook</Typography>
            <Typography sx={linkStyle}>Twitter</Typography>
            <Typography sx={linkStyle}>Instagram</Typography>
          </Box>

          <Box sx={{ minWidth: 200, mb: 3 }}>
            <Typography sx={{ fontWeight: "bold", mb: 1 }}>
              Make Money with Us
            </Typography>

            <Typography sx={linkStyle}>Sell on Amazon</Typography>
            <Typography sx={linkStyle}>
              Sell under Amazon Accelerator
            </Typography>
            <Typography sx={linkStyle}>Protect and Build Your Brand</Typography>
            <Typography sx={linkStyle}>Amazon Global Selling</Typography>
            <Typography sx={linkStyle}>Supply to Amazon</Typography>
            <Typography sx={linkStyle}>Become an Affiliate</Typography>
            <Typography sx={linkStyle}>Fulfillment by Amazon</Typography>
            <Typography sx={linkStyle}>Advertise Your Products</Typography>
            <Typography sx={linkStyle}>Amazon Pay on Merchants</Typography>
          </Box>

          <Box sx={{ minWidth: 200, mb: 3 }}>
            <Typography sx={{ fontWeight: "bold", mb: 1 }}>
              Let Us Help You
            </Typography>

            <Typography sx={linkStyle}>Your Account</Typography>
            <Typography sx={linkStyle}>Returns Centre</Typography>
            <Typography sx={linkStyle}>
              Recalls and Product Safety Alerts
            </Typography>
            <Typography sx={linkStyle}>100% Purchase Protection</Typography>
            <Typography sx={linkStyle}>Amazon App Download</Typography>
            <Typography sx={linkStyle}>Help</Typography>
          </Box>
        </Box>

        <Box
          sx={{
            borderTop: "1px solid white",
            textAlign: "center",
            p: 3,
            display: "flex",
            background: "transparent",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
          }}
        >
          <Box
            component="img"
            src={logo}
            alt="logo"
            sx={{
              height: 40,
              width: 80,
            }}
          ></Box>
          <Box sx={{ display: "flex", justifyContent: "center", gap: 1 }}>
            <FormControl size="small">
  <Select
    defaultValue="English"
    variant="outlined"
    sx={{
      color: "#ddd",
      border: "1px solid #555",
      borderRadius: 1,
      height: 36,
      minWidth: 120,
      display: "flex",
      alignItems: "center",

      "& .MuiSelect-icon": {
        // display: "none"
        color:"white"
      },

      "& .MuiOutlinedInput-notchedOutline": {
        border: "none",
      },
      
    }}
        
 
  >
    <MenuItem value="English"><LanguageIcon sx={{fontSize:"medium", mb:0.5}}/> English</MenuItem>
    <MenuItem value="Tamil">Tamil</MenuItem>
    <MenuItem value="Hindi">Hindi</MenuItem>
    <MenuItem value="Urdu">Urdu</MenuItem>
  </Select>
</FormControl>
            <Button
              variant="outlined"
              sx={{ color: "#ddd", borderColor: "#555" }}
            >
              🇮🇳 India
            </Button>
          </Box>
        </Box>
        <Box sx={{ bgcolor: "#131a22", p: 4 }}>
          <Box
            sx={{
              color: "#ddd",
              fontSize: 12,
              pl: 25,
            }}
          >
            <Box sx={{ display: "flex", gap: 10 }}>
              <Box sx={{ mb: 2 }}>
                <Typography sx={{ fontSize: "12px", fontWeight: "bold" }}>
                  AbeBooks
                </Typography>
                <Typography sx={textStyle}>Books, art</Typography>
                <Typography sx={textStyle}>& collectibles</Typography>
              </Box>

              <Box sx={{ mb: 2 }}>
                <Typography sx={{ fontSize: "12px", fontWeight: "bold" }}>
                  Amazon Web Services
                </Typography>
                <Typography sx={textStyle}>Scalable Cloud</Typography>
                <Typography sx={textStyle}>Computing Services</Typography>
              </Box>

              <Box sx={{ mb: 2 }}>
                <Typography sx={{ fontSize: "12px", fontWeight: "bold" }}>
                  Audible
                </Typography>
                <Typography sx={textStyle}>Download</Typography>
                <Typography sx={textStyle}>Audio Books</Typography>
              </Box>

              <Box sx={{ mb: 2 }}>
                <Typography sx={{ fontSize: "12px", fontWeight: "bold" }}>
                  IMDb
                </Typography>
                <Typography sx={textStyle}>Movies, TV</Typography>
                <Typography sx={textStyle}>& Celebrities</Typography>
              </Box>
            </Box>
          </Box>

          <Box sx={{ display: "flex", gap: 10, pl: 25 }}>
            <Box sx={{ mb: 2 }}>
              <Typography sx={{ fontSize: "12px", fontWeight: "bold" }}>
                AbeBooks
              </Typography>
              <Typography sx={textStyle}>Books, art</Typography>
              <Typography sx={textStyle}>& collectibles</Typography>
            </Box>

            <Box sx={{ mb: 2 }}>
              <Typography sx={{ fontSize: "12px", fontWeight: "bold" }}>
                Amazon Web Services
              </Typography>
              <Typography sx={textStyle}>Scalable Cloud</Typography>
              <Typography sx={textStyle}>Computing Services</Typography>
            </Box>

            <Box sx={{ mb: 2 }}>
              <Typography sx={{ fontSize: "12px", fontWeight: "bold" }}>
                Audible
              </Typography>
              <Typography sx={textStyle}>Download</Typography>
              <Typography sx={textStyle}>Audio Books</Typography>
            </Box>
          </Box>

          <Typography
            sx={{
              textAlign: "center",
              mt: 3,
              fontSize: 12,
              color: "#aaa",
            }}
          >
            Conditions of Use & Sale · Privacy Notice · Interest-Based Ads
            <br />© 1996-2026, Amazon.com, Inc. or its affiliates
          </Typography>
        </Box>
      </Box>
    </>
  );
}
export default Footer;
