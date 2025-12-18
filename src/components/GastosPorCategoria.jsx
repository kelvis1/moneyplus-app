import { useEffect, useState } from "react";
import { Card, CardContent, Typography, Box } from "@mui/material";

export default function GastosPorCategoria() {
  const [gastos, setGastos] = useState({});

  useEffect(() => {
    const transacoes =
      JSON.parse(localStorage.getItem("transacoes")) || [];

    const despesas = transacoes.filter(
      (t) => t.tipo === "despesa"
    );

    const gastosAgrupados = despesas.reduce((acc, item) => {
      acc[item.categoria] =
        (acc[item.categoria] || 0) + item.valor;
      return acc;
    }, {});

    setGastos(gastosAgrupados);
  }, []);

  return (
    <Card sx={{ mt: 4, borderRadius: 4 }}>
      <CardContent>
        <Typography fontWeight="bold" gutterBottom>
          Gastos por Categoria
        </Typography>

        {Object.keys(gastos).length === 0 && (
          <Typography color="text.secondary">
            Nenhuma despesa registrada
          </Typography>
        )}

        {Object.entries(gastos).map(([categoria, valor]) => (
          <Box
            key={categoria}
            sx={{
              display: "flex",
              justifyContent: "space-between",
              mt: 1,
            }}
          >
            <Typography>{categoria}</Typography>
            <Typography fontWeight="bold">
              R$ {valor.toFixed(2)}
            </Typography>
          </Box>
        ))}
      </CardContent>
    </Card>
  );
}
