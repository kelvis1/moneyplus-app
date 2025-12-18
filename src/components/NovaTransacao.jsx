import { useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  MenuItem,
  Collapse,
} from "@mui/material";

export default function NovaTransacao() {
  const [aberto, setAberto] = useState(false);
  const [tipo, setTipo] = useState("despesa");
  const [valor, setValor] = useState("");
  const [categoria, setCategoria] = useState("");
  const [descricao, setDescricao] = useState("");
  const [data, setData] = useState(
    new Date().toISOString().split("T")[0]
  );

  const handleSalvar = () => {
  const novaTransacao = {
    tipo,
    valor: Number(valor),
    categoria,
    descricao,
    data,
  };

  const transacoesSalvas =
    JSON.parse(localStorage.getItem("transacoes")) || [];

  transacoesSalvas.push(novaTransacao);

  localStorage.setItem(
    "transacoes",
    JSON.stringify(transacoesSalvas)
  );

  setAberto(false);
  setValor("");
  setCategoria("");
  setDescricao("");

    console.log("Nova transação:", novaTransacao);

    // depois vamos salvar no localStorage
    setAberto(false);
    setValor("");
    setCategoria("");
    setDescricao("");
  };

  const categoriasDespesa = [
  "Educação",
  "Saúde",
  "Contas",
  "Alimentação",
  "Transporte",
  "Lazer",
  "Moradia",
  "Despesas Pessoais",
  "Outros",
  ];

  const categoriasReceita = [
  "Salário",
  "Freelance",
  "Investimentos",
  "Vendas",
  "Reembolso",
  "Presente",
  "Outros",
  ];

  return (
    <Card sx={{ mt: 1, borderRadius: 4 }}>
      <CardContent>
        {/* Header */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography fontWeight="bold">
            Nova Transação
          </Typography>

          <Button
            variant="contained"
            onClick={() => setAberto(!aberto)}
          >
            + Adicionar
          </Button>
        </Box>

        {/* Conteúdo expansível */}
        <Collapse in={aberto}>
          <Box mt={3}>
            {/* Tipo */}
            <Typography fontWeight="bold" gutterBottom>
              Tipo
            </Typography>

            <ToggleButtonGroup
              value={tipo}
              exclusive
              onChange={(e, value) => { if (!value) return; setTipo(value); setCategoria(""); }} fullWidth sx={{ mb: 2 }}>              
              <ToggleButton value="despesa" color="error">
                Despesa
              </ToggleButton>
              <ToggleButton value="receita" color="success">
                Receita
              </ToggleButton>
            </ToggleButtonGroup>

            {/* Valor */}
            <Typography fontWeight="bold">Valor (R$)</Typography>
            <TextField
              type="number"
              fullWidth
              margin="normal"
              placeholder="0.00"
              value={valor}
              onChange={(e) => setValor(e.target.value)}
              inputProps={{ step: "0.01" }}
            />

            {/* Categoria */}
            <Typography fontWeight="bold">Categoria</Typography>
            <TextField
              select
              fullWidth
              margin="normal"
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
              placeholder="Selecione uma categoria"
            >
              <MenuItem value="">Selecione uma categoria</MenuItem> 

              {(tipo === "despesa"
                ? categoriasDespesa
                : categoriasReceita
              ).map((cat) => (
                <MenuItem key={cat} value={cat}>
                  {cat}
                </MenuItem>
              ))}
            </TextField>

            {/* Descrição */}
            <Typography fontWeight="bold">Descrição</Typography>
            <TextField
              fullWidth
              margin="normal"
              placeholder="Digite uma descrição"
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
            />

            {/* Data */}
            <Typography fontWeight="bold">Data</Typography>
            <TextField
              type="date"
              fullWidth
              margin="normal"
              value={data}
              onChange={(e) => setData(e.target.value)}
            />

            {/* Ações */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "flex-end",
                gap: 2,
                mt: 2,
              }}
            >
              <Button
                variant="outlined"
                onClick={() => setAberto(false)}
              >
                Cancelar
              </Button>

              <Button
                variant="contained"
                onClick={handleSalvar}
              >
                Salvar
              </Button>
            </Box>
          </Box>
        </Collapse>
      </CardContent>
    </Card>
  );
}
