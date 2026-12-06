<?php
// WiSa — recebe o formulário "Diagnóstico gratuito" e dispara o e-mail para a equipe.
// Hospedagem Apache com PHP (mail() ou sendmail configurado). Não guarda segredos neste arquivo.

declare(strict_types=1);

const WISA_TO   = 'contato@hubwisa.com.br';   // quem recebe o lead
const WISA_FROM = 'contato@hubwisa.com.br';   // remetente: use um e-mail do próprio domínio (SPF/DKIM)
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

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'From: ' . mb_encode_mimeheader('Site WiSa', 'UTF-8') . ' <' . WISA_FROM . '>',
    'Reply-To: ' . mb_encode_mimeheader($nome, 'UTF-8') . ' <' . $email . '>',
    'X-Mailer: WiSa-Site',
];

$sent = false;
if (getenv('WISA_DRY_RUN') === '1') {
    $sent = true;                                           // só para testes locais
} else {
    $sent = @mail(WISA_TO, mb_encode_mimeheader($assunto, 'UTF-8'), $corpo, implode("\r\n", $headers), '-f' . WISA_FROM);
}

if (!$sent) {
    error_log('[wisa-diagnostico] falha ao enviar e-mail do lead ' . $email);
    reply(502, ['ok' => false, 'error' => 'mail_failed']);
}

$hits[] = time();
@file_put_contents($bucket, json_encode($hits), LOCK_EX);
reply(200, ['ok' => true]);
