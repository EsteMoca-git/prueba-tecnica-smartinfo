<?php

require_once __DIR__ . '/Env.php';

class Database
{
    private string $host;
    private string $port;
    private string $database;
    private string $username;
    private string $password;

    public function __construct()
    {
        Env::load(__DIR__ . '/../.env');

        $this->host = Env::get('DB_HOST', 'localhost');
        $this->port = Env::get('DB_PORT', '3306');
        $this->database = Env::get('DB_DATABASE', '');
        $this->username = Env::get('DB_USERNAME', '');
        $this->password = Env::get('DB_PASSWORD', '');
    }

    public function connect(): PDO
    {
        try {
            $dsn = "mysql:host={$this->host};port={$this->port};dbname={$this->database};charset=utf8mb4";

            $pdo = new PDO(
                $dsn,
                $this->username,
                $this->password,
                [
                    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                ]
            );

            return $pdo;

        } catch (PDOException $e) {

            http_response_code(500);

            die(json_encode([
                'success' => false,
                'message' => 'Error de conexión con la base de datos.'
            ]));
        }
    }
}