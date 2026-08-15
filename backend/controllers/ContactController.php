<?php

class ContactController
{
    private Contact $contact;

    public function __construct(PDO $db)
    {
        $this->contact = new Contact($db);
    }

    public function index(): void
    {
        echo json_encode([
            'success' => true,
            'data' => $this->contact->getAll()
        ]);
    }

    public function store(): void
    {
        $data = json_decode(file_get_contents('php://input'), true);

        $nombre = trim($data['nombre'] ?? '');
        $email = trim($data['email'] ?? '');
        $telefono = trim($data['telefono'] ?? '');

        if ($nombre === '' || $email === '' || $telefono === '') {
            
            http_response_code(422);

            echo json_encode([
                'success' => false,
                'message' => 'Todos los campos son obligatorios.'
            ]);

            return;
        }

        if (!preg_match('/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{3,100}$/', $nombre)) {
            http_response_code(422);

            echo json_encode([
                'success' => false,
                'message' => 'El nombre solo debe contener letras y espacios.'
            ]);

            return;
        }

        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            http_response_code(422);

            echo json_encode([
                'success' => false,
                'message' => 'El email no tiene un formato válido.'
            ]);

            return;
        }

        if (!preg_match('/^\d{10}$/', $telefono)) {
            http_response_code(422);

            echo json_encode([
                'success' => false,
                'message' => 'El teléfono debe contener exactamente 10 dígitos.'
            ]);

            return;
        }

        $contact = $this->contact->create(
            $nombre,
            $email,
            $telefono
        );

        http_response_code(201);

        echo json_encode([
            'success' => true,
            'data' => $contact
        ]);
    }

    public function destroy(int $id): void
    {
        $deleted = $this->contact->delete($id);

        if (!$deleted) {
            http_response_code(404);

            echo json_encode([
                'success' => false,
                'message' => 'Contacto no encontrado.'
            ]);

            return;
        }

        echo json_encode([
            'success' => true,
            'message' => 'Contacto eliminado correctamente.'
        ]);
    }
}