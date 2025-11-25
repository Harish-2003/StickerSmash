import { Link, Stack } from "expo-router";
import { Text, View } from "react-native";
export default function NotFoundScreen(){
    return(
        <>
        <Stack.Screen options={{title:'Oops Not found'}}/>
        <View>
            <Link href="/"><Text>Go Back to HOme Screen</Text></Link>
        </View>
        </>
    )
}