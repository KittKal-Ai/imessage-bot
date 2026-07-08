export default async function handler(req, res) {
    // 1. Webhooks only use POST requests. Reject anything else.
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        // 2. Extract the incoming data sent by the Sendblue relay
        const { group_id, from_number, body } = req.body;

        // 3. Log it so we can see it working live in the Vercel dashboard
        console.log(`[INBOUND MESSAGE] Group: ${group_id} | From: ${from_number} | Text: "${body}"`);

        // 4. (Next step: We will add the Neon Database and Gemini AI logic here)

        // 5. Send a 200 OK success response back to Sendblue so it knows the webhook was received
        return res.status(200).json({ success: true, message: "Webhook received" });
        
    } catch (error) {
        console.error("Error processing webhook:", error);
        return res.status(500).json({ error: "Internal Server Error" });
    }
}