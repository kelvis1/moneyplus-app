import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  ToggleButton,
  ToggleButtonGroup,
  IconButton,
  Divider,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

export default function HistoricoTransacoes() {
  const [transacoes, setTransacoes] = useState([]);
  const [filtro, setFiltro] = useState("todas");

  useEffect(() => {
    const dados =
      JSON.parse(localStorage.getItem("transacoes")) || [];
    setTransacoes(dados);
  }, []);

  const removerTransacao = (index) => {
    const novasTransacoes = [...transacoes];
    novasTransacoes.splice(index, 1);

    setTransacoes(novasTransacoes);
    localStorage.setItem(
      "transacoes",
      JSON.stringify(novasTransacoes)
    );
  };

  const transacoesFiltradas = transacoes.filter((t) => {
    if (filtro === "todas") return true;
    return t.tipo === filtro;
  });

  return (
    <Card sx={{ mt: 4, borderRadius: 4 }}>
      <CardContent>
        <Typography fontWeight="bold" gutterBottom>
          Histórico de Transações
        </Typography>

        {/* Filtros */}
        <ToggleButtonGroup
          value={filtro}
          exclusive
          onChange={(e, v) => v && setFiltro(v)}
          sx={{ mb: 2 }}
        >
          <ToggleButton value="todas">Todas</ToggleButton>
          <ToggleButton value="receita">Receitas</ToggleButton>
          <ToggleButton value="despesa">Despesas</ToggleButton>
        </ToggleButtonGroup>

        {/* Estado vazio */}
        {transacoesFiltradas.length === 0 ? (
          <Box
            sx={{
              textAlign: "center",
              color: "text.secondary",
              mt: 4,
            }}
          >
            <Typography>
              Nenhuma transação encontrada
            </Typography>
            <Typography variant="body2" mt={1}>
              Adicione uma nova transação para começar
            </Typography>
          </Box>
        ) : (
          transacoesFiltradas.map((t, index) => (
            <Box key={index}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  py: 1,
                }}
              >
                <Box>
                  <Typography fontWeight="bold">
                    {t.categoria}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                  >
                    {t.tipo === "receita"
                      ? "Receita"
                      : "Despesa"}{" "}
                    • {t.descricao || "Sem descrição"}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  <Typography
                    fontWeight="bold"
                    color={
                      t.tipo === "receita"
                        ? "success.main"
                        : "error.main"
                    }
                  >
                    R$ {t.valor.toFixed(2)}
                  </Typography>

                  <IconButton
                    onClick={() => removerTransacao(index)}
                  >
                    <DeleteIcon />
                  </IconButton>
                </Box>
              </Box>
              <Divider />
            </Box>
          ))
        )}
      </CardContent>
    </Card>
  );
}
