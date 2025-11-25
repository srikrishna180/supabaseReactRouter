export const mailTemplateToOwner = (formData: FormData) => ({
  subject: "New Operator Partnership Submission",
  content: `
      <h1>Operator Partnership Form submitted</h1>
      <p><strong>Name:</strong> ${formData.get("name")}</p>
      <p><strong>Location:</strong> ${formData.get("location")}</p>
      <p><strong>Phone:</strong> <a
      href=tel:${formData.get("phone")}
      > ${formData.get("phone")}</a></p>
      <p><strong>Email:</strong> ${formData.get("email")}</p>
      <p><strong>Vehicle:</strong> ${formData.get("vehicle")}</p>\
    `,
});
