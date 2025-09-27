import axios from "axios";
export const opinatDecode1 = (
  internal_code,
  success = () => {},
  failure = () => {}
) => {
  var SHA256 = require("crypto-js").SHA256;
  var MD5 = require("crypto-js").MD5;

  let user = "interface_mtlnepal"; // Backoffice user provider
  let wave_id = "113685"; // Get it from the survey URL (oleada)
  let nif = "MTL09"; //Get it from the survey URL (nif)

  let password = "L6W6k!j!qcFAYf"; // password of Backoffice user which remains same and shouldnot be changed

  //One Day Frequency
  // https://bo-emea.opinat.com/index.php/survey/noapiqr?user=interface_mtlnepal&pass=dd7cdae3f63540c1b4b91a51552b4e2207c62176c186df0ede339bb88b529975&nif=MTL09&centro=9655&campanya=4774&oleada=113685&idm=en&codi_intern=1

  //Home Testing
  //https://bo-emea.opinat.com/index.php/survey/noapiqr?user=interface_mtlnepal&pass=328ef1a04f7888eaf49c148a10678b66cf0be20c301959a788da82833dc78a4c&nif=MTL09&centro=9655&campanya=4770&oleada=113681&idm=en&codi_intern=1

  let shapassword = SHA256(
    user +
      "co" +
      wave_id +
      "cen" +
      nif +
      "ci" +
      internal_code +
      "tp" +
      MD5(password).toString()
  ).toString();

  const sha_password = shapassword;
  fetch(
    "https://bo-emea.opinat.com/index.php/ws/rest-checkdayswoq/checkdayswoq",
    {
      method: "POST", // Specify the method
      headers: {
        "Content-Type": "application/json", // Set the headers
        Authorization: "Bearer ", // (Optional) Set auth token if needed
      },
      body: JSON.stringify({
        client: {
          username: user,
          calc_password: sha_password,
          nif: nif,
        },
        check: {
          wave_id: wave_id,
          internal_code: internal_code,
        },
      }), // Convert the data to a JSON string
    }
  )
    .then((response) => response.json()) // Parse the JSON from the response
    .then((data) => {
      const d = JSON.parse(data);
      console.log("Success:", d); // Handle the response data
      if (d?.status == "OK") {
        success();
      } else {
        failure();
      }
    })
    .catch((error) => {
      failure();
      console.error("Error:", error); // Handle any errors
    });
};
export const opinatConstants = {
  health_risk_assement: "QR Health Risk Assessment campaigns",
  home_medical_test_campain: "QR At-home Medical Test campaign",
  visit_doctor_campain: "QR Visit a Doctor campaign",
  general_doctor_teleconsultation_campaign:
    "QR General Doctor tele-Consultation campaign",
  home_medicine_delivery_campaign: "QR Home Medicine Delivery campaign",
  life_card_campaign: "QR Life Card campaign",
  premium_calculator_campaign: "QR Premium Calculator campaign",
  become_an_agent_campaign: "QR Become An Agent campaign",
  payment_journey_campaign: "QR Payment Journey campaign",
  homepage_campaign: "QR Homepage campaign",
};

export const opinatDecode = async ({
  campaignName,
  subscriberId,
  success = () => {},
  failure = () => {},
}) => {
  console.log(campaignName, subscriberId, "campaign, subscriberId");
  let api = `http://opinat.peacenepal.com/opinat/v1/get-opinat-submit-url`;
  try {
    // Please comment error line lines and uncomment other commented lines.
    throw new Error("");

    // let response = await axios.get(api, {
    //   params: {
    //     campaignName,
    //     subscriberId,
    //   },
    //   headers: {
    //     "X-referenceId": subscriberId,
    //   },
    // });
    // console.log(response, "ressss");
    // if (response?.data?.data?.canSubmit) {
    //   success(response);
    // } else {
    //   failure();
    // }
    // return response;
  } catch (e) {
    console.log(e, "<----e");
    failure(e);
  }
};
