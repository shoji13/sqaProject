<?php
/**
 * Login API Endpoint
 */

// Include database connection
require_once __DIR__ . '/../src/db.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Get JSON input
    $input = json_decode(file_get_contents('php://input'), true);
    
    $emailOrUsername = $input['email'] ?? '';
    $password = $input['password'] ?? '';
    
    // Validate input
    if (empty($emailOrUsername) || empty($password)) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => 'Email/Username and password are required'
        ]);
        exit();
    }
    
    // Prepare SQL query - check both email and username
    $stmt = $conn->prepare("SELECT AccountID, AccountName, AccountEmail, AccountUsername, AccountPassword, AccountRole FROM accounts WHERE AccountEmail = ? OR AccountUsername = ?");
    
    if (!$stmt) {
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'message' => 'Database error: ' . $conn->error
        ]);
        exit();
    }
    
    $stmt->bind_param("ss", $emailOrUsername, $emailOrUsername);
    $stmt->execute();
    $result = $stmt->get_result();
    
    if ($result->num_rows === 0) {
        // User not found
        http_response_code(401);
        echo json_encode([
            'success' => false,
            'message' => 'Invalid email/username or password'
        ]);
        $stmt->close();
        exit();
    }
    
    // User found, verify password
    $user = $result->fetch_assoc();
    
    // Check password (assuming plain text for now - you may want to use password_verify if using hashed passwords)
    if ($user['AccountPassword'] === $password) {
        // Login successful
        echo json_encode([
            'success' => true,
            'message' => 'Login successful',
            'token' => 'auth_token_' . $user['AccountID'] . '_' . time(), // Simple token generation
            'user' => [
                'id' => (int)$user['AccountID'],
                'name' => $user['AccountName'],
                'email' => $user['AccountEmail'],
                'username' => $user['AccountUsername'],
                'role' => $user['AccountRole']
            ]
        ]);
    } else {
        // Invalid password
        http_response_code(401);
        echo json_encode([
            'success' => false,
            'message' => 'Invalid email/username or password'
        ]);
    }
    
    $stmt->close();
} else {
    http_response_code(405);
    echo json_encode([
        'error' => 'Method Not Allowed',
        'message' => 'Only POST method is allowed'
    ]);
}

