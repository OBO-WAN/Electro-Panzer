<?php
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); echo json_encode(['success' => false, 'message' => 'Método no permitido.']); exit; }
$input = json_decode(file_get_contents('php://input'), true);
if (!is_array($input)) { $input = $_POST; }
function value(array $input, string $key): string { return trim((string)($input[$key] ?? '')); }
function clean(string $value): string { return trim(strip_tags($value)); }
$nombre = clean(value($input, 'nombre')); $correo = filter_var(value($input, 'correo'), FILTER_SANITIZE_EMAIL); $telefono = clean(value($input, 'telefono')); $mensaje = clean(value($input, 'mensaje')); $privacidad = filter_var($input['privacidad'] ?? false, FILTER_VALIDATE_BOOLEAN); $honeypot = value($input, 'sitioWeb');
$phoneValid = $telefono === '' || preg_match('/^\+?[0-9\s()\-]{8,20}$/', $telefono) === 1;
if ($honeypot !== '' || $nombre === '' || !filter_var($correo, FILTER_VALIDATE_EMAIL) || !$phoneValid || $mensaje === '' || !$privacidad) { http_response_code(422); echo json_encode(['success' => false, 'message' => 'Revisa los campos enviados.']); exit; }
// Configure the receiving address only on the web host (for example, an environment variable).
$recipient = getenv('ELECTRO_PANZER_CONTACT_EMAIL');
if (!$recipient || !filter_var($recipient, FILTER_VALIDATE_EMAIL)) { http_response_code(500); echo json_encode(['success' => false, 'message' => 'El formulario no está configurado.']); exit; }
$subject = 'Nueva solicitud desde Electro Panzer';
$body = "Nombre: {$nombre}\nCorreo: {$correo}\nTeléfono: {$telefono}\n\nMensaje:\n{$mensaje}";
$headers = ['From: formulario@' . ($_SERVER['HTTP_HOST'] ?? 'localhost'), 'Reply-To: ' . $correo, 'Content-Type: text/plain; charset=UTF-8'];
if (!mail($recipient, $subject, $body, implode("\r\n", $headers))) { http_response_code(500); echo json_encode(['success' => false, 'message' => 'No fue posible enviar la solicitud.']); exit; }
echo json_encode(['success' => true, 'message' => 'Solicitud enviada correctamente.']);
