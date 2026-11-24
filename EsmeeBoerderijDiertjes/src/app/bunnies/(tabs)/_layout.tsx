import AuthProvider from '@/Context/AuthContext';
import DataProvider from '@/Context/DataContext';
import { NativeTabs } from 'expo-router/native-tabs';


const TabsLayout = () => {
  return (
    <AuthProvider>    
        <DataProvider>
            <NativeTabs>
                <NativeTabs.Trigger name="index">
                    <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
                    <NativeTabs.Trigger.Icon md="home" />
                </NativeTabs.Trigger>
                <NativeTabs.Trigger name="add">
                    <NativeTabs.Trigger.Label>Add</NativeTabs.Trigger.Label>
                    <NativeTabs.Trigger.Icon md="info" />
                </NativeTabs.Trigger>
            </NativeTabs>
        </DataProvider>
    </AuthProvider>
  );
}

export default TabsLayout;