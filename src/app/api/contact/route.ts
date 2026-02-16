import { SESClient, SendEmailCommand } from "@aws-sdk/client-ses";
import { NextResponse } from "next/server";

const client = new SESClient({
  region: "us-east-1",
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
  },
});

export async function POST(req: Request) {
  const { name, email, message } = await req.json();

  const command = new SendEmailCommand({
    Destination: {
      ToAddresses: ["info@zithandiholdings.co.za"],
    },
    Message: {
      Body: {
        Text: {
          Data: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`,
        },
      },
      Subject: {
        Data: "New Website Contact Form Submission",
      },
    },
    Source: "info@zithandiholdings.co.za",
  });

  await client.send(command);

  return NextResponse.json({ success: true });
}