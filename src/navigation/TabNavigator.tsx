import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/Home';
import ExploreScreen from '../screens/Explore';
import ProfileScreen from '../screens/Profile';
import { Home, MapPin, User } from "lucide-react-native";

export type TabParamList = {
    Home: undefined;
    Explore: undefined;
    Profile: undefined;
};

const Tab = createBottomTabNavigator<TabParamList>();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: "#E53E3E",
        tabBarInactiveTintColor: "#9CA3AF",
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#FFFFFF",
          borderTopWidth: 1,
          borderTopColor: "#F3F4F6",
          paddingTop: 8,
          paddingBottom: 8,
          height: 88,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
          marginTop: 4,
        },
      }}
    >
    <Tab.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{
            title: "Home",
            tabBarIcon: ({ color, size }) => <Home color={color} size={size} />,
        }}
    />
    <Tab.Screen 
        name="Explore" 
        component={ExploreScreen} 
        options={{
            title: "Explore",
            tabBarIcon: ({ color, size }) => <MapPin color={color} size={size} />,
        }}
    />
    <Tab.Screen 
        name="Profile" 
        component={ProfileScreen} 
        options={{
            title: "Profile",
            tabBarIcon: ({ color, size }) => <User color={color} size={size} />,
        }}
    />
    </Tab.Navigator>
  );
}