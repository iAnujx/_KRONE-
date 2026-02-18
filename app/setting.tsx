import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Switch, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import {
  ArrowLeft,
  Moon,
  Sun,
  Zap,
  Vibrate,
  Calculator,
  Sparkles,
  Trash2,
  Shield,
  Info,
} from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import Animated, { FadeInDown } from 'react-native-reanimated';

type CalculatorMode = 'DEG' | 'RAD';

type SettingRowProps = {
  icon: any;
  label: string;
  value?: any;
  onChange?: (value: any) => void;
  type?: 'toggle' | 'select' | 'nav' | 'info';
  delay?: number;
};

export default function SettingsScreen() {
  const router = useRouter();
  const { colorScheme, setColorScheme } = useColorScheme();

  const [animations, setAnimations] = useState(true);
  const [haptics, setHaptics] = useState(true);
  const [calculatorMode, setCalculatorMode] = useState < CalculatorMode > ('DEG');
  const [aiEnabled, setAiEnabled] = useState(true);

  const handleClearData = () => {
    Alert.alert(
      'CLEAR LOCAL DATA',
      'This will delete all saved notes, todos, and preferences. Continue?',
      [
        { text: 'CANCEL', style: 'cancel' },
        {
          text: 'CLEAR',
          style: 'destructive',
          onPress: () => Alert.alert('SUCCESS', 'Local data cleared'),
        },
      ]
    );
  };

  const SettingRow = ({
    icon: Icon,
    label,
    value,
    onChange,
    type = 'toggle',
    delay = 0,
  }: SettingRowProps) => (
    <Animated.View entering={FadeInDown.delay(delay).springify()}>
      <View className="flex-row items-center justify-between py-4 px-6 border-b border-[#27272A]">
        <View className="flex-row items-center gap-3">
          <View className="w-10 h-10 items-center justify-center bg-[#18181B] rounded-lg border border-[#27272A]">
            <Icon size={20} color="#71717A" />
          </View>
          <Text className="text-white text-sm font-medium tracking-widest uppercase">
            {label}
          </Text>
        </View>

        {type === 'toggle' && (
          <Switch
            value={value}
            onValueChange={onChange}
            trackColor={{
              false: '#27272A',
              true: '#DC2626',
            }}
            thumbColor={value ? '#ffffff' : '#52525B'}
            {...(Platform.OS === 'android' && {
              style: { elevation: 0 },
            })}
          />


        )}

        {type === 'select' && (
          <View className="flex-row gap-2">
            {(['DEG', 'RAD'] as CalculatorMode[]).map((mode) => (
              <TouchableOpacity
                key={mode}
                onPress={() => onChange?.(mode)}
                className={`px-4 py-2 rounded-lg border ${value === mode
                    ? 'bg-[#EF4444] border-[#EF4444]'
                    : 'bg-[#18181B] border-[#27272A]'
                  }`}
              >
                <Text
                  className={`text-xs font-bold tracking-widest ${value === mode ? 'text-white' : 'text-[#71717A]'
                    }`}
                >
                  {mode}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {type === 'nav' && (
          <TouchableOpacity onPress={onChange}>
            <View
              className="w-2 h-2 rounded-full bg-[#EF4444]"
              style={{ shadowColor: '#EF4444', shadowOpacity: 0.8, shadowRadius: 4 }}
            />
          </TouchableOpacity>
        )}

        {type === 'info' && (
          <Text className="text-[#71717A] text-sm font-mono">{value}</Text>
        )}
      </View>
    </Animated.View>
  );

  const SectionHeader = ({ title, delay = 0 }: { title: string; delay?: number }) => (
    <Animated.View entering={FadeInDown.delay(delay).springify()}>
      <View className="px-6 py-3 bg-[#18181B] border-y border-[#27272A]">
        <Text className="text-[#71717A] text-xs font-bold tracking-[3px] uppercase">
          {title}
        </Text>
      </View>
    </Animated.View>
  );

  return (
    <SafeAreaView className="flex-1 bg-[#0a0a0a]">
      {/* Header */}
      <Animated.View
        entering={FadeInDown.springify()}
        className="flex-row items-center justify-between px-6 py-4 border-b border-[#27272A]"
      >
        <TouchableOpacity
          onPress={() => router.back()}
          className="w-10 h-10 items-center justify-center bg-[#18181B] rounded-lg border border-[#27272A]"
        >
          <ArrowLeft size={20} color="#ffffff" />
        </TouchableOpacity>

        <Text className="text-white text-lg font-bold tracking-[4px] uppercase">
          SETTINGS
        </Text>

        <View className="w-10" />
      </Animated.View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <SectionHeader title="APPEARANCE" delay={100} />
        <SettingRow
          icon={colorScheme === 'dark' ? Moon : Sun}
          label="Theme Mode"
          type="nav"
          delay={150}
          onChange={() =>
            Alert.alert('THEME MODE', 'Select theme', [
              { text: 'LIGHT', onPress: () => setColorScheme('light') },
              { text: 'DARK', onPress: () => setColorScheme('dark') },
              { text: 'SYSTEM', onPress: () => setColorScheme('system') },
              { text: 'CANCEL', style: 'cancel' },
            ])
          }
        />

        <SectionHeader title="EXPERIENCE" delay={200} />
        <SettingRow icon={Zap} label="Animations" value={animations} onChange={setAnimations} />
        <SettingRow icon={Vibrate} label="Haptic Feedback" value={haptics} onChange={setHaptics} />

        <SectionHeader title="CALCULATOR" delay={300} />
        <SettingRow
          icon={Calculator}
          label="Default Mode"
          type="select"
          value={calculatorMode}
          onChange={setCalculatorMode}
        />

        <SectionHeader title="INTELLIGENCE" delay={400} />
        <SettingRow icon={Sparkles} label="AI Tools" value={aiEnabled} onChange={setAiEnabled} />

        <SectionHeader title="DATA & PRIVACY" delay={500} />
        <SettingRow icon={Trash2} label="Clear Local Data" type="nav" onChange={handleClearData} />
        <SettingRow
          icon={Shield}
          label="Privacy Policy"
          type="nav"
          onChange={() => Alert.alert('PRIVACY POLICY')}
        />

        <SectionHeader title="ABOUT" delay={600} />
        <SettingRow icon={Info} label="App Version" type="info" value="1.0.0" />
      </ScrollView>
    </SafeAreaView>
  );
}
