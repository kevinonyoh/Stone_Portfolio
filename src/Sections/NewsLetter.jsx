import React, { useState } from "react";
import Reveal from "../Components/Reveal";
import NewsLetterBar from "../Components/NewsLetterBar";
import emailjs from "emailjs-com";
import Button from "../Components/Button";

const NewsLetter = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [message, setMessage] = useState("");

  // Email validation
  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);

  const handleSubmit = async () => {
    console.log("Submitting email:", email);
    if (!email) {
      setMessage("Please enter your email");
      return;
    }

    if (!validateEmail(email)) {
      setMessage("Please enter a valid email address");
      return;
    }

    setStatus("loading");
    setMessage("");

    const Ids = {
      serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID_III,
      templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID_III,
      publicKey: import.meta.env.VITE_PUBLIC_KEY_ID_III,
    };

    const templateParams = {
      title: "New Newsletter Subscriber",
      name: "Subscriber",
      email: email,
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
        setMessage("Subscribed successfully 🎉");
        setEmail("");

        setTimeout(() => {
          setStatus("idle");
          setMessage("");
        }, 3000);
      } else {
        throw new Error("Failed to send");
      }
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus("error");
      setMessage("Something went wrong. Try again.");

      setTimeout(() => {
        setStatus("idle");
      }, 3000);
    }
  };

  const getButtonText = () => {
    switch (status) {
      case "loading":
        return "Submitting...";
      case "success":
        return "Subscribed!";
      case "error":
        return "Try Again";
      default:
        return "Submit";
    }
  };

  return (
    <div className="my-0 md:my-20">
      <Reveal width="100%">
        <div className="bg-[#074BEE] relative overflow-hidden">
          {/* Side Design (non-blocking) */}
          <div className="hidden sm:block absolute -right-[8.7rem] -top-[1rem] h-full z-0 pointer-events-none">
            <NewsLetterBar />
          </div>

          <div className="py-[6rem] w-full max-w-[80%] mx-auto relative z-10">
            <h1 className="text-sm text-white font-normal tracking-[.3rem]">
              NEWSLETTER
            </h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 sm:gap-5">
              {/* Left Text */}
              <div>
                <div className="mt-4">
                  <h2 className="text-white font-bold text-3xl sm:text-4xl leading-tight sm:leading-snug">
                    Subscribe to Our Newsletter to get Latest Updates
                  </h2>
                </div>
              </div>

              <div>
                <div className="bg-white w-full">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="border-0 outline-none w-full p-4"
                    placeholder="Enter your email address"
                  />
                </div>

          
                <div className="w-full  mt-6 ">
                  <div className="w-full mt-6">
                    <Button
                      className="bg-black/90 text-white  py-3"
                      onClick={handleSubmit}
                      disabled={status === "loading"}
                    >
                     {status === "loading" ? "Submitting..." : getButtonText()}
                    </Button>
                  </div>
                {message && (
                  <p
                    className={`mt-3 text-sm ${
                      status === "error" ? "text-red-500" : "text-white"
                    }`}
                  >
                    {message}
                  </p>
                )}
                </div>

              </div>
            </div>
          </div>

          <div className="top-0 left-0 absolute z-0 pointer-events-none">
            <img src={"/assets/Images/bigShapes.svg"} alt="" />
          </div>
        </div>
      </Reveal>
    </div>
  );
};

export default NewsLetter;
