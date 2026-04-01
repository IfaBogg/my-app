"use client";

import React, { createContext, useContext, useState } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  Card,
  CardContent,
  Fade,
} from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";

// ---------------- CONTEXT ----------------
type BirthdayContextType = {
  name: string;
  setName: React.Dispatch<React.SetStateAction<string>>;
  message: string;
  setMessage: React.Dispatch<React.SetStateAction<string>>;
  show: boolean;
  setShow: React.Dispatch<React.SetStateAction<boolean>>;
};

const BirthdayContext = createContext<BirthdayContextType | undefined>(undefined);

const useBirthday = () => {
  const context = useContext(BirthdayContext);
  if (!context) {
    throw new Error("useBirthday must be used within BirthdayContext.Provider");
  }
  return context;
};

// ---------------- MAIN PAGE ----------------
export default function Page() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [show, setShow] = useState(false);

  return (
    <BirthdayContext.Provider
      value={{ name, setName, message, setMessage, show, setShow }}
    >
      <Container maxWidth="sm" sx={{ mt: 8 }}>
        <Typography variant="h4" align="center" gutterBottom>
          🎉 Birthday Surprise 🎉
        </Typography>

        {!show ? <InputForm /> : <BirthdayCard />}
      </Container>
    </BirthdayContext.Provider>
  );
}

// ---------------- INPUT FORM ----------------
function InputForm() {
  const { name, setName, message, setMessage, setShow } = useBirthday();

  return (
    <Card sx={{ p: 3, borderRadius: 4, boxShadow: 6 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Enter Details 💖
        </Typography>

        <TextField
          fullWidth
          label="Her Name"
          variant="outlined"
          value={name}
          onChange={(e) => setName(e.target.value)}
          sx={{ mb: 2 }}
        />

        <TextField
          fullWidth
          label="Your Special Message"
          multiline
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          sx={{ mb: 2 }}
        />

        <Button
          fullWidth
          variant="contained"
          size="large"
          onClick={() => setShow(true)}
        >
          Generate Surprise 🎁
        </Button>
      </CardContent>
    </Card>
  );
}

// ---------------- BIRTHDAY CARD ----------------
function BirthdayCard() {
  const { name, message } = useBirthday();

  return (
    <Fade in timeout={1000}>
      <Card
        sx={{
          mt: 4,
          p: 4,
          borderRadius: 6,
          textAlign: "center",
          boxShadow: 10,
          background: "linear-gradient(135deg, #ff9a9e, #fad0c4)",
        }}
      >
        <CardContent>
          <Typography variant="h3" gutterBottom>
            🎂 Happy Birthday {name || "My Love"} 🎂
          </Typography>

          <Typography variant="h6" sx={{ mt: 2 }}>
            {message ||
              "You are the most beautiful part of my life. I am so lucky to have you. ❤️"}
          </Typography>

          <Box sx={{ mt: 4 }}>
            <FavoriteIcon sx={{ fontSize: 50 }} />
            <FavoriteIcon sx={{ fontSize: 70, mx: 1 }} />
            <FavoriteIcon sx={{ fontSize: 50 }} />
          </Box>

          <Typography sx={{ mt: 3, fontStyle: "italic" }}>
            With all my love 💕
          </Typography>
        </CardContent>
      </Card>
    </Fade>
  );
}
