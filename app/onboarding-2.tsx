import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Radio } from 'lucide-react-native';

export default function OnboardingPage2() {
  const router = useRouter();
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const glowAnim = useRef(new Animated.Value(0.6)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    // Pulse animation for NEXT button
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Glow animation for dot matrix
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(glowAnim, {
          toValue: 0.6,
          duration: 1500,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Fade in and slide up animation for text
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        delay: 300,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        delay: 300,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  // Dot matrix pattern for number "2"
  const dotMatrix = [
    [0, 1, 1, 1, 1, 1, 0],
    [1, 1, 0, 0, 0, 1, 1],
    [0, 0, 0, 0, 0, 1, 1],
    [0, 0, 0, 0, 1, 1, 0],
    [0, 0, 1, 1, 1, 0, 0],
    [0, 1, 1, 0, 0, 0, 0],
    [1, 1, 0, 0, 0, 0, 0],
    [1, 1, 1, 1, 1, 1, 1],
  ];

  return (
    <SafeAreaView className="flex-1 bg-[#0a0a0a]">
      {/* Corner Frame Markers */}
      <View className="absolute top-4 left-4 w-8 h-8 border-l border-t border-gray-700/30" />
      <View className="absolute top-4 right-4 w-8 h-8 border-r border-t border-gray-700/30" />
      <View className="absolute bottom-4 left-4 w-8 h-8 border-l border-b border-gray-700/30" />
      <View className="absolute bottom-4 right-4 w-8 h-8 border-r border-b border-gray-700/30" />

      {/* Header */}
      <View className="flex-row items-center justify-between px-6 pt-8">
        <Text className="text-[10px] text-gray-500 tracking-[3px] font-medium">
          VERSION 1.0.0
        </Text>
        <View className="flex-row items-center gap-2">
          <Radio size={14} className="text-gray-500" />
          <Text className="text-gray-400 text-sm tracking-[2px] font-light">
            _KRONE
          </Text>
        </View>
      </View>

      {/* Center Content */}
      <View className="flex-1 items-center justify-center px-6">
        {/* Dot Matrix Display */}
        <Animated.View 
          style={{ opacity: glowAnim }}
          className="mb-12"
        >
          <View className="gap-1.5">
            {dotMatrix.map((row, rowIndex) => (
              <View key={rowIndex} className="flex-row gap-1.5">
                {row.map((dot, colIndex) => (
                  <View
                    key={`${rowIndex}-${colIndex}`}
                    className={`w-3 h-3 rounded-full ${
                      dot === 1
                        ? 'bg-white shadow-lg shadow-white/50'
                        : 'bg-gray-800/40'
                    }`}
                  />
                ))}
              </View>
            ))}
          </View>
        </Animated.View>

        {/* Main Heading with fade-in animation */}
        <Animated.View 
          style={{ 
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }]
          }}
        >
        <br/>
          <Text className="text-3xl font-bold text-white text-center tracking-[8px] mb-6">
            MODULAR
          </Text>
          <Text className="text-3xl font-bold text-white text-center tracking-[8px] mb-8">
            BY DESIGN.
          </Text>

          {/* Subtitle */}
          <Text className="text-gray-400 text-center text-base leading-6 px-4 max-w-sm">
            Switch between tools instantly. Every function is isolated, fast, and purpose-built.
          </Text>
        </Animated.View>
      </View>

      {/* Pagination Indicator */}
      <View className="flex-row items-center justify-center gap-2 mb-12">
        <View className="w-2 h-2 rounded-full bg-gray-700" />
        <View className="w-2 h-2 rounded-full bg-red-600" />
        <View className="w-2 h-2 rounded-full bg-gray-700" />
      </View>

      {/* NEXT Button */}
      <View className="items-center mb-12">
        <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
          <TouchableOpacity
            onPress={() => router.push('/onboarding-3')}
            activeOpacity={0.8}
            className="items-center justify-center"
          >
            {/* Outer rings */}
            <View className="absolute w-44 h-44 rounded-full border border-gray-800/40" />
            <View className="absolute w-40 h-40 rounded-full border border-gray-800/50" />
            <View className="absolute w-36 h-36 rounded-full border border-gray-700/60" />
            
            {/* Main button */}
            <View className="w-32 h-32 rounded-full border-2 border-gray-700 items-center justify-center bg-[#0a0a0a]">
              <Text className="text-white text-lg font-bold tracking-[4px]">
                NEXT
              </Text>
              {/* Red focus dot */}
              <View className="absolute bottom-8 w-1.5 h-1.5 rounded-full bg-red-600" />
            </View>
          </TouchableOpacity>
        </Animated.View>
      </View>

      {/* Footer Navigation */}
      <View className="flex-row items-center justify-between px-6 pb-8">
        <TouchableOpacity onPress={() => router.push('/dashboard')}>
          <Text className="text-gray-500 text-sm tracking-[2px]">SKIP</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push('/onboarding-3')}>
          <Text className="text-gray-400 text-sm tracking-[2px]">NEXT →</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}