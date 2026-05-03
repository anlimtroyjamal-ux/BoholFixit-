import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY')

serve(async (req: Request) => {
  // Para sa CORS (aron dili ma-block sa frontend)
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type' } })
  }

  try {
    const { userEmail, issueTitle } = await req.json()

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${RESEND_API_KEY}`
      },
      // Inside your send-email index.ts
        body: JSON.stringify({
          from: 'BoholFixIt <onboarding@resend.dev>',
          to: userEmail,
          subject: '✅ Update: Your reported issue has been resolved!',
          html: `
            <div style="font-family: sans-serif; line-height: 1.5; color: #333;">
              <h2 style="color: #059669;">Good day, fellow citizen!</h2>
              <p>We are writing to inform you that the issue you reported: <strong>"${issueTitle}"</strong> has been successfully addressed and marked as <strong>Resolved</strong> by our administration team.</p>
              <p>Thank you for your active participation and for helping us monitor our community. Your contribution makes a real difference!</p>
              <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
              <p style="font-size: 0.875rem; color: #666;">Best regards,<br/><strong>BoholFixIt Operations Team</strong></p>
            </div>
          `
        })
    })

    const data = await res.json()

    // 🔥 I-catch nato gyud ang Resend Error para dili mag "Fake Success"
    if (!res.ok) {
      return new Response(JSON.stringify({ error: data }), { 
        status: 400,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' } 
      })
    }

    return new Response(JSON.stringify(data), { 
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' } 
    })
  } catch (error: any) {
    return new Response(JSON.stringify({ error: error.message }), { 
      status: 400,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' } 
    })
  }
})