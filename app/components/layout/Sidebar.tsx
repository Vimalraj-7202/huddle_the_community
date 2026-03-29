"use client";

import { Box, IconButton, Tooltip, Divider } from "@mui/material";
import SpaceDashboard from "@mui/icons-material/SpaceDashboardRounded";
import DesktopWindows from "@mui/icons-material/DesktopWindowsRounded";
import Groups from "@mui/icons-material/GroupsRounded";
import Settings from "@mui/icons-material/SettingsSuggestRounded";
import CodeRounded from "@mui/icons-material/CodeRounded";
import GitHubIcon from "@mui/icons-material/GitHub";
import LogoutRounded from "@mui/icons-material/LogoutRounded";
import Link from "next/link";
import { usePathname } from "next/navigation";

const mainMenu = [
  { label: "Dashboard", icon: <SpaceDashboard />, href: "/dashboard" },
  { label: "Room", icon: <DesktopWindows />, href: "/room" },
  { label: "Meeting", icon: <Groups />, href: "/meeting" },
  { label: "Code Snippets", icon: <CodeRounded />, href: "/snippets" },
  { label: "GitHub", icon: <GitHubIcon />, href: "/github" },
];

const bottomMenu = [
  { label: "Settings", icon: <Settings />, href: "/settings" },

];

export default function Sidebar() {
  const pathname = usePathname();

  const renderItem = (item: { label: string; icon: React.ReactNode; href: string }) => {
    const active = pathname.startsWith(item.href);
    return (
      <Tooltip key={item.href} title={item.label} placement="right">
        <IconButton
          component={Link}
          href={item.href}
          sx={{
            color: active ? "#fff" : "rgba(255,255,255,0.5)",
            bgcolor: active ? "rgba(255,255,255,0.15)" : "transparent",
            "&:hover": { bgcolor: "rgba(255,255,255,0.1)" },
            borderRadius: 2,
          }}
        >
          {item.icon}
        </IconButton>
      </Tooltip>
    );
  };

  const handleLogout = () => {
    window.location.href = "/auth/login";
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", height: "100%", py: 1 }}>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 1, alignItems: "center" }}>
        {mainMenu.map(renderItem)}
        <Divider sx={{ width: "60%", my: 0.5, borderColor: "rgba(255,255,255,0.2)" }} />
        {bottomMenu.map(renderItem)}
      </Box>
      <Box sx={{ mt: "auto" }}>
        <Tooltip title="Logout" placement="right">
          <IconButton onClick={handleLogout} sx={{ color: "rgba(255,255,255,0.5)", "&:hover": { bgcolor: "rgba(255,255,255,0.1)" }, borderRadius: 2 }}>
            <LogoutRounded />
          </IconButton>
        </Tooltip>
      </Box>
    </Box>
  );
}
