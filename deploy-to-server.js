/**
 * Deploy script - Upload build files to cPanel server
 * Usage: node deploy-to-server.js
 */
const https = require('https');
const fs = require('fs');
const path = require('path');
const querystring = require('querystring');

// === CAU HINH SERVER ===
const CPANEL_HOST = 'host80.vietnix.vn';
const CPANEL_PORT = 2083;
const USERNAME = 'cuongli3';
const PASSWORD = 'pb3NiGtXgS6NeHL8OgPZ';
const DOMAIN_DIR = '/home/cuongli3/nongnghiep.tolacompany.name.vn';
// ========================

const auth = Buffer.from(`${USERNAME}:${PASSWORD}`).toString('base64');
const BASE = path.resolve(__dirname);

function uploadFile(dirPath, localFilePath) {
  return new Promise((resolve, reject) => {
    const filename = path.basename(localFilePath);
    const fileContent = fs.readFileSync(localFilePath);
    const boundary = '----FormBoundary' + Math.random().toString(36).substr(2);

    const bodyParts = [];
    // dir field
    bodyParts.push(`--${boundary}\r\nContent-Disposition: form-data; name="dir"\r\n\r\n${dirPath}\r\n`);
    // file field
    bodyParts.push(`--${boundary}\r\nContent-Disposition: form-data; name="file-1"; filename="${filename}"\r\nContent-Type: application/octet-stream\r\n\r\n`);

    const bodyStart = Buffer.from(bodyParts.join(''));
    const bodyEnd = Buffer.from(`\r\n--${boundary}--\r\n`);
    const body = Buffer.concat([bodyStart, fileContent, bodyEnd]);

    const options = {
      hostname: CPANEL_HOST, port: CPANEL_PORT,
      path: '/execute/Fileman/upload_files',
      method: 'POST',
      headers: {
        'Authorization': `Basic ${auth}`,
        'Content-Type': `multipart/form-data; boundary=${boundary}`,
        'Content-Length': body.length
      },
      rejectUnauthorized: false
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        const ok = res.statusCode === 200;
        console.log(`    ${ok ? 'OK' : 'LOI'} upload ${filename} (${(fileContent.length/1024).toFixed(0)}KB)`);
        resolve(data);
      });
    });
    req.on('error', err => { console.error(`    LOI: ${err.message}`); reject(err); });
    req.write(body);
    req.end();
  });
}

function saveFileContent(dirPath, filename, content) {
  return new Promise((resolve, reject) => {
    const postData = querystring.stringify({ dir: dirPath, file: filename, content, charset: 'utf-8' });
    const options = {
      hostname: CPANEL_HOST, port: CPANEL_PORT,
      path: '/execute/Fileman/save_file_content',
      method: 'POST',
      headers: {
        'Authorization': `Basic ${auth}`,
        'Content-Type': 'application/x-www-form-urlencoded',
        'Content-Length': Buffer.byteLength(postData)
      },
      rejectUnauthorized: false
    };
    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        console.log(`    OK ghi ${filename}`);
        resolve(data);
      });
    });
    req.on('error', err => { console.error(`    LOI: ${err.message}`); reject(err); });
    req.write(postData);
    req.end();
  });
}

async function deployApp(appName) {
  const distDir = path.join(BASE, appName, 'dist');
  const assetsDir = path.join(distDir, 'assets');
  const serverDir = `${DOMAIN_DIR}/${appName}`;

  console.log(`\n  [${appName}]`);

  // Upload assets (JS & CSS)
  if (fs.existsSync(assetsDir)) {
    const files = fs.readdirSync(assetsDir);
    for (const file of files) {
      await uploadFile(`${serverDir}/assets`, path.join(assetsDir, file));
    }
  }

  // Update index.html via save_file_content (to ensure overwrite)
  const indexContent = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
  await saveFileContent(serverDir, 'index.html', indexContent);
}

async function main() {
  console.log('  Dang deploy len server...');
  console.log(`  Server: ${CPANEL_HOST}`);
  console.log(`  Domain: nongnghiep.tolacompany.name.vn`);

  // Deploy portal index.html
  console.log('\n  [portal]');
  const portalIndex = fs.readFileSync(path.join(BASE, 'portal', 'index.html'), 'utf-8');
  await saveFileContent(DOMAIN_DIR, 'index.html', portalIndex);

  // Deploy .htaccess
  const htaccess = fs.readFileSync(path.join(BASE, 'deploy', '.htaccess'), 'utf-8');
  await saveFileContent(DOMAIN_DIR, '.htaccess', htaccess);

  // Deploy 3 apps
  await deployApp('product-traceability');
  await deployApp('smart-agriculture');
  await deployApp('farm-management');

  console.log('\n  Deploy hoan tat!');
}

main().catch(console.error);
