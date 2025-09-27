const twilio = require('twilio');
require('dotenv').config();

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const adminNumber = process.env.ADMIN_WHATSAPP_NUMBER;
const twilioNumber = 'whatsapp:+14155238886';

const client = twilio(accountSid, authToken);

const sendWhatsAppMessage = async (messageBody) => {
    try {
        await client.messages.create({
            body: messageBody,
            from: twilioNumber,
            to: `whatsapp:${adminNumber}`
        });
        console.log('WhatsApp notification sent successfully!');
    } catch (error) {
        console.error('Failed to send WhatsApp message:', error);
    }
};
module.exports = { sendWhatsAppMessage };