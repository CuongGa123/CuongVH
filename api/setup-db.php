<?php
/**
 * Copyright (c) 2026 CÔNG TY TNHH TOLATECH
 * All rights reserved.
 * 
 * Database Setup Script - Run once to create tables
 * Usage: php setup-db.php (CLI) or visit /api/setup-db.php (browser)
 */

// For CLI, detect environment manually
if (php_sapi_name() === 'cli') {
    $_SERVER['SERVER_NAME'] = 'localhost';
}

require_once __DIR__ . '/config.php';

try {
    // Connect without database first to create it
    $dsn = 'mysql:host=' . DB_HOST . ';charset=utf8mb4';
    $pdo = new PDO($dsn, DB_USER, DB_PASS, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION
    ]);

    // Create database if not exists
    $pdo->exec('CREATE DATABASE IF NOT EXISTS `' . DB_NAME . '` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci');
    $pdo->exec('USE `' . DB_NAME . '`');

    // Create login_logs table
    $pdo->exec('
        CREATE TABLE IF NOT EXISTS login_logs (
            id INT AUTO_INCREMENT PRIMARY KEY,
            app_name VARCHAR(50) NOT NULL COMMENT "product-traceability, smart-agriculture, farm-management",
            username VARCHAR(100) NOT NULL,
            user_role VARCHAR(50) DEFAULT NULL,
            ip_address VARCHAR(45) NOT NULL COMMENT "IPv4 or IPv6",
            user_agent TEXT,
            device_type VARCHAR(20) DEFAULT "Desktop" COMMENT "Desktop, Mobile, Tablet",
            browser VARCHAR(50) DEFAULT NULL,
            os VARCHAR(50) DEFAULT NULL,
            login_time DATETIME DEFAULT CURRENT_TIMESTAMP,
            INDEX idx_app (app_name),
            INDEX idx_time (login_time),
            INDEX idx_ip (ip_address),
            INDEX idx_user (username)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    ');

    $msg = [
        'success' => true,
        'message' => 'Database and table created successfully!',
        'database' => DB_NAME,
        'host' => DB_HOST
    ];

    if (php_sapi_name() === 'cli') {
        echo "✅ " . $msg['message'] . "\n";
        echo "   Database: " . $msg['database'] . "\n";
        echo "   Host: " . $msg['host'] . "\n";
    } else {
        echo json_encode($msg, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
    }

} catch (PDOException $e) {
    $err = ['error' => 'Setup failed: ' . $e->getMessage()];
    if (php_sapi_name() === 'cli') {
        echo "❌ " . $err['error'] . "\n";
    } else {
        http_response_code(500);
        echo json_encode($err);
    }
}
