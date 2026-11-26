import { NativeTabs } from 'expo-router/native-tabs';


const TabsLayout = () => {
  return (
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
  );
}

export default TabsLayout;