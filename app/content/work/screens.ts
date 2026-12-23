import type { ScreenImage } from "../../components/screen";
import paydeskHomeAvif from "../../assets/screens/paydesk-home.avif";
import paydeskHomeWebp from "../../assets/screens/paydesk-home.webp";
import upliftaConnectAvif from "../../assets/screens/uplifta-connect.avif";
import upliftaConnectWebp from "../../assets/screens/uplifta-connect.webp";
import upliftaFieldAvif from "../../assets/screens/uplifta-field.avif";
import upliftaFieldWebp from "../../assets/screens/uplifta-field.webp";

export const upliftaConnect: ScreenImage = {
  avif: upliftaConnectAvif,
  webp: upliftaConnectWebp,
  width: 1280,
  height: 648,
  alt: "Uplifta’s donor site: “Give cash. Families decide.” beside a form for making a gift.",
};

export const upliftaField: ScreenImage = {
  avif: upliftaFieldAvif,
  webp: upliftaFieldWebp,
  width: 540,
  height: 1008,
  alt: "Uplifta’s field app on a phone: two made-up households, one waiting to sync, and the message “Saved on this phone”.",
};

export const paydeskHome: ScreenImage = {
  avif: paydeskHomeAvif,
  webp: paydeskHomeWebp,
  width: 1280,
  height: 690,
  alt: "PayDesk’s home page: “Get paid by M-Pesa in minutes”, with a choice of business or government registration.",
};
