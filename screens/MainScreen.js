import { StyleSheet, Text, View, TouchableOpacity, Image, ScrollView } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native';

const MainScreen = () => {
  const navigation = useNavigation();

  return (
    // <ScrollView>
      <View style={styles.mainContainer}>

        <Image source={require('../assests/kpl.png')} style={{ alignSelf: 'center', marginTop: '5%', marginBottom: '4%', width: 200, height: 200 }} />
        <Text style={{ color: 'white', fontWeight: '500', fontSize: 30, alignSelf: 'center', marginBottom: '2%', }}>ABBOTTABAD POLICE</Text>
        <TouchableOpacity onPress={() => navigation.navigate('ReportCrime')} style={[styles.Btn, { backgroundColor: '#1A1362' }]}>
          <Text style={{ color: 'white', fontWeight: '800', }}>REPORT A CRIME</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('YourReprts')} style={[styles.Btn, { backgroundColor: 'white' }]}>
          <Text style={{ color: '#000', fontWeight: '500' }}>YOUR REPORTS</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.Btn, { backgroundColor: '#ED244E', height: 55 }]}>
          <Text style={{ color: 'white', fontWeight: '800', }}>EMERGENCY CALL</Text>
        </TouchableOpacity>
        <Text style={{ color: 'white', fontWeight: '500', fontSize: 16, alignSelf: 'center', marginTop: '5%', }}> info@example.com | 3333344444 | 1234 west Avenue </Text>
        <Text style={{ color: 'white', fontWeight: '500', fontSize: 16, alignSelf: 'center', marginBottom: '2%', }}> © ABC Co. 2022 all rights reserved </Text>
      </View>
    // </ScrollView>

  )
}

export default MainScreen

const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: '#011422',
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',

  },
  Btn: {
    width: '90%',
    height: 75,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: '5%'
  },
})