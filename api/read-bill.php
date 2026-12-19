<?php
/**
 * Bijli Bill Bachao — reads one electricity bill photo with Google Gemini and returns structured JSON.
 * The image is sent to Gemini once and is never written to disk. Names and reference numbers are not requested.
 */
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function out(int $code, array $body): void { http_response_code($code); echo json_encode($body, JSON_UNESCAPED_UNICODE); exit; }

if ($_SERVER['REQUEST_METHOD'] !== 'POST') out(405, ['error' => 'method']);

$cfgFile = __DIR__ . '/config.php';
$cfg = is_file($cfgFile) ? (require $cfgFile) : [];
$key = $cfg['gemini_api_key'] ?? getenv('GEMINI_API_KEY') ?: '';
if (!$key || stripos($key, 'PASTE') !== false) out(503, ['error' => 'not_configured']);

/* --- simple per-IP rate limit: 12 bills per 10 minutes --- */
$ip = $_SERVER['HTTP_CF_CONNECTING_IP'] ?? $_SERVER['REMOTE_ADDR'] ?? 'x';
$rlFile = sys_get_temp_dir() . '/bbb_rl_' . hash('sha256', $ip . 'bbb');
$now = time(); $hits = [];
if (is_file($rlFile)) { $hits = array_filter(array_map('intval', explode(',', (string)@file_get_contents($rlFile))), fn($t) => $t > $now - 600); }
if (count($hits) >= ($cfg['rate_limit'] ?? 12)) out(429, ['error' => 'rate_limited']);
$hits[] = $now; @file_put_contents($rlFile, implode(',', $hits), LOCK_EX);

/* --- input --- */
$raw = file_get_contents('php://input', false, null, 0, 9_000_000);
$in = json_decode((string)$raw, true);
$img = is_array($in) ? ($in['image'] ?? '') : '';
if (!is_string($img) || !preg_match('#^data:(image/(?:jpeg|png|webp)|application/pdf);base64,#', $img, $m)) out(400, ['error' => 'unreadable']);
$mime = $m[1]; $b64 = substr($img, strlen($m[0]));
if (strlen($b64) > 8_000_000) out(413, ['error' => 'too_large']);
if (base64_decode($b64, true) === false) out(400, ['error' => 'unreadable']);

/* --- prompt + schema --- */
$prompt = <<<TXT
You are reading a photo, screenshot or PDF of a Pakistani household electricity bill (LESCO, K-Electric, IESCO, MEPCO, FESCO, GEPCO, PESCO, HESCO, SEPCO, QESCO, TESCO, HAZECO or similar; Urdu and English text may both appear).
Return ONLY the fields in the schema. Do not return the consumer's name, address, CNIC or reference number.
Rules:
- is_bill: false if this is not an electricity bill.
- disco: the company short name, e.g. "LESCO", "K-Electric".
- bill_month: the billing month as YYYY-MM (e.g. "NOV 26" -> "2026-11").
- reading_date and prev_reading_date: YYYY-MM-DD if printed (look for "Reading Date", "Present Reading Date", "Previous Reading Date"). Use null if absent.
- prev_reading and pres_reading: the meter readings (numbers only) for the main (off-peak / total) register. mf: multiplying factor, usually 1.
- units: units consumed and billed this month (kWh). If peak/off-peak are split, give the total.
- amount: the amount payable within due date, in rupees, number only.
- history: the bill's 12- or 13-month usage history (a table such as "Bill History" / "Month / Units / Bill / Payment", or a bar chart such as K-Electric's "13 Month Usage History" with the units printed on each bar). One item per month with month as YYYY-MM and units as a number. Infer the year from the bill month: months after the bill month belong to the previous year.
- estimated: true only if the bill clearly says the reading is estimated, average, "detection" or "not read".
- confidence: 0 to 1, how sure you are about units.
Never guess numbers you cannot see; use null.
TXT;

