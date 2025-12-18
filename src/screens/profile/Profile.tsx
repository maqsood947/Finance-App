
"use client"

import { useNavigation } from "@react-navigation/native"
import type { NativeStackNavigationProp } from "@react-navigation/native-stack"
import { View, Text, Image, TouchableOpacity, SafeAreaView, ScrollView } from "react-native"
import { StyleSheet } from "react-native"
import type { RootStackParamList } from "../../../App"
import { useContext } from "react"
import { AppwriteContext } from "../../contexts/AppwriteContext"
import Snackbar from "react-native-snackbar"
import Colors from "../../constants/colors"
import Icon from "react-native-vector-icons/MaterialIcons"

const ProfileScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>()
  const { currentUser, appwrite, setIsLoggedIn } = useContext(AppwriteContext)

  const handleLogout = () => {
    appwrite.logout().then(() => {
      setIsLoggedIn(false)
      Snackbar.show({
        text: "Logout Successful",
        duration: Snackbar.LENGTH_SHORT,
      })
    })
  }

  const menuItems = [
    { id: 1, title: "Edit Profile", icon: "person", onPress: () => { } },
    { id: 2, title: "Security", icon: "security", onPress: () => { } },
    { id: 3, title: "Setting", icon: "settings", onPress: () => { } },
    { id: 4, title: "Help", icon: "help", onPress: () => { } },
    { id: 5, title: "Logout", icon: "logout", onPress: handleLogout },
  ]

  return (
    <SafeAreaView style={styles.container}>
      {/* <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
        <TouchableOpacity>
          <Icon name="notifications" size={24} color="#fff" />
        </TouchableOpacity>
      </View> */}

      <ScrollView style={styles.content}>
        <View style={styles.profileCard}>
          <View style={styles.profileImageContainer}>
            <Image
              source={{
                uri:
                  currentUser?.avatar ||
                  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
              }}
              style={styles.profileImage}
            />
          </View>
          <Text style={styles.userName}>{currentUser?.name}</Text>
          <Text style={styles.userId}>ID: {currentUser?.$id || "25030024"}</Text>
        </View>

        <View style={styles.menuContainer}>
          {menuItems.map((item) => (
            <TouchableOpacity key={item.id} style={styles.menuItem} onPress={item.onPress}>
              <View style={[styles.menuIconContainer, item.title === "Logout" && styles.logoutIconContainer]}>
                <Icon name={item.icon} size={24} color={item.title === "Logout" ? "#FF3B30" : "#4A90E2"} />
              </View>
              <Text style={[styles.menuText, item.title === "Logout" && styles.logoutText]}>{item.title}</Text>
              <Icon name="chevron-right" size={24} color="#999" />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primaryGreen,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: Colors.background.primaryGreen,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
  },
  content: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
    marginTop: 10,
  },
  profileCard: {
    backgroundColor: "#fff",
    margin: 20,
    borderRadius: 20,
    padding: 30,
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  profileImageContainer: {
    marginBottom: 20,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#e0e0e0",
  },
  userName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 5,
  },
  userId: {
    fontSize: 16,
    color: "#666",
  },
  menuContainer: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    borderRadius: 20,
    padding: 10,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  menuIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#E3F2FD",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  logoutIconContainer: {
    backgroundColor: "#FFEBEE",
  },
  menuText: {
    flex: 1,
    fontSize: 16,
    fontWeight: "500",
    color: "#333",
  },
  logoutText: {
    color: "#FF3B30",
  },
})

export default ProfileScreen















// import { useNavigation } from '@react-navigation/native';
// import { NativeStackNavigationProp } from '@react-navigation/native-stack';
// import { View, Text, Image, TouchableOpacity, SafeAreaView, Settings, Button, Pressable } from 'react-native';
// import { StyleSheet } from 'react-native';
// import { RootStackParamList } from '../../../App';

// import React, { useContext } from 'react'
// import { AppwriteContext } from '../../contexts/AppwriteContext'
// import Snackbar from 'react-native-snackbar'
// import Colors from '../../constants/colors';


// const ProfileScreen = () => {
//   // const navigation = useNavigation();
//   const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>()
//   const { currentUser } = useContext(AppwriteContext);


//   const { appwrite, setIsLoggedIn } = useContext(AppwriteContext)
//   const handleLogout = () => {
//     appwrite.logout()
//       .then(() => {
//         setIsLoggedIn(false);
//         Snackbar.show({
//           text: 'Logout Successful',
//           duration: Snackbar.LENGTH_SHORT
//         })
//       })
//   }

//   return (
//     <View style={styles.container}>
//       <Text>hello this is profile screen</Text>


//       <View style={styles.detail}>
//         <Text>{currentUser?.name}</Text>
//         <Text>{currentUser?.email}</Text>


//       </View>

//       <Button
//         title='back to home'
//         onPress={() => navigation.goBack()} />
//       <Pressable style={styles.logoutBtn} onPress={handleLogout}>
//         <Text style={{ color: 'white' }}>Logout</Text>
//       </Pressable>
//     </View>
//   );
// };





// const styles = StyleSheet.create({

//   container: {
//     flex: 1,
//     backgroundColor: Colors.background.primaryGreen,
//     // paddingTop: 100
//     height: '100%'

//   },
//   logoutBtn: {
//     height: 50,
//     width: 100,
//     backgroundColor: 'blue',
//     alignItems: 'center',
//     justifyContent: 'center',
//     borderRadius: 20,
//     elevation: 5
//   },
//   containerview: {
//     flex: 1,
//     paddingHorizontal: 20,
//     paddingVertical: 10,
//   },
//   myprofile: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center'

//   },
//   profiletext: {
//     fontSize: 20, fontWeight: 'bold', color: '#ffffff'
//   },
//   imgpicker: {
//     position: 'absolute',
//     bottom: -10,
//     right: -10,
//     backgroundColor: '#007ACC',
//     borderRadius: 50,
//     padding: 5,
//   },
//   changepassword: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingVertical: 15
//   },


//   profileMenu: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingVertical: 15
//   },

//   ProfileView: {
//     flexDirection: 'row',
//     alignItems: 'center'
//   },
//   menuText: {
//     color: '#ffffff',
//     marginLeft: 10
//   },

//   logoutText: {
//     color: '#FF3B30',
//     marginLeft: 10
//   },
//   middleLine: {
//     height: 1,
//     backgroundColor: '#fff',
//     marginVertical: 10
//   },
//   detail: {
//     backgroundColor: Colors.background.primaryGreen
//   }

// })





// export default ProfileScreen;
