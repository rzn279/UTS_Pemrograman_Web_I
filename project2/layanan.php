<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

require 'koneksi.php';

$method = $_SERVER['REQUEST_METHOD'];
$id     = isset($_GET['id']) ? (int)$_GET['id'] : 0;
$body   = json_decode(file_get_contents('php://input'), true) ?? [];

function kirim($data, $kode = 200) {
    http_response_code($kode);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}
function rapikan($row) {                     
    $row['poin'] = json_decode($row['poin'], true) ?? [];
    return $row;
}
function ambil($pdo, $id) {                    
    $s = $pdo->prepare('SELECT * FROM layanan WHERE id = ?');
    $s->execute([$id]);
    $row = $s->fetch();
    return $row ? rapikan($row) : null;
}
function lengkap($b) {                        
    return !empty($b['judul']) && !empty($b['ringkas']) && !empty($b['isi']);
}

try {
    switch ($method) {

        case 'OPTIONS':
            http_response_code(204);
            exit;

        case 'GET':                            // READ
            if ($id) {
                $data = ambil($pdo, $id);
                if (!$data) kirim(['pesan' => 'Layanan tidak ditemukan'], 404);
                kirim($data);
            }
            $semua = $pdo->query('SELECT * FROM layanan ORDER BY id')->fetchAll();
            kirim(array_map('rapikan', $semua));

        case 'POST':                           // CREATE
            if (!lengkap($body)) kirim(['pesan' => 'judul, ringkas, dan isi wajib diisi'], 400);
            $s = $pdo->prepare('INSERT INTO layanan (judul, ringkas, isi, poin) VALUES (?, ?, ?, ?)');
            $s->execute([$body['judul'], $body['ringkas'], $body['isi'],
                         json_encode($body['poin'] ?? [], JSON_UNESCAPED_UNICODE)]);
            kirim(ambil($pdo, $pdo->lastInsertId()), 201);

        case 'PUT':                            // UPDATE
            if (!$id) kirim(['pesan' => 'Sertakan ?id= pada URL'], 400);
            $lama = ambil($pdo, $id);
            if (!$lama) kirim(['pesan' => 'Layanan tidak ditemukan'], 404);
            if (!lengkap($body)) kirim(['pesan' => 'judul, ringkas, dan isi wajib diisi'], 400);
            $s = $pdo->prepare('UPDATE layanan SET judul = ?, ringkas = ?, isi = ?, poin = ? WHERE id = ?');
            $s->execute([$body['judul'], $body['ringkas'], $body['isi'],
                         json_encode($body['poin'] ?? $lama['poin'], JSON_UNESCAPED_UNICODE), $id]);
            kirim(ambil($pdo, $id));

        case 'DELETE':                         // DELETE
            if (!$id) kirim(['pesan' => 'Sertakan ?id= pada URL'], 400);
            $data = ambil($pdo, $id);
            if (!$data) kirim(['pesan' => 'Layanan tidak ditemukan'], 404);
            $pdo->prepare('DELETE FROM layanan WHERE id = ?')->execute([$id]);
            kirim(['pesan' => 'Layanan berhasil dihapus', 'data' => $data]);

        default:
            kirim(['pesan' => 'Method tidak didukung'], 405);
    }
} catch (PDOException $e) {
    kirim(['pesan' => 'Kesalahan database', 'detail' => $e->getMessage()], 500);
}
