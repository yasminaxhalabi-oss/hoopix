import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { authContext } from "../AuthContext";
import { TextField, Button, Box } from "@mui/material";

function Profile() {
  const { user, setUser } = useContext(authContext);
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    phone: "",
    address: "",
    shipping_address: "",
    password: ""
  })};

  user


