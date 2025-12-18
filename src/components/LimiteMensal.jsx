import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  LinearProgress,
  Card,
  CardContent,
} from "@mui/material";

export default function LimiteMensal() {
  const [limiteMensal, setLimiteMensal] = useState(0);
  const [gastos, setGastos] = useState(0); // depois vem das despesas

useEffect(() => {
  // Limite mensal
  const limiteSalvo = localStorage.getItem("limiteMensal");
  if (limiteSalvo) {
    setLimiteMensal(Number(limiteSalvo));
  }

  // Despesas do mês
  const transacoes =
    JSON.parse(localStorage.getItem("transacoes")) || [];

  const hoje = new Date();
  const mesAtual = hoje.getMonth();
  const anoAtual = hoje.getFullYear();

  const totalDespesas = transacoes
    .filter(
      (t) =>
        t.tipo === "despesa" &&
        new Date(t.data).getMonth() === mesAtual &&
        new Date(t.data).getFullYear() === anoAtual
    )
    .reduce((acc, t) => acc + Number(t.valor), 0);

  setGastos(totalDespesas);
}, []);


  const percentual =
    limiteMensal > 0 ? Math.min((gastos / limiteMensal) * 100, 100) : 0;

  const restante = limiteMensal - gastos;

  return (
    <Card sx={{ mt: 4, borderRadius: 4, maxWidth: 1380, mx: "auto" }}>
      <CardContent>
        <Typography fontWeight="bold" gutterBottom>
          Limite de Gastos Mensal
        </Typography>

        <Typography variant="body2" color="text.secondary" mb={1}>
          R$ {gastos.toFixed(2)} / R$ {limiteMensal.toFixed(2)}
        </Typography>

        <LinearProgress
          variant="determinate"
          value={percentual}
          sx={{ height: 10, borderRadius: 5, mb: 1.5 }}
          color={percentual >= 100 ? "error" : "primary"}
        />

        <Typography variant="body2">
          Restante:{" "}
          <strong>R$ {Math.max(restante, 0).toFixed(2)}</strong>
        </Typography>
      </CardContent>
    </Card>
  );
}
