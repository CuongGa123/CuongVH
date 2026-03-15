<?php
/**
 * Copyright (c) 2026 CÔNG TY TNHH TOLATECH
 * All rights reserved.
 * 
 * Login Log API - Records login events
 * POST /api/login-log.php
 * 
 * Body (JSON):
 * {
 *   "app_name": "product-traceability",
 *   "username": "admin@example.com",
 *   "user_role": "admin",
 *   "user_agent": "Mozilla/5.0..." (optional, auto-detected if not sent)
 * }
 */

require_once __DIR__ . '/config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed. Use POST.']);
    exit;
}

// Parse JSON body
$input = json_decode(file_get_contents('php://input'), true);

if (!$input || empty($input['app_name']) || empty($input['username'])) {
    http_response_code(400);
    echo json_encode(['error' => 'Missing required fields: app_name, username']);
    exit;
}

$app_name = $input['app_name'];
$username = $input['username'];
$user_role = $input['user_role'] ?? null;
$user_agent = $input['user_agent'] ?? ($_SERVER['HTTP_USER_AGENT'] ?? '');
$ip_address = getClientIP();

// Parse device info from User-Agent
$device_info = parseUserAgent($user_agent);

try {
    $db = getDB();
    
    $stmt = $db->prepare('
        INSERT INTO login_logs (app_name, username, user_role, ip_address, user_agent, device_type, browser, os)
        VALUES (:app_name, :username, :user_role, :ip_address, :user_agent, :device_type, :browser, :os)
    ');
    
    $stmt->execute([
        ':app_name' => $app_name,
        ':username' => $username,
        ':user_role' => $user_role,
        ':ip_address' => $ip_address,
        ':user_agent' => $user_agent,
        ':device_type' => $device_info['device_type'],
        ':browser' => $device_info['browser'],
        ':os' => $device_info['os'],
    ]);
    
    $log_id = $db->lastInsertId();
    
    echo json_encode([
        'success' => true,
        'log_id' => (int)$log_id,
        'ip' => $ip_address,
        'device' => $device_info['device_type'],
        'browser' => $device_info['browser'],
        'os' => $device_info['os'],
        'time' => date('Y-m-d H:i:s'),
    ], JSON_UNESCAPED_UNICODE);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to log: ' . $e->getMessage()]);
}
