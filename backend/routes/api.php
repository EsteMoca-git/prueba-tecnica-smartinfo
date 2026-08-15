<?php

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: http://localhost:5173');
header('Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../models/Contact.php';
require_once __DIR__ . '/../controllers/ContactController.php';

$db = new Database();
$pdo = $db->connect();

$controller = new ContactController($pdo);

$method = $_SERVER['REQUEST_METHOD'];
$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

// GET /api/contactos
if ($method === 'GET' && $uri === '/api/contactos') {
    $controller->index();
    exit;
}

// POST /api/contactos
if ($method === 'POST' && $uri === '/api/contactos') {
    $controller->store();
    exit;
}

// DELETE /api/contactos/{id}
if ($method === 'DELETE' && preg_match('#^/api/contactos/(\d+)$#', $uri, $matches)) {
    $id = (int) $matches[1];

    $controller->destroy($id);
    exit;
}

// Ruta no encontrada
http_response_code(404);

echo json_encode([
    'success' => false,
    'message' => 'Ruta no encontrada.'
]);