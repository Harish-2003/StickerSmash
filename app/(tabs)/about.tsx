import { Link } from "expo-router";
import { Text, View } from "react-native";
export default function About(){
    return(
    <>
    <View><Text style={{color:'red'}}>hello world</Text>
    <Link href="/"><Text>Go to home</Text></Link>
    </View>
    </>
    );
}
