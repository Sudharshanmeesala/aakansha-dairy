import axios from 'axios';

export const diagnoseConnection = async () => {
  console.log('🔍 Running diagnostics...');
  
  const results = {
    frontend: {
      port: window.location.port,
      url: window.location.origin
    },
    backend: {
      attempts: []
    }
  };

  // Test backend connection
  const ports = [5000, 5001, 5002];
  
  for (const port of ports) {
    try {
      console.log(`Testing backend on port ${port}...`);
      const response = await axios.get(`http://localhost:${port}/api/test`, { 
        timeout: 2000 
      });
      
      results.backend.attempts.push({
        port,
        success: true,
        data: response.data
      });
      
      console.log(`✅ Backend found on port ${port}!`);
    } catch (error) {
      results.backend.attempts.push({
        port,
        success: false,
        error: error.message
      });
      
      if (error.code === 'ECONNABORTED') {
        console.log(`⏱️  Port ${port} timeout`);
      } else if (error.response) {
        console.log(`⚠️  Port ${port} responded with error:`, error.response.status);
      } else {
        console.log(`❌ Port ${port} not responding`);
      }
    }
  }

  console.log('📊 Diagnostic Results:', results);
  return results;
};