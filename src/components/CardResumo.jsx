import { useEffect, useState } from "react";
import { Box, Card, CardContent, Typography } from "@mui/material";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";

export default function CardResumo() {
  const [saldoAtual, setSaldoAtual] = useState(0);
  const [totalReceitas, setTotalReceitas] = useState(0);
  const [totalDespesas, setTotalDespesas] = useState(0);

  useEffect(() => {
    // Saldo inicial
    const saldoSalvo = localStorage.getItem("saldoInicial");
    if (saldoSalvo !== null) {
      setSaldoAtual(parseFloat(saldoSalvo));
    }

    // Transações
    const transacoes =
      JSON.parse(localStorage.getItem("transacoes")) || [];

    const hoje = new Date();
    const mesAtual = hoje.getMonth();
    const anoAtual = hoje.getFullYear();

    const receitasMes = transacoes
      .filter(
        (t) =>
          t.tipo === "receita" &&
          new Date(t.data).getMonth() === mesAtual &&
          new Date(t.data).getFullYear() === anoAtual
      )
      .reduce((acc, t) => acc + Number(t.valor), 0);

    const despesasMes = transacoes
      .filter(
        (t) =>
          t.tipo === "despesa" &&
          new Date(t.data).getMonth() === mesAtual &&
          new Date(t.data).getFullYear() === anoAtual
      )
      .reduce((acc, t) => acc + Number(t.valor), 0);

    setTotalReceitas(receitasMes);
    setTotalDespesas(despesasMes);
  }, []);

  const cards = [
    {
      id: 1,
      title: "Saldo Atual",
      value: `R$ ${saldoAtual.toFixed(2)}`,
      description: "Inicial",
      icon: <AccountBalanceWalletIcon fontSize="large" color="primary" />,
    },
    {
      id: 2,
      title: "Receitas (mês)",
      value: `R$ ${totalReceitas.toFixed(2)}`,
      description: "Transações",
      icon: <TrendingUpIcon fontSize="large" color="success" />,
    },
    {
      id: 3,
      title: "Despesas (mês)",
      value: `R$ ${totalDespesas.toFixed(2)}`,
      description: "Transações",
      icon: <TrendingDownIcon fontSize="large" color="error" />,
    },
  ];

  return (
    <Box
      sx={{
        pt: 2,
        display: "flex",
        gap: 2,
        justifyContent: "center",
        flexWrap: "wrap",
      }}
    >
      {cards.map((card) => (
        <Card key={card.id} sx={{ width: 450, borderRadius: 4 }}>
          <CardContent>
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Typography fontWeight="bold">{card.title}</Typography>
              {card.icon}
            </Box>

            <Typography variant="h5" sx={{ my: 1 }}>
              {card.value}
            </Typography>

            <Typography variant="body2" color="text.secondary">
              {card.description}
            </Typography>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}
