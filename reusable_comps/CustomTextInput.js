import { StyleSheet, Text, View, TextInput, Image } from 'react-native'
import React from 'react'

const CustomTextInput = ({ value, onChangeText, placeholder, icon, type }) => {
  return (
    <View style={{ alignSelf: 'center', width: '85%', height: 50, borderRadius: 10, borderWidth: 0.5, marginTop: 30, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20 }}>
      <Image source={icon} style={{ width: 30, height: 30 }} />
      {/* <TextInput placeholder='Enter Email' style={{ alignSelf: 'center', width: '90%', height: 50, borderRadius: 10, borderWidth: 0.5, marginTop: 50, paddingLeft: 20 }} />
      <TextInput placeholder='Enter Password' style={{ alignSelf: 'center', width: '90%', height: 50, borderRadius: 10, borderWidth: 0.5, marginTop: 50, paddingLeft: 20 }} /> */}

      <TextInput placeholder={placeholder} secureTextEntry={type ? true : false} style={{ marginLeft: 20, }} keyboardType={type ? type : 'default'} />
    </View>

  )
}

export default CustomTextInput

const styles = StyleSheet.create({})