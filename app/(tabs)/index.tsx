import { StyleSheet, Text, View,TouchableOpacity,FlatList } from 'react-native'
import React from 'react'
import { Image } from 'expo-image';
import { SafeAreaView } from 'react-native-safe-area-context'
import { TextInput } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import AntDesign from '@expo/vector-icons/AntDesign';
import {phoneData} from'../../assets/dataset/phoneData';
import IconCard from '../../components/globals/IconCard';
import { ScrollView } from 'react-native-gesture-handler';
// import IconCard from '../../components/globals/IconCard';
const index = () => {
  return (
   <SafeAreaView style={{flex:1,backgroundColor:"#2b1e6bff"}}>
   <View style={{ width: '95%', marginTop: 10 }}>
          <TextInput
            style={indexStyles.input}
            placeholder="Type here to search"
            />
          <TouchableOpacity style={indexStyles.SearchIcon}>
            <Ionicons name="search" size={24} color="black" />
          </TouchableOpacity>
        </View>
            <ScrollView>
        <View style={{marginTop:40, display:"flex",flexDirection:"row",marginLeft:15,alignItems:"center",gap:10}}>
          <AntDesign name="double-left" size={24} color="white" />
          <Text style={{color:"white" ,fontSize:20,fontWeight:"bold",textAlign:"center",marginLeft:120}}>Phones</Text>
        </View>
        <Text style={{color:"white",fontWeight:"bold",marginTop:40,marginLeft:15,fontSize:20}}>Brands</Text>
         <View style={{ width: '100%', marginTop: 20 }}>
          <FlatList
            data={phoneData}
            keyExtractor={(_, idx) => idx.toString()}
            showsHorizontalScrollIndicator={false}
            horizontal
            contentContainerStyle={{ justifyContent: 'center', alignItems: 'center', flexGrow: 1 }}
            renderItem={({ item }) => (

              // <IconCard>{item.icon}</IconCard>
              <View style={{ alignItems: 'center' }}>
                <IconCard>{item.icon}</IconCard>
                <Text style={{ color: 'white', marginTop: 5, fontSize: 14 }}>
                      {item.name}
                </Text>
                 </View>
            )}
            />
        </View>
        <View style={{marginTop:40, display:"flex",flexDirection:"row",marginLeft:12,alignItems:"center",gap:10}}>
          <View>
           <Image style={{height:200, width:200}}source={require('../../assets/images/iphone16.jpg')} />
          </View>
          <View>
           <Image style={{height:200, width:200}}source={require('../../assets/images/iphone16.jpg')} />
          </View>
        </View>
        <View style={{marginTop:40, display:"flex",flexDirection:"row",marginLeft:12,alignItems:"center",gap:10}}>
          <View>
           <Image style={{height:200, width:200}}source={require('../../assets/images/iphone16.jpg')} />
          </View>
          <View>
           <Image style={{height:200, width:200}}source={require('../../assets/images/iphone16.jpg')} />
          </View>
        </View>
         <Text style={{color:"white",fontWeight:"bold",marginTop:40,marginLeft:15,fontSize:20}}>other buy</Text>
         <View style={{ width: '100%', marginTop: 20 }}>
          <FlatList
            data={phoneData}
            keyExtractor={(_, idx) => idx.toString()}
            showsHorizontalScrollIndicator={false}
            horizontal
            contentContainerStyle={{ justifyContent: 'center', alignItems: 'center', flexGrow: 1 }}
            renderItem={({ item }) => (
              <IconCard>{item.icon}</IconCard>
            )}
            />
        </View>
        <View style={{marginTop:40, display:"flex",flexDirection:"row",marginLeft:12,alignItems:"center",gap:10}}>
          <View>
           <Image style={{height:200, width:200}}source={require('../../assets/images/iphone16.jpg')} />
          </View>
          <View>
           <Image style={{height:200, width:200}}source={require('../../assets/images/iphone16.jpg')} />
          </View>
        </View>
            </ScrollView>
   </SafeAreaView>
  )
}

export default index

const indexStyles = StyleSheet.create({
   input: {
    borderRadius: 5,
    color:'white',
    fontSize:18,
    height: 55,
    width: "100%",
    padding: 10,
    backgroundColor: "#aaa1d4ff",
    marginLeft:10,
    marginTop:10
  },
  SearchIcon: {
    position: 'absolute',
    color:"white",
    top: 20,
    right: 15,
  },
})