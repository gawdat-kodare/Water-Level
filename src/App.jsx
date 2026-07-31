import "./App.css";
import "./index.css";

import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";

import axios from "axios";
import { useEffect, useState } from "react";

function App() {
  const [water, setWater] = useState({
    number: "--",
    status: "--",
    distance: null,
  });

  useEffect(() => {
    const controller = new AbortController();

    axios
      .get("http://192.168.1.220/api/water-tank", {
        signal: controller.signal,
      })
      .then((response) => {
        const number = response.data.fill_percentage;
        const status = response.data.status;
        const distance = response.data.distance;
        setWater({ number, status, distance });
        console.log(response.data);
      })
      .catch((error) => {
        if (axios.isCancel(error)) {
          console.log("Request canceled successfully");
        } else {
          console.error(error);
        }
      });

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <Container
      maxWidth="sm"
      sx={
        {
          // overflowX: "hidden",
        }
      }
    >
      {/* contenar */}
      <div
        style={{
          display: "flex",
          height: "50px",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        {" "}
      </div>
      {/* contenar */}

      {/* card */}
      <div
        style={{
          background: "#1D2A3D",
          color: "white",
          padding: "20px",
          borderRadius: "20px",
          boxShadow: "0 7px 7px rgb(0 0 0)",
          width: "90%",
          textAlign: "center",
          // fontSize: "25px",
        }}
      >
        {/* discrbtion  */}
        <div>
          <Divider
            sx={{
              "&::before, &::after": {
                borderColor: "white",
              },
            }}
          >
            <Typography variant="h4">Water Level</Typography>
          </Divider>
        </div>
        {/* discrbtion  */}

        {/* stayle */}
        <div
          className="box"
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Typography variant="h3" style={{ zIndex: "1" }}>
            {water?.number}%
          </Typography>{" "}
          {/* Water */}
          <div
            className="water"
            style={{
              height:
                water?.number == "--"
                  ? "10%"
                  : water.number >= 90
                    ? "95%"
                    : water.number >= 80
                      ? "90%"
                      : water.number >= 70
                        ? "80%"
                        : water.number >= 60
                          ? "70%"
                          : water.number >= 50
                            ? "60%"
                            : water.number >= 40
                              ? "50%"
                              : water.number >= 30
                                ? "40%"
                                : water.number >= 20
                                  ? "30%"
                                  : water.number >= 10
                                    ? "20%"
                                    : "10%",
            }}
          ></div>
          {/* Water */}
        </div>
        {/* stayle */}
        {/* status */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Typography variant="h5">{water?.status}</Typography>
          <div
            style={{
              width: "20px",
              height: "20px",
              background:
                water?.status?.toLowerCase() === "full"
                  ? "green"
                  : water?.status?.toLowerCase() === "half"
                    ? "yellow"
                    : "red",
              borderRadius: "50%",
              margin: "0 10px",
            }}
          ></div>
        </div>
        {/* status */}
      </div>
      {/* card */}
    </Container>
  );
}

export default App;
