"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

const Schema = z.object({
  name: z.string().min(2),
  organisation: z.string().min(2),
  role: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
  consent: z.boolean().refine((v) => v === true, { message: "Consent is required" }),
  honey: z.string().optional(),
});
type FormValues = z.infer<typeof Schema>;

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormValues>({
    resolver: zodResolver(Schema),
    defaultValues: { honey: "" },
  });

  const onSubmit = async (data: FormValues) => {
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) { setStatus("success"); reset(); } else { setStatus("error"); }
    } catch { setStatus("error"); }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-xl" aria-label="Contact form">
      <div className="hidden"><input aria-hidden="true" tabIndex={-1} {...register("honey")} /></div>

      <div>
        <Label htmlFor="name">Name</Label>
        <Input id="name" {...register("name")} aria-invalid={!!errors.name} />
        {errors.name && <p className="text-sm text-red-600">{errors.name.message}</p>}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="organisation">Organisation</Label>
          <Input id="organisation" {...register("organisation")} aria-invalid={!!errors.organisation} />
          {errors.organisation && <p className="text-sm text-red-600">{errors.organisation.message}</p>}
        </div>
        <div>
          <Label htmlFor="role">Role</Label>
          <Input id="role" {...register("role")} aria-invalid={!!errors.role} />
          {errors.role && <p className="text-sm text-red-600">{errors.role.message}</p>}
        </div>
      </div>

      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" {...register("email")} aria-invalid={!!errors.email} />
        {errors.email && <p className="text-sm text-red-600">{errors.email.message}</p>}
      </div>

      <div>
        <Label htmlFor="message">Message</Label>
        <Textarea id="message" rows={5} {...register("message")} aria-invalid={!!errors.message} />
        {errors.message && <p className="text-sm text-red-600">{errors.message.message}</p>}
      </div>

      <div className="flex items-center gap-2">
        <input id="consent" type="checkbox" {...register("consent")} aria-invalid={!!errors.consent} />
        <Label htmlFor="consent">I consent to Vista VR storing my details to contact me about a demo.</Label>
      </div>
      {errors.consent && <p className="text-sm text-red-600">{errors.consent.message}</p>}

      <Button type="submit" disabled={status==="submitting"} className="bg-blue-500 hover:bg-teal-600">
        {status==="submitting" ? "Sending…" : "Send request"}
      </Button>

      {status==="success" && <p className="text-green-700">Thanks — we’ll be in touch shortly.</p>}
      {status==="error" && <p className="text-red-700">Something went wrong — please try again.</p>}
    </form>
  );
}


