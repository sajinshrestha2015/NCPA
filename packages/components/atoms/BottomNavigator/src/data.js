import { PreLogin } from "@metlife-one/prelogin";
import { MyInsuranceLandingPage } from "@metlife-one/mypolicy";
import { Dashboard360H } from "@metlife-one/dashboard";
import { Support } from "@metlife-one/support";

export const data = [
  {
    id: 1,
    text: "Home",
    img: require("../assets/home.png"),
    component: PreLogin,
  },
  {
    id: 2,
    text: "My Insurance",
    img: require("../assets/protection.png"),
    component: MyInsuranceLandingPage,
  },
  {
    id: 3,
    text: "360Health",
    img: require("../assets/360.png"),
    component: Dashboard360H,
  },
  {
    id: 4,
    text: "Support",
    img: require("../assets/help.png"),
    component: Support,
  },
];
