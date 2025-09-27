const cityOption = [
  "Achham",
  "Dolpa",
  "Mahottari",
  "Rupandehi",
  "Arghakhanchi",
  "Doti",
  "Makwanpur",
  "Salyan",
  "Baglung",
  "Eastern Rukum",
  "Manang",
  "Sankhuwasabha",
  "Baitadi",
  "Gorkha",
  "Morang",
  "Saptari",
  "Bajhang",
  "Gulmi",
  "Mugu",
  "Sarlahi",
  "Bajura",
  "Humla",
  "Mustang",
  "Sindhuli",
  "Banke",
  "Ilam",
  "Myagdi",
  "Sindhupalchok",
  "Bara",
  "Jajarkot",
  "Nawalpur",
  "Siraha",
  "Bardiya",
  "Jhapa",
  "Nuwakot",
  "Solukhumbu",
  "Bhaktapur",
  "Jumla",
  "Okhaldhunga",
  "Sunsari",
  "Bhojpur",
  "Kailali",
  "Palpa",
  "Surkhet",
  "Chitwan",
  "Kalikot",
  "Panchthar",
  "Syangja",
  "Dadeldhura",
  "Kanchanpur",
  "Parasi",
  "Tanahun",
  "Dailekh",
  "Kapilvastu",
  "Parbat",
  "Taplejung",
  "Dang",
  "Kaski",
  "Parsa",
  "Tehrathum",
  "Darchula",
  "Kathmandu",
  "Pyuthan",
  "Udayapur",
  "Dhading",
  "Kavrepalanchok",
  "Ramechhap",
  "Western Rukum",
  "Dhankuta",
  "Khotang",
  "Rasuwa",
  "Dhanusha",
  "Lalitpur",
  "Rautahat",
  "Dolakha",
  "Lamjung",
  "Rolpa",
];
const sortedAlphabeticallyCities = cityOption.sort((a, b) => {
  if (a < b) {
    return -1;
  }
  if (a > b) {
    return 1;
  }
  return 0;
});

export const citiesFormatted = () => {
  const citiesFormattedData = [];
  sortedAlphabeticallyCities.forEach((item, index) => {
    citiesFormattedData.push({
      label: item,
      value: item.toLowerCase(),
      sortOrder: index,
    });
  });

  return citiesFormattedData;
};
