// PCD – Decap CMS için GitHub OAuth Worker.
//
// Bu dosya iki şeyi yapar:
//  1) `/oauth` ve `/oauth/callback` rotalarında Decap CMS'in "github" backend'i
//     için GitHub OAuth akışını yürütür (CSRF korumalı `state`, ve Decap'in
//     popup <-> opener arasında beklediği postMessage el sıkışması).
//  2) Bunların dışındaki her istek değişmeden statik sitenin kendisine
//     (env.ASSETS) düşer — mevcut deploy bozulmaz.
//
// Gerekli Worker secret'ları (wrangler secret put ile ayarlanır, repoya
// asla commit edilmez):
//   - GITHUB_CLIENT_ID
//   - GITHUB_CLIENT_SECRET

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> }
  GITHUB_CLIENT_ID: string
  GITHUB_CLIENT_SECRET: string
}

const PROVIDER = 'github'
const STATE_COOKIE = 'decap_oauth_state'
const STATE_MAX_AGE = 600 // saniye — state token'ı yalnızca 10 dakika geçerli
const GITHUB_AUTHORIZE_URL = 'https://github.com/login/oauth/authorize'
const GITHUB_TOKEN_URL = 'https://github.com/login/oauth/access_token'

function randomState(): string {
  const bytes = new Uint8Array(32)
  crypto.getRandomValues(bytes)
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
}

function getCookie(request: Request, name: string): string | null {
  const header = request.headers.get('Cookie')
  if (!header) return null
  for (const part of header.split(';')) {
    const eq = part.indexOf('=')
    if (eq === -1) continue
    const key = part.slice(0, eq).trim()
    if (key === name) return decodeURIComponent(part.slice(eq + 1).trim())
  }
  return null
}

function stateCookieHeader(value: string, maxAge: number): string {
  // HttpOnly + Secure + SameSite=Lax: Strict olsaydı GitHub'dan dönen üst
  // seviye (top-level) yönlendirmede cookie taşınmazdı; Lax bunu korur ve
  // yine de üçüncü taraf sitelerden gönderilmez.
  return `${STATE_COOKIE}=${encodeURIComponent(value)}; Path=/oauth; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=Lax`
}

// JSON'u <script> içine güvenle gömmek için: içerik "</script>" benzeri bir
// dizi barındırsa bile HTML'i kıramaz (XSS'e karşı savunma).
function embedJson(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
}

// Decap CMS'in (decap-cms-lib-auth / NetlifyAuthenticator) popup <-> opener
// arasında beklediği postMessage el sıkışması, sırasıyla:
//   1. Popup açılır açılmaz opener'a `authorizing:github` mesajı gönderir.
//   2. Opener bunu aynen popup'a geri yollar (el sıkışma onayı).
//   3. Popup bu onayı aldıktan SONRA `authorization:github:success:<json>`
//      (veya hata durumunda `:error:<json>`) mesajını opener'a gönderir.
// Bu sıra atlanırsa (örn. token direkt gönderilirse) Decap mesajı yok sayar.
function handshakeHtml(status: 'success' | 'error', payload: Record<string, unknown>): string {
  const finalMessage = `authorization:${PROVIDER}:${status}:${JSON.stringify(payload)}`
  return `<!doctype html>
<html lang="tr">
  <head>
    <meta charset="utf-8" />
    <title>GitHub yetkilendirmesi</title>
  </head>
  <body>
    <p id="msg">GitHub yetkilendirmesi tamamlanıyor, bu pencere birazdan kapanacak...</p>
    <script>
      (function () {
        if (!window.opener) {
          document.getElementById('msg').textContent = 'Bu sayfa bir açılır pencerede (popup) açılmalıydı. Bu sekmeyi kapatıp içerik panelinden "GitHub ile giriş yap" butonuna tekrar tıklayın.'
          return
        }
        function receiveMessage(e) {
          if (e.data !== 'authorizing:${PROVIDER}') return
          window.removeEventListener('message', receiveMessage, false)
          window.opener.postMessage(${embedJson(finalMessage)}, e.origin)
        }
        window.addEventListener('message', receiveMessage, false)
        window.opener.postMessage('authorizing:${PROVIDER}', '*')
      })()
    </script>
  </body>
</html>`
}

