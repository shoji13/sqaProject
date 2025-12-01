<?php
/**
 * Accounts API Endpoint
 */

// Include database connection
require_once __DIR__ . '/../src/db.php';

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    // TODO: Implement actual database query
    // Mock response for now
    echo json_encode([
        'success' => true,
        'accounts' => [
            [
                'id' => 1,
                'accountNumber' => '1234567890',
                'type' => 'Savings',
                'balance' => 10000.00,
                'currency' => 'USD'
            ],
            [
                'id' => 2,
                'accountNumber' => '0987654321',
                'type' => 'Checking',
                'balance' => 5000.00,
                'currency' => 'USD'
            ]
        ]
    ]);
} elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    
    // TODO: Implement account creation logic
    echo json_encode([
        'success' => true,
        'message' => 'Account created successfully',
        'account' => $input
    ]);
} else {
    http_response_code(405);
    echo json_encode([
        'error' => 'Method Not Allowed'
    ]);
}

