import http from 'node:http';
import { readFile } from 'node:fs/promises';
const files = { '/': ['index.html', 'text/html'], '/index.html': ['index.html', 'text/html'], '/app.js': ['app.js', 'text/javascript'], '/styles.css': ['styles.css', 'text/css'], '/theme.css': ['theme.css', 'text/css'] };
const testMode = process.argv.includes('--test-mode');
const port = Number(process.env.PORT || (testMode ? 8771 : 8770));
files['/experimento-garagem'] = ['outputs/experimento-garagem.html', 'text/html'];
files['/campaign.js'] = ['campaign.js', 'text/javascript'];
files['/campus.js'] = ['campus.js', 'text/javascript'];
files['/novas-missoes.js'] = ['novas-missoes.js', 'text/javascript'];
files['/galpao-missions.js'] = ['galpao-missions.js', 'text/javascript'];
files['/game.js'] = ['game.js', 'text/javascript'];
files['/office.js'] = ['office.js', 'text/javascript'];
files['/gameplay.css'] = ['gameplay.css', 'text/css'];
for (const scene of ['exterior','nivel-1','nivel-2','nivel-3','nivel-4','nivel-5']) {
  files['/garage/'+scene+'.png']=['garage/'+scene+'.png','image/png'];
  files['/sala/'+scene+'.png']=['sala/'+scene+'.png','image/png'];
  files['/galpao/'+scene+'.png']=['galpao/'+scene+'.png','image/png'];
  files['/ipe/'+scene+'.png']=['ipe/'+scene+'.png','image/png'];
  files['/orbita/'+scene+'.png']=['orbita/'+scene+'.png','image/png'];
}
http.createServer(async (req, res) => {
  const pathname = new URL(req.url, 'http://localhost').pathname;
  if (pathname === '/config.js') {
    res.writeHead(200, { 'Content-Type': 'text/javascript; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(`window.TRILHA_TEST_MODE = ${testMode};`);
    return;
  }
  const file = files[pathname];
  if (!file) { res.writeHead(404); res.end('Não encontrado'); return; }
  try {
    const body = await readFile(new URL(file[0], import.meta.url));
    res.writeHead(200, { 'Content-Type': `${file[1]}; charset=utf-8`, 'Cache-Control': 'no-store' });
    res.end(body);
  } catch { res.writeHead(500); res.end('Erro ao carregar arquivo'); }
}).listen(port, '127.0.0.1', () => console.log(`Trilha (${testMode ? 'teste' : 'normal'}) disponível em http://127.0.0.1:${port}/`));
