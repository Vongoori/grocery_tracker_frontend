import { Tabs } from "expo-router";
import Ionicons from '@expo/vector-icons/Ionicons'

export default function TabLayout(){
    return(
        
        <Tabs 
            screenOptions={{tabBarActiveTintColor:'#53B175'}}
        >
            <Tabs.Screen name="index" options={{
                header: () => null,
                title:'Home',
                tabBarIcon: ({color, focused})=>(
                    <Ionicons name={focused? 'home-sharp' : 'home-outline'} color={color} size={24}/>
                )}}/>
            <Tabs.Screen name="receipt" options={{
                title:'Receipts',
                tabBarIcon: ({color, focused})=>(
                    <Ionicons name={focused? 'receipt' : 'receipt-outline'} color={color} size={24}/>
                )}}/>
            <Tabs.Screen name="camera" options={{
                header: () => null,
                title:'Camera',
                tabBarIcon: ({color, focused})=>(
                    <Ionicons name={focused? 'camera' : 'camera-outline'} color={color} size={24}/>
                )}}/>
             <Tabs.Screen name="shoppingList" options={{
                title:'Shopping List',
                tabBarIcon: ({color, focused})=>(
                    <Ionicons name={focused? 'cart' : 'cart-outline'} color={color} size={24}/>
                )}}/>
            {/* <Tabs.Screen name="products" options={{
                title:'Products',
                tabBarIcon: ({color, focused})=>(
                    <Ionicons name={focused? 'list' : 'list-outline'} color={color} size={24}/>
                )}}/> */}
            <Tabs.Screen name="menu" options={{
                title:'More',
                tabBarIcon: ({color, focused})=>(
                    <Ionicons name={focused? 'menu' : 'menu-outline'} color={color} size={24}/>
                )}}/>
        </Tabs>
        
    );
}