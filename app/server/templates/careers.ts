export const mailTemplateToOwner = (formData: FormData) => ({
  subject: "New Resume Submission",
  content: `
            <h1>New Resume Submitted</h1>
            <p><strong>Name:</strong> ${formData.get("fullName")}</p>
            <p><strong>Email:</strong> ${formData.get("emailAddress")}</p>
            <p><strong>Phone:</strong> <a
                href=tel:${formData.get("phone")}
              > ${formData.get("phone")}</a></p>
            <p><strong>Australian Citizen:</strong> ${formData.get(
              "citizen"
            )}</p>
          `,
});
