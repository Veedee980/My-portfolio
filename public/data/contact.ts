import {
  FaPhoneAlt,
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";

export const receiver_email = "vdumbatsuro2@gmail.com"; // Your email for recieving emails using the email service.
// The emails are sent using a personally developed email api: https://github.com/KareemEhab/email-sender
// Feel free to clone the email service as well and deploy your own, you'll find all the steps in the README there.
// Make sure to update /src/utils/sendEmail.ts with your own deployed link.

export const contactInfo = [
  {
    icon: FaPhoneAlt,
    label: "Phone",
    value: "0781489583",
  },
  {
    icon: FaWhatsapp,
    label: "WhatsApp",
    value: "+263 7361702589",
  },
  {
    icon: FaGithub,
    label: "GitHub",
    value: "https://github.com/Veedee980",
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    value: "https://www.linkedin.com/in/verna-dumbatsuro-83711334b",
  },
  {
    icon: FaFacebook,
    label: "Facebook",
    value: "https://www.facebook.com/share/1LiWDUdbVr/",
  },
  {
    icon: FaInstagram,
    label: "Instagram",
    value: "https://www.instagram.com/vernadumbatsuro?igsh=anY1aTVqNXZ6ejMw",
  },
];
