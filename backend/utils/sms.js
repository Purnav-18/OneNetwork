// Mock Twilio SMS helper
// In production, you would import twilio and call client.messages.create()

const sendSMS = async (options) => {
  console.log('--- SIMULATED SMS SENDING ---');
  console.log(`To: ${options.to}`);
  console.log(`Message: ${options.message}`);
  console.log('-----------------------------');
  
  // Return a resolved promise representing a successful SMS gateway trigger
  return {
    sid: `SM_mock_${Math.random().toString(36).substring(2, 15)}`,
    status: 'sent',
  };
};

module.exports = sendSMS;
