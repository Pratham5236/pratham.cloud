"use server";

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

interface ContactData {
    name: string;
    email: string;
    message: string;
}

export async function sendContactEmail(data: ContactData) {
    const { name, email, message } = data;

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
        return { success: false, error: "All fields are required." };
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return { success: false, error: "Invalid email address." };
    }

    if (message.length > 2000) {
        return { success: false, error: "Message is too long." };
    }

    try {
        const { error } = await resend.emails.send({
            from: `${name} <contact@pratham.cloud>`,
            to: "admin@pratham.cloud",
            replyTo: email,
            subject: `[pratham.cloud] Message from ${name}`,
            text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
        });

        if (error) {
            console.error("Resend error:", error);
            return { success: false, error: "Failed to send message." };
        }

        return { success: true };
    } catch (err) {
        console.error("Contact form error:", err);
        return { success: false, error: "Failed to send message." };
    }
}
