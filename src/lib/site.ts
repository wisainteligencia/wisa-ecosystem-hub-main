export const CALENDAR_URL =
  "https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ2qc9MFGzl1mCicH3-iZhkmYc3xCDAXOh1giUcARXxPg0e48eNNzHckPILnGdSMNKyHvUc-ijCy";

export const whatsappUrl = (text: string) => `https://wa.me/553231980374?text=${encodeURIComponent(text)}`;

export const WHATSAPP_HOME = whatsappUrl("Olá, quero agendar um Diagnóstico WiSa.");
export const WHATSAPP_ATUACAO = whatsappUrl("Olá, vim pelo site da WiSa e quero entender como vocês podem ajudar minha empresa.");
export const WHATSAPP_CASES = whatsappUrl("Olá, vim pela página de cases da WiSa e quero conversar sobre a minha empresa.");

export const CONTACT_EMAIL = "contato@hubwisa.com.br";
export const CONTACT_PHONE_LABEL = "(32) 3198-0374";
export const CONTACT_PHONE_HREF = "tel:+553231980374";
