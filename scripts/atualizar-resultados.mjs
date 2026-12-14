// Baixa os resultados que faltam e grava resultados/{loteria}/{concurso}.json.
// Roda no GitHub Actions; o site lê esses arquivos, então funciona mesmo com a Caixa fora do ar.
import { mkdir, writeFile, access } from 'node:fs/promises';

const LOTERIAS = ['megasena', 'lotofacil', 'quina'];
const VOLTAR = Number(process.env.VOLTAR ?? 30); // concursos anteriores a garantir

async function buscar(loteria, concurso = '') {
  const fontes = [
    [`https://servicebus2.caixa.gov.br/portaldeloterias/api/${loteria}/${concurso}`,
      j => ({ concurso: j.numero, data: j.dataApuracao, dezenas: j.listaDezenas })],
    [`https://loteriascaixa-api.herokuapp.com/api/${loteria}/${concurso || 'latest'}`,
      j => ({ concurso: j.concurso, data: j.data, dezenas: j.dezenas })],
  ];
  for (const [url, pick] of fontes) {
    try {
      const r = await fetch(url, { headers: { accept: 'application/json' }, signal: AbortSignal.timeout(15000) });
      if (!r.ok) continue;
      const d = pick(await r.json());
      if (d.concurso && Array.isArray(d.dezenas) && d.dezenas.length) {
        return { loteria, concurso: Number(d.concurso), data: d.data, dezenas: d.dezenas.map(Number) };
      }
    } catch { /* tenta a próxima fonte */ }
  }
  return null;
}

const existe = p => access(p).then(() => true, () => false);

for (const loteria of LOTERIAS) {
  const ultimo = await buscar(loteria);
  if (!ultimo) { console.log(`${loteria}: nenhuma fonte respondeu`); continue; }
  await mkdir(`resultados/${loteria}`, { recursive: true });
  await writeFile(`resultados/${loteria}/ultimo.json`, JSON.stringify(ultimo) + '\n');
  for (let c = ultimo.concurso; c > Math.max(0, ultimo.concurso - VOLTAR); c--) {
    const arq = `resultados/${loteria}/${c}.json`;
    if (await existe(arq)) continue;
    const res = c === ultimo.concurso ? ultimo : await buscar(loteria, c);
    if (res) { await writeFile(arq, JSON.stringify(res) + '\n'); console.log(`${loteria} ${c}: salvo`); }
  }
}