$schema = [
  'type' => 'OBJECT',
  'properties' => [
    'is_bill' => ['type' => 'BOOLEAN'],
    'disco' => ['type' => 'STRING', 'nullable' => true],
    'bill_month' => ['type' => 'STRING', 'nullable' => true],
    'reading_date' => ['type' => 'STRING', 'nullable' => true],
    'prev_reading_date' => ['type' => 'STRING', 'nullable' => true],
    'prev_reading' => ['type' => 'NUMBER', 'nullable' => true],
    'pres_reading' => ['type' => 'NUMBER', 'nullable' => true],
    'mf' => ['type' => 'NUMBER', 'nullable' => true],
    'units' => ['type' => 'NUMBER', 'nullable' => true],
    'amount' => ['type' => 'NUMBER', 'nullable' => true],
    'estimated' => ['type' => 'BOOLEAN', 'nullable' => true],
    'confidence' => ['type' => 'NUMBER', 'nullable' => true],
    'history' => ['type' => 'ARRAY', 'items' => ['type' => 'OBJECT', 'properties' => [
      'month' => ['type' => 'STRING'], 'units' => ['type' => 'NUMBER', 'nullable' => true]
    ], 'required' => ['month']]],
  ],
  'required' => ['is_bill'],
];

$body = [
  'contents' => [[ 'role' => 'user', 'parts' => [
    ['text' => $prompt],
    ['inline_data' => ['mime_type' => $mime, 'data' => $b64]],
  ]]],
  'generationConfig' => [
    'temperature' => 0,
    'responseMimeType' => 'application/json',
    'responseSchema' => $schema,
  ],
];
unset($b64, $img, $raw, $in);

$models = array_values(array_unique(array_filter(['gemini-3-flash-preview', $cfg['model'] ?? null, 'gemini-3.5-flash-lite', 'gemini-flash-latest'])));
$lastErr = 'server';
$t0 = microtime(true);
foreach ($models as $model) {
  $remaining = 50 - (int)(microtime(true) - $t0);
  if ($remaining < 8) break;  // stay under the server's 60-second gateway limit
  $ch = curl_init('https://generativelanguage.googleapis.com/v1beta/models/' . rawurlencode($model) . ':generateContent');
  curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_HTTPHEADER => ['Content-Type: application/json', 'x-goog-api-key: ' . $key],
    CURLOPT_POSTFIELDS => json_encode($body),
    CURLOPT_TIMEOUT => $remaining,
    CURLOPT_CONNECTTIMEOUT => 10,
  ]);
  $resp = curl_exec($ch);
  $code = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
  curl_close($ch);
  if ($resp === false) { $lastErr = 'server'; continue; }
  if ($code === 404 || $code === 400) { $lastErr = 'server'; continue; }   // model name not available: try the next one
  if ($code === 429) { $lastErr = 'rate_limited'; continue; }
  if ($code >= 300) { $lastErr = 'server'; continue; }
  $j = json_decode($resp, true);
  $text = '';
  foreach (($j['candidates'][0]['content']['parts'] ?? []) as $part) { if (isset($part['text']) && empty($part['thought'])) $text .= $part['text']; }
  $text = trim(preg_replace('/^' . chr(96) . '{3}(?:json)?|' . chr(96) . '{3}$/m', '', $text));
  $bill = json_decode($text, true);
  if (!is_array($bill)) { $lastErr = 'unreadable'; continue; }
  if (($bill['is_bill'] ?? true) === false) out(200, ['error' => 'not_a_bill']);
  if (!isset($bill['units']) || !is_numeric($bill['units'])) out(200, ['error' => 'unreadable']);
  // reading date not printed: assume around the 25th of the bill month, never in the future
  if (empty($bill['reading_date']) && preg_match('/^([0-9]{4})-([0-9]{2})/', (string)($bill['bill_month'] ?? ''), $mm)) {
    $guess = $mm[1] . '-' . $mm[2] . '-25';
    if (strtotime($guess) > time()) $guess = date('Y-m-d', time() - 3 * 86400);
    $bill['reading_date'] = $guess;
  }
  // never pass through anything outside the schema
  $allowed = array_flip(array_keys($schema['properties']));
  $bill = array_intersect_key($bill, $allowed);
  out(200, ['bill' => $bill, 'model' => $model]);
}
out($lastErr === 'rate_limited' ? 429 : 502, ['error' => $lastErr]);
