<?php

class Contact
{
    private PDO $db;

    public function __construct(PDO $db)
    {
        $this->db = $db;
    }

    public function getAll(): array
    {
        $sql = "SELECT id, nombre, email, telefono, created_at
                FROM contactos
                ORDER BY id DESC";

        $statement = $this->db->query($sql);

        return $statement->fetchAll();
    }

    public function getById(int $id): ?array
    {
        $sql = "SELECT id, nombre, email, telefono, created_at
                FROM contactos
                WHERE id = :id";

        $statement = $this->db->prepare($sql);

        $statement->execute([
            'id' => $id
        ]);

        $contact = $statement->fetch();

        return $contact ?: null;
    }

    public function create(
        string $nombre,
        string $email,
        string $telefono
    ): array {
        $sql = "INSERT INTO contactos (nombre, email, telefono)
                VALUES (:nombre, :email, :telefono)";

        $statement = $this->db->prepare($sql);

        $statement->execute([
            'nombre' => $nombre,
            'email' => $email,
            'telefono' => $telefono
        ]);

        $id = (int) $this->db->lastInsertId();

        return $this->getById($id);
    }



    public function delete(int $id): bool
    {
        $sql = "DELETE FROM contactos
                WHERE id = :id";

        $statement = $this->db->prepare($sql);

        $statement->execute([
            'id' => $id
        ]);

        return $statement->rowCount() > 0;
    }
}