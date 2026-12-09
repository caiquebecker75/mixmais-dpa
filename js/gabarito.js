/* ==========================================================================
   ESQUADRAO ACELERA +DPA | gabarito definido pela DPA
   Fonte: apresentacao "Ajustes - jogo app" enviada pelo time da DPA em 08/12/2026
   ("SELECIONAR" de cada alvo, por regional e canal), atualizado com "Ajustes 2 - compilado" em 09/12/2026.
   Quando um alvo esta aqui, a resposta certa e exatamente esta lista de SKUs (EAN).
   Alvos que nao estao aqui seguem a regra da dica: maior margem, maior venda, inovacao.
   ========================================================================== */
(function () {
  const CHAMYTO_CARAMELO = "7891000261460";  // Chamyto 1+1 Morango e Cereal Caramelo 130g
  const NINHO_MACA_BANANA = "7891000103852"; // Ninho Liquido Maca e Banana 170g
  const POLPA_MORANGO_ZERO = "7898755200478";// Nestle Polpa Morango Zero Bandeja 510g
  const PETIT_CHOCOLATE = "7891000110430";   // Chambinho Petit Chocolate 320g
  const MOLICO_170_BAUNILHA = "7891000332269", MOLICO_170_MORANGO = "7891000305812", MOLICO_170_AMEIXA = "7898755200218";
  const MOLICO_850_MORANGO = "7891000305775", MOLICO_850_AMEIXA = "7898755200386";
  const GREGO_TRAD_90 = "78936171", GREGO_FV_CALDA_90 = "7891000409282", GREGO_TRAD_MOR_CALDA_90 = "7891000382349";
  const GREGO_TRAD_360 = "7891000360583", GREGO_MARACUJA_360 = "7891000104613", GREGO_FV_360 = "7891000360620", GREGO_LIGHT_MORANGO_360 = "7891000241615";
  const POTAO_MORANGO = "7898755200119";
  const CHANDELLE_CHOC_360 = "7891000096468", CHANDELLE_DUO_180 = "7891000396452", CHANDELLE_CHOC_180 = "78936195", CHANDELLE_BRANCO_360 = "7891000110096";
  const TETRA_MORANGO = "7891000276303", TETRA_TRADICIONAL = "7891000379547";

  window.GABARITO = {
    "NENO|10+ CKS": {
      "Chamyto 1+1": [CHAMYTO_CARAMELO],
      "Ninho 170 g": [NINHO_MACA_BANANA],
      "Bandeja Zero": [POLPA_MORANGO_ZERO],
      "Petit Suisse Sabores": [PETIT_CHOCOLATE],
      "Molico 170 g": [MOLICO_170_BAUNILHA, MOLICO_170_MORANGO],
      "Grego Unitário": [GREGO_TRAD_90, GREGO_FV_CALDA_90, GREGO_TRAD_MOR_CALDA_90],
      "Chandelle Cremosos": [CHANDELLE_CHOC_360, CHANDELLE_DUO_180, CHANDELLE_CHOC_180],
      "Grego 360 g": [GREGO_LIGHT_MORANGO_360, GREGO_FV_360]
    },
    "NENO|C&C": {
      "Chamyto 1+1": [CHAMYTO_CARAMELO],
      "Petit Suisse Sabores": [PETIT_CHOCOLATE],
      "Chandelle Cremosos": [CHANDELLE_CHOC_360],
      "Ninho 170 g": [NINHO_MACA_BANANA],
      "Grego Potão": [POTAO_MORANGO],
      "Bandeja Zero": [POLPA_MORANGO_ZERO],
      "Molico 170 g": [MOLICO_170_BAUNILHA, MOLICO_170_MORANGO],
      "Grego Unitário": [GREGO_TRAD_90, GREGO_TRAD_MOR_CALDA_90]
    },
    "SSCO|10+ CKS": {
      "Ninho 170 g": [NINHO_MACA_BANANA],
      "Grego Unitário": [GREGO_TRAD_90, GREGO_FV_CALDA_90, GREGO_TRAD_MOR_CALDA_90],
      "Leite Fermentado Tetra": [TETRA_MORANGO, TETRA_TRADICIONAL],
      "Bandeja Zero": [POLPA_MORANGO_ZERO],
      "Grego 360 g": [GREGO_TRAD_360, GREGO_FV_360],
      "Petit Suisse Sabores": [PETIT_CHOCOLATE],
      "Chandelle Cremosos": [CHANDELLE_CHOC_360, CHANDELLE_BRANCO_360, CHANDELLE_DUO_180],
      "Chamyto 1+1": [CHAMYTO_CARAMELO],
      "Molico 170 g": [MOLICO_170_MORANGO, MOLICO_170_AMEIXA]
    },
    "SSCO|C&C": {
      "Chandelle Cremosos": [CHANDELLE_CHOC_360],
      "Petit Suisse Sabores": [PETIT_CHOCOLATE],
      "Bandeja Zero": [POLPA_MORANGO_ZERO],
      "Chamyto 1+1": [CHAMYTO_CARAMELO],
      "Leite Fermentado Tetra": [TETRA_TRADICIONAL],
      "Ninho 170 g": [NINHO_MACA_BANANA],
      "Molico 850 g": [MOLICO_850_MORANGO, MOLICO_850_AMEIXA],
      "Grego Unitário": [GREGO_TRAD_90, GREGO_TRAD_MOR_CALDA_90],
      "Grego Potão": [POTAO_MORANGO],
      "Molico 170 g": [MOLICO_170_MORANGO, MOLICO_170_AMEIXA]
    }
  };
})();
