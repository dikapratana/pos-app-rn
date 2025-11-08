
import BottomMenu from '@/components/ui/bottom-menu';
import HomeScreen from '@/screens/app/home';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

const Tab = createBottomTabNavigator();

const tabs = [
  { name: 'home', label: 'Home', icon: 'home-outline', activeIcon: 'home' },
  { name: 'promo', label: 'Promo', icon: 'person-outline', activeIcon: 'person' },
  { name: 'laporan', label: 'Laporan', icon: 'settings-outline', activeIcon: 'settings' },
  { name: 'pengaturan', label: 'Pengaturan', icon: 'settings-outline', activeIcon: 'settings' },
];

export default function Home() {

  return (
      <Tab.Navigator
        screenOptions={{ headerShown: false, tabBarShowLabel: false }}
        tabBar={(props) => <BottomMenu {...props} tabs={tabs} />}
      >
        <Tab.Screen name="home" component={HomeScreen} />
        <Tab.Screen name="promo" component={HomeScreen} />
        <Tab.Screen name="laporan" component={HomeScreen} />
        <Tab.Screen name="pengaturan" component={HomeScreen} />
      </Tab.Navigator>
  );
}
