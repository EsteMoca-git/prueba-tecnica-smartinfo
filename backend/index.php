<?php

require_once __DIR__ . '/config/database.php';

$database = new Database();

$pdo = $database->connect();

echo json_encode([
    'success' => true,
    'message' => 'Conexión con MySQL exitosa.'
]);