const http = require('http');

function testBackend() {
  console.log('🔍 Testing backend connection on port 5000...');
  console.log('Make sure backend is running with: cd backend && node server.js\n');
  
  const options = {
    hostname: 'localhost',
    port: 5000,
    path: '/api/health',
    method: 'GET',
    timeout: 3000
  };

  const req = http.request(options, (res) => {
    console.log(`📡 Backend responded with status: ${res.statusCode}`);
    
    let data = '';
    res.on('data', (chunk) => {
      data += chunk;
    });
    
    res.on('end', () => {
      try {
        const jsonData = JSON.parse(data);
        console.log('✅ Backend response:', jsonData);
        console.log('\n✅ SUCCESS: Backend is running correctly on port 5000!');
        console.log('   You can now login from the frontend');
      } catch (e) {
        console.log('⚠️ Backend response is not JSON:', data);
      }
    });
  });

  req.on('error', (error) => {
    if (error.code === 'ECONNREFUSED') {
      console.error('❌ ERROR: Cannot connect to backend on port 5000');
      console.error('❌ Make sure backend is running:');
      console.error('   1. Open a new terminal');
      console.error('   2. cd backend');
      console.error('   3. node server.js');
    } else {
      console.error('❌ Error:', error.message);
    }
  });

  req.on('timeout', () => {
    console.error('❌ Request timeout - backend not responding');
    req.destroy();
  });

  req.end();
}

testBackend();