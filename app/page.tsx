import { Typography, Box } from "@mui/material";
import Sidebar from "@/app/components/layout/Sidebar";

export default function Home() {
  return (
    <>
      <Box>
        <Typography sx={{ color: "purple", fontSize: 20 }}>
          huddle.io
        </Typography>
        <Sidebar />
      </Box>
    </>
  );
}
