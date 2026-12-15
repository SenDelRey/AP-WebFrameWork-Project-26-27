import { NativeTabs } from 'expo-router/native-tabs';

const IDLayout = () => {
  return (
    <NativeTabs>
        <NativeTabs.Trigger name="index">
            <NativeTabs.Trigger.Label>Paspoort</NativeTabs.Trigger.Label>
            <NativeTabs.Trigger.Icon md="import_contacts" />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="medical">
            <NativeTabs.Trigger.Label>Medisch</NativeTabs.Trigger.Label>
            <NativeTabs.Trigger.Icon md="medical_services" />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="familytree">
            <NativeTabs.Trigger.Label>Stamboom</NativeTabs.Trigger.Label>
            <NativeTabs.Trigger.Icon md="park" />
        </NativeTabs.Trigger>
    </NativeTabs>
  );
}

export default IDLayout;