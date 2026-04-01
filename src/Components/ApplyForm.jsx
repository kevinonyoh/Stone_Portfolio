import React from "react";
import Reveal from "../Components/Reveal";
import ContainerWidth from "./ContainerWidth";
import Checkbox from "@mui/material/Checkbox";
import Button from "./Button";
import Copy from "./Copy";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import emailjs from "emailjs-com";

const schema = z.object({
  firstName: z.string().min(2).max(50),
  lastName: z.string().min(2).max(50),
  email: z.string().email(),
  mobileNumber: z.string().regex(/^[0-9]{10,15}$/),
  socialMedia: z.string().optional(),
  cv: z.any().refine((file) => file?.length === 1, "CV is required"),
  message: z.string().min(10).max(500),
});

const ApplyForm = () => {
  const {
    handleSubmit,
    register,
    formState: { errors },
    reset,
    watch,
  } = useForm({
    resolver: zodResolver(schema),
  });

  const [status, setStatus] = React.useState("idle");

  const onSubmit = async (data) => {
    setStatus("loading");

    try {
      const file = data.cv[0];

      const formData = new FormData();
      formData.append("file", file);
      formData.append(
        "upload_preset",
        import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET,
      ); // 🔴 replace
      formData.append(
        "cloud_name",
        import.meta.env.VITE_CLOUDINARY_UPLOAD_NAME,
      ); // 🔴 replace

      const uploadRes = await fetch(
        `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUDINARY_UPLOAD_NAME}/auto/upload`,
        {
          method: "POST",
          body: formData,
        },
      );

      const uploadData = await uploadRes.json();
      const cvUrl = uploadData.secure_url;

      console.log("UPLOAD RESPONSE:", uploadData);
      console.log("CV URL:", uploadData.secure_url);

      const Ids = {
        serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
        templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        publicKey: import.meta.env.VITE_PUBLIC_KEY_ID,
      };

      const templateParams = {
        to_name: "STONES",
        to_email: "stonestechnologies@gmail.com",
        name: `${data.firstName} ${data.lastName}`,
        email: data.email,
        mobile_number: data.mobileNumber,
        social_media: data.socialMedia,
        message: data.message,
        cv_link: cvUrl,
      };

      const response = await emailjs.send(
        Ids.serviceId,
        Ids.templateId,
        templateParams,
        Ids.publicKey,
      );

      if (response.status === 200) {
        setStatus("success");
        setTimeout(() => setStatus("idle"), 3000);
        reset();
      }
    } catch (error) {
      console.error(error);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  const buttonContent = () => {
    if (status === "loading") return "Uploading...";
    if (status === "success") return "Application Submitted!";
    if (status === "error") return "Failed. Try Again";
    return "Submit Application";
  };

  const selectedFile = watch("cv");

  return (
    <ContainerWidth>
      <div id="applyNow" className="pt-10 md:pt-20" />
      <div className="px-0 sm:px-6 md:px-20">
        <Copy>
          <h2 className="text-p_black font-semibold text-4xl">Apply Now</h2>
        </Copy>

        <Reveal width="100%">
          <form className="mt-4 space-y-6" onSubmit={handleSubmit(onSubmit)}>
            {/* Names */}
            <div className="grid md:grid-cols-2 gap-4">
              <input
                {...register("firstName")}
                placeholder="First Name"
                className="p-5 bg-[#F9F9FF]"
              />
              <input
                {...register("lastName")}
                placeholder="Last Name"
                className="p-5 bg-[#F9F9FF]"
              />
            </div>

            {/* Contact */}
            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="email"
                {...register("email")}
                placeholder="Email"
                className="p-5 bg-[#F9F9FF]"
              />
              <input
                {...register("mobileNumber")}
                placeholder="Mobile No"
                className="p-5 bg-[#F9F9FF]"
              />
            </div>

            {/* Social */}
            <input
              {...register("socialMedia")}
              placeholder="Social Media"
              className="p-5 w-full bg-[#F9F9FF]"
            />

            {/* CV Upload */}
            <div>
              <label className="flex items-center justify-center gap-2 p-6 bg-[#F9F9FF] cursor-pointer border border-dashed hover:bg-gray-100">
                <UploadFileIcon />
                <span>Upload CV</span>
                <input type="file" {...register("cv")} className="hidden" />
              </label>

              {selectedFile?.[0] && (
                <p className="text-sm mt-2">{selectedFile[0].name}</p>
              )}
            </div>

            {/* Message */}
            <textarea
              {...register("message")}
              rows={5}
              placeholder="Message"
              className="p-5 w-full bg-[#F9F9FF]"
            />

            {/* Privacy */}
            <div className="flex items-center gap-2">
              <Checkbox defaultChecked />
              <p className="text-sm">I agree to privacy policy</p>
            </div>

            {/* Submit */}
            <Button type="submit" disabled={status === "loading"}>
              {buttonContent()}
            </Button>
          </form>
        </Reveal>
      </div>
    </ContainerWidth>
  );
};

export default ApplyForm;
