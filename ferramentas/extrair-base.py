"""Le a aba BASE da planilha "SORTIMENTO MINIMO 2026-2027" e grava base.json (uma linha por SKU/filial/canal).

Uso: python3 ferramentas/extrair-base.py "<planilha.xlsx>" <saida/base.json>
Depois: cd <saida> && python3 <projeto>/ferramentas/build.py <projeto>/assets/sku base-dados.json
"""
import json
import sys
import openpyxl

wb = openpyxl.load_workbook(sys.argv[1], read_only=True, data_only=True)
ws = wb["BASE"]
linhas, cab = [], None
for i, row in enumerate(ws.iter_rows(values_only=True)):
    if i == 0:
        cab = list(row)
        continue
    if row[0] is None:
        if linhas and i > len(linhas) + 50:
            break
        continue
    linhas.append(dict(zip(cab, row)))
json.dump(linhas, open(sys.argv[2], "w"), ensure_ascii=False, default=str)
print(len(linhas), "linhas")
