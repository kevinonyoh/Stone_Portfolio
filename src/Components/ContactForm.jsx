import TextField from "@mui/material/TextField";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import Button from "./Button";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, Controller } from "react-hook-form";
import emailjs from "emailjs-com";
import React from "react";

const schema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name is too long"),

  email: z.string().email("Enter a valid email address"),

  subject: z
    .string()
    .min(3, "Subject must be at least 3 characters")
    .max(100, "Subject is too long"),

  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(500, "Message must not exceed 500 characters"),
});

const ContactForm = () => {
  const {
    handleSubmit,
    control,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const [status, setStatus] = React.useState("idle");





  const onSubmit = async (data) => {
    console.log("Form Data:", data);
    setStatus("loading");

    const Ids = {
      serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID_II,
      templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID_II,
      publicKey: import.meta.env.VITE_PUBLIC_KEY_ID_II,
    };



    const templateParams = {
      to_name: "STONES",
      to_email: "stonestechnologies@gmail.com",
      name: data.name,
      email: data.email,
      subject: data.subject,
      message: data.message,
    };

    try {
      const response = await emailjs.send(
        Ids.serviceId,
        Ids.templateId,
        templateParams,
        Ids.publicKey,
      );

      if (response.status === 200) {
        setStatus("success");
        setTimeout(() => {
          setStatus("idle");
        }, 3000);
        console.log("Submitted successfully:", response.status, response.text);
        reset();
      }
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus("error");
      setTimeout(() => {
        setStatus("idle");
      }, 3000);
    }
  };

  const buttonContent = () => {
    if (status === "loading") {
      return "Sending...";
    }
    if (status === "success") {
      return "Message Sent!";
    }
    if (status === "error") {
      return "Failed. Try Again";
    }
    return "Send";
  };

  return (
    <Reveal width="100%">
      <motion.div className="mt-0">
        <form
          className="w-full max-w-full md:max-w-[25rem]"
          onSubmit={handleSubmit(onSubmit)}
        >
          <Controller
            name="name"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Name"
                variant="standard"
                fullWidth
                placeholder="John Doe"
                error={!!errors.name}
                helperText={errors.name?.message}
                sx={{ marginBottom: "1rem" }}
                slotProps={{
                  input: {
                    color: "red",
                    border: "1px solid red",
                  },
                }}
              />
            )}
          />

          <Controller
            name="email"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                variant="standard"
                fullWidth
                label="E-mail"
                placeholder="johndoe@gmail.com"
                error={!!errors.email}
                helperText={errors.email?.message}
                sx={{ marginBottom: "1rem" }}
                slotProps={{
                  input: {
                    color: "red",
                    border: "1px solid red",
                  },
                  label: {
                    color: "red",
                  },
                }}
              />
            )}
          />

          <Controller
            name="subject"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                variant="standard"
                fullWidth
                label="Subject"
                type="text"
                placeholder="Inquiry about..."
                error={!!errors.subject}
                helperText={errors.subject?.message}
                sx={{ marginBottom: "1rem" }}
                slotProps={{
                  input: {
                    color: "red",
                    border: "1px solid red",
                  },
                  label: {
                    color: "red",
                  },
                }}
              />
            )}
          />

          <Controller
            name="message"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                variant="standard"
                fullWidth
                multiline
                type="text"
                label="Message"
                placeholder="Your message here..."
                error={!!errors.message}
                helperText={errors.message?.message}
                sx={{ marginBottom: "1rem" }}
                rows={4}
                slotProps={{
                  input: {
                    color: "red",
                    border: "1px solid red",
                  },
                  label: {
                    color: "red",
                  },
                }}
              />
            )}
          />

          <div className="mt-10" />
          <Button
            type="submit"
            disabled={status === "loading"}
            style={{
              opacity: status === "loading" ? 0.6 : 1,
              cursor: status === "loading" ? "not-allowed" : "pointer",
            }}
          >
            {buttonContent()}
          </Button>
        </form>
      </motion.div>
    </Reveal>
  );
};

export default ContactForm;
