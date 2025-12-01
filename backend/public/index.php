<?php
/**
 * eBank Backend API Entry Point
 */

// Enable CORS
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Content-Type: application/json');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Load environment variables
if (file_exists(__DIR__ . '/../.env')) {
    $lines = file(__DIR__ . '/../.env', FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    foreach ($lines as $line) {
        if (strpos(trim($line), '#') === 0) {
            continue;
        }
        list($name, $value) = explode('=', $line, 2);
        $_ENV[trim($name)] = trim($value);
    }
}

// Simple router
$requestUri = $_SERVER['REQUEST_URI'];
$requestMethod = $_SERVER['REQUEST_METHOD'];

// Remove query string
$path = parse_url($requestUri, PHP_URL_PATH);
$path = str_replace('/index.php', '', $path);
$path = trim($path, '/');

// Route handling
try {
    // Health check
    if ($path === '' || $path === 'api/health' || $path === 'health') {
        echo json_encode([
            'status' => 'ok',
            'message' => 'eBank Backend API is running',
            'timestamp' => date('Y-m-d H:i:s')
        ]);
        exit();
    }

    // Remove 'api/' prefix if present
    $routePath = $path;
    if (strpos($routePath, 'api/') === 0) {
        $routePath = substr($routePath, 4);
    }
    
    // Route to specific API endpoints
    $routeFile = __DIR__ . '/../routes/' . $routePath . '.php';
    
    if (file_exists($routeFile)) {
        require_once $routeFile;
    } else {
        http_response_code(404);
        echo json_encode([
            'error' => 'Not Found',
            'message' => 'The requested endpoint does not exist',
            'path' => $path
        ]);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'error' => 'Internal Server Error',
        'message' => $e->getMessage()
    ]);
}

