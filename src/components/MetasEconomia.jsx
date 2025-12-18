import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Button,
  LinearProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  IconButton,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";

export default function MetasEconomia() {
  const [metas, setMetas] = useState([]);

  const [openNovaMeta, setOpenNovaMeta] = useState(false);
  const [openContribuir, setOpenContribuir] = useState(false);

  const [nome, setNome] = useState("");
  const [valorAlvo, setValorAlvo] = useState("");
  const [dataLimite, setDataLimite] = useState("");

  const [metaSelecionada, setMetaSelecionada] = useState(null);
  const [valorContribuicao, setValorContribuicao] = useState("");

  /* =======================
     CARREGAR METAS
  ======================= */
  useEffect(() => {
    const dados =
      JSON.parse(localStorage.getItem("metas")) || [];
    setMetas(dados);
  }, []);

  const salvarMetas = (novasMetas) => {
    setMetas(novasMetas);
    localStorage.setItem(
      "metas",
      JSON.stringify(novasMetas)
    );
  };

  /* =======================
     ADICIONAR META
  ======================= */
  const adicionarMeta = () => {
    if (!nome || !valorAlvo || !dataLimite) return;

    const novaMeta = {
      id: Date.now(),
      nome,
      valorAlvo: Number(valorAlvo),
      valorAtual: 0,
      dataLimite,
    };

    salvarMetas([...metas, novaMeta]);

    setNome("");
    setValorAlvo("");
    setDataLimite("");
    setOpenNovaMeta(false);
  };

  /* =======================
     CONTRIBUIR
  ======================= */
  const abrirContribuir = (meta) => {
    setMetaSelecionada(meta);
    setValorContribuicao("");
    setOpenContribuir(true);
  };

  const confirmarContribuicao = () => {
    const valor = Number(valorContribuicao);
    if (!valor || valor <= 0) return;

    const novasMetas = metas.map((meta) => {
      if (meta.id === metaSelecionada.id) {
        const novoValor = Math.min(
          meta.valorAtual + valor,
          meta.valorAlvo
        );
        return { ...meta, valorAtual: novoValor };
      }
      return meta;
    });

    salvarMetas(novasMetas);
    setOpenContribuir(false);
  };

  /* =======================
     EXCLUIR META
  ======================= */
  const excluirMeta = (id) => {
    const novasMetas = metas.filter(
      (meta) => meta.id !== id
    );
    salvarMetas(novasMetas);
  };

  /* =======================
     DIAS RESTANTES
  ======================= */
  const diasRestantes = (data) => {
    const hoje = new Date();
    const limite = new Date(data);
    const diff = limite - hoje;
    return Math.max(
      Math.ceil(diff / (1000 * 60 * 60 * 24)),
      0
    );
  };

  return (
    <>
      {/* CARD PRINCIPAL */}
      <Card sx={{ mt: 1, borderRadius: 4 }}>
        <CardContent>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography fontWeight="bold">
              Metas de Economia
            </Typography>

            <IconButton
              onClick={() => setOpenNovaMeta(true)}
            >
              <AddIcon />
            </IconButton>
          </Box>

          {/* ESTADO VAZIO */}
          {metas.length === 0 ? (
            <Box
              sx={{
                textAlign: "center",
                color: "text.secondary",
                mt: 4,
              }}
            >
              <Typography>
                Nenhuma meta criada
              </Typography>
              <Typography variant="body2" mt={1}>
                Crie metas para economizar
              </Typography>
            </Box>
          ) : (
            metas.map((meta) => {
              const progresso =
                (meta.valorAtual / meta.valorAlvo) * 100;

              return (
                <Box key={meta.id} sx={{ mt: 3 }}>
                  {/* TÍTULO + EXCLUIR */}
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Typography fontWeight="bold">
                      {meta.nome}
                    </Typography>

                    <IconButton
                      size="small"
                      onClick={() =>
                        excluirMeta(meta.id)
                      }
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Box>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    mt={0.5}
                  >
                    R$ {meta.valorAtual.toFixed(2)} / R${" "}
                    {meta.valorAlvo.toFixed(2)}
                  </Typography>

                  <LinearProgress
                    variant="determinate"
                    value={progresso}
                    sx={{
                      height: 10,
                      borderRadius: 5,
                      my: 1,
                    }}
                  />

                  <Typography variant="body2">
                    {progresso.toFixed(0)}% completo
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                  >
                    {diasRestantes(meta.dataLimite)} dias
                    restantes
                  </Typography>

                  <Button
                    size="small"
                    sx={{ mt: 1 }}
                    variant="outlined"
                    disabled={progresso >= 100}
                    onClick={() =>
                      abrirContribuir(meta)
                    }
                  >
                    Contribuir
                  </Button>
                </Box>
              );
            })
          )}
        </CardContent>
      </Card>

      {/* MODAL NOVA META */}
      <Dialog
        open={openNovaMeta}
        onClose={() => setOpenNovaMeta(false)}
      >
        <DialogTitle>
          Metas de Economia
        </DialogTitle>

        <DialogContent>
          <TextField
            label="Nome da Meta"
            placeholder="Ex: Viagem de férias"
            fullWidth
            margin="normal"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />

          <TextField
            label="Valor Alvo (R$)"
            type="number"
            fullWidth
            margin="normal"
            placeholder="0.00"
            value={valorAlvo}
            onChange={(e) =>
              setValorAlvo(e.target.value)
            }
          />

          <TextField
            label="Data Limite"
            type="date"
            fullWidth
            margin="normal"
            InputLabelProps={{ shrink: true }}
            value={dataLimite}
            onChange={(e) =>
              setDataLimite(e.target.value)
            }
          />
        </DialogContent>

        <DialogActions>
          <Button
            onClick={() => setOpenNovaMeta(false)}
          >
            Cancelar
          </Button>
          <Button
            variant="contained"
            onClick={adicionarMeta}
          >
            Adicionar
          </Button>
        </DialogActions>
      </Dialog>

      {/* MODAL CONTRIBUIR */}
      <Dialog
        open={openContribuir}
        onClose={() => setOpenContribuir(false)}
      >
        <DialogTitle>
          Contribuir para a meta
        </DialogTitle>

        <DialogContent>
          <TextField
            label="Valor (R$)"
            type="number"
            fullWidth
            margin="normal"
            placeholder="0.00"
            value={valorContribuicao}
            onChange={(e) =>
              setValorContribuicao(
                e.target.value
              )
            }
          />
        </DialogContent>

        <DialogActions>
          <Button
            onClick={() => setOpenContribuir(false)}
          >
            Cancelar
          </Button>
          <Button
            variant="contained"
            onClick={confirmarContribuicao}
          >
            Confirmar
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
