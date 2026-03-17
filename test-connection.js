const http = require('http');

console.log('Testing backend connection...');
console.log('Make sure backend is running on port 5000\n');

const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/health',
  method: 'GET',
  timeout: 3000
};

const req = http.request(options, (res) => {
  console.log(`✅ Backend responded with status: ${res.statusCode}`);
  
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    console.log('✅ Backend response:', data);
    console.log('\n✅ SUCCESS: Backend is running!');
    console.log('You can now login from the frontend');
  });
});

req.on('error', (error) => {
  if (error.code === 'ECONNREFUSED') {
    console.error('❌ ERROR: Cannot connect to backend on port 5000');
    console.error('\nPlease start the backend:');
    console.error('1. Open a new terminal');
    console.error('2. cd F:\\aakansha-dairy\\backend');
    console.error('3. node server.js');
  } else {
    console.error('❌ Error:', error.message);
  }
});

req.on('timeout', () => {
  console.error('❌ Request timeout - backend not responding');
  req.destroy();
});

req.end();