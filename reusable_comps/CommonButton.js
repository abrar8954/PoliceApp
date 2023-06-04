import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

const CommonButton = ({ onpress, title, bgcolor, textcolor, widthCBT, alignselfCBT }) => {
    return (

        <TouchableOpacity style={{ marginTop: 50, backgroundColor: bgcolor, justifyContent: 'center', alignItems: 'center', height: 55, borderRadius: 10, width: widthCBT, alignSelf: alignselfCBT }}>
            <Text style={{ color: textcolor }}>{title}</Text>
        </TouchableOpacity>


    )
}

export default CommonButton

const styles = StyleSheet.create({})