<?php
// Kontaktformular-Endpunkt fuer weborbit.at (ersetzt formsubmit.co)
// Versand per SMTP ueber das Postfach office@weborbit.at (DKIM-signiert),
// Rueckfall auf mail(), solange in kontakt-config.php kein Passwort steht.
header('Content-Type: application/json; charset=utf-8');
header('X-Robots-Tag: noindex');

const TO   = 'office@weborbit.at';
const FROM = 'office@weborbit.at';

function out(int $code, array $body): void {
    http_response_code($code);
    echo json_encode($body, JSON_UNESCAPED_UNICODE);
    exit;
}

function smtp_send(array $cfg, string $to, string $rawMessage): bool {
    $host = $cfg['host'] ?? 'smtp.hostinger.com';
    $port = (int)($cfg['port'] ?? 465);
    $fp = @stream_socket_client("ssl://$host:$port", $errno, $errstr, 15);
    if (!$fp) {
        error_log("kontakt.php SMTP connect: $errstr ($errno)");
        return false;
    }
    stream_set_timeout($fp, 15);

    $read = static function () use ($fp): string {
        $resp = '';
        while (($line = fgets($fp, 515)) !== false) {
            $resp .= $line;
            if (isset($line[3]) && $line[3] === ' ') break;
        }
        return $resp;
    };
    $cmd = static function (?string $c, string $expect) use ($fp, $read): bool {
        if ($c !== null) fwrite($fp, $c . "\r\n");
        $resp = $read();
        if (strpos($resp, $expect) !== 0) {
            error_log('kontakt.php SMTP ' . ($c !== null && stripos($c, 'AUTH') === false ? $c : '(auth)') . ' -> ' . trim($resp));
            return false;
        }
        return true;
    };

    // Punkt am Zeilenanfang verdoppeln (SMTP dot-stuffing)
    $data = preg_replace('/^\./m', '..', str_replace(["\r\n", "\r"], "\n", $rawMessage));
    $data = str_replace("\n", "\r\n", $data);

    $ok = $cmd(null, '220')
        && $cmd('EHLO weborbit.at', '250')
        && $cmd('AUTH LOGIN', '334')
        && $cmd(base64_encode($cfg['user']), '334')
        && $cmd(base64_encode($cfg['pass']), '235')
        && $cmd('MAIL FROM:<' . FROM . '>', '250')
        && $cmd('RCPT TO:<' . $to . '>', '250')
        && $cmd('DATA', '354')
        && $cmd($data . "\r\n.", '250');
    @fwrite($fp, "QUIT\r\n");
    fclose($fp);
    return $ok;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    out(405, ['success' => false, 'message' => 'Method not allowed']);
}

$raw  = file_get_contents('php://input');
$data = json_decode($raw ?: '', true);
if (!is_array($data)) {
    $data = $_POST;
}

$clean = static function ($v, int $max): string {
    $v = is_string($v) ? trim($v) : '';
    return mb_substr($v, 0, $max);
};
$oneLine = static fn(string $v): string => str_replace(["\r", "\n"], ' ', $v);

// Honeypot: echte Besucher fuellen dieses Feld nie aus
if (!empty($data['_gotcha'])) {
    out(200, ['success' => true]);
}

$name    = $oneLine($clean($data['name'] ?? '', 120));
$email   = $oneLine($clean($data['email'] ?? '', 200));
$company = $oneLine($clean($data['company'] ?? '', 200));
$type    = $oneLine($clean($data['type'] ?? '', 100));
$message = $clean($data['message'] ?? '', 5000);

if ($name === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    out(422, ['success' => false, 'message' => 'Invalid input']);
}

$subject = '=?UTF-8?B?' . base64_encode('Neue Anfrage über weborbit.at von ' . $name) . '?=';
$body = "Neue Anfrage über das Kontaktformular auf weborbit.at\n\n"
      . "Name:     $name\n"
      . "E-Mail:   $email\n"
      . "Firma:    " . ($company !== '' ? $company : '-') . "\n"
      . "Bedarf:   " . ($type !== '' ? $type : '-') . "\n\n"
      . "Nachricht:\n$message\n\n"
      . "--\nGesendet am " . date('d.m.Y H:i') . " von IP " . ($_SERVER['REMOTE_ADDR'] ?? '?') . "\n";

$replyName = '=?UTF-8?B?' . base64_encode($name) . '?=';
$headers = [
    'From: Weborbit Kontaktformular <' . FROM . '>',
    'Reply-To: ' . $replyName . ' <' . $email . '>',
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
];

$cfgFile = __DIR__ . '/kontakt-config.php';
$cfg = is_file($cfgFile) ? (include $cfgFile) : [];

if (!empty($cfg['pass'])) {
    $cfg['user'] = $cfg['user'] ?? FROM;
    $raw = implode("\r\n", array_merge([
        'Date: ' . date('r'),
        'Message-ID: <' . bin2hex(random_bytes(12)) . '@weborbit.at>',
        'To: ' . TO,
        'Subject: ' . $subject,
    ], $headers)) . "\r\n\r\n" . $body;
    $ok = smtp_send($cfg, TO, $raw);
} else {
    $ok = mail(TO, $subject, $body, implode("\r\n", $headers), '-f' . FROM);
}

if (!$ok) {
    out(500, ['success' => false, 'message' => 'Mail could not be sent']);
}
out(200, ['success' => true]);