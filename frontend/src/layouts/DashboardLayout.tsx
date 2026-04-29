import React, { ReactNode } from 'react';
import { Box, Drawer, AppBar, Toolbar, List, Typography, Divider, IconButton, ListItem, ListItemButton, ListItemIcon, ListItemText, Avatar } from '@mui/material';
import { Menu as MenuIcon, People, Business, Description, Dashboard, Logout, Settings, HelpOutlineOutlined } from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';

const drawerWidth = 280;

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { text: 'Tableau de bord', icon: <Dashboard />, path: '/' },
    { text: 'Apprentis', icon: <People />, path: '/apprentices' },
    { text: 'Entreprises', icon: <Business />, path: '/companies' },
    { text: 'Contrats', icon: <Description />, path: '/contracts' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
          bgcolor: 'rgba(255, 255, 255, 0.8)',
          backdropFilter: 'blur(8px)',
          borderBottom: '1px solid',
          borderColor: 'divider',
          color: 'text.primary'
        }}
      >
        <Toolbar className="flex justify-between px-6">
          <Box className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 bg-white rounded-sm rotate-45" />
            </div>
            <Typography variant="h6" className="font-bold tracking-tight text-slate-900">
              EduLQ <span className="font-normal text-slate-400">Portal</span>
            </Typography>
          </Box>
          <Box className="flex items-center space-x-4">
            <IconButton size="small" color="inherit">
              <HelpOutlineOutlined className="w-5 h-5" />
            </IconButton>
            <IconButton size="small" color="inherit">
              <Settings className="w-5 h-5" />
            </IconButton>
            <Divider orientation="vertical" flexItem sx={{ mx: 1, height: 24, my: 'auto' }} />
            <Avatar
              sx={{ width: 32, height: 32, bgcolor: 'indigo.100', color: 'indigo.600', fontSize: '0.875rem', fontWeight: 600 }}
            >
              JD
            </Avatar>
            <IconButton size="small" color="inherit" onClick={handleLogout} title="Déconnexion">
              <Logout className="w-5 h-5 text-slate-400 hover:text-rose-600" />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: {
            width: drawerWidth,
            boxSizing: 'border-box',
            borderRight: '1px solid',
            borderColor: 'divider',
            bgcolor: 'white'
          },
        }}
      >
        <Toolbar />
        <Box className="p-4 flex flex-col h-full">
          <List className="space-y-1">
            {menuItems.map((item) => (
              <ListItem key={item.text} disablePadding>
                <ListItemButton
                  selected={location.pathname === item.path}
                  onClick={() => navigate(item.path)}
                  sx={{
                    borderRadius: 2,
                    mb: 0.5,
                    px: 2,
                    '&.Mui-selected': {
                      bgcolor: 'indigo.50',
                      color: 'indigo.600',
                      '& .MuiListItemIcon-root': {
                        color: 'indigo.600',
                      },
                      '&:hover': {
                        bgcolor: 'indigo.100',
                      },
                    },
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 40, color: 'text.secondary' }}>
                    {React.cloneElement(item.icon as React.ReactElement, { className: 'w-5 h-5' })}
                  </ListItemIcon>
                  <ListItemText
                    primary={item.text}
                    primaryTypographyProps={{ fontSize: '0.9375rem', fontWeight: location.pathname === item.path ? 600 : 500 }}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>

          <Box className="mt-auto pt-6 border-t border-slate-100">
            <ListItemButton
              onClick={handleLogout}
              sx={{ borderRadius: 2, color: 'rose.600', '&:hover': { bgcolor: 'rose.50' } }}
            >
              <ListItemIcon sx={{ minWidth: 40, color: 'inherit' }}>
                <Logout className="w-5 h-5" />
              </ListItemIcon>
              <ListItemText
                primary="Se déconnecter"
                primaryTypographyProps={{ fontSize: '0.9375rem', fontWeight: 500 }}
              />
            </ListItemButton>
          </Box>
        </Box>
      </Drawer>
      <Box component="main" sx={{ flexGrow: 1, p: 4, minHeight: '100vh' }}>
        <Toolbar />
        <div className="max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
          {children}
        </div>
      </Box>
    </Box>
  );
}
