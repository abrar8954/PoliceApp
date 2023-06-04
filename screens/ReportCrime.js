import { StyleSheet, Text, View, TextInput, Image, ScrollView, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { Dropdown } from 'react-native-element-dropdown';

const data = [
    { label: 'Item 1', value: '1' },
    { label: 'Item 2', value: '2' },
    { label: 'Item 3', value: '3' },
    { label: 'Item 4', value: '4' },
    { label: 'Item 5', value: '5' },
    { label: 'Item 6', value: '6' },
    { label: 'Item 7', value: '7' },
    { label: 'Item 8', value: '8' },
];

const ReportCrime = () => {
    const [value, setValue] = useState(null);
    const [isFocus, setIsFocus] = useState(false);
    const inform = 'Read cloud security best practices, including tips on data protection and SaaS security. Learn how to implement cloud computing security services to protect cloud workloads.Read cloud security best practices, including tips on data protection and SaaS security. Learn how to implement cloud computing security services to protect cloud workloads.'
    return (
        <View style={{backgroundColor: 'white'}}>
            <ScrollView >


                <View style={styles.mainContainer}>
                    <Text style={{ color: '#000', fontWeight: '500', fontSize: 30, marginLeft: 20, marginTop: 8 }}>Information about </Text>
                    <Text style={{ color: '#000', fontWeight: '500', fontSize: 30, marginLeft: 20 }}>Complaint </Text>
                    <TextInput placeholder='Title' style={{ alignSelf: 'center', width: '90%', height: 58, borderWidth: 1, marginTop: 30, paddingLeft: 20, }} />
                    {/* <TextInput placeholder='jane@example.com' style={{ alignSelf: 'center', width: '90%', height: 58, borderWidth: 1, marginTop: 30, paddingLeft: 20, }} />
                    <TextInput placeholder='jane@example.com' style={{ alignSelf: 'center', width: '90%', height: 58, borderWidth: 1, marginTop: 30, paddingLeft: 20, }} /> 
                    */}
                    <Dropdown
                        style={[styles.dropdown, { alignSelf: 'center', width: '90%', height: 58, borderWidth: 1, marginTop: 30, paddingLeft: 20, }]}
                        placeholderStyle={styles.placeholderStyle}
                        selectedTextStyle={styles.selectedTextStyle}
                        inputSearchStyle={styles.inputSearchStyle}
                        iconStyle={styles.iconStyle}
                        data={data}
                        search
                        maxHeight={300}
                        labelField="label"
                        valueField="value"
                        placeholder={'Category'}
                        searchPlaceholder="Search..."
                        value={value}
                        onFocus={() => setIsFocus(true)}
                        onBlur={() => setIsFocus(false)}
                        onChange={item => {
                            setValue(item.value);
                            setIsFocus(false);
                        }}

                    />
                    <Dropdown
                        style={[styles.dropdown, { alignSelf: 'center', width: '90%', height: 58, borderWidth: 1, marginTop: 30, paddingLeft: 20, }]}
                        placeholderStyle={styles.placeholderStyle}
                        selectedTextStyle={styles.selectedTextStyle}
                        inputSearchStyle={styles.inputSearchStyle}
                        iconStyle={styles.iconStyle}
                        data={data}
                        search
                        maxHeight={300}
                        labelField="label"
                        valueField="value"
                        placeholder={'Location'}
                        searchPlaceholder="Search..."
                        value={value}
                        onFocus={() => setIsFocus(true)}
                        onBlur={() => setIsFocus(false)}
                        onChange={item => {
                            setValue(item.value);
                            setIsFocus(false);
                        }}

                    />
                    <TextInput placeholder='Details about Complaints...' style={{ alignSelf: 'center', width: '90%', height: 110, borderWidth: 1, marginTop: 30, paddingLeft: 20, fontWeight: '500' }} />



                    <View style={styles.btnContainer}>
                        <Image source={require('../assests/addPh.png')} style={{ alignSelf: 'center', marginTop: '2%', marginBottom: '2%', width: 35, height: 35 }} />
                        <Text style={{ color: '#000', fontWeight: '800', marginLeft: 8 }}>add a photo</Text>
                    </View>
                </View>

                <TouchableOpacity style={{ marginTop: 20, backgroundColor: 'black', justifyContent: 'center', alignItems: 'center', height: 70, borderRadius: 6, width: '90%', alignSelf: 'center' }}>
                    <Text secureTextEntry={true} style={{ color: 'white', fontSize: 18, fontWeight: '600' }}>SUBMIT REPORT</Text>
                </TouchableOpacity>
                <Text style={{ color: '#000', marginHorizontal: 20, marginTop: 15, textAlign: 'justify' }}>{inform}</Text>
            </ScrollView>
        </View>




    )
}

export default ReportCrime

const styles = StyleSheet.create({
    mainContainer: {
        // flex: 1,

    },
    btnContainer: {
        // backgroundColor: 'red',
        flexDirection: 'row',
        // height: 120,
        alignItems: 'center',
        // justifyContent: 'center'
        marginLeft: 20,
        marginTop: 10
    },
    
    icon: {
        marginRight: 5,
    },
    placeholderStyle: {
        fontSize: 16,
    },
    selectedTextStyle: {
        fontSize: 16,
    },
    iconStyle: {
        width: 40,
        height: 40,
    },
    inputSearchStyle: {
        height: 40,
        fontSize: 16,
    },
})