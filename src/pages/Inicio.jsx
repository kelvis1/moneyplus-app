import { useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Box,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Inicio() {
  const navigate = useNavigate();

  const [saldo, setSaldo] = useState("0.00");
  const [limite, setLimite] = useState("0.00"); 

  const handleStart = () => {
    localStorage.setItem("saldoInicial", saldo);
    localStorage.setItem("limiteMensal", limite); 
    navigate("/principal");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f4f6f8",
        p: 2,
      }}
    >
      <Card sx={{ maxWidth: 420, width: "100%", borderRadius: 4 }}>
        <CardContent>
          <Typography variant="h5" fontWeight="bold" textAlign="center" gutterBottom>
            Bem-vindo ao MoneyPlus
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            textAlign="center"
            mb={3}
          >
            Configure seu saldo inicial e limite mensal para começar
          </Typography>

          <Typography fontWeight="bold">Saldo Inicial (R$)</Typography>
          <TextField
            type="number"
            fullWidth
            margin="normal"
            placeholder="0.00"
            value={saldo}
            onChange={(e) => setSaldo(e.target.value)}
            inputProps={{ step: "0.01" }}
          />

          <Typography fontWeight="bold">Limite de Gastos Mensal (R$)</Typography>
          <TextField
            type="number"
            fullWidth
            margin="normal"
            placeholder="0.00"
            value={limite}
            onChange={(e) => setLimite(e.target.value)}
            inputProps={{ step: "0.01" }}
          />

          <Button
            variant="contained"
            fullWidth
            size="large"
            sx={{ mt: 2, fontWeight: "bold" }}
            onClick={handleStart}
          >
            Começar
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}
