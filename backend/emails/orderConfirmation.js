const transporter = require('./transporter')

async function sendOrderConfirmation({ to, orderId, items, total }) {
  const itemsHtml = items.map(item => `
    <tr>
      <td style="padding: 8px 0;">${item.name}</td>
      <td style="padding: 8px 0; text-align: center;">x${item.qty}</td>
      <td style="padding: 8px 0; text-align: right;">$${item.price}</td>
    </tr>
  `).join('')

  const html = `
    <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto;">
      <h1 style="font-weight: 300;">Thank you for your order</h1>
      <p style="color: #8a8a8a;">Order #${orderId}</p>

      <table style="width: 100%; margin: 24px 0;">
        ${itemsHtml}
      </table>

      <div style="border-top: 1px solid #e0d5c8; padding-top: 12px; display: flex; justify-content: space-between;">
        <strong>Total</strong>
        <strong>$${total}</strong>
      </div>

      <p style="color: #8a8a8a; margin-top: 32px; font-size: 14px;">
        Lumière Jewelry — 316L Stainless Steel
      </p>
    </div>
  `

  await transporter.sendMail({
    from: process.env.MAIL_FROM,
    to,
    subject: `Order confirmation #${orderId}`,
    html,
  })
}

module.exports = { sendOrderConfirmation }
