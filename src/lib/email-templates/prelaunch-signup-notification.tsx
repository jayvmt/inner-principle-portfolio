import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";
import type { TemplateEntry } from "./registry";

interface Props {
  firstName?: string;
  email?: string;
}

const main = {
  backgroundColor: "#ffffff",
  fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
};

const container = {
  margin: "0 auto",
  padding: "24px 20px 48px",
  maxWidth: "580px",
};

const heading = {
  fontSize: "24px",
  lineHeight: "1.3",
  fontWeight: "600",
  color: "#0A0A0A",
  marginBottom: "24px",
};

const label = {
  fontSize: "12px",
  textTransform: "uppercase" as const,
  letterSpacing: "0.08em",
  fontWeight: "600",
  color: "#B91C1C",
  marginBottom: "4px",
};

const value = {
  fontSize: "16px",
  lineHeight: "1.5",
  color: "#0A0A0A",
  marginBottom: "16px",
};

const divider = {
  borderTop: "1px solid #E5E5E5",
  margin: "24px 0",
};

const footer = {
  fontSize: "12px",
  lineHeight: "1.5",
  color: "#737373",
};

const Email = ({ firstName, email }: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>New Early Reader signup on samreshkumar.com</Preview>
    <Body style={main}>
      <Container style={container}>
        <Heading style={heading}>New Early Reader Signup</Heading>

        <Section>
          <Text style={label}>Name</Text>
          <Text style={value}>{firstName || "—"}</Text>

          <Text style={label}>Email</Text>
          <Text style={value}>{email || "—"}</Text>
        </Section>

        <div style={divider} />

        <Text style={footer}>
          This notification was sent because someone submitted the Early Reader
          signup form on your pre-launch page.
        </Text>
      </Container>
    </Body>
  </Html>
);

export const template = {
  component: Email,
  subject: ({ firstName }: Props) =>
    `New Early Reader signup: ${firstName || "Someone"}`,
  displayName: "Pre-Launch Signup Notification",
  previewData: { firstName: "Rahul", email: "rahul@example.com" },
  to: "samresh.kumar@gmail.com",
} satisfies TemplateEntry;
