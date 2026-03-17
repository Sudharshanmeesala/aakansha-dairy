Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   Fixing Login Issues" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Fix backend auth
Write-Host "Step 1: Updating backend authentication..." -ForegroundColor Yellow
cd F:\aakansha-dairy\backend

$authContent = @'
const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

// Admin credentials
const ADMIN_EMAIL = 'aakanshameesala@gmail.com';
const ADMIN_PASSWORD = 'sudharshanmegha';

// Admin login
router.post('/admin/login', (req, res) => {
  console.log('Admin login attempt:', req.body);
  
  const { email, password } = req.body;
  
  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    console.log('Admin login successful');
    
    const token = jwt.sign(
      { userId: 'admin', role: 'admin' },
      'your-secret-key',
      { expiresIn: '7d' }
    );
    
    return res.json({
      success: true,
      token,
      user: {
        email: ADMIN_EMAIL,
        role: 'admin',
        name: 'Admin'
      }
    });
  }
  
  console.log('Admin login failed - Invalid credentials');
  res.status(401).json({ message: 'Invalid credentials' });
});

// OTP storage
const otpStore = new Map();

// Send OTP
router.post('/send-otp', (req, res) => {
  const { mobileNumber } = req.body;
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  
  otpStore.set(mobileNumber, {
    otp,
    expires: Date.now() + 300000
  });
  
  console.log(`✅ OTP for ${mobileNumber}: ${otp}`);
  
  res.json({ 
    success: true, 
    message: 'OTP sent successfully',
    debug: { otp }
  });
});

// Verify OTP
router.post('/verify-otp', (req, res) => {
  const { mobileNumber, otp } = req.body;
  const storedData = otpStore.get(mobileNumber);
  
  if (!storedData || storedData.otp !== otp || storedData.expires < Date.now()) {
    return res.status(401).json({ message: 'Invalid or expired OTP' });
  }
  
  otpStore.delete(mobileNumber);
  
  const token = jwt.sign(
    { userId: mobileNumber, role: 'user' },
    'your-secret-key',
    { expiresIn: '7d' }
  );
  
  res.json({
    success: true,
    token,
    user: {
      id: mobileNumber,
      mobileNumber,
      role: 'user'
    }
  });
});

module.exports = router;
'@

$authContent | Out-File -FilePath routes\auth.js -Encoding utf8
Write-Host "✅ Backend auth updated" -ForegroundColor Green

Write-Host ""
Write-Host "Step 2: Restart your backend now!" -ForegroundColor Yellow
Write-Host "Press Ctrl+C in backend window, then type 'npm start'" -ForegroundColor White
Write-Host ""
pause

# Update frontend API
Write-Host ""
Write-Host "Step 3: Updating frontend API URL..." -ForegroundColor Yellow
cd F:\aakansha-dairy\frontend

mkdir src\services -Force
@"
const API_BASE_URL = 'http://localhost:3000/api';

export default API_BASE_URL;
"@ | Out-File -FilePath src\services\api.js -Encoding utf8
Write-Host "✅ Frontend API URL updated" -ForegroundColor Green

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "✅ Fixes applied!" -ForegroundColor Green
Write-Host ""
Write-Host "Now:" -ForegroundColor Yellow
Write-Host "1. Restart backend (Ctrl+C then npm start)" -ForegroundColor White
Write-Host "2. Restart frontend (Ctrl+C then npm start)" -ForegroundColor White
Write-Host "3. Test admin login: aakanshameesala@gmail.com / sudharshanmegha" -ForegroundColor White
Write-Host "4. Test user OTP - check backend window for the OTP" -ForegroundColor White
Write-Host ""
pause
