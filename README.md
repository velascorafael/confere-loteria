# Confere loteria

Página estática para conferir bilhetes de Mega-Sena, Lotofácil e Quina.

- **Resultado:** a página lê `resultados/{loteria}/{concurso}.json`. O workflow *Atualizar resultados* baixa os concursos que faltam (API não oficial do portal da Caixa, com uma API comunitária de reserva) e faz commit desses arquivos. Assim a conferência funciona mesmo quando o site oficial cai na hora do sorteio. Se o arquivo não existir, a pessoa pode digitar as dezenas e elas ficam salvas no aparelho.
- **Bilhete:** uma foto do bilhete inteiro. A página lê o texto impresso por OCR (Tesseract.js) no próprio aparelho, em quatro leituras com tamanhos e contrastes diferentes, e fica com cada dezena que aparece na maioria delas. A loteria e o concurso também saem do texto ("CONC 3100"). O QR do recibo não é usado: ele não traz as dezenas. O volante permite corrigir ou marcar à mão.

## Publicar

Settings → Pages → *Deploy from a branch* → `main` / raiz. Depois rode uma vez *Actions → Atualizar resultados → Run workflow* com `voltar` maior (ex.: 200) para preencher o histórico.
