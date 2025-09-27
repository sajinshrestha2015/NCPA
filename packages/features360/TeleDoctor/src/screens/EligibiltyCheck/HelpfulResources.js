import React, { useState, useEffect } from 'react';
import { Alert, ScrollView, View } from 'react-native';

import { InsurancePlansData } from "../EligibiltyCheck/InsurancePlansData";
import { TextIconCardWithCTA } from "@metlife-one/cards";

import { styles } from './HelpfulResources.styles';

const HelpfulResources = () => {
    const [data, setData] = useState(InsurancePlansData);

    useEffect(() => {
        getData();
    }, []);

    //This could be its own hook/service in the future
    const getData = async () => {
        const url = ""; //PASS YOUR URL HERE in the future!

        if (url === "") {
            return setData(InsurancePlansData);
        } else {
            await axios(url)
                .then((response) => {
                    setData(response);
                })
                .catch((error) => console.error(error.data));
        }
    };
    return (
        <View style={styles.container}>
            <ScrollView
                horizontal={true}
                decelerationRate={"normal"}
                bounces={true}
                showsHorizontalScrollIndicator={false}
                centerContent>
                {data.map((item) => {
                    return (

                        <TextIconCardWithCTA
                            cardTitle={item?.name}
                            description={item?.description}
                            footerText={`Apply Now`}
                            icon={item?.icon}
                            onCustomEntryCardPress={() => Alert.alert(item?.name)}
                            customContainerStyle={styles.cardContainer}
                        />

                    )
                })}
            </ScrollView>
        </View>
    );
};


export default HelpfulResources;
