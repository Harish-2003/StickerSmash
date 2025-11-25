import Button from "@/components/Button";
import ImageViewer from "@/components/ImageViewer";
import * as ImagePicker from 'expo-image-picker';
import { useState } from "react";
import { StyleSheet, View } from "react-native";
const PlaceHolderImage=require('@/assests/images/background-image.png');
export default function Index() {
    const [SelectedImage,setSelectedImage]=useState<string | undefined>(undefined);
  
    const pickImageAsync = async() =>{
      let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes:['images'],
        allowsEditing:true,
        quality:1,
      });
    if(!result.canceled){
      setSelectedImage(result.assets[0].uri)
      console.log(result);
    }
    else{
      alert('you did not select any uimage');
    }
  };
    return (
    <View
      style={styles.container}
    >
    <View style={styles.imageContainer}>
        <ImageViewer imgSource={PlaceHolderImage} selectedImage={SelectedImage}/>
    </View>
    <View>
    <Button label="choose a photo" theme="primary" onPress={pickImageAsync}/>
    <Button label="pick default"/>
    </View>
    </View>
  );
}

const styles=StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:'#25292e',
    alignItems:'center',
    justifyContent:'center'
  },
  text:{
    color:'#fff'
  },
  imageContainer:{
    flex:1
  },

});
