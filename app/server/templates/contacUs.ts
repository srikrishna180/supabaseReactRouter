export const mailTemplateToOwner = (formData: FormData) => ({
  subject: "New Contact Submission",
  content: `
            <h1>Contact Form submitted</h1>
            <p><strong>Name:</strong> ${formData.get("contactFullName")}</p>
            <p><strong>Email:</strong> ${formData.get(
              "contactEmailAddress"
            )}</p>
            <p><strong>Business:</strong> ${formData.get("contactBusiness")}</p>
            <p><strong>Phone:</strong> <a
                href=tel:${formData.get("contactPhone")}
              > ${formData.get("contactPhone")}</a></p>
            <p><strong>Notes:</strong> ${formData.get("contactNotes")}</p>
          `,
});
