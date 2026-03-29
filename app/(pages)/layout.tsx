import React from 'react';
import Sidebar from '@/app/components/layout/Sidebar';
import Topbar from '@/app/components/layout/Topbar';
import { Box } from '@mui/material';

const Layout = ({ children }: any) => {
  return (
    <Box
      sx={{
        height: '97.5vh',
        maxHeight: 'calc(100vh - 4px)',
        width: '100%',
        overflow: 'hidden',
        bgcolor: '#fff',
        display: 'flex',
        boxSizing: 'border-box',
        gap: '6px',
      }}
    >
      {/* Sidebar */}
      <Box
        sx={{
          width: '68px',
          background: 'linear-gradient(180deg, #601b9f 0%, #1a1147 50%, #0d9488 100%)',
          display: 'flex',
          justifyContent: 'center',
          borderRadius: '12px',
          flexShrink: 0,
          overflow: 'hidden',
          py: '12px',
        }}
      >
        <Sidebar />
      </Box>

      {/* Main Content */}
      <Box
        sx={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: '6px',
        }}
      >
        <Topbar />
        <Box
          sx={{
            flexGrow: 1,
            bgcolor: 'white',
            borderRadius: '12px',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: '#efeeff',
            p: 2,
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
};

export default Layout;
