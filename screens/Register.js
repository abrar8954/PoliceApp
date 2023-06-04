import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native';
const Register = () => {
    const navigation = useNavigation();
    return (
        <View style={{backgroundColor: 'white'}}>
            <Text style={{ marginTop: 70, fontSize: 24, fontWeight: '600', color: '#000', marginLeft: 20 }}>Register</Text>
            <TextInput placeholder='jane@example.com' style={{ alignSelf: 'center', width: '90%', height: 65, borderWidth: 1, marginTop: 30, paddingLeft: 20, }} />
            <TextInput secureTextEntry={true} placeholder='Password' style={{ alignSelf: 'center', width: '90%', height: 65, borderWidth: 1, marginTop: 20, paddingLeft: 20, }} />
            <TouchableOpacity onPress={() => navigation.navigate('MainScreen')} style={{ marginTop: 20, backgroundColor: 'black', justifyContent: 'center', alignItems: 'center', height: 65, borderRadius: 6, width: '90%', alignSelf: 'center' }}>
                <Text secureTextEntry={true} style={{ color: 'white', fontSize: 18, fontWeight: '600' }}>NEXT</Text>
            </TouchableOpacity>

        </View>
    )
}

export default Register

const styles = StyleSheet.create({})