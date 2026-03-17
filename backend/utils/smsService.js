// Using Twilio for SMS (optional - can be replaced with other services)
const twilio = require('twilio');

let twilioClient = null;

const initTwilio = () => {
  const accountSid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  
  if (accountSid && authToken) {
    twilioClient = twilio(accountSid, authToken);
  }
};

const sendOTPSMS = async (mobileNumber, otp) => {
  // For development, just log the OTP
  if (process.env.NODE_ENV === 'development') {
    console.log(`OTP for ${mobileNumber}: ${otp}`);
    return true;
  }

  // For production, send actual SMS
  try {
    if (!twilioClient) {
      initTwilio();
    }
    
    if (twilioClient) {
      await twilioClient.messages.create({
        body: `Your Aakansha Dairy verification code is: ${otp}`,
        from: process.env.TWILIO_PHONE_NUMBER,
        to: mobileNumber
      });
      return true;
    }
  } catch (error) {
    console.error('SMS sending failed:', error);
    return false;
  }
};

module.exports = { sendOTPSMS, initTwilio };
