import {Drawer} from "expo-router/drawer"
 
export default function RootLayout() {
  return (
    <Drawer>
      <Drawer.Screen name="index" options={{title: "Home"}}/>
      <Drawer.Screen name="login" options={{title: "Login"}}/>
      <Drawer.Screen name="notes" options={{title: "Notes"}}/>
      <Drawer.Screen name="profile" options={{title: "Profile"}}/>
    </Drawer>
  )

}
