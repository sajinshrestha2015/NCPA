import Config from "react-native-config";

export const provinces = [
  {
    name: "Province No. 1",
    districts: [
      {
        name: "Bhojpur",
        agencies: [],
      },
      {
        name: "Dhankuta",
        agencies: [],
      },
      {
        name: "Ilam",
        agencies: ["Ilam Office"],
      },
      {
        name: "Jhapa",
        agencies: ["Damak Office", "Birtamode Office"],
      },
      {
        name: "Khotang",
        agencies: [],
      },
      {
        name: "Morang",
        agencies: ["Biratnagar Branch Office"],
      },
      {
        name: "Okhaldhunga",
        agencies: [],
      },
      {
        name: "Panchthar",
        agencies: [],
      },
      {
        name: "Sankhuwasabha",
        agencies: [],
      },
      {
        name: "Solukhumbu",
        agencies: [],
      },
      {
        name: "Sunsari",
        agencies: ["Dharan Office", "Itahari Office"],
      },
      {
        name: "Taplejung",
        agencies: [],
      },
      {
        name: "Tehrathum",
        agencies: [],
      },
      {
        name: "Udayapur",
        agencies: ["Katari Office", "Gaighat Office"],
      },
    ],
  },
  {
    name: "Madhesh",
    districts: [
      {
        name: "Parsa",
        agencies: ["Birgunj Office"],
      },
      {
        name: "Bara",
        agencies: [],
      },
      {
        name: "Rautahat",
        agencies: [],
      },
      {
        name: "Sarlahi",
        agencies: [],
      },
      {
        name: "Dhanusha",
        agencies: ["Janakpur Office"],
      },
      {
        name: "Siraha",
        agencies: ["Lahan Office"],
      },
      {
        name: "Mahottari",
        agencies: [],
      },
      {
        name: "Saptari",
        agencies: [],
      },
    ],
  },
  {
    name: "Bagmati",
    districts: [
      {
        name: "Sindhuli",
        agencies: [],
      },
      {
        name: "Ramechhap",
        agencies: [],
      },
      {
        name: "Dolakha",
        agencies: [],
      },
      {
        name: "Bhaktapur",
        agencies: ["Bhaktapur Office"],
      },
      {
        name: "Dhading",
        agencies: [],
      },
      {
        name: "Kathmandu",
        agencies: [
          "Kantipath Office",
          "Minbhawan Office",
          "Kamalpokharai Office",
          "Thapathali Office",
          "Thamel Office",
          "Boudhar Office",
          "Ravi Bhawan Office",
        ],
      },
      {
        name: "Kavrepalanchok",
        agencies: ["Banepa Office"],
      },
      {
        name: "Lalitpur",
        agencies: ["Pulchowk Office", "Jawalakhel Office"],
      },
      {
        name: "Nuwakot",
        agencies: [],
      },
      {
        name: "Rasuwa",
        agencies: [],
      },
      {
        name: "Sindhupalchok",
        agencies: [],
      },
      {
        name: "Chitwan",
        agencies: ["Narayangadh Branch Office"],
      },
      {
        name: "Makwanpur",
        agencies: ["Hetauda Office"],
      },
    ],
  },
  {
    name: "Gadaki",
    districts: [
      {
        name: "Baglung",
        agencies: [],
      },
      {
        name: "Gorkha",
        agencies: [],
      },
      {
        name: "Kaski",
        agencies: ["Pokhara Branch Office"],
      },
      {
        name: "Lamjung",
        agencies: [],
      },
      {
        name: "Manang",
        agencies: [],
      },
      {
        name: "Mustang",
        agencies: [],
      },
      {
        name: "Myagdi",
        agencies: [],
      },
      {
        name: "Nawalpur",
        agencies: [],
      },
      {
        name: "Parbat",
        agencies: [],
      },
      {
        name: "Syangja",
        agencies: [],
      },
      {
        name: "Tanahun",
        agencies: [],
      },
    ],
  },
  {
    name: "Lumbini",
    districts: [
      {
        name: "Kapilvastu",
        agencies: [],
      },
      {
        name: "Parasi",
        agencies: ["Bardaghat Office"],
      },
      {
        name: "Rupandehi",
        agencies: ["Butwal Branch Office", "Bhairahawa Office"],
      },
      {
        name: "Arghakhanchi",
        agencies: [],
      },
      {
        name: "Gulmi",
        agencies: [],
      },
      {
        name: "Palpa",
        agencies: ["Palpa Office"],
      },
      {
        name: "Dang",
        agencies: ["Dang Office"],
      },
      {
        name: "Pyuthan",
        agencies: [],
      },
      {
        name: "Rolpa",
        agencies: [],
      },
      {
        name: "Eastern Rukum",
        agencies: [],
      },
      {
        name: "Banke",
        agencies: ["Nepalgunj Office"],
      },
      {
        name: "Bardiya",
        agencies: [],
      },
    ],
  },
  {
    name: "Karnali",
    districts: [
      {
        name: "Western Rukum",
        agencies: [],
      },
      {
        name: "Salyan",
        agencies: [],
      },
      {
        name: "Dolpa",
        agencies: [],
      },
      {
        name: "Humla",
        agencies: [],
      },
      {
        name: "Jumla",
        agencies: [],
      },
      {
        name: "Kalikot",
        agencies: [],
      },
      {
        name: "Mugu",
        agencies: [],
      },
      {
        name: "Surkhet",
        agencies: ["Surkhet Office"],
      },
      {
        name: "Dailekh",
        agencies: [],
      },
      {
        name: "Jajarkot",
        agencies: [],
      },
    ],
  },
  {
    name: "Sudurpaschim",
    districts: [
      {
        name: "Kailali",
        agencies: ["Dhangadi Branch Office", "Tikapur Office"],
      },
      {
        name: "Achham",
        agencies: [],
      },
      {
        name: "Doti",
        agencies: [],
      },
      {
        name: "Bajhang",
        agencies: [],
      },
      {
        name: "Bajura",
        agencies: [],
      },
      {
        name: "Kanchanpur",
        agencies: ["Mahendranagar Office"],
      },
      {
        name: "Dadeldhura",
        agencies: [],
      },
      {
        name: "Baitadi",
        agencies: [],
      },
      {
        name: "Darchula",
        agencies: [],
      },
    ],
  },
];

export const education = [
  {
    label: "Secondary Education Examination (SEE)",
    value: "Secondary Education Examination (SEE)",
  },
  {
    label: "Higher Secondary Education Level",
    value: "Higher Secondary Education Level",
  },
  {
    label: "Bachelor",
    value: "Bachelor",
  },
  {
    label: "Masters",
    value: "Masters",
  },
  {
    label: "PhD",
    value: "PhD",
  },
  {
    label: "Vocational",
    value: "Vocational",
  },
];

export const API_ENDPOINT = Config.API_URL +`/become-agent/v1/becomeagent/email-notification`;