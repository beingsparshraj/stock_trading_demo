import React, { useState, useContext } from "react";
import {
  Box,
  Typography,
  TextField,
  CssBaseline,
  Button,
  Card,
  CardContent,
  Grid,
  Link,
} from "@material-ui/core";
import { useNavigate } from "react-router-dom";
import UserContext from "../../context/UserContext";
import Axios from "axios";
import config from "../../config/Config";

import styles from "./Auth.module.css";

const Login = () => {
  const navigate = useNavigate();
  const { setUserData } = useContext(UserContext);

  const [username, setUsername] = useState("");
  const [usernameError, setUsernameError] = useState("");
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const onChangeUsername = (e) => {
    setUsername(e.target.value);
  };

  const onChangePassword = (e) => {
    setPassword(e.target.value);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const newUser = { username, password };
    const url = config.base_url + "/api/auth/login";

    const loginRes = await Axios.post(url, newUser);

    if (loginRes.data.status === "fail") {
      setUsernameError(loginRes.data.message);
      setPasswordError(loginRes.data.message);
    } else {
      setUserData(loginRes.data);
      localStorage.setItem("auth-token", loginRes.data.token);
      navigate("/");
    }
  };

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #4facfe, #00f2fe)",
        minHeight: "100vh",
      }}
    >
      <CssBaseline />

      <Grid
        container
        direction="column"
        alignItems="center"
        justifyContent="center"
        style={{ minHeight: "100vh" }}
      >
        <Box width="420px">

          <Card
            style={{
              borderRadius: "16px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
            }}
          >
            <CardContent style={{ padding: "40px" }}>
              <Typography
                component="h1"
                variant="h4"
                align="center"
                style={{
                  fontWeight: "600",
                  marginBottom: "20px",
                  color: "#333",
                }}
              >
                Welcome Back
              </Typography>

              <form onSubmit={onSubmit}>

                <TextField
                  variant="outlined"
                  margin="normal"
                  required
                  fullWidth
                  label="Username"
                  autoComplete="username"
                  error={usernameError.length > 0}
                  helperText={usernameError}
                  value={username}
                  onChange={onChangeUsername}
                />

                <TextField
                  variant="outlined"
                  margin="normal"
                  required
                  fullWidth
                  label="Password"
                  type="password"
                  autoComplete="current-password"
                  error={passwordError.length > 0}
                  helperText={passwordError}
                  value={password}
                  onChange={onChangePassword}
                />

                <Box display="flex" justifyContent="center" mt={3}>
                  <Button
                    type="submit"
                    variant="contained"
                    style={{
                      background: "#4facfe",
                      color: "#fff",
                      padding: "10px 40px",
                      borderRadius: "8px",
                      fontWeight: "600",
                    }}
                  >
                    Login
                  </Button>
                </Box>

              </form>

              <Grid container justifyContent="center" style={{ marginTop: "20px" }}>
                <Grid item>
                  <Link
                    href="/register"
                    style={{
                      textDecoration: "none",
                      color: "#4facfe",
                      fontWeight: "500",
                    }}
                  >
                    Need an account? Register
                  </Link>
                </Grid>
              </Grid>

            </CardContent>
          </Card>

        </Box>
      </Grid>
    </div>
  );
};

export default Login;