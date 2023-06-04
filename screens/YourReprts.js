import { FlatList, StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native';

const YourReprts = () => {
    const navigation = useNavigation();
    var data = [
        { title: 'Murder', date: '3/4/22' },
        { title: 'Murder', date: '3/4/22' },
        { title: 'Murder', date: '3/4/22' },
        { title: 'Murder', date: '3/4/22' },
        { title: 'Murder', date: '3/4/22' },
    ]

    const inform = 'Read cloud security best practices, including tips on data protection and SaaS security.'

    return (
        <View style={{ backgroundColor: '#012F46', flex: 1 }}>
            <Text style={{ color: 'white', fontWeight: '500', fontSize: 30, marginLeft: 30, marginTop: '3%', marginBottom: 20 }}>Reported Cases</Text>

            <FlatList
                horizontal={false}
                data={data}
                scrollEnabled={true}
                style={{}}
                renderItem={({ item }) => (
                    <View style={{ flex: 1, alignItems: 'center' }}>
                        <View style={{ width: '90%', height: 210, backgroundColor: '#011422', marginTop: '3%', paddingVertical: 12, borderRadius: 10, marginBottom: '3%' }}>
                            <View style={{ flexDirection: 'row', marginHorizontal: 18, justifyContent: 'space-between', }}>
                                <Text style={{ color: 'green', fontWeight: '500', fontSize: 16, }}>Title</Text>
                                <Text style={{ color: 'green', fontWeight: '500', fontSize: 16, }}>6/12/22</Text>
                            </View>
                            <Text style={{ color: 'white', fontWeight: '500', fontSize: 18, marginHorizontal: 18, textAlign: 'justify', marginTop: 5 }}>{inform} </Text>

                            <Text style={{ color: 'white', fontWeight: '500', fontSize: 16, marginHorizontal: 18, marginTop: 15 }}>Complaint </Text>

                            <View style={{ flexDirection: 'row', marginHorizontal: 18, marginTop: 8, justifyContent: 'space-between' }}>
                                <View style={{ backgroundColor: 'green', borderRadius: 10, height: 31, width: '80%', justifyContent: 'center', alignItems: 'center' }}>
                                    <Text style={{ color: 'white', fontWeight: '500', fontSize: 16, }}>Complaint </Text>
                                </View>
                                <TouchableOpacity onPress={() => navigation.navigate('ReportDetail')} style={{ height: 30, width: 30, backgroundColor: 'white', borderRadius: 30, }}>
                                    <Image source={require('../assests/next.png')} style={{ alignSelf: 'center', width: 30, height: 30, }} />
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                )}

            />

            <TouchableOpacity style={styles.floatBtn}>
                <Image source={require('../assests/plus.png')} style={{ width: 50, height: 50, }} />

            </TouchableOpacity>
        </View>





    )
}

export default YourReprts

const styles = StyleSheet.create({
    floatBtn: {
        position: 'absolute',
        width: 100,
        height: 100,
        alignItems: 'center',
        justifyContent: 'center',
        right: 0,
        bottom: 0
    }
})