<?php
/**
 * Copyright (c) 2026 CÔNG TY TNHH TOLATECH
 * All rights reserved.
 * 
 * Get Login Logs API - View login history
 * GET /api/get-logs.php?limit=50&app=product-traceability
 */

require_once __DIR__ . '/config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed. Use GET.']);
    exit;
}

$limit = min((int)($_GET['limit'] ?? 50), 200);
$app_filter = $_GET['app'] ?? null;
$ip_filter = $_GET['ip'] ?? null;

try {
    $db = getDB();
    
    $where = [];
    $params = [];
    
    if ($app_filter) {
        $where[] = 'app_name = :app_name';
        $params[':app_name'] = $app_filter;
    }
    
    if ($ip_filter) {
        $where[] = 'ip_address = :ip_address';
        $params[':ip_address'] = $ip_filter;
    }
    
    $whereClause = count($where) > 0 ? 'WHERE ' . implode(' AND ', $where) : '';
    
    $stmt = $db->prepare("
        SELECT id, app_name, username, user_role, ip_address, device_type, browser, os, login_time
        FROM login_logs
        {$whereClause}
        ORDER BY login_time DESC
        LIMIT {$limit}
    ");
    
    $stmt->execute($params);
    $logs = $stmt->fetchAll();
    
    // Get stats
    $statsStmt = $db->query("
        SELECT 
            COUNT(*) as total_logins,
            COUNT(DISTINCT ip_address) as unique_ips,
            COUNT(DISTINCT username) as unique_users
        FROM login_logs
    ");
    $stats = $statsStmt->fetch();
    
    echo json_encode([
        'success' => true,
        'stats' => $stats,
        'count' => count($logs),
        'logs' => $logs,
    ], JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Query failed: ' . $e->getMessage()]);
}
