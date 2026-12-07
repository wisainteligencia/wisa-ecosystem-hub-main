<?php
// WiSa — recebe o formulário "Diagnóstico gratuito" e dispara o e-mail para a equipe.
// PHP com cURL e Gmail API (OAuth gmail.send). Credenciais fora da pasta pública.

declare(strict_types=1);

const WISA_TO   = 'william.silva@hubwisa.com.br';
const MAX_PER_HOUR = 6;                        // limite por IP
const MIN_SECONDS  = 3;                        // tempo mínimo entre abrir a página e enviar

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function reply(int $status, array $body): void {
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    reply(405, ['ok' => false, 'error' => 'method_not_allowed']);
}

$raw = file_get_contents('php://input') ?: '';
$data = json_decode($raw, true);
if (!is_array($data)) {
    $data = $_POST;
}

$clean = static function ($value, int $max): string {
    $value = is_string($value) ? $value : '';
    $value = str_replace(["\r", "\n", "\0"], ' ', $value);       // impede injeção de cabeçalho
    $value = trim(preg_replace('/\s+/u', ' ', $value) ?? '');
    return mb_substr($value, 0, $max);
};

// Antispam: campo-isca preenchido ou envio rápido demais = robô. Responde "ok" sem enviar.
$honeypot = $clean($data['website'] ?? '', 200);
$elapsed  = time() - (int) (($data['t'] ?? 0) / 1000);
if ($honeypot !== '' || ($elapsed >= 0 && $elapsed < MIN_SECONDS && ($data['t'] ?? 0) > 0)) {
    reply(200, ['ok' => true]);
}

// Limite por IP
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$bucket = sys_get_temp_dir() . '/wisa_rl_' . md5($ip) . '.json';
$hits = [];
if (is_file($bucket)) {
    $hits = array_values(array_filter((array) json_decode((string) file_get_contents($bucket), true), fn($t) => is_int($t) && $t > time() - 3600));
}
if (count($hits) >= MAX_PER_HOUR) {
    reply(429, ['ok' => false, 'error' => 'rate_limited']);
}

$nome     = $clean($data['nome'] ?? '', 120);
$empresa  = $clean($data['empresa'] ?? '', 160);
$whatsapp = $clean($data['whatsapp'] ?? '', 40);
$email    = $clean($data['email'] ?? '', 160);
$desafio  = trim((string) ($data['desafio'] ?? ''));
$desafio  = mb_substr(str_replace("\0", '', $desafio), 0, 3000);

$errors = [];
if (mb_strlen($nome) < 2) $errors[] = 'nome';
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'email';
if (strlen(preg_replace('/\D+/', '', $whatsapp) ?? '') < 10) $errors[] = 'whatsapp';
if (mb_strlen($desafio) < 5) $errors[] = 'desafio';
if ($errors) {
    reply(422, ['ok' => false, 'error' => 'invalid', 'fields' => $errors]);
}

$quando = (new DateTimeImmutable('now', new DateTimeZone('America/Sao_Paulo')))->format('d/m/Y H:i');
$origem = $clean($_SERVER['HTTP_REFERER'] ?? '', 200);

$assunto = 'Novo Diagnóstico WiSa — ' . $nome . ($empresa !== '' ? ' (' . $empresa . ')' : '');
$corpo = implode("\n", [
    'Novo pedido de Diagnóstico pelo site hubwisa.com.br',
    '',
    'Nome: ' . $nome,
    'Empresa: ' . ($empresa !== '' ? $empresa : '—'),
    'WhatsApp: ' . $whatsapp,
    'E-mail: ' . $email,
    '',
    'O que está travando hoje:',
    $desafio,
    '',
    '---',
    'Recebido em ' . $quando . ' (Brasília)',
    'Página: ' . ($origem !== '' ? $origem : '—'),
    'Responda este e-mail para falar direto com o lead.',
]);

function sendWorkspaceMail(string $subject, string $body, string $replyTo): bool {
    // Deploy: <home>/httpdocs/hubwisa.com.br/dist/api. O segredo fica no home.
    $configPath = dirname(__DIR__, 4) . '/.wisa-formulario/gmail.json';
    $config = is_readable($configPath) ? json_decode((string) @file_get_contents($configPath), true) : null;
    if (!is_array($config) || !function_exists('curl_init')) {
        error_log('[wisa-diagnostico] Gmail config or cURL unavailable');
        return false;
    }
    foreach (['client_id', 'client_secret', 'refresh_token'] as $key) {
        if (!is_string($config[$key] ?? null) || trim($config[$key]) === '') {
            error_log('[wisa-diagnostico] Gmail config incomplete');
            return false;
        }
    }
    $token = workspacePost('https://oauth2.googleapis.com/token', http_build_query([
        'grant_type' => 'refresh_token',
        'client_id' => $config['client_id'],
        'client_secret' => $config['client_secret'],
        'refresh_token' => $config['refresh_token'],
    ], '', '&', PHP_QUERY_RFC3986), ['Content-Type: application/x-www-form-urlencoded'], 'token');
    $accessToken = $token['access_token'] ?? null;
    if (!is_string($accessToken) || !preg_match('/^[A-Za-z0-9._~+\/=\-]+$/D', $accessToken)) return false;

    $headers = [
        'Date: ' . date(DATE_RFC2822),
        'From: Site WiSa <' . WISA_TO . '>',
        'To: <' . WISA_TO . '>',
        'Reply-To: <' . $replyTo . '>',
        'Subject: ' . mb_encode_mimeheader($subject, 'UTF-8', 'B', "\r\n", 9),
        'Message-ID: <' . bin2hex(random_bytes(16)) . '@hubwisa.com.br>',
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: base64',
    ];
    $message = implode("\r\n", $headers) . "\r\n\r\n" . chunk_split(base64_encode($body), 76, "\r\n");
    $result = workspacePost('https://gmail.googleapis.com/gmail/v1/users/me/messages/send',
        json_encode(['raw' => rtrim(strtr(base64_encode($message), '+/', '-_'), '=')], JSON_THROW_ON_ERROR),
        ['Content-Type: application/json', 'Authorization: Bearer ' . $accessToken], 'send');
    return is_string($result['id'] ?? null);
}

function workspacePost(string $url, string $body, array $headers, string $stage): array {
    $request = curl_init($url);
    if (!$request) return [];
    curl_setopt_array($request, [
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => $body,
        CURLOPT_HTTPHEADER => $headers,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT => 6,
        CURLOPT_TIMEOUT => 12,
        CURLOPT_SSL_VERIFYPEER => true,
        CURLOPT_SSL_VERIFYHOST => 2,
    ]);
    $result = curl_exec($request);
    $code = (int) curl_getinfo($request, CURLINFO_RESPONSE_CODE);
    if ($result === false || $code < 200 || $code >= 300) {
        error_log(sprintf('[wisa-diagnostico] Gmail %s falhou (curl=%d, http=%d)', $stage, curl_errno($request), $code));
        curl_close($request);
        return [];
    }
    curl_close($request);
    $decoded = json_decode($result, true);
    return is_array($decoded) ? $decoded : [];
}

if (!sendWorkspaceMail($assunto, $corpo, $email)) {
    reply(502, ['ok' => false, 'error' => 'mail_failed']);
}

$hits[] = time();
@file_put_contents($bucket, json_encode($hits), LOCK_EX);
reply(200, ['ok' => true]);
