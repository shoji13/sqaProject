<?php

/**
 * Database Connection File
 * ASCEND Bank - MySQL Database Connection
 */

// Include configuration
require_once __DIR__ . '/config.php';

// Create connection
$conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);

// Check connection
if ($conn->connect_error) {
    if (DEBUG_MODE) {
        die("Connection failed: " . $conn->connect_error);
    } else {
        die("Database connection failed. Please try again later.");
    }
}

// Set charset to utf8mb4 for proper character encoding
$conn->set_charset("utf8mb4");

// Function to close connection (optional, PHP closes automatically at script end)
function closeConnection($connection) {
    $connection->close();
}

?>

