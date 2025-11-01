"use client"
import React, { useState } from "react";
import Image from "next/image";
import Container from "../../components/Container";
import Button from "../../components/Button";

const initialFormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const ContactForm = ({ dict, subjectListData, lang }) => {
  const [formData, setFormData] = useState(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: "", message: "" });
  const [fieldErrors, setFieldErrors] = useState({});

  function handleInputChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: "", message: "" });
    setFieldErrors({});

    // Basic client-side validation
    const errors = {};
    if (!formData.name) errors.name = ["Name is required"];
    const nameRegex = /^[a-zA-Z\s]+$/;
    if (!nameRegex.test(formData.name)) errors.name = ["Name must contain only letters and spaces"];
    if (!formData.email) errors.email = ["Email is required"];
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) errors.email = ["Invalid email address"];
    // if (!formData.subject) errors.subject = ["Subject is required"];
    if (!formData.subject) errors.subject = ["Subject is required"];
    if (!formData.message) errors.message = ["Message is required"];
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setIsSubmitting(false);
      return;
    }

    try {
      const { ...rest } = formData;
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/contactus`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(rest),
        }
      );
      const data = await response.json();

      if (!response.ok) {
        if (data.errors && Array.isArray(data.errors)) {
          const errorObj = {};
          data.errors.forEach((err) => {
            if (!errorObj[err.path]) errorObj[err.path] = [];
            errorObj[err.path].push(err.msg);
          });
          setFieldErrors(errorObj);
        } else {
          setSubmitStatus({
            type: "error",
            message: "Something went wrong. Please try again later.",
          });
        }
        return;
      }

      setSubmitStatus({
        type: "success",
        message: "Thank you for your message. We'll get back to you soon!",
      });
      setFormData(initialFormData);
    } catch (error) {
      setSubmitStatus({
        type: "error",
        message: "Something went wrong. Please try again later.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="md:py-20 py-12 bg-black/90">
      <Container>
        <div className="grid md:grid-cols-2 grid-cols-1 items-center md:gap-0 gap-10">
          <div className={` overflow-hidden md:rounded-3xl rounded-xl ${lang == "ar" ? "xl:mr-0 lg:mr-0 xl:ml-12 lg:ml-5" : "lg:mr-12 md:mr-5 xl:ml-0 lg:ml-0"}`}>
            {dict.image && dict.image.trim() !== "" && (
              <Image
                fill
                src={dict.image}
                alt={dict.image}
                sizes="100%"
                className="custom-img"
              />
            )}
          </div>
          <form className="space-y-5" onSubmit={handleSubmit} noValidate>
            {/* Name */}
            <div className="spce-y-1">

              <input
                type="text"
                name="name"
                placeholder={dict.name}
                className="w-full bg-[#262626] placeholder:text-[#A3A3A3] text-sm text-white px-5 outline-none py-3.5 rounded shadow"
                value={formData.name}
                onChange={handleInputChange}
                disabled={isSubmitting}
              />
              {fieldErrors.name &&
                fieldErrors.name.map((err, idx) => (
                  <span key={idx} className="text-red-500 text-xs">{err}</span>
                ))}
            </div>
            <div className="spce-y-1">
              {/* Email */}
              <input
                type="email"
                name="email"
                placeholder={dict.email}
                className="w-full bg-[#262626] placeholder:text-[#A3A3A3] text-sm text-white px-5 outline-none py-3.5 rounded shadow"
                value={formData.email}
                onChange={handleInputChange}
                disabled={isSubmitting}
              />
              {fieldErrors.email &&
                fieldErrors.email.map((err, idx) => (
                  <span key={idx} className="text-red-500 text-xs">{err}</span>
                ))}
            </div>
            <div className="spce-y-1">
              {/* Subject */}
              <select
                name="subject"
                className="w-full bg-[#262626] placeholder:text-[#A3A3A3] text-sm text-white px-5 outline-none py-3.5 rounded shadow"
                value={formData.subject}
                onChange={handleInputChange}
                disabled={isSubmitting}
              >
                <option value="" defaultValue={dict.subject} disabled>
                  {dict.subject}
                </option>
                {subjectListData &&
                  subjectListData.length > 0 &&
                  subjectListData.map((item, index) => (
                    <option key={index} value={item}>
                      {item}
                    </option>
                  ))}
              </select>
              {fieldErrors.subject &&
                fieldErrors.subject.map((err, idx) => (
                  <span key={idx} className="text-red-500 text-xs">{err}</span>
                ))}
            </div>
            <div className="spce-y-1">
              {/* Message */}
              <textarea
                name="message"
                rows={5}
                placeholder={dict.message}
                className="w-full bg-[#262626] placeholder:text-[#A3A3A3] text-sm text-white px-5 outline-none py-3.5 rounded shadow"
                value={formData.message}
                onChange={handleInputChange}
                disabled={isSubmitting}
              />
              {fieldErrors.message &&
                fieldErrors.message.map((err, idx) => (
                  <span key={idx} className="text-red-500 text-xs">{err}</span>
                ))}
            </div>
            {/* Status Message */}
            {submitStatus.message && (
              <div
                className={`p-3 rounded-md mt-2 text-xs ${submitStatus.type === "success"
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
                  }`}
              >
                {submitStatus.message}
              </div>
            )}

            {/* Submit Button */}
            <Button
              varients="colorFull"
              icon={true}
              className="justify-center !w-full"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending..." : dict.buttonTitle}
            </Button>
          </form>
        </div>
      </Container>
    </div>
  );
};

export default ContactForm;
