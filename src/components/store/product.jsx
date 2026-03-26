import { Grid, Card, Typography, Link, Box, IconButton } from "@mui/material";
import microoven from "/home/francium/socia-media-project/src/assets/microoven.jpeg";
import refrirator from "/home/francium/socia-media-project/src/assets/refrigirator.jpeg";
import airconditionar from "/home/francium/socia-media-project/src/assets/air conditionar.jpeg";
import washingmachinwe from "/home/francium/socia-media-project/src/assets/washingmachine.jpeg";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
// import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import Navbar from "./navbar";
import ProductSlider from "./productSlider"
import Footer from "./footer"
function Products() {
  return (
    <Box>
      <Navbar/>
      <Box sx={{ bgcolor: "#e5e1e1", p: 5, mt:8 }}>
      
      <Box
        sx={{
          display: "flex",
          gap: 3,
          // p:3
        }}
      >
        <Card sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>
            Continue shopping deals
          </Typography>

          <Grid container>
            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={airconditionar}
                  alt="Air Conditioner"
                  sx={{
                    width: "100%",
                    height: 120,
                    objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Air conditioners</Typography>
              </Box>
            </Grid>

            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={refrirator}
                  alt="Refrigerator"
                  sx={{
                    width: "100%",
                    height: 120,
                    objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Refrigerators</Typography>
              </Box>
            </Grid>

            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={microoven}
                  alt="Microwave"
                  sx={{
                    width: "100%",
                    height: 120,
                    objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Microwaves</Typography>
              </Box>
            </Grid>

            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={washingmachinwe}
                  alt="Washing Machine"
                  sx={{
                    width: "100%",
                    height: 120,
                    objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Washing machines</Typography>
              </Box>
            </Grid>
          </Grid>

          <Typography
            sx={{
              mt: 2,
              color: "primary.main",
              cursor: "pointer",
              fontSize: 14,
            }}
          >
            See more deals
          </Typography>
        </Card>
        <Card sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>
            Continue shopping deals
          </Typography>

          <Grid container>
            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={airconditionar}
                  alt="Air Conditioner"
                  sx={{
                    width: "100%",
                    height: 120,
                    objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Air conditioners</Typography>
              </Box>
            </Grid>

            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={refrirator}
                  alt="Refrigerator"
                  sx={{
                    width: "100%",
                    height: 120,
                    objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Refrigerators</Typography>
              </Box>
            </Grid>

            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={microoven}
                  alt="Microwave"
                  sx={{
                    width: "100%",
                    height: 120,
                    objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Microwaves</Typography>
              </Box>
            </Grid>

            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={washingmachinwe}
                  alt="Washing Machine"
                  sx={{
                    width: "100%",
                    height: 120,
                    objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Washing machines</Typography>
              </Box>
            </Grid>
          </Grid>

          <Typography
            sx={{
              mt: 2,
              color: "primary.main",
              cursor: "pointer",
              fontSize: 14,
            }}
          >
            See more deals
          </Typography>
        </Card>
        <Card sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>
            Continue shopping deals
          </Typography>

          <Grid container>
            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={airconditionar}
                  alt="Air Conditioner"
                  sx={{
                    width: "100%",
                    height: 120,
                    objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Air conditioners</Typography>
              </Box>
            </Grid>

            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={refrirator}
                  alt="Refrigerator"
                  sx={{
                    width: "100%",
                    height: 120,
                    objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Refrigerators</Typography>
              </Box>
            </Grid>

            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={microoven}
                  alt="Microwave"
                  sx={{
                    width: "100%",
                    height: 120,
                    objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Microwaves</Typography>
              </Box>
            </Grid>

            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={washingmachinwe}
                  alt="Washing Machine"
                  sx={{
                    width: "100%",
                    height: 120,
                    objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Washing machines</Typography>
              </Box>
            </Grid>
          </Grid>

          <Typography
            sx={{
              mt: 2,
              color: "primary.main",
              cursor: "pointer",
              fontSize: 14,
            }}
          >
            See more deals
          </Typography>
        </Card>
        <Card sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>
            Continue shopping deals
          </Typography>

          <Grid container>
            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={airconditionar}
                  alt="Air Conditioner"
                  sx={{
                    width: "100%",
                    height: 120,
                    objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Air conditioners</Typography>
              </Box>
            </Grid>

            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={refrirator}
                  alt="Refrigerator"
                  sx={{
                    width: "100%",
                    height: 120,
                    objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Refrigerators</Typography>
              </Box>
            </Grid>

            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={microoven}
                  alt="Microwave"
                  sx={{
                    width: "100%",
                    height: 120,
                    objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Microwaves</Typography>
              </Box>
            </Grid>

            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={washingmachinwe}
                  alt="Washing Machine"
                  sx={{
                    width: "100%",
                    height: 120,
                    objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Washing machines</Typography>
              </Box>
            </Grid>
          </Grid>

          <Typography
            sx={{
              mt: 2,
              color: "primary.main",
              cursor: "pointer",
              fontSize: 14,
            }}
          >
            See more deals
          </Typography>
        </Card>
      </Box>

      <Box
        sx={{
          display: "flex",
          gap: 3,
          mt: 3,
        }}
      >
        <Card sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>
            Continue shopping deals
          </Typography>

          <Grid container>
            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={airconditionar}
                  alt="Air Conditioner"
                  sx={{
                    width: "100%",
                    height: 120,
                    objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Air conditioners</Typography>
              </Box>
            </Grid>

            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={refrirator}
                  alt="Refrigerator"
                  sx={{
                    width: "100%",
                    height: 120,
                    objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Refrigerators</Typography>
              </Box>
            </Grid>

            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={microoven}
                  alt="Microwave"
                  sx={{
                    width: "100%",
                    height: 120,
                    objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Microwaves</Typography>
              </Box>
            </Grid>

            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={washingmachinwe}
                  alt="Washing Machine"
                  sx={{
                    width: "100%",
                    height: 120,
                    objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Washing machines</Typography>
              </Box>
            </Grid>
          </Grid>

          <Typography
            sx={{
              mt: 2,
              color: "primary.main",
              cursor: "pointer",
              fontSize: 14,
            }}
          >
            See more deals
          </Typography>
        </Card>
        <Card sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>
            Continue shopping deals
          </Typography>

          <Grid container>
            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={airconditionar}
                  alt="Air Conditioner"
                  sx={{
                    width: "100%",
                    height: 120,
                    // objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Air conditioners</Typography>
              </Box>
            </Grid>

            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={refrirator}
                  alt="Refrigerator"
                  sx={{
                    width: "100%",
                    height: 120,
                    objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Refrigerators</Typography>
              </Box>
            </Grid>

            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={microoven}
                  alt="Microwave"
                  sx={{
                    width: "100%",
                    height: 120,
                    objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Microwaves</Typography>
              </Box>
            </Grid>

            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={washingmachinwe}
                  alt="Washing Machine"
                  sx={{
                    width: "100%",
                    height: 120,
                    objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Washing machines</Typography>
              </Box>
            </Grid>
          </Grid>

          <Typography
            sx={{
              mt: 2,
              color: "primary.main",
              cursor: "pointer",
              fontSize: 14,
            }}
          >
            See more deals
          </Typography>
        </Card>
        <Card sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>
            Continue shopping deals
          </Typography>

          <Grid container>
            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={airconditionar}
                  alt="Air Conditioner"
                  sx={{
                    width: "100%",
                    height: 120,
                    objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Air conditioners</Typography>
              </Box>
            </Grid>

            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={refrirator}
                  alt="Refrigerator"
                  sx={{
                    width: "100%",
                    height: 120,
                    objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Refrigerators</Typography>
              </Box>
            </Grid>

            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={microoven}
                  alt="Microwave"
                  sx={{
                    width: "100%",
                    height: 120,
                    objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Microwaves</Typography>
              </Box>
            </Grid>

            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={washingmachinwe}
                  alt="Washing Machine"
                  sx={{
                    width: "100%",
                    height: 120,
                    objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Washing machines</Typography>
              </Box>
            </Grid>
          </Grid>

          <Typography
            sx={{
              mt: 2,
              color: "primary.main",
              cursor: "pointer",
              fontSize: 14,
            }}
          >
            See more deals
          </Typography>
        </Card>
        <Card sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>
            Continue shopping deals
          </Typography>

          <Grid container>
            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={airconditionar}
                  alt="Air Conditioner"
                  sx={{
                    width: "100%",
                    height: 120,
                    objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Air conditioners</Typography>
              </Box>
            </Grid>

            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={refrirator}
                  alt="Refrigerator"
                  sx={{
                    width: "100%",
                    height: 120,
                    objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Refrigerators</Typography>
              </Box>
            </Grid>

            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={microoven}
                  alt="Microwave"
                  sx={{
                    width: "100%",
                    height: 120,
                    objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Microwaves</Typography>
              </Box>
            </Grid>

            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={washingmachinwe}
                  alt="Washing Machine"
                  sx={{
                    width: "100%",
                    height: 120,
                    objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Washing machines</Typography>
              </Box>
            </Grid>
          </Grid>

          <Typography
            sx={{
              mt: 2,
              color: "primary.main",
              cursor: "pointer",
              fontSize: 14,
            }}
          >
            See more deals
          </Typography>
        </Card>
      </Box>
      <Card sx={{ width: "100%", bgcolor: "white", mt: 3, p: 3 }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          <Typography variant="h5" sx={{ fontWeight: "bold" }}>
            Related to items you've viewed
          </Typography>

          <Link underline="none" sx={{ fontSize: 14, cursor: "pointer" }}>
            See all offers
          </Link>
        </Box>
        <Box sx={{ display: "flex", overflowX: "auto", }}>
         

          <Box
            component="img"
            src={microoven}
            sx={{
              width: 250,
              height: 250,
              objectFit: "contain",
            }}
          />
          <Box
            component="img"
            src={microoven}
            sx={{
              width: 250,
              height: 250,
              objectFit: "contain",
            }}
          />
          <Box
            component="img"
            src={microoven}
            sx={{
              width: 250,
              height: 250,
              objectFit: "contain",
            }}
          />
          <Box
            component="img"
            src={microoven}
            sx={{
              width: 250,
              height: 250,
              objectFit: "contain",
            }}
          />
          <Box
            component="img"
            src={microoven}
            sx={{
              width: 250,
              height: 250,
              objectFit: "contain",
            }}
          />
          <Box
            component="img"
            src={microoven}
            sx={{
              width: 250,
              height: 250,
              objectFit: "contain",
            }}
          />
          <Box
            component="img"
            src={microoven}
            sx={{
              width: 250,
              height: 250,
              objectFit: "contain",
            }}
          />
          <Box
            component="img"
            src={microoven}
            sx={{
              width: 250,
              height: 250,
              objectFit: "contain",
            }}
          />
        </Box>
      </Card>
      <Card sx={{ width: "100%", bgcolor: "white", mt: 3, p: 3 }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          <Typography variant="h5" sx={{ fontWeight: "bold" }}>
            Related to items you've viewed
          </Typography>

          <Link underline="none" sx={{ fontSize: 14, cursor: "pointer" }}>
            See all offers
          </Link>
        </Box>
        <Box sx={{ display: "flex", overflowX: "auto", }}>
          <Box
            component="img"
            src={microoven}
            sx={{
              width: 250,
              height: 250,
              objectFit: "contain",
            }}
          />
          <Box
            component="img"
            src={microoven}
            sx={{
              width: 250,
              height: 250,
              objectFit: "contain",
            }}
          />
          <Box
            component="img"
            src={microoven}
            sx={{
              width: 250,
              height: 250,
              objectFit: "contain",
            }}
          />
          <Box
            component="img"
            src={microoven}
            sx={{
              width: 250,
              height: 250,
              objectFit: "contain",
            }}
          />
          <Box
            component="img"
            src={microoven}
            sx={{
              width: 250,
              height: 250,
              objectFit: "contain",
            }}
          />
          <Box
            component="img"
            src={microoven}
            sx={{
              width: 250,
              height: 250,
              objectFit: "contain",
            }}
          />
          <Box
            component="img"
            src={microoven}
            sx={{
              width: 250,
              height: 250,
              objectFit: "contain",
            }}
          />
          <Box
            component="img"
            src={microoven}
            sx={{
              width: 250,
              height: 250,
              objectFit: "contain",
            }}
          />
        </Box>
      </Card>
      <Box
        sx={{
          display: "flex",
          gap: 3,
          mt: 3,
        }}
      >
        <Card sx={{ p: 2, width: "61%" }}>
          <Typography variant="h6" gutterBottom>
            Keep shopping for
          </Typography>

          <Box sx={{ textAlign: "center", my: 0 }}>
            <Box
              component="img"
              src={microoven}
              alt="Product"
              sx={{
                width: "100%",
                height: 125,
                objectFit: "contain",
              }}
            />
          </Box>

          <Typography
            variant="body2"
            sx={{
              fontSize: 14,
              height: 50,
            }}
          >
            Wavex Car Shampoo Wash and Wax 1L pH Neutral Gives Wet Look Shine...
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 1 }}>
            <Typography variant="h6" sx={{ fontWeight: "bold" }}>
              ₹487
            </Typography>
            <Typography sx={{ fontSize: 14, color: "gray" }}>M.R.P:</Typography>
            <Typography
              sx={{
                textDecoration: "line-through",
                color: "gray",
                fontSize: 14,
              }}
            >
              ₹600
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              gap: 1,
              mt: 2,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Box sx={{ border: "1px solid #ddd", borderRadius: 3, p: 0.5 }}>
              <Box
                component="img"
                src={microoven}
                sx={{ width: 50, height: 50, objectFit: "contain" }}
              />
            </Box>
            <Box sx={{ border: "1px solid #ddd", borderRadius: 3, p: 0.5 }}>
              <Box
                component="img"
                src={microoven}
                sx={{ width: 50, height: 50, objectFit: "contain" }}
              />
            </Box>
            <Box sx={{ border: "1px solid #ddd", borderRadius: 3, p: 0.5 }}>
              <Box
                component="img"
                src={microoven}
                sx={{ width: 50, height: 50, objectFit: "contain" }}
              />
            </Box>
            <Box sx={{ border: "1px solid #ddd", borderRadius: 3, p: 0.5 }}>
              <Box
                component="img"
                src={microoven}
                sx={{ width: 50, height: 50, objectFit: "contain" }}
              />
            </Box>
          </Box>

          <Typography
            sx={{
              mt: 2,
              color: "primary.main",
              cursor: "pointer",
              fontSize: 14,
            }}
          >
            See more
          </Typography>
        </Card>
        <Card sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>
            Continue shopping deals
          </Typography>

          <Grid container>
            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={airconditionar}
                  alt="Air Conditioner"
                  sx={{
                    width: "100%",
                    height: 120,
                    objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Air conditioners</Typography>
              </Box>
            </Grid>

            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={refrirator}
                  alt="Refrigerator"
                  sx={{
                    width: "100%",
                    height: 120,
                    objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Refrigerators</Typography>
              </Box>
            </Grid>

            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={microoven}
                  alt="Microwave"
                  sx={{
                    width: "100%",
                    height: 120,
                    objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Microwaves</Typography>
              </Box>
            </Grid>

            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={washingmachinwe}
                  alt="Washing Machine"
                  sx={{
                    width: "100%",
                    height: 120,
                    objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Washing machines</Typography>
              </Box>
            </Grid>
          </Grid>

          <Typography
            sx={{
              mt: 2,
              color: "primary.main",
              cursor: "pointer",
              fontSize: 14,
            }}
          >
            See more deals
          </Typography>
        </Card>
        <Card sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>
            Continue shopping deals
          </Typography>

          <Grid container>
            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={airconditionar}
                  alt="Air Conditioner"
                  sx={{
                    width: "100%",
                    height: 120,
                    objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Air conditioners</Typography>
              </Box>
            </Grid>

            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={refrirator}
                  alt="Refrigerator"
                  sx={{
                    width: "100%",
                    height: 120,
                    objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Refrigerators</Typography>
              </Box>
            </Grid>

            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={microoven}
                  alt="Microwave"
                  sx={{
                    width: "100%",
                    height: 120,
                    objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Microwaves</Typography>
              </Box>
            </Grid>

            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={washingmachinwe}
                  alt="Washing Machine"
                  sx={{
                    width: "100%",
                    height: 120,
                    objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Washing machines</Typography>
              </Box>
            </Grid>
          </Grid>

          <Typography
            sx={{
              mt: 2,
              color: "primary.main",
              cursor: "pointer",
              fontSize: 14,
            }}
          >
            See more deals
          </Typography>
        </Card>
        <Card sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>
            Continue shopping deals
          </Typography>

          <Grid container>
            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={airconditionar}
                  alt="Air Conditioner"
                  sx={{
                    width: "100%",
                    height: 120,
                    objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Air conditioners</Typography>
              </Box>
            </Grid>

            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={refrirator}
                  alt="Refrigerator"
                  sx={{
                    width: "100%",
                    height: 120,
                    objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Refrigerators</Typography>
              </Box>
            </Grid>

            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={microoven}
                  alt="Microwave"
                  sx={{
                    width: "100%",
                    height: 120,
                    objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Microwaves</Typography>
              </Box>
            </Grid>

            <Grid item size={6}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  component="img"
                  src={washingmachinwe}
                  alt="Washing Machine"
                  sx={{
                    width: "100%",
                    height: 120,
                    objectFit: "contain",
                  }}
                />
                <Typography variant="caption">Washing machines</Typography>
              </Box>
            </Grid>
          </Grid>

          <Typography
            sx={{
              mt: 2,
              color: "primary.main",
              cursor: "pointer",
              fontSize: 14,
            }}
          >
            See more deals
          </Typography>
        </Card>
      </Box>
    </Box>
    <ProductSlider />
      <Footer/>
    </Box>
    
  );
}
export default Products;
