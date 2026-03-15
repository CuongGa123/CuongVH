<?php
/**
 * Copyright (c) 2026 CÔNG TY TNHH TOLATECH
 * All rights reserved.
 * 
 * Database configuration - auto-detects local vs production
 */

// Detect environment
$is_local = in_array($_SERVER['SERVER_NAME'] ?? 'localhost', ['localhost', '127.0.0.1']) 
            || php_sapi_name() === 'cli';

if ($is_local) {
    // LOCAL (XAMPP / MySQL local)
    define('DB_HOST', 'localhost');
    define('DB_NAME', 'agri_logs');
    define('DB_USER', 'root');
    define('DB_PASS', '');
} else {
    // PRODUCTION (cPanel)
    define('DB_HOST', 'localhost');
    define('DB_NAME', 'cuongli3_agri_logs');
    define('DB_USER', 'cuongli3_agri');
    define('DB_PASS', 'TolaT3ch2026!');
}

// CORS headers for API
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

/**
 * Get PDO connection
 */
function getDB() {
    try {
        $dsn = 'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4';
        $pdo = new PDO($dsn, DB_USER, DB_PASS, [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        ]);
        return $pdo;
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Database connection failed: ' . $e->getMessage()]);
        exit;
    }
}

/**
 * Get real client IP address
 */
function getClientIP() {
    $headers = ['HTTP_CF_CONNECTING_IP', 'HTTP_X_FORWARDED_FOR', 'HTTP_X_REAL_IP', 'REMOTE_ADDR'];
    foreach ($headers as $header) {
        if (!empty($_SERVER[$header])) {
            $ip = $_SERVER[$header];
            // X-Forwarded-For can have multiple IPs, take the first
            if (strpos($ip, ',') !== false) {
                $ip = trim(explode(',', $ip)[0]);
            }
            if (filter_var($ip, FILTER_VALIDATE_IP)) {
                return $ip;
            }
        }
    }
    return '0.0.0.0';
}

/**
 * Parse User-Agent string to extract device info
 */
function parseUserAgent($ua) {
    $result = [
        'device_type' => 'Desktop',
        'browser' => 'Unknown',
        'os' => 'Unknown'
    ];

    if (empty($ua)) return $result;

    // Detect OS
    if (preg_match('/Windows NT 10/i', $ua)) $result['os'] = 'Windows 10/11';
    elseif (preg_match('/Windows NT 6\.3/i', $ua)) $result['os'] = 'Windows 8.1';
    elseif (preg_match('/Windows/i', $ua)) $result['os'] = 'Windows';
    elseif (preg_match('/Mac OS X/i', $ua)) $result['os'] = 'macOS';
    elseif (preg_match('/Android/i', $ua)) $result['os'] = 'Android';
    elseif (preg_match('/iPhone|iPad/i', $ua)) $result['os'] = 'iOS';
    elseif (preg_match('/Linux/i', $ua)) $result['os'] = 'Linux';

    // Detect Browser
    if (preg_match('/Edg\//i', $ua)) $result['browser'] = 'Edge';
    elseif (preg_match('/Chrome\//i', $ua)) $result['browser'] = 'Chrome';
    elseif (preg_match('/Firefox\//i', $ua)) $result['browser'] = 'Firefox';
    elseif (preg_match('/Safari\//i', $ua) && !preg_match('/Chrome/i', $ua)) $result['browser'] = 'Safari';
    elseif (preg_match('/Opera|OPR/i', $ua)) $result['browser'] = 'Opera';

    // Detect Device Type
    if (preg_match('/Mobile|Android.*Mobile|iPhone/i', $ua)) $result['device_type'] = 'Mobile';
    elseif (preg_match('/iPad|Android(?!.*Mobile)|Tablet/i', $ua)) $result['device_type'] = 'Tablet';

    return $result;
}
