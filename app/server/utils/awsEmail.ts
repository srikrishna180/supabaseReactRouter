import { SESClient, SendEmailCommand } from "@aws-sdk/client-ses";

export const GET_SES_CONFIG = () => ({
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID as string,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY as string,
  },
  region: process.env.AWS_REGION,
});

export const sendAWSMail = async ({
  subject,
  body,
  to,
}: {
  subject: string;
  body: string;
  to: string;
}) => {
  const sesClient = new SESClient(GET_SES_CONFIG());

  const params = {
    Destination: {
      ToAddresses: [to],
    },
    Message: {
      Body: {
        Html: {
          Charset: "UTF-8",
          Data: body,
        },
      },
      Subject: {
        Data: subject,
      },
    },
    Source: process.env.BUSINESS_EMAIL || "",
  };
  try {
    const command = new SendEmailCommand(params);
    const result = await sesClient.send(command);

    return result?.["$metadata"]?.httpStatusCode;
  } catch (error) {
    console.error("SES error:", error);
    return Response.json(
      { success: false, error: "Failed to send emails." },
      { status: 500 }
    );
  }
};