function htmlResponse(
  body: string,
  opts: { status?: number; headers?: Record<string, string> } = {},
): Response {
  return new Response(body, {
    status: opts.status ?? 200,
    headers: { 'content-type': 'text/html; charset=utf-8', ...(opts.headers ?? {}) },
  })
}

async function handleOAuthStart(url: URL, env: Env): Promise<Response> {
  if (!env.GITHUB_CLIENT_ID) {
    return new Response('GITHUB_CLIENT_ID tanımlı değil (worker secret eksik).', { status: 500 })
  }

  const state = randomState()
  const redirectUri = `${url.origin}/oauth/callback`

  const authorizeUrl = new URL(GITHUB_AUTHORIZE_URL)
  authorizeUrl.searchParams.set('client_id', env.GITHUB_CLIENT_ID)
  authorizeUrl.searchParams.set('redirect_uri', redirectUri)
  authorizeUrl.searchParams.set('scope', 'repo')
  authorizeUrl.searchParams.set('state', state)

  return new Response(null, {
    status: 302,
    headers: {
      Location: authorizeUrl.toString(),
      'Set-Cookie': stateCookieHeader(state, STATE_MAX_AGE),
    },
  })
}

async function handleOAuthCallback(request: Request, url: URL, env: Env): Promise<Response> {
  // Ne olursa olsun state cookie'sini tek kullanımlık yapıp temizliyoruz.
  const clearCookie = stateCookieHeader('', 0)

  const githubError = url.searchParams.get('error')
  if (githubError) {
    const description = url.searchParams.get('error_description') || githubError
    return htmlResponse(handshakeHtml('error', { message: description }), {
      status: 400,
      headers: { 'Set-Cookie': clearCookie },
    })
  }

  const state = url.searchParams.get('state')
  const cookieState = getCookie(request, STATE_COOKIE)
  if (!state || !cookieState || state !== cookieState) {
    return htmlResponse(handshakeHtml('error', { message: 'Geçersiz state (CSRF kontrolü başarısız).' }), {
      status: 400,
      headers: { 'Set-Cookie': clearCookie },
    })
  }

  const code = url.searchParams.get('code')
  if (!code) {
    return htmlResponse(handshakeHtml('error', { message: 'GitHub kod (code) döndürmedi.' }), {
      status: 400,
      headers: { 'Set-Cookie': clearCookie },
    })
  }

  if (!env.GITHUB_CLIENT_ID || !env.GITHUB_CLIENT_SECRET) {
    return htmlResponse(
      handshakeHtml('error', {
        message: 'Worker secret eksik (GITHUB_CLIENT_ID / GITHUB_CLIENT_SECRET).',
      }),
      { status: 500, headers: { 'Set-Cookie': clearCookie } },
    )
  }

  const redirectUri = `${url.origin}/oauth/callback`

  const tokenResponse = await fetch(GITHUB_TOKEN_URL, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'User-Agent': 'pcd-decap-oauth-worker',
    },
    body: JSON.stringify({
      client_id: env.GITHUB_CLIENT_ID,
      client_secret: env.GITHUB_CLIENT_SECRET,
      code,
      redirect_uri: redirectUri,
    }),
  })

  const tokenData = (await tokenResponse.json()) as {
    access_token?: string
    error?: string
    error_description?: string
  }

  if (!tokenResponse.ok || tokenData.error || !tokenData.access_token) {
    const message = tokenData.error_description || tokenData.error || 'Token değişimi başarısız oldu.'
    return htmlResponse(handshakeHtml('error', { message }), {
      status: 400,
      headers: { 'Set-Cookie': clearCookie },
    })
  }

  return htmlResponse(
    handshakeHtml('success', { token: tokenData.access_token, provider: PROVIDER }),
    { status: 200, headers: { 'Set-Cookie': clearCookie } },
  )
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)

    if (url.pathname === '/oauth') {
      return handleOAuthStart(url, env)
    }
    if (url.pathname === '/oauth/callback') {
      return handleOAuthCallback(request, url, env)
    }

    // Diğer her şey (site, /admin, /uploads, ...) değişmeden statik varlık
    // sunumuna düşer.
    return env.ASSETS.fetch(request)
  },
}
