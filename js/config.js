/**
 * NADIN S — Portfolio Public Configuration
 *
 * SECURITY NOTE:
 * Never store Gmail passwords, OAuth client secrets, or private API keys here.
 * EmailJS Public Key, Service ID, and Template ID are safe for frontend use.
 */
window.NADIN_CONFIG = {
  ownerName: "NADIN S",
  ownerGmailDisplay: "nadinsaravanan@gmail.com",
  githubUsername: "Nadin-S-08",
  githubUrl: "https://github.com/Nadin-S-08",
  linkedinUrl: "https://www.linkedin.com/in/nadin-s-8058003a4/",
  profilePhotoPath: "assets/images/nadin-profile.png",

  // EmailJS Integration ("emailjs" recommended; "gas" also supported via gas/Code.gs)
  contactProvider: "emailjs",

  // EmailJS public identifiers (fill in from https://dashboard.emailjs.com/)
  emailjs: {
    publicKey: "",
    serviceId: "",
    templateId: ""
  },

  // Optional fallback: Google Apps Script Web App URL
  gasWebAppUrl: ""
};
