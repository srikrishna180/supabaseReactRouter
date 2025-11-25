export const mailTemplateToCustomer = (formData: FormData) => ({
  subject: "Thanks for Your Towing Request - We're On It! (No Reply Needed)",
  content: `
            <!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    <title>Towing Request Confirmation</title>
  </head>
  <body style="font-family: Arial, sans-serif; color: #333;">
    <h2>Request Received - Thank You!</h2>

    <p>Hi ${formData.get("quoteFullName")},</p>

    <p>
  This is a confirmation that your towing request was successfully received. Our team is now reviewing your information and will contact you shortly. 
  <strong>Please note:</strong> this is an automated message and replies to this email are not monitored.
</p>

    <h3>Your Request Details:</h3>
    <ul>
      <li><strong>Name:</strong> ${formData.get("quoteFullName")}</li>
      <li><strong>Email:</strong> ${formData.get("quoteEmailAddress")}</li>
      <li><strong>Phone:</strong> ${formData.get("quotePhone")}</li>
      <li><strong>Vehicle Rego:</strong> ${formData.get("quoteRegoNumber")}</li>
      <li><strong>Pickup Address:</strong> ${formData.get(
        "quotePickupAddress"
      )}</li>
      <li><strong>Additional Notes:</strong> ${formData.get("quoteNotes")}</li>
    </ul>

    <p>
      You'll hear from us soon. Thanks for choosing <strong>Stlth Towing Services</strong>!
    </p>

    <p style="color: #888; font-size: 0.9em;">
      This is an automated message. Please do not reply.
    </p>
  </body>
</html>

          `,
});

export const mailTemplateToOwner = (formData: FormData) => ({
  subject: "New Towing Request Submitted - Action Required",
  content: `
<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    <title>New Towing Request</title>
  </head>
  <body style="font-family: Arial, sans-serif; color: #333;">
    <h2>🚨 New Towing Request Received</h2>

    <p>
      A customer has submitted a new towing request through the website.
      Please review the details below and follow up as needed.
    </p>

    <h3>Customer Information:</h3>
    <ul>
      <li><strong>Name:</strong> ${formData.get("quoteFullName")}</li>
      <li><strong>Email:</strong> 
        <a href="mailto:${formData.get("quoteEmailAddress")}">
          ${formData.get("quoteEmailAddress")}
        </a>
      </li>
      <li><strong>Phone:</strong> 
        <a href="tel:${formData.get("quotePhone")}">
          ${formData.get("quotePhone")}
        </a>
      </li>
      <li><strong>Vehicle Rego:</strong> ${formData.get("quoteRegoNumber")}</li>
      <li><strong>Pickup Address:</strong> ${formData.get(
        "quotePickupAddress"
      )}</li>
      <li><strong>Additional Notes:</strong> ${formData.get("quoteNotes")}</li>
    </ul>

    <p>
      Please contact the customer as soon as possible to confirm the details and schedule the tow.
    </p>

    <p style="color: #888; font-size: 0.9em;">
      This notification was generated automatically by the website form.
    </p>
  </body>
</html>
`,
});
export const getQuoteFormErrors = (formData: FormData) => ({
  quoteFullName: formData.get("quoteFullName"),
  quoteEmailAddress: formData.get("quoteEmailAddress"),
  quotePhone: formData.get("quotePhone"),
  quoteRegoNumber: formData.get("quoteRegoNumber"),
  quotePickupAddress: formData.get("quotePickupAddress"),
  quoteNotes: formData.get("quoteNotes"),
});
