import { Box } from "@mui/material";
import CardResumo from "../components/CardResumo";
import EvolucaoMensal from "../components/EvolucaoMensal";
import GastosPorCategoria from "../components/GastosPorCategoria";
import Header from "../components/Header";
import HistoricoTransacoes from "../components/HistoricoTransacoes";
import LimiteMensal from "../components/LimiteMensal";
import MetasEconomia from "../components/MetasEconomia";
import NovaTransacao from "../components/NovaTransacao";

export default function Principal() {

  return (
    <>
      <Header />
      <CardResumo />
      <Box sx={{ px: 3, pb: 4, }}>

        <LimiteMensal />
        <GastosPorCategoria />

        <Box
          sx={{
            mt: 4,
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "2fr 1fr",
            },
            gap: 3,
            alignItems: "start",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 3,
            }}
          >
            <NovaTransacao />
            <EvolucaoMensal />
            <HistoricoTransacoes />
          </Box>

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 3,
            }}
          >
            <MetasEconomia />
          </Box>
        </Box>
      </Box>
    </>
  );
}
