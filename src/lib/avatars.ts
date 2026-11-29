import heroRobot from "../assets/Robots/robot-jempol.webp";
import winkRobot from "../assets/Robots/robot-kedip.webp";
import phoneRobot from "../assets/Robots/robot-hp.webp";
import detectiveRobot from "../assets/Robots/robot-detektif.webp";
import waveRobot from "../assets/Robots/robot-sapa.webp";
import shieldRobot from "../assets/Robots/robot-perisai.webp";
import lockRobot from "../assets/Robots/robot-gembok.webp";
import bookRobot from "../assets/Robots/robot-baca.webp";
import happyRobot from "../assets/Robots/robot-senang.webp";
import shockedRobot from "../assets/Robots/robot-kaget.webp";

// Pilihan foto profil: semua maskot CegahScam, dipotong supaya kepala sampai dada terlihat di lingkaran.
export const AVATARS = [
  {
    id: "jempol",
    label: "Robot jempol",
    src: heroRobot,
    bg: "bg-[#DCE9FF]",
    img: "left-[47%] top-[10%] w-[121%]",
  },
  {
    id: "kedip",
    label: "Robot kedip",
    src: winkRobot,
    bg: "bg-[#D9F3EC]",
    img: "left-[50%] top-[10%] w-[114%]",
  },
  {
    id: "chat",
    label: "Robot pegang HP",
    src: phoneRobot,
    bg: "bg-[#FFE7D1]",
    img: "left-[60%] top-[9%] w-[114%]",
  },
  {
    id: "detektif",
    label: "Robot detektif",
    src: detectiveRobot,
    bg: "bg-[#EAE2FF]",
    img: "left-[44%] top-[-3%] w-[143%]",
  },
  {
    id: "sapa",
    label: "Robot menyapa",
    src: waveRobot,
    bg: "bg-[#FFF1C2]",
    img: "left-[45%] top-[10%] w-[121%]",
  },
  {
    id: "perisai",
    label: "Robot perisai",
    src: shieldRobot,
    bg: "bg-[#D6E8FF]",
    img: "left-[50%] top-[12%] w-[121%]",
  },
  {
    id: "gembok",
    label: "Robot gembok",
    src: lockRobot,
    bg: "bg-[#E1F0FA]",
    img: "left-[51%] top-[10%] w-[117%]",
  },
  {
    id: "baca",
    label: "Robot kutu buku",
    src: bookRobot,
    bg: "bg-[#FDE2EC]",
    img: "left-[51%] top-[3%] w-[111%]",
  },
  {
    id: "senang",
    label: "Robot senang",
    src: happyRobot,
    bg: "bg-[#DDF5D8]",
    img: "left-[50%] top-[5%] w-[125%]",
  },
  {
    id: "kaget",
    label: "Robot kaget",
    src: shockedRobot,
    bg: "bg-[#FFE0D6]",
    img: "left-[59%] top-[8%] w-[117%]",
  },
] as const;

export type AvatarId = (typeof AVATARS)[number]["id"];
