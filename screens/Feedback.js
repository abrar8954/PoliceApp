import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView } from 'react-native'
import React, { useState } from 'react'
import { Rating, AirbnbRating } from 'react-native-ratings';


const Feedback = () => {
  const [btn1Color, setBtn1Color] = useState(null);
  const [btn2Color, setBtn2Color] = useState(null);
  const [btn3color, setBtn3Color] = useState(null);



  function changeColor(btn) {
    switch (btn) {
      case 1:
        setBtn1Color('#0CC36F')   //'' sirf single or double codd lagana se setBtn1Color('') ma changes nahi hoti
        setBtn2Color(null)
        setBtn3Color(null)
        break;
      case 2:
        setBtn1Color(null)
        setBtn2Color('#0CC36F')
        setBtn3Color(null)
        break;
      case 3:
        setBtn1Color(null)
        setBtn2Color(null)
        setBtn3Color('#0CC36F')
        break;

      default:
        break;
    }

  }

  return (
    <ScrollView>
      <View style={{ backgroundColor: '#011422', flex: 1 }}>
        <View style={{ alignItems: 'center', justifyContent: 'center', marginTop: '5%', }}>
          <Text style={{ color: '#0CC36F', fontSize: 25, fontWeight: '600' }}>New Feedback</Text>
          <Text style={{ color: '#DCDEE5', fontSize: 20, fontWeight: '500', marginTop: 15 }}>Rate this complaint Resolution</Text>
          <Text style={{ color: '#ADB5BE', fontSize: 20, fontWeight: '500', marginTop: 10 }}>Please write your feedback</Text>

          <AirbnbRating showRating={false} size={40} starContainerStyle={{ marginTop: 10 }} />
        </View>

        <Text style={{ color: '#0CC36F', fontSize: 20, fontWeight: '600', marginTop: 10, marginLeft: '5%' }}>Feedback</Text>
        <TextInput placeholder='Details about Complaints...' style={{ alignSelf: 'center', width: '90%', height: 110, marginTop: 20, paddingHorizontal: 20, fontWeight: '500', backgroundColor: 'white' }} />

        <Text style={{ color: '#0CC36F', fontSize: 20, fontWeight: '600', marginTop: 30, marginLeft: '5%' }}>Resolution Status</Text>

        <View style={{ flexDirection: 'row', marginHorizontal: 18, marginTop: 8, justifyContent: 'space-between' }}>
          <TouchableOpacity onPress={() => changeColor(1)} style={{ backgroundColor: btn1Color, justifyContent: 'center', alignItems: 'center', height: 50, borderRadius: 12, width: '35%', alignSelf: 'center', marginBottom: '5%' }}>
            <Text secureTextEntry={true} style={{ color: 'white', fontSize: 18, fontWeight: '600' }}>Resolved</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => changeColor(2)} style={{ backgroundColor: btn2Color, justifyContent: 'center', alignItems: 'center', height: 50, borderRadius: 12, width: '35%', alignSelf: 'center', marginBottom: '5%' }}>
            <Text secureTextEntry={true} style={{ color: 'white', fontSize: 18, fontWeight: '600' }}>Partially Resolved</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => changeColor(3)} style={{ backgroundColor: btn3color, justifyContent: 'center', alignItems: 'center', height: 50, borderRadius: 12, width: '35%', alignSelf: 'center', marginBottom: '5%' }}>
            <Text secureTextEntry={true} style={{ color: 'white', fontSize: 18, fontWeight: '600' }}>Not Resolved</Text>
          </TouchableOpacity>
        </View>
        <Text style={{ color: '#0CC36F', fontSize: 18, fontWeight: '500', marginTop: 10, marginLeft: '5%' }}>Are you statisfied with the complaint?</Text>

        <View style={{ flexDirection: 'row', marginHorizontal: 18, marginTop: 8, }}>
          <TouchableOpacity>
            <Text style={{ color: 'white', fontSize: 16, fontWeight: '600', marginTop: 10, marginLeft: '5%' }}>Yes</Text>
          </TouchableOpacity>

          <TouchableOpacity>
            <Text style={{ color: 'white', fontSize: 16, fontWeight: '600', marginTop: 10, marginLeft: '5%' }}>No</Text>
          </TouchableOpacity>



        </View>

        <TouchableOpacity style={{ marginTop: '8%', backgroundColor: '#0CC36F', justifyContent: 'center', alignItems: 'center', height: 60, borderRadius: 6, width: '90%', alignSelf: 'center', marginBottom: '5%' }}>
          <Text secureTextEntry={true} style={{ color: 'white', fontSize: 18, fontWeight: '600' }}>Feedback</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>

  )
}

export default Feedback

const styles = StyleSheet.create({})