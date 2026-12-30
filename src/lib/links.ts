// The free 15-minute Calendly event. The /strategy-session form also opens it
// once its enquiry is saved.
export const CALENDLY_URL =
  "https://calendly.com/sudhesh-vrsrealinvest/one-on-one-session";

// Every booking button on the site goes straight to Calendly (client request),
// through BookingLink in components/ui/BookingLabel.tsx.
export const BOOKING_URL = CALENDLY_URL;

// WhatsApp chat (number confirmed by Sudhesh). wa.me takes the number as
// country code + digits only. The greeting is pre-filled in the visitor's chat;
// they can edit it before sending.
export const WHATSAPP_URL =
  "https://wa.me/61412864050?text=Hi%20Sudhesh%2C%20I'm%20interested%20in%20speaking%20with%20you%20about%20buying%20an%20investment%20property%20in%20Australia.%20Could%20we%20have%20a%20quick%20chat%3F";

// The free 10-point checklist (lead magnet). Its landing page, form, CRM
// workflow and PDF delivery are the client's own setup, not this site's.
export const CHECKLIST_URL = "https://visit.vrsrealinvest.com.au/10-factors-guide";

// Social profiles supplied by the client (27 Oct), tracking parameters
// removed. Facebook is the page its share link resolves to. LinkedIn is
// Sudhesh's personal profile; Instagram is his @vrsrealinvest account.
export const FACEBOOK_URL = "https://www.facebook.com/VRSrealinvest/";
export const INSTAGRAM_URL = "https://www.instagram.com/vrsrealinvest/";
export const YOUTUBE_URL = "https://www.youtube.com/@Createrealfreedom";
export const LINKEDIN_URL = "https://www.linkedin.com/in/sudhesh-k-valappil";
