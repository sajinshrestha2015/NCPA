import React from "react";
import {
  Text,
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
} from "react-native";
import { Accordian } from "@metlife-one/accordian";
import { COLORS } from "@metlife-one/colors";
import { fontFamily, fontSizes } from "@metlife-one/assets";
import { UnorderedList } from "./components/UnorderedList";

// {"\n"} = linebreak in native
const CustomeUnorderedList = ({ children }) => (
  <View
    style={{
      flexDirection: "row",
      marginVertical: 5,
      paddingRight: 16,
    }}
  >
    <Text style={[styles.content, { paddingRight: 10 }]}>{"\u2022"}</Text>
    <Text style={[[styles.content, {}]]}>{children}</Text>
  </View>
);

const PrivacyStatement = () => {
  const dialNumber = (number) => {
    let phoneNumber = `tel:${number}`;

    Linking.openURL(phoneNumber);
  };
  const emailLink = (link) => {
    let email = `mailto:${link}`;
    Linking.openURL(email);
  };
  return (
    <ScrollView>
      {/* Overview */}
      <Accordian title={"Overview"}>
        <View style={styles.wrapper}>
          <Text style={styles.content}>
            This Statement sets out how American Life Insurance Company
            (MetLife) may collect, use, transfer, disclose and retain your
            personal information when you apply to or subscribe to any of our
            products, financial services, value added services, wellness and
            health services and other services (hereinafter collectively
            referred to as “Services”) or communicate with us via our One by
            MetLife Nepal App and other applications linked to the One by
            MetLife Nepal App. In return, we may use this data to provide you
            with our Services, maintain our records or send you relevant
            information. This Statement applies to all Services provided by
            MetLife.
            {"\n"}
            {"\n"}
            For the purposes of this Privacy Statement, please note that:
          </Text>
          <CustomeUnorderedList>
            <Text style={styles.bold}>“MetLife”</Text> refers to American Life
            Insurance Company (MetLife) and its Parent Company, direct and
            indirect subsidiaries, associates, affiliates and or related
            companies.
          </CustomeUnorderedList>
          <CustomeUnorderedList>
            <Text style={styles.bold}>“Personal Information”</Text>refers to any
            information which relates directly or indirectly to you and/or your
            transactions with us. With respect to MetLife’s business that can
            include information such as your caste, birth certificate, marital
            status, education or academic qualification, address, telephone or
            address of electronic letter (email), passport, citizenship
            certificate, national identity card number, driving license, thumb
            impressions, blood group, fingerprints, but in unusual situations
            could also include your ethnicity, origin, religion, color, voter
            identity card, any other identity card issued by a public body, a
            letter sent or received to or from anybody mentioning your personal
            information, retina of eye or other biometric information, criminal
            background or description of the sentence imposed for a criminal
            offence, related documents and any other information that shall be
            deemed to be personal information under the Privacy Laws of Nepal
            from time to time.
          </CustomeUnorderedList>
          <CustomeUnorderedList>
            <Text style={styles.bold}>“Sensitive Personal Information”</Text>
            refers to information relating to your political affiliation,
            religious faith or belief, physical or mental health or condition,
            sexual orientation or event relating to sexual life or details
            relating to property. We may collect Sensitive Personal Information
            related to your health, when you apply for our Services.
          </CustomeUnorderedList>
          <Text style={styles.content}>
            Your privacy is therefore important to us and we are committed to
            protecting your Personal Information and Sensitive Information
            (collective “Personal Data”) by collecting and using your Personal
            Data in accordance with the privacy laws of Nepal.
          </Text>
        </View>
      </Accordian>
      <Accordian
        title={
          "Purpose for collection, use, transfer, disclosure and retention of your Personal Data"
        }
      >
        <View style={styles.wrapper}>
          <Text style={styles.content}>
            In order to enable us to deal with your inquiries, open and operate
            an insurance policy for you or to provide you with our Services, we
            may be required to collect, use, transfer, disclose and retain (i.e.
            “process”) your personal and/or financial information.
            {"\n"}
            {"\n"}
            It is necessary for customers and other individuals (including
            without limitation the insured persons and beneficiaries) to supply
            MetLife with Personal Data in connection with the purchase and
            continuation of the insurance policies with MetLife, provision of
            insurance and financial services and compliance with any laws,
            regulations, codes or guidelines issued by regulatory or other
            authorities by MetLife.
            {"\n"}
            {"\n"}
            Personal Data are to be collected from customers or prospective
            customers in the ordinary course or during the continuation of the
            business relationship between the customers and MetLife.
            {"\n"}
            {"\n"}
            Failure to supply such Personal Data may result in MetLife being
            unable to offer or continue the insurance policies, provide
            insurance, financial products, health related services and continue
            the business relationship between the customers and MetLife.
          </Text>
        </View>
      </Accordian>
      <Accordian title={"How we obtain your Personal Data"}>
        <View style={styles.wrapper}>
          <Text style={styles.content}>
            We may collect Sensitive Personal Information related to your
            health, when you apply for our Services.
            {"\n"}
            {"\n"}
            We may also obtain your Personal Data from the following sources:
          </Text>
          <UnorderedList
            texts={[
              "your relationship with us, for example information provided by you in application forms when applying for our Services, when transacting on your insurance policy, when using our online or electronic services, when taking part in customer surveys, competitions and promotions.",
              "your verbal, written, telephonic and/or electronic communications with us or our authorized agents;",
              "third parties connected with you, such as your employer, joint policy owner, other partners in your partnership, or through our corporate customers or corporate security providers where you are a director, shareholder, officer or authorized signatory;",
              "analysis and research on the way you use and manage your insurance policy(ies) with us;",
              "your access and use of our services, transactions you make and payments effected through your insurance policy(ies);",
              "images captured by closed circuit television (CCTV) cameras at our branches and office premises or third party premises (where our self-service terminals are located), when you visit our branches or office premises or use our self-service terminals at third party premises;",
              "credit reporting agencies and publicly available sources such as through searches at relevant government authorities or agencies; and/or",
              "any other sources which you have given your consent to disclose information relating to you and/or where not otherwise restricted.",
            ]}
          ></UnorderedList>
          <Text style={styles.content}>
            When you provide Personal Data related to third parties to us, such
            as your next of kin or nominees, you confirm that you have obtained
            their consent or are otherwise entitled to provide their Personal
            Data to us.
            {"\n"}
            {"\n"}
            The Personal Data we collect can be either mandatory or optional.
            Mandatory Personal Data consists of your information that we require
            so that we can provide you with the required Services. If you do not
            provide us with the mandatory Personal Data, we will not be able to
            provide you with those Services. Optional Personal Data consists of
            your information that is not obligatory to be provided to us. If you
            do not wish to provide your optional Personal Data, you may still
            apply for our Services. Mandatory and optional Personal Data may
            differ for our various Services and these will be indicated in the
            application forms of our Services.
          </Text>
        </View>
      </Accordian>
      <Accordian title={"Use of your Personal Data"}>
        <View style={styles.wrapper}>
          <Text style={styles.content}>
            Your Personal Data may be collected and/or used by MetLife and/or
            transferred, disclosed to the entities or individuals for the
            following purposes:
          </Text>
          <UnorderedList
            texts={[
              "processing applications for insurance products or services, as well as any changes, cancellations, renewals, reinstatements, and any other relevant matters;",
              "verifying customers’ identities and background, and establishing customers financial standing and creditworthiness for insurance or financial products or services and ensuring ongoing due diligence of the customers;",
              "facilitating the daily operation of the Services provided by MetLife, including without limitation arranging insurance contracts, managing customers’ accounts, monitoring sum assured, performing ongoing and future administration and assessment and underwriting any insurance policy issued by MetLife;",
              "establish the condition of health for customers who wish to procure insurance policies offered by us;",
              "assess your eligibility or suitability for our products which you had applied for and to verify your identity or financial standing.",
              "to notify you of more and up to-date information such as improvements and new features to the existing Services, development of new Services, competitions, promotions and offers from MetLife or third party business partners which may be of interest to you;",
              "manage and maintain your insurance policy(ies) through regular updates, consolidation and improving the accuracy of our records. In this manner we can respond to your enquiries, complaints and to generally resolve disputes quickly so that we can improve our business and your relationship with us;",
              "conduct research for analytical purposes, data mining and analyses of your transactions /use of Services to better understand your current financial/investment position and future needs. We will also produce data, reports and statistics from time to time.",
            ]}
          />
          <Text style={styles.content}>
            However, such information will be aggregated so that your identity
            will remain confidential;
          </Text>
          <UnorderedList
            texts={[
              "comply with the requirements of any law and regulations binding on us such as conducting anti money laundering checks, crime detection/prevention, prosecution, protection and security;",
              "enforcement of our rights to recover any debt owing to us, including transferring or assigning our rights, interests and obligations under any of your agreement with us;",
              "perform shared services within MetLife such as audit, compliance, legal, human resource, finance and risk management;",
              "outsourcing of business and back-room operations within MetLife; and",
              "providing and designing any Services;",
              "enforcing the customers’ obligations under the insurance contracts including without limitation collection of insurance premiums and identification documents;",
              "marketing Services (including without limitation reward, loyalty or privilege programs or members’ club) of MetLife, or of any of its parent companies, subsidiaries, affiliates, related companies or group companies, or partnering banking and/or financial services providers and telecommunications and social media companies or entities, by mail, fax, electronic mail or other means of communications, or telephone calls addressed to the customers, in respect of which MetLife may or may not be remunerated (collectively “ Direct Marketing Purposes”);",
              "processing (including but not limited to investigating and analyzing) any claim under any insurance policy issued by MetLife and any credit, medical security and underwriting checks;",
              "matching Personal Data (including without limitation sum assured) to determine and recommend any Services that may be of customers’ interest;",
              "creating and maintaining MetLife’s customer profile and segregation and business model and performing risk management;",
              "complying with the compliance program and internal policies of MetLife and with all laws, regulations, codes or guidelines issued by regulatory or other authorities binding to MetLife or its parent companies, subsidiaries, affiliates, related companies or group companies;",
              "meeting any disclosure requirements imposed by laws, regulations, codes or guidelines issued by regulatory or other authorities on or binding to MetLife, or of any of its parent companies, subsidiaries, affiliates, related companies or group companies, or partnering banking and/or financial services providers and telecommunications and social media companies or entities;",
              "comparing Personal Data of the customers and other individuals for de-duplication, sum assured monitoring, credit-checking, data verification or otherwise producing or verifying data, whether or not for the purpose of taking adverse action against the customers;",
              "maintaining a history of the customers (whether or not there exists any relationship between the customers and MetLife) for present and future reference;",
              "providing customer services (including but not limited to processing enquiries and complaints, performing policy review or needs analysis);",
              "for providing health services via our One by MetLife Nepal App and other applications linked to the App to its customers or prospective customers (where applicable), including but not limited to processing enquiries and complaints, performing review or need analysis;",
              "performing marketing research or survey or analysis or statistics which may be beneficial to the improvement of customer services and daily operation and provision of the Services by MetLife or of any of its parent companies, subsidiaries, affiliates, related companies or group companies, or partnering banking and/or financial services providers and telecommunications and social media companies or entities;",
              "communicating with the customers via telephone, mail, e-mail, facsimile or any other means of communications;",
              "evaluating the policy intended to be the subject of reinsurance by an actual or proposed reinsurer of MetLife;",
              "conducting medical or health reference checks;",
              "exercising any right of subrogation or any other right given to MetLife under the insurance policies;",
              "any other purpose(s) that is required or permitted by any law, regulations, standards, guidelines, code of practice and/or by relevant regulatory authorities.",
            ]}
          />
          <Text style={styles.content}>
            We will provide additional notice or seek your consent before using
            your Personal Data for a purpose other than those that are set out
            in this Privacy Statement and/or in the terms of any of your
            agreement(s) with MetLife.
          </Text>
        </View>
      </Accordian>
      <Accordian title={"Disclosure of Your Personal Data"}>
        <View style={styles.wrapper}>
          <Text style={styles.content}>
            As part of providing you with our Services we may be required to
            disclose certain information about you and/or your accounts,
            facility(ies) and/or insurance policy(ies) with us to the following
            third parties:
          </Text>
          <UnorderedList
            texts={[
              "our product distributors, authorized agents, and service providers who assist us in processing, administering, fulfilling transactions or providing services to you on our behalf, or to fulfill value added services that you have requested; insurance companies and intermediaries of MetLife;",
              "our external professional advisors and consultants who provide services to us, for the purposes of our business, operational, legal and regulatory requirements;",
              "any person(s) authorized or appointed by you to give instructions to us on your behalf such as your employer, family member making a claim on your behalf, agents, accountants, auditors, lawyers, financial advisers, brokers and intermediaries;",
              "Other insureds or beneficiaries on your policy;",
              "If you have an online account with MetLife, others that you allow to access this account;",
              "any person(s) connected to the enforcement or preservation of any of our rights or transferring the rights, interests and obligations under your insurance policy(ies) with us;",
              "any third party(ies) arising from assignment of your insurance policy with us, sale of debts, acquisition or sale of any company by MetLife provided that the recipient uses your information for the same purpose(s) as it was originally supplied to us and/or used by us;",
              "insurance broker(s), re-insurers and in the event of default of a facility granted to you, to debt collection agencies;",
              "any parent companies, subsidiaries, affiliates, related companies or group companies of MetLife in which you had earlier subscribed to a Service, to other MetLife Companies, for marketing of their products and services that may be of interest to you; and/or",
              "any competent authority(ies) and/or regulator(s) for the performance of their functions subject at all times to any laws (including regulations, standards, guidelines, and/or obligations) applicable to MetLife, or its parent companies, subsidiaries, affiliates, related companies or group companies.",
              "partnering banking and/or financial services providers, telecommunications companies or entities, social media companies or entities of MetLife for the purpose of fulfilling the transactions required by you;",
              "call centres, mailing houses, research house, data processing companies engaged by MetLife;",
              "debt collection agencies, credit reference agencies, any financial institution or credit / charge card issuer related to premium payment account engaged by MetLife;",
              "professional advisors, reinsurance and claims investigation company, any loss adjusters, providers of risk intelligence engaged by MetLife;",
              "persons or entities which provides administration, operational, technical, data-processing, marketing and promotion, research, payment, printing, redemption, information technology, hosting, mailing, and telecommunications, customer service, and reward, loyalty or privileges programs or club membership support to MetLife;",
              "any relevant industry association or federation, and any member or committee of such association or federation, any governmental and judicial bodies, and tax authorities or regulators, any person to whom MetLife or its parent companies, subsidiaries, affiliates, related companies or group companies is required to transfer and make disclosure of the relevant Personal Data; and",
              "other parties as notified to the customers at the time of collection.",
            ]}
          />
        </View>
      </Accordian>
      <Accordian
        title={
          "Your Personal Data may be transferred to a location outside Nepal"
        }
      >
        <View style={styles.wrapper}>
          <Text style={styles.content}>
            Without compromising the confidentiality of any Personal Data
            MetLife may provide any such Personal Data to the following parties
            outside Nepal (the “Recipients”) for any of the purposes set out in
            this Statement, in respect of which MetLife may or may not be
            remunerated.
          </Text>
          <UnorderedList
            texts={[
              "when the vendor or service provider providing various types of services to us (including data storage services), is based in a location outside Nepal, in which instance, we will take reasonable precautions to ensure that such vendor or service provider has the relevant technical and organizational security measures to protect Personal Data;",
              "for the purposes of legal proceedings outside Nepal and for us to obtain legal advice or to defend our legal rights;",
              "to any competent authority(ies) and/or regulator(s) for the performance of their functions subject at all times to any laws (including regulations, standards, guidelines, and/or obligations) applicable to MetLife, or its parent companies, subsidiaries, affiliates, related companies or group companies.",
            ]}
          />
        </View>
      </Accordian>
      <Accordian title={"Retention of your Personal Data"}>
        <View style={styles.wrapper}>
          <Text style={styles.content}>
            Your Personal Data will be retained in compliance with this Privacy
            Statement and/or the terms and conditions of your agreement(s) with
            any parent companies, subsidiaries, affiliates, related companies or
            group companies of MetLife for the duration of your relationship or
            for such period required by the laws and to protect the interest of
            both MetLife and you. Such retention is also necessary as required
            by law or in accordance with our internal policies and the
            prevailing laws.
            {"\n"}
            {"\n"}
            MetLife takes all practicable steps to:-
          </Text>
          <UnorderedList
            texts={[
              "ensure the accuracy of Personal Data and to erase such Personal Data after fulfillment of the purposes as set out in this Statement;",
              "erase Personal Data no longer required for the purposes as set out in this Statement unless prohibited under any law or public interest requires otherwise;",
              "ensure that Personal Data is protected against unauthorized or accidental access, processing, erasure, loss or use other than such purposes as set out in this Statement;",
              "ensure that Personal Data will be kept in a secure manner and not be kept longer than necessary for the purposes as set out in this Statement;",
              "comply with all the relevant requirements under the Privacy Act.",
            ]}
          />
        </View>
      </Accordian>
      <Accordian title={"Security of Your Personal Data"}>
        <View style={styles.wrapper}>
          <Text style={styles.content}>
            We place great importance in ensuring the security and
            confidentiality of your Personal Data and regularly review and
            implement up-to-date technical and organizational security measures
            when processing your Personal Data.
          </Text>
        </View>
      </Accordian>
      <Accordian
        title={
          "Exercising your choice in respect of the disclosure and use of your personal Data for purposes of marketing"
        }
      >
        <View style={styles.wrapper}>
          <Text style={styles.content}>
            You may exercise your choice in respect of the disclosure and use of
            your Personal Data with us. In the event you choose not to receive
            any marketing material(s) from us or any of our third party business
            partners, you may either (i) contact us at the contact details
            provided below; or (ii) by choosing to opt out from receiving
            marketing material, a choice provided for in the relevant
            application/proposal forms of our Services.
            {"\n"}
            {"\n"}
            Please note that:
          </Text>
          <UnorderedList
            texts={[
              "irrespective of the choice you make in relation to the above, you may still contact us subsequently through the channels provided below in order to change your choice. Your latest choice communicated to us will apply. We shall update your most recent marketing preference in our database within a reasonable period of time after we receive the communication of your choice;",
              "we may not be able to remove your Personal Data from the databases of third party business partners with whom we have already shared your Personal Data, when you had provided your express consent earlier;",
              "certain communications such as our statements of account, correspondence and websites may contain standard information regarding our other Services that cannot be removed without affecting the delivery/provision of our Services, the operation of your account(s) and/or facility(ies) with us, and/or additional costs to you.",
            ]}
          />
        </View>
      </Accordian>
      <Accordian title={"Outsourcing Arrangements"}>
        <View style={styles.wrapper}>
          <Text style={styles.content}>
            Personal Data may be processed by MetLife, its affiliates and
            third-party service providers in Nepal and outside Nepal for any of
            the purposes set out in this Statement. To the extent that Personal
            Data is processed by an affiliate or third-party service provider,
            MetLife takes steps to procure that such affiliate or third party
            employs adequate information security measures to comply with the
            applicable data privacy laws. Outsourcing arrangements are subject
            to due diligence and ongoing monitoring to ensure an adequately high
            standard of data privacy protection throughout the life of the
            outsourcing.
          </Text>
        </View>
      </Accordian>
      <Accordian title={"Foreign Tax Reporting Obligations"}>
        <View style={styles.wrapper}>
          <Text style={styles.content}>
            The Personal Data may be transmitted by MetLife to the Inland
            Revenue Department or any other relevant domestic or foreign tax
            authority of another jurisdiction related to tax reporting
            obligations.
          </Text>
        </View>
      </Accordian>
      <Accordian
        title={
          "Additional information for One by MetLife Nepal App and Devices (Access to location, built in camera and folders)"
        }
      >
        <View style={styles.wrapper}>
          <Text style={styles.content}>
            We may, only after obtaining your permission from our One by MetLife
            Nepal App and other applications linked to the App and devices to
            allow/enable access to your location, track your location only for
            the purpose of assisting you in finding our nearest MetLife Office
            addresses. Your Location will not be stored, transferred or
            replicated by us for any other use and purpose.
            {"\n"}
            {"\n"}• Built in camera and folders
            {"\n"}
            {"\n"}
            Subject to obtaining your permission from our applications and
            devices to allow/enable access the built-in camera and folders
            stored in your computer, tablet or smartphone, we may use your
            camera and folders for the purpose of enabling face- id login option
            and capturing, scanning, uploading and submitting documents through
            our applications and devices.
          </Text>
        </View>
      </Accordian>
      <Accordian title={"Revisions to the Privacy Policy Statement"}>
        <View style={styles.wrapper}>
          <Text style={styles.content}>
            Our Privacy Policy Statement may be revised from time to time and if
            there is/are any revision(s), it will be posted on our website
            and/or other means of communication deemed suitable by us. However,
            any revision(s) will be in compliance with the Privacy laws and
            regulations of Nepal.
          </Text>
        </View>
      </Accordian>
      <Accordian title={"Your Rights to Access and Correct Personal Data"}>
        <View style={styles.wrapper}>
          <Text style={styles.content}>
            Any request for access to Personal Data or correction of Personal
            Data, or for information regarding policies and practices and kinds
            of Personal Data held can be addressed in writing to:
            {"\n"}
            {"\n"}
            MetLife c/o The Data Privacy Officer
            {"\n"}
            {"\n"}
            Narayani Complex, Pulchowk, Lalitpur,PO Box: 11590
            {"\n"}
            {"\n"}
            Toll Free:{" "}
            <Text
              onPress={() => {
                dialNumber(16600155555);
              }}
              style={{
                color: COLORS.blue2,
                fontFamily: fontFamily.NotoSans.Bold,
              }}
            >
              1660-01-55555 (NTC)
            </Text>
            , Fax:
            <Text
              onPress={() => {
                dialNumber(+97715555173);
              }}
              style={styles.link}
            >
              +977-1-5555173
            </Text>
            {"\n"}
            {"\n"}
            <Text
              onPress={() => {
                dialNumber(+97715555166);
              }}
              style={styles.link}
            >
              +977-1-5555166
            </Text>
            , Call Center No:{" "}
            <Text
              onPress={() => {
                dialNumber(+97715970166);
              }}
              style={styles.link}
            >
              +977-1-5970166
            </Text>
            {"\n"}
            {"\n"}
            <Text
              style={styles.link}
              onPress={() => {
                emailLink("service-nepal@metlife.com.np");
              }}
            >
              service-nepal@metlife.com.np
            </Text>
          </Text>
          <Text style={styles.content}>
            While making an application for correction of Personal Data you are
            required to submit the details as to why such correction is required
            along with the required documents to prove the request.
            {"\n"}
            {"\n"}
            Please note that we may withhold access to your Personal Data in
            certain situations, for example when we are unable to confirm your
            identity, where the information requested is of a confidential
            commercial nature or when there are repeated requests for the same
            information. Nevertheless, we will notify you of the reason(s) for
            not being able to agree to your request. We may also request for
            more documentary evidence to avoid incidence of fraud and/or
            inaccurate information.
            {"\n"}
            {"\n"}
            In order to enable us to serve you better, we seek your assistance
            to continuously keep your Personal Data up to-date.
            {"\n"}
            {"\n"}
            If any individual has any questions concerning this Statement, or if
            the customer does not wish to receive any direct marketing
            promotions or offers from MetLife, please contact the Data Privacy
            Officer of MetLife at Narayani Complex, Pulchowk, Lalitpur, Nepal.
          </Text>
        </View>
      </Accordian>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  content: {
    textAlign: "left",
    letterSpacing: -0.16,
    lineHeight: 23,
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: fontSizes.body,
    color: COLORS.darkestgray,
  },
  bold: {
    fontFamily: fontFamily.NotoSans.Bold,
  },
  link: {
    color: COLORS.blue2,
    fontFamily: fontFamily.NotoSans.Bold,
  },
});

export { PrivacyStatement };
