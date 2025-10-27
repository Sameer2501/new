import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ScrollView } from 'react-native-gesture-handler'
import { AntDesign } from '@expo/vector-icons'
import Card from'../../components/main/Card'
const explore = () => {
  return (
    <SafeAreaView style={{flex:1,backgroundColor:"#2b1e6bff"}}>
        <View style={{marginTop:40, display:"flex",flexDirection:"row",marginLeft:15,alignItems:"center",gap:10}}>
          <AntDesign name="double-left" size={24} color="white" />
          <Text style={{color:"white" ,fontSize:20,fontWeight:"bold",textAlign:"center",marginLeft:120}}>My Cart</Text>

        </View>
      <ScrollView>
        <View>
        <Card/>
        <Card/>
        <Card/>
        <Card/>
        </View>
        <View style={{marginTop:40,display:"flex",flexDirection:"row",marginLeft:12,alignItems:"center",gap:10 ,justifyContent:"space-between",paddingHorizontal:20,paddingVertical:10,borderTopWidth:1,borderTopColor:"gray",borderBottomWidth:1,borderBottomColor:"gray",backgroundColor: "#aaa1d4ff",}}>
          <Text style={{fontSize:20,fontWeight:"bold",color:"white"}}>Total:</Text>
          <Text style={{fontSize:20,fontWeight:"bold",color:"white"}}>$400</Text>
        </View>
        <View style={{marginTop:40,gap:10 ,paddingHorizontal:20,paddingVertical:10,borderTopWidth:1,borderTopColor:"gray",borderBottomWidth:1,borderBottomColor:"gray",backgroundColor: "#aaa1d4ff",}}>
          <Text style={{fontSize:20,fontWeight:"bold",color:"white",textAlign:"center"}}>Pay Now</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default explore

const styles = StyleSheet.create({})