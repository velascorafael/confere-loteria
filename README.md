# Confere loteria

Página estática para conferir bilhetes de Mega-Sena, Lotofácil e Quina.

- **Resultado:** a página lê `resultados/{loteria}/{concurso}.json`. O workflow *Atualizar resultados* baixa os concursos que faltam (API não oficial do portal da Caixa, com uma API comunitária de reserva) e faz commit desses arquivos. Assim a conferência funciona mesmo quando o site oficial cai na hora do sorteio. Se o arquivo não existir, a pessoa pode digitar as dezenas e elas ficam salvas no aparelho.
- **Bilhete:** uma foto do bilhete inteiro. O QR do recibo **não traz as dezenas**; ele traz `ci` (concurso), `cf` (concurso final da teimosinha), `pro` (código da loteria) e `nsb` (código do bilhete). A página usa o QR para preencher loteria e concurso e lê as dezenas impressas por OCR (Tesseract.js) no próprio aparelho. O volante permite corrigir ou marcar à mão.

## Publicar

Settings → Pages → *Deploy from a branch* → `main` / raiz. Depois rode uma vez *Actions → Atualizar resultados → Run workflow* com `voltar` maior (ex.: 200) para preencher o histórico.
