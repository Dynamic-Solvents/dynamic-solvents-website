// Usage: TARGET=http://127.0.0.1:4174 PORT=4180 node tests/support/compressing-proxy.mjs
// then BASE_URL=http://127.0.0.1:4180 npm run perf. The local server sends text assets
// uncompressed; production (Cloudflare) compresses them, so measure through this.
// Compressing reverse proxy: mimics Cloudflare's automatic brotli for text assets.
import http from 'node:http'; import zlib from 'node:zlib';
const target = process.env.TARGET ?? 'http://127.0.0.1:4174', port = Number(process.env.PORT ?? 4180);
http.createServer((req, res) => {
  const up = http.request(target + req.url, { method: req.method, headers: { ...req.headers, host: new URL(target).host, 'accept-encoding': 'identity' } }, r => {
    const type = r.headers['content-type'] ?? '';
    const text = /text|javascript|json|css|svg|xml/.test(type) && !r.headers['content-encoding'];
    const headers = { ...r.headers };
    if (text && /br/.test(req.headers['accept-encoding'] ?? '')) {
      delete headers['content-length']; headers['content-encoding'] = 'br';
      res.writeHead(r.statusCode, headers); r.pipe(zlib.createBrotliCompress({ params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 } })).pipe(res);
    } else { res.writeHead(r.statusCode, headers); r.pipe(res); }
  });
  up.on('error', () => { res.statusCode = 502; res.end(); }); req.pipe(up);
}).listen(port);
