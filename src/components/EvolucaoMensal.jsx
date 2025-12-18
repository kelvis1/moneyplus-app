import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
} from "@mui/material";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function EvolucaoMensal() {
  const [dados, setDados] = useState([]);

  useEffect(() => {
    const transacoes =
      JSON.parse(localStorage.getItem("transacoes")) || [];

    const hoje = new Date();
    const mesAtual = hoje.getMonth();
    const anoAtual = hoje.getFullYear();

    const transacoesMes = transacoes.filter((t) => {
      const data = new Date(t.data);
      return (
        data.getMonth() === mesAtual &&
        data.getFullYear() === anoAtual
      );
    });

    if (transacoesMes.length === 0) {
      setDados([]);
      return;
    }

    // Agrupar por dia
    const agrupado = {};

    transacoesMes.forEach((t) => {
      const dia = new Date(t.data).getDate();

      if (!agrupado[dia]) {
        agrupado[dia] = {
          dia,
          receita: 0,
          despesa: 0,
        };
      }

      if (t.tipo === "receita") {
        agrupado[dia].receita += t.valor;
      } else {
        agrupado[dia].despesa += t.valor;
      }
    });

    setDados(Object.values(agrupado));
  }, []);

  return (
    <Card sx={{ mt: 4, borderRadius: 4, height: 320 }}>
      <CardContent sx={{ height: "100%" }}>
        <Typography fontWeight="bold" gutterBottom>
          Evolução Mensal
        </Typography>

        {dados.length === 0 ? (
          <Box
            sx={{
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              textAlign: "center",
              color: "text.secondary",
            }}
          >
            <Typography>
              Nenhum dado disponível para este mês
            </Typography>
            <Typography variant="body2" mt={1}>
              Adicione transações para visualizar o gráfico
            </Typography>
          </Box>
        ) : (
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={dados}>
              <XAxis dataKey="dia" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="receita"
                stroke="#2e7d32"
                strokeWidth={2}
                name="Receitas"
              />
              <Line
                type="monotone"
                dataKey="despesa"
                stroke="#d32f2f"
                strokeWidth={2}
                name="Despesas"
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
}
