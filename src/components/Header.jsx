import { AppBar, Toolbar, Typography, IconButton, Box } from '@mui/material';
import { Settings, Wallet } from 'lucide-react';
import SettingsIcon from '@mui/icons-material/Settings';

export default function Header() {
    return (
        <AppBar position="static" color="default" elevation={1}>
            <Toolbar>
                 <Box sx={{ width: 40, height: 40, background: 'linear-gradient(to bottom right, #3b82f6, #6366f1)', borderRadius: '20%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Wallet sx={{ width: 24, height: 24, color: '#ffffff' }} />
                </Box>
                <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: "bold" }}>
                    MoneyPlus
                </Typography>
                <IconButton>
                    <SettingsIcon sx={{ fontSize: 20 }} />
                    <Typography sx={{ fontSize: 18 }}>Configurações</Typography>
                </IconButton>
            </Toolbar>
        </AppBar>
    )
}