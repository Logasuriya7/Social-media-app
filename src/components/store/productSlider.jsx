import { Box, Typography, Card, Rating, IconButton, Link } from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import microoven from "/home/francium/socia-media-project/src/assets/microoven.jpeg";
import { BorderTop } from "@mui/icons-material";

export default function ProductSlider() {
  return (
    <Box sx={{ p: 2, bgcolor: "#fff" }}>
      <Box sx={{ mb: 2, borderTop: "1px solid #a8a8a8" }} />
        <Typography variant="h6">Inspired by your browsing history</Typography>
      <Box sx={{ position: "relative" }}>
        <IconButton
          sx={{
            position: "absolute",
            top: "40%",
            left: -10,
            zIndex: 1,
            bgcolor: "#fff",
            boxShadow: 2,
          }}
        >
          <ArrowBackIosNewIcon />
        </IconButton>

        <Box
          sx={{
            display: "flex",
            gap: 2,
            overflowX: "auto",
            p: 1,
          }}
        >
          <Box sx={{ minWidth: 200, p: 1.5 }}>
            <Box sx={{ textAlign: "center" }}>
              <Box component="img" src={microoven} sx={{ height: 120 }} />
            </Box>

            <Link sx={{ fontSize: 13, mt: 1, height: 40 }}>
              Wavex Dashboard Polish and Leather Conditioner + Protectant (1L)
              Car Dashboard Polish | Car Polish for Interior Plastic,
            </Link>

            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Rating value={4.5} precision={0.5} size="small" readOnly />
              <Typography variant="caption">(8,578)</Typography>
            </Box>

            <Typography sx={{ fontWeight: "bold", mt: 1 }}>₹607.00</Typography>
            <Typography>
              Get it by Saturday, March 28 FREE Delivery by Amazon
            </Typography>
          </Box>

          <Box sx={{ minWidth: 200, p: 1.5 }}>
            <Box sx={{ textAlign: "center" }}>
              <Box component="img" src={microoven} sx={{ height: 120 }} />
            </Box>

            <Link sx={{ fontSize: 13, mt: 1, height: 40 }}>
              Wavex Dashboard Polish and Leather Conditioner + Protectant (1L)
              Car Dashboard Polish | Car Polish for Interior Plastic,
            </Link>

            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Rating value={4.5} precision={0.5} size="small" readOnly />
              <Typography variant="caption">(8,578)</Typography>
            </Box>

            <Typography sx={{ fontWeight: "bold", mt: 1 }}>₹607</Typography>
            <Typography>
              Get it by Saturday, March 28 FREE Delivery by Amazon
            </Typography>
          </Box>

          <Box sx={{ minWidth: 200, p: 1.5 }}>
            <Box sx={{ textAlign: "center" }}>
              <Box component="img" src={microoven} sx={{ height: 120 }} />
            </Box>

            <Link sx={{ fontSize: 13, mt: 1, height: 40 }}>
              Wavex Dashboard Polish and Leather Conditioner + Protectant (1L)
              Car Dashboard Polish | Car Polish for Interior Plastic,
            </Link>

            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Rating value={4.5} precision={0.5} size="small" />
              <Typography variant="caption">(8,578)</Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Box
                sx={{
                  bgcolor: "red",
                  color: "white",
                  px: 1,
                  py: 0.3,
                  fontSize: 12,
                  fontWeight: "bold",
                  borderRadius: 0.5,
                }}
              >
                19% off
              </Box>

              <Typography
                sx={{
                  color: "red",
                  fontSize: 13,
                  fontWeight: 500,
                }}
              >
                Limited time deal
              </Typography>
            </Box>

            <Typography sx={{ fontWeight: "bold", mt: 1 }}>₹607</Typography>
            <Typography>
              Get it by Saturday, March 28 FREE Delivery by Amazon
            </Typography>
          </Box>

          <Box sx={{ minWidth: 200, p: 1.5 }}>
            <Box sx={{ textAlign: "center" }}>
              <Box component="img" src={microoven} sx={{ height: 120 }} />
            </Box>

            <Link sx={{ fontSize: 13, mt: 1, height: 40 }}>
              Wavex Dashboard Polish and Leather Conditioner + Protectant (1L)
              Car Dashboard Polish | Car Polish for Interior Plastic,
            </Link>

            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Rating value={4.5} precision={0.5} size="small" readOnly />
              <Typography variant="caption">(8,578)</Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Box
                sx={{
                  bgcolor: "red",
                  color: "white",
                  px: 1,
                  py: 0.3,
                  fontSize: 12,
                  fontWeight: "bold",
                  borderRadius: 0.5,
                }}
              >
                19% off
              </Box>

              <Typography
                sx={{
                  color: "red",
                  fontSize: 13,
                  fontWeight: 500,
                }}
              >
                Limited time deal
              </Typography>
            </Box>

            <Typography sx={{ fontWeight: "bold", mt: 1 }}>₹607</Typography>
            <Typography>
              Get it by Saturday, March 28 FREE Delivery by Amazon
            </Typography>
          </Box>
          <Box sx={{ minWidth: 200, p: 1.5 }}>
            <Box sx={{ textAlign: "center" }}>
              <Box component="img" src={microoven} sx={{ height: 120 }} />
            </Box>

            <Link sx={{ fontSize: 13, mt: 1, height: 40 }}>
              Wavex Dashboard Polish and Leather Conditioner + Protectant (1L)
              Car Dashboard Polish | Car Polish for Interior Plastic,
            </Link>

            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Rating value={4.5} precision={0.5} size="small" readOnly />
              <Typography variant="caption">(8,578)</Typography>
            </Box>

            <Typography sx={{ fontWeight: "bold", mt: 1 }}>₹607</Typography>
            <Typography>
              Get it by Saturday, March 28 FREE Delivery by Amazon
            </Typography>
          </Box>
          <Box sx={{ minWidth: 200, p: 1.5 }}>
            <Box sx={{ textAlign: "center" }}>
              <Box component="img" src={microoven} sx={{ height: 120 }} />
            </Box>

            <Link sx={{ fontSize: 13, mt: 1, height: 40 }}>
              Wavex Dashboard Polish and Leather Conditioner + Protectant (1L)
              Car Dashboard Polish | Car Polish for Interior Plastic,
            </Link>

            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Rating value={4.5} precision={0.5} size="small" readOnly />
              <Typography variant="caption">(8,578)</Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Box
                sx={{
                  bgcolor: "red",
                  color: "white",
                  px: 1,
                  py: 0.3,
                  fontSize: 12,
                  fontWeight: "bold",
                  borderRadius: 0.5,
                }}
              >
                19% off
              </Box>

              <Typography
                sx={{
                  color: "red",
                  fontSize: 13,
                  fontWeight: 500,
                }}
              >
                Limited time deal
              </Typography>
            </Box>

            <Typography sx={{ fontWeight: "bold", mt: 1 }}>₹607</Typography>
            <Typography>
              Get it by Saturday, March 28 FREE Delivery by Amazon
            </Typography>
          </Box>
          <Box sx={{ minWidth: 200, p: 1.5 }}>
            <Box sx={{ textAlign: "center" }}>
              <Box component="img" src={microoven} sx={{ height: 120 }} />
            </Box>

            <Link sx={{ fontSize: 13, mt: 1, height: 40 }}>
              Wavex Dashboard Polish and Leather Conditioner + Protectant (1L)
              Car Dashboard Polish | Car Polish for Interior Plastic,
            </Link>

            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Rating value={4.5} precision={0.5} size="small" readOnly />
              <Typography variant="caption">(8,578)</Typography>
            </Box>

            <Box
              sx={{
                bgcolor: "#d55118",
                color: "white",
                width: "60%",
                px: 1,
                py: 0.3,
                fontSize: 12,
                fontWeight: "bold",
                borderRadius: 0.5,
              }}
            >
              #1 Best seller
            </Box>

            <Typography sx={{ fontWeight: "bold", mt: 1 }}>₹607</Typography>
            <Typography>
              Get it by Saturday, March 28 FREE Delivery by Amazon
            </Typography>
          </Box>
        </Box>

        <IconButton
          sx={{
            position: "absolute",
            top: "40%",
            right: -10,
            zIndex: 1,
            bgcolor: "#fff",
            boxShadow: 2,
          }}
        >
          <ArrowForwardIosIcon />
        </IconButton>
      </Box>

      <Box sx={{ mb: 2, borderTop: "1px solid #a8a8a8" }} />
      <Box sx={{ textAlign: "center", mt: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: "bold" }}>
          See personalized recommendations
        </Typography>

        <Box
          sx={{
            mt: 2,
            bgcolor: "#ffd814",
            px: 4,
            py: 1,
            borderRadius: 5,
            display: "inline-block",
            fontWeight: "bold",
          }}
        >
          Sign in
        </Box>

        <Typography variant="body2" sx={{ mt: 1 }}>
          New customer?{" "}
          <span style={{ color: "#1976d2", cursor: "pointer" }}>
            Start here.
          </span>
        </Typography>
        <Box sx={{ mb: 2, borderTop: "1px solid #a8a8a8" }} />
      </Box>
    </Box>
  );
}
