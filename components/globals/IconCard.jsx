import { StyleSheet, Text, View, } from 'react-native'
import React, { children } from 'react'

const IconCard = ({children}) => {
  return (
    <View style={styles.iconContainer}>
        {children}
    </View>
  )
}

export default IconCard

const styles = StyleSheet.create({
    iconContainer:{
        width:75,
        height:75,
        borderRadius:100,
        boxShadowColor:"#000",
        shadowOffset: {width:0, height:2},
        shadowOpacity:0.25,
        shadowRadius:3.34,
        elevation:5,
        justifyContent:'center',
        alignItems:'center',
        margin:12,
        backgroundColor:'white'
    }
})