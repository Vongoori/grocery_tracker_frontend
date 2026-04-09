import { Text, View,Button, StyleSheet, ScrollView, Pressable, Alert } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import Icon from '@expo/vector-icons/MaterialCommunityIcons'
import { Link } from "expo-router";
import BarcodeScanner from '../../components/BarcodeScanner';
import React, { useState } from 'react';

export default function Index() {
   const [isScannerVisible, setScannerVisible] = useState(false);
    const [scannedData, setScannedData] = useState('Nothing scanned yet');
    const handleScanResult = (type, data) => {
      setScannedData(`Type: ${type}\nValue: ${data}`);
      console.log("Global Log:", data);
      Alert.alert("Global Log:", data);
    };
  return (
    <View style={[styles.container, styles.scrollView]}>
       <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* <Text style={styles.text}>Home screen</Text> */}
        {/* <Link href="/about" style={styles.button}> About Screen</Link> */}
        <View style={styles.topCard} ></View>
        <View style={styles.quickActions} >
          <Text style={{paddingBottom:17, fontSize:20, fontStyle:'bold'}}>Quick Actions</Text>
          <View style={styles.quickActionsSub} >
              <View style={[styles.qa_card,  styles.boxWithShadow]}>
                <Icon name='upload' color= 'black' size={32}/>
              <Text style={styles.text}>Upload Receipt</Text>
              </View>
              {/* <View style={[styles.qa_card,  styles.boxWithShadow]}  > */}
                <Pressable  style={[styles.qa_card,  styles.boxWithShadow]}  onPress={()=>setScannerVisible(true)}>
                <Icon name='barcode-scan' color= 'black' size={32}/>
                  <Text style={styles.text}>Barcode</Text>
                  </Pressable>
              {/* </View> */}
          </View>
          
        </View>
        <View style={styles.categories} >
          <Text style={{paddingBottom:17, fontSize:20, fontStyle:'bold'}}>Recent Transactions</Text>
          <View style={styles.ta_card} ></View>
          <View style={styles.ta_card} ></View>
          <View style={styles.ta_card} ></View>
          <View style={styles.ta_card} ></View>
          <View style={styles.ta_card} ></View>
          <View style={styles.ta_card} ></View>
        </View>
      </ScrollView>
       <BarcodeScanner 
              visible={isScannerVisible} 
              onClose={() => setScannerVisible(false)} 
              onScan={handleScanResult} 
            />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // paddingTop:10,
    backgroundColor: '#fbfbfb',
    // alignItems: 'center',
    // justifyContent: 'center',
  },
  scrollView: {
    // backgroundColor: 'pink',
    padding:5
  },

  topCard:{
    height:228,
    backgroundColor: '#6fae79c2',
    borderRadius:10,
    marginBottom:20
  },
  quickActions:{
    // paddingTop:40,
    height:171,
    // backgroundColor: '#fff',
    // flex:1,
    // flexDirection:'row',
    // alignItems: 'center',
    marginBottom:20
  },
  quickActionsSub:{
    height:171,
    // backgroundColor: '#fff',
    flex:1,
    flexDirection:'row',
    // alignItems: 'center',
    justifyContent: 'center',
  
  },
    boxWithShadow: {
    shadowColor: '#b7b4b4',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.8,
    shadowRadius: 1,  
},
   qa_card:{
    marginRight:14,
    marginBottom:5.2,
    height:128,
    width:141,
    backgroundColor: '#fff',
    
    borderRadius:10,
    flex:1,
    alignItems:'center',
    justifyContent:'space-around',
    padding:20
    
  },

   ta_card:{
    marginRight:14,
    marginBottom:5.2,
    height:80,
    // width:141,
    backgroundColor: '#fff',
    
    borderRadius:10,
    flex:1,
    alignItems:'center',
    justifyContent:'space-around',
    padding:20
    
  },
  categories:{
    flex:1,
    justifyContent:'center',
    // height:140,
    // backgroundColor: '#fff',
  },
  recentTransactions:{
    flex: 1,
    backgroundColor: '#fff',
  },
  text: {
    color: '#000000',
  },
   button: {
    fontSize: 20,
    // textDecorationLine: 'underline',
    color: '#fff',
  },
});