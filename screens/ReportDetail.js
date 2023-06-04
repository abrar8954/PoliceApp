import { StyleSheet, Text, View, Image, TouchableOpacity, ScrollView } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native';
const ReportDetail = () => {
    const navigation = useNavigation();
    const inform = 'Read cloud security best practices, including tips on data protection and SaaS security.Read cloud security best practices, including tips on data protection and SaaS security.'
    return (
        // <ScrollView>
            <View style={{ backgroundColor: '#011422', flex: 1, justifyContent: 'space-between', }}>
                <View style={{ alignItems: 'center', justifyContent: 'center', marginTop: '4%', }}>
                    <Text style={{ color: 'white', fontSize: 20, fontWeight: '600' }}>Complaint Code</Text>
                    <Text style={{ color: 'white', fontSize: 20, fontWeight: '600', marginTop: 8 }}>KP1233-56779-0985</Text>

                    <View style={{ flexDirection: 'row', marginTop: 8, }}>
                        <Image source={require('../assests/calendar.png')} style={{ alignSelf: 'center', width: 25, height: 25, tintColor: 'white' }} />
                        <Text style={{ color: 'white', fontSize: 16, fontWeight: '600', marginLeft: 8 }}>23-45-65  15:34:6</Text>
                    </View>

                    <Text style={{ color: 'white', fontSize: 16, fontWeight: '600', marginTop: 10 }}>ReportDetail</Text>
                    <View style={{ backgroundColor: 'orange', borderRadius: 10, height: 31, width: '80%', justifyContent: 'center', alignItems: 'center', marginTop: 8 }}>
                        <Text style={{ color: 'white', fontWeight: '500', fontSize: 16, }}>Complaint </Text>
                    </View>
                </View>

                <View style={{ marginTop: 30, marginHorizontal: '5%', }}>
                    <Text style={{ color: 'green', fontSize: 25, fontWeight: '600', }}>Title</Text>
                    <Text style={{ color: 'white', fontSize: 25, fontWeight: '600', marginTop: 4 }}>Category</Text>
                    <Text style={{ color: 'white', fontSize: 16, fontWeight: '600', marginTop: 10 }}>{inform}</Text>
                    <Text style={{ color: 'green', fontSize: 25, fontWeight: '600', marginTop: 15 }}>Remarks</Text>
                    <Text style={{ color: 'white', fontSize: 16, fontWeight: '600', marginTop: 10 }}>{inform}</Text>
                </View>


                <TouchableOpacity onPress={() => navigation.navigate('Feedback')} style={{ marginTop: '8%', backgroundColor: 'green', justifyContent: 'center', alignItems: 'center', height: 60, borderRadius: 6, width: '90%', alignSelf: 'center', marginBottom: '5%' }}>
                    <Text secureTextEntry={true} style={{ color: 'white', fontSize: 18, fontWeight: '600' }}>Feedback</Text>
                </TouchableOpacity>
            </View>
        //  </ScrollView> 

    )
}

export default ReportDetail

const styles = StyleSheet.create({})