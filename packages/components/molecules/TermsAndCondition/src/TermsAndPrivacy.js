import React from 'react'
import { View } from "react-native";
import { HeaderInnerPage } from "@metlife-one/header";
import { TandC, PrivacyStatement } from "@metlife-one/termsandcondition";

const TermsAndPrivacy = ({ route }) => {
    const { type, title } = route.params??{}

    return (
        <View style={{ flex: 1 }}>
            <HeaderInnerPage
                title={title}
                onPressBack={() => navigation.goBack()}
                showCloseButton={false}
            />
            {type.toLowerCase() == 'terms' && <TandC />}
            {type.toLowerCase() == 'privacy' && <PrivacyStatement />}
        </View>
    )
}

export { TermsAndPrivacy }