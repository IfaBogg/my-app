"use client";

import React, { createContext, useContext } from "react";
import { Box, Typography, Card, CardContent, CardMedia, Container, Chip } from "@mui/material";
// Using Box-based grid instead of MUI Grid to avoid typing/version conflicts

// ---------------- CONTEXT ----------------
type Club = {
  name: string;
  years: string;
  goals: number;
  assists: number;
  img: string;
};

type National = {
  team: string;
  goals: number;
  assists: number;
  img: string;
};

type CR7Data = {
  name: string;
  birthplace: string;
  dob: string;
  clubs: Club[];
  national: National;
};

const CR7Context = createContext<CR7Data | null>(null);

const CR7Provider = ({ children }: { children: React.ReactNode }) => {
  const data = {
    name: "Cristiano Ronaldo",
    birthplace: "Funchal, Madeira, Portugal",
    dob: "February 5, 1985",
    clubs: [
      {
        name: "Sporting CP",
        years: "2002–2003",
        goals: 5,
        assists: 6,
        img: "https://upload.wikimedia.org/wikipedia/commons/3/3e/Cristiano_Ronaldo_Sporting.jpg",
      },
      {
        name: "Manchester United",
        years: "2003–2009, 2021–2022",
        goals: 145,
        assists: 64,
        img: "https://upload.wikimedia.org/wikipedia/commons/7/7c/Cristiano_Ronaldo_Manchester_United_2009.jpg",
      },
      {
        name: "Real Madrid",
        years: "2009–2018",
        goals: 450,
        assists: 131,
        img: "https://upload.wikimedia.org/wikipedia/commons/8/8c/Cristiano_Ronaldo_2018.jpg",
      },
      {
        name: "Juventus",
        years: "2018–2021",
        goals: 101,
        assists: 22,
        img: "https://upload.wikimedia.org/wikipedia/commons/5/5c/Cristiano_Ronaldo_Juventus.jpg",
      },
      {
        name: "Al Nassr",
        years: "2023–Present",
        goals: 60,
        assists: 15,
        img: "https://upload.wikimedia.org/wikipedia/commons/9/9e/Cristiano_Ronaldo_Al_Nassr.jpg",
      },
    ],
    national: {
      team: "Portugal",
      goals: 128,
      assists: 45,
      img: "https://upload.wikimedia.org/wikipedia/commons/f/f3/Cristiano_Ronaldo_Portugal.jpg",
    },
  };

  return <CR7Context.Provider value={data}>{children}</CR7Context.Provider>;
};

const useCR7 = () => {
  const ctx = useContext(CR7Context);
  if (!ctx) throw new Error("useCR7 must be used within CR7Provider");
  return ctx;
};

// ---------------- UI ----------------
const ClubCard = ({ club }: { club: Club }) => (
  <Card sx={{ borderRadius: 4, boxShadow: 4 }}>
    <CardMedia component="img" height="200" image={club.img} alt={club.name} />
    <CardContent>
      <Typography variant="h6" fontWeight="bold">
        {club.name}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {club.years}
      </Typography>
      <Box mt={1}>
        <Chip label={`Goals: ${club.goals}`} sx={{ mr: 1 }} />
        <Chip label={`Assists: ${club.assists}`} />
      </Box>
    </CardContent>
  </Card>
);

export default function Page() {
  return (
    <CR7Provider>
      <Main />
    </CR7Provider>
  );
}

const Main = () => {
  const cr7 = useCR7();

  return (
    <Box sx={{ background: "#0f172a", minHeight: "100vh", py: 5 }}>
      <Container>
        {/* HEADER */}
        <Box textAlign="center" mb={5}>
          <Typography variant="h3" fontWeight="bold" color="white">
            {cr7.name} Tribute ⚽
          </Typography>
          <Typography color="gray" mt={1}>
            Born in {cr7.birthplace} | {cr7.dob}
          </Typography>
        </Box>

        {/* CLUBS */}
        <Typography variant="h5" color="white" mb={3}>
          Club Career
        </Typography>
        <Box
  sx={{
    display: "grid",
    gridTemplateColumns: {
      xs: "1fr",
      sm: "1fr 1fr",
      md: "1fr 1fr 1fr",
    },
    gap: 3,
  }}
>
          {cr7.clubs.map((club, index) => (
            <Box key={index}>
              <ClubCard club={club} />
            </Box>
          ))}
        </Box>

        {/* NATIONAL TEAM */}
        <Box mt={6}>
          <Typography variant="h5" color="white" mb={3}>
            National Team - {cr7.national.team}
          </Typography>
          <Card sx={{ borderRadius: 4, boxShadow: 4 }}>
            <CardMedia component="img" height="250" image={cr7.national.img} />
            <CardContent>
              <Typography variant="h6" fontWeight="bold">
                Portugal National Team
              </Typography>
              <Box mt={1}>
                <Chip label={`Goals: ${cr7.national.goals}`} sx={{ mr: 1 }} />
                <Chip label={`Assists: ${cr7.national.assists}`} />
              </Box>
            </CardContent>
          </Card>
        </Box>
      </Container>
    </Box>
  );
};
