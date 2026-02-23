"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Send, Check } from "lucide-react";
import { sendContactEmail } from "@/app/actions/contact";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      message: formData.get("message") as string,
    };

    if (!data.name?.trim() || !data.email?.trim() || !data.message?.trim()) {
      setStatus("error");
      setErrorMsg("Please fill in all fields.");
      return;
    }

    const result = await sendContactEmail(data);

    if (result.success) {
      setStatus("sent");
      (e.target as HTMLFormElement).reset();
      setTimeout(() => setStatus("idle"), 3000);
    } else {
      setStatus("error");
      setErrorMsg(result.error || "Something went wrong. Please try again or email directly.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="name" className="text-xs font-accent tracking-wider uppercase text-muted-foreground">
          Name
        </Label>
        <Input
          id="name"
          name="name"
          required
          placeholder="Your name"
          className="bg-card/50 border-border/40"
          maxLength={100}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="email" className="text-xs font-accent tracking-wider uppercase text-muted-foreground">
          Email
        </Label>
        <Input
          id="email"
          name="email"
          type="email"
          required
          placeholder="you@example.com"
          className="bg-card/50 border-border/40"
          maxLength={200}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="message" className="text-xs font-accent tracking-wider uppercase text-muted-foreground">
          Message
        </Label>
        <Textarea
          id="message"
          name="message"
          required
          placeholder="What would you like to discuss?"
          className="bg-card/50 border-border/40 min-h-[120px] resize-none"
          maxLength={2000}
        />
      </div>

      <Button
        type="submit"
        disabled={status === "sending" || status === "sent"}
        className="w-full sm:w-auto"
      >
        {status === "sending" ? (
          "Sending..."
        ) : status === "sent" ? (
          <>
            <Check className="mr-2 h-4 w-4" />
            Sent
          </>
        ) : (
          <>
            <Send className="mr-2 h-4 w-4" />
            Send Message
          </>
        )}
      </Button>

      {status === "error" && (
        <p className="text-sm text-destructive">
          {errorMsg || "Something went wrong. Please try again or email directly."}
        </p>
      )}
    </form>
  );
}
