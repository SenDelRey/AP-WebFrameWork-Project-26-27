import AuthProvider from '@/Context/AuthContext';
import DataProvider from '@/Context/DataContext';
import { NativeTabs } from 'expo-router/native-tabs';

const IDLayout = () => {
  return (
    <AuthProvider>    
        <DataProvider>
            <NativeTabs>
                <NativeTabs.Trigger name="index">
                    <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
                    <NativeTabs.Trigger.Icon md="home" />
                </NativeTabs.Trigger>
                <NativeTabs.Trigger name="medical">
                    <NativeTabs.Trigger.Label>Medisch</NativeTabs.Trigger.Label>
                    <NativeTabs.Trigger.Icon md="info" />
                </NativeTabs.Trigger>
                <NativeTabs.Trigger name="familytree">
                    <NativeTabs.Trigger.Label>Stamboom</NativeTabs.Trigger.Label>
                    <NativeTabs.Trigger.Icon md="info" />
                </NativeTabs.Trigger>
                <NativeTabs.Trigger name="bunnyinfo">
                    <NativeTabs.Trigger.Label>Konijn Profiel</NativeTabs.Trigger.Label>
                    <NativeTabs.Trigger.Icon md="info" />
                </NativeTabs.Trigger>
            </NativeTabs>
        </DataProvider>
    </AuthProvider>
  );
}

export default IDLayout;