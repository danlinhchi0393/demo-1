import { createServer } from 'node:http';

const form = '<!doctype html><html lang="vi"><meta charset="UTF-8"><title>Đăng nhập demo</title><main><h1>Đăng nhập tài khoản test</h1><form action="/session" method="post"><p><label>Username <input name="username" type="text" required></label></p><p><label>Password <input name="password" type="password" required></label></p><button type="submit">Đăng nhập</button></form></main></html>';

createServer(async (req, res) => {
  if (req.method === 'GET' && req.url === '/test-login') {
    return res.writeHead(200, {'Content-Type':'text/html; charset=utf-8'}).end(form);
  }
  if (req.method === 'POST' && req.url === '/session') {
    let body = '';
    for await (const chunk of req) {
      body += chunk;
      if (body.length > 4096) return res.writeHead(413).end();
    }
    const input = new URLSearchParams(body);
    if (input.get('username') !== 'chidemo-student' || input.get('password') !== 'chidemo-demo-only') {
      return res.writeHead(401, {'Content-Type':'text/html; charset=utf-8'}).end('<p>Thông tin đăng nhập demo không đúng.</p>'+form);
    }
    return res.writeHead(303, {Location:'/library','Set-Cookie':'chidemo_session=ok; Path=/; HttpOnly; SameSite=Lax'}).end();
  }
  if (req.method === 'GET' && req.url === '/library') {
    if (!(req.headers.cookie || '').split('; ').includes('chidemo_session=ok')) {
      return res.writeHead(303, {Location:'/test-login'}).end();
    }
    return res.writeHead(200, {'Content-Type':'text/html; charset=utf-8'}).end('<!doctype html><meta charset="utf-8"><h1>Thư viện demo</h1>');
  }
  return res.writeHead(404).end();
}).listen(4327, '127.0.0.1', () => console.log('http://127.0.0.1:4327/test-login'));
