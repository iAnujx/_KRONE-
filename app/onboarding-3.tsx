import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Radio } from 'lucide-react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  Easing,
  FadeIn,
  FadeInDown,
} from 'react-native-reanimated';

export default function OnboardingPage3() {
  const router = useRouter();
  
  // Strongest pulse animation for final START button
  const pulseScale = useSharedValue(1);
  const pulseOpacity = useSharedValue(0.6);
  const ringScale1 = useSharedValue(1);
  const ringScale2 = useSharedValue(1);
  const ringScale3 = useSharedValue(1);
  
  // Dot glow animation - strongest on page 3
  const dotGlow = useSharedValue(1);

  useEffect(() => {
    // Strongest pulse for final CTA
    pulseScale.value = withRepeat(
      withSequence(
        withTiming(1.05, { duration: 1500, easing: Easing.inOut(Easing.ease) }),
        withTiming(1, { duration: 1500, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      false
    );

    pulseOpacity.value = withRepeat(
      withSequence(
        withTiming(0.9, { duration: 1500, easing: Easing.inOut(Easing.ease) }),
        withTiming(0.6, { duration: 1500, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      false
    );

    // Concentric rings animate outward slowly
    ringScale1.value = withRepeat(
      withTiming(1.3, { duration: 2500, easing: Easing.out(Easing.ease) }),
      -1,
      false
    );

    ringScale2.value = withRepeat(
      withTiming(1.5, { duration: 2500, easing: Easing.out(Easing.ease) }),
      -1,
      false
    );

    ringScale3.value = withRepeat(
      withTiming(1.7, { duration: 2500, easing: Easing.out(Easing.ease) }),
      -1,
      false
    );

    // Stronger dot glow
    dotGlow.value = withRepeat(
      withSequence(
        withTiming(1.15, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
        withTiming(1, { duration: 2000, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      false
    );
  }, []);

  const buttonAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseScale.value }],
    opacity: pulseOpacity.value,
  }));

  const ring1Style = useAnimatedStyle(() => ({
    transform: [{ scale: ringScale1.value }],
    opacity: 1 - (ringScale1.value - 1) / 0.7,
  }));

  const ring2Style = useAnimatedStyle(() => ({
    transform: [{ scale: ringScale2.value }],
    opacity: 1 - (ringScale2.value - 1) / 1.0,
  }));

  const ring3Style = useAnimatedStyle(() => ({
    transform: [{ scale: ringScale3.value }],
    opacity: 1 - (ringScale3.value - 1) / 1.2,
  }));

  const dotGlowStyle = useAnimatedStyle(() => ({
    opacity: dotGlow.value,
    transform: [{ scale: dotGlow.value }],
  }));

  // Dot matrix pattern for number "3"
  const dotMatrix = [
    [1, 1, 1, 1, 1],
    [0, 0, 0, 0, 1],
    [0, 0, 0, 0, 1],
    [0, 1, 1, 1, 1],
    [0, 0, 0, 0, 1],
    [0, 0, 0, 0, 1],
    [1, 1, 1, 1, 1],
  ];

  const handleStart = () => {
    // TODO: Mark onboarding as completed in AsyncStorage
    router.replace('/');
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0a0a0a' }}>
      {/* Corner frame markers */}
      <View style={{ position: 'absolute', top: 12, left: 12, width: 20, height: 20, borderTopWidth: 1, borderLeftWidth: 1, borderColor: 'rgba(255,255,255,0.1)' }} />
      <View style={{ position: 'absolute', top: 12, right: 12, width: 20, height: 20, borderTopWidth: 1, borderRightWidth: 1, borderColor: 'rgba(255,255,255,0.1)' }} />
      <View style={{ position: 'absolute', bottom: 12, left: 12, width: 20, height: 20, borderBottomWidth: 1, borderLeftWidth: 1, borderColor: 'rgba(255,255,255,0.1)' }} />
      <View style={{ position: 'absolute', bottom: 12, right: 12, width: 20, height: 20, borderBottomWidth: 1, borderRightWidth: 1, borderColor: 'rgba(255,255,255,0.1)' }} />

      <View className="flex-1 px-6">
        {/* Header */}
        <View className="flex-row justify-between items-center pt-4 pb-8">
          <Text style={{ fontSize: 10, letterSpacing: 1.5, color: '#52525b', fontWeight: '300' }}>
            VERSION 1.0.0
          </Text>
          <View className="flex-row items-center gap-2">
            <Radio size={12} color="#71717a" strokeWidth={1.5} />
            <Text style={{ fontSize: 12, letterSpacing: 2, color: '#71717a', fontWeight: '300' }}>
              _KRONE
            </Text>
          </View>
        </View>

        {/* Center content */}
        <View className="flex-1 justify-center items-center">
          {/* Dot matrix "3" */}
          <Animated.View 
            entering={FadeIn.duration(800)}
            className="mb-16"
          >
            <View style={{ gap: 8 }}>
              {dotMatrix.map((row, rowIndex) => (
                <View key={rowIndex} style={{ flexDirection: 'row', gap: 8 }}>
                  {row.map((dot, colIndex) => (
                    <View key={colIndex} style={{ width: 12, height: 12, borderRadius: 6 }}>
                      {dot === 1 ? (
                        <Animated.View 
                          style={[
                            { 
                              width: 12, 
                              height: 12, 
                              borderRadius: 6, 
                              backgroundColor: '#ffffff',
                              shadowColor: '#ffffff',
                              shadowOffset: { width: 0, height: 0 },
                              shadowOpacity: 0.8,
                              shadowRadius: 6,
                            },
                            dotGlowStyle
                          ]} 
                        />
                      ) : (
                        <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: '#27272a' }} />
                      )}
                    </View>
                  ))}
                </View>
              ))}
            </View>
          </Animated.View>

          {/* Main heading - tighter letter spacing for urgency */}
          <Animated.View entering={FadeInDown.delay(400).duration(800)}>
            <Text 
              style={{ 
                fontSize: 36, 
                fontWeight: '700', 
                color: '#ffffff', 
                textAlign: 'center',
                letterSpacing: 3,
                lineHeight: 44,
                marginBottom: 16,
              }}
            >
              INTELLIGENCE,{'\n'}WHEN YOU NEED IT.
            </Text>
          </Animated.View>

          {/* Subtitle */}
          <Animated.View entering={FadeInDown.delay(600).duration(800)}>
            <Text 
              style={{ 
                fontSize: 15, 
                color: '#a1a1aa', 
                textAlign: 'center',
                lineHeight: 24,
                maxWidth: 320,
                fontWeight: '300',
              }}
            >
              Advanced tools and AI features{'\n'}activate only when required.{'\n'}Nothing runs unless you ask.
            </Text>
          </Animated.View>

          {/* Pagination dots */}
          <Animated.View 
            entering={FadeIn.delay(800).duration(600)}
            className="flex-row gap-2 mt-12"
          >
            <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: '#52525b' }} />
            <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: '#52525b' }} />
            <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: '#DC2626' }} />
          </Animated.View>
        </View>

        {/* START button with strongest emphasis */}
        <Animated.View 
          entering={FadeIn.delay(1000).duration(800)}
          className="items-center mb-12"
        >
          <View style={{ position: 'relative', width: 140, height: 140, alignItems: 'center', justifyContent: 'center' }}>
            {/* Concentric rings - animate outward */}
            <Animated.View 
              style={[
                { 
                  position: 'absolute', 
                  width: 140, 
                  height: 140, 
                  borderRadius: 70, 
                  borderWidth: 1, 
                  borderColor: 'rgba(255,255,255,0.15)',
                },
                ring1Style
              ]} 
            />
            <Animated.View 
              style={[
                { 
                  position: 'absolute', 
                  width: 140, 
                  height: 140, 
                  borderRadius: 70, 
                  borderWidth: 1, 
                  borderColor: 'rgba(255,255,255,0.1)',
                },
                ring2Style
              ]} 
            />
            <Animated.View 
              style={[
                { 
                  position: 'absolute', 
                  width: 140, 
                  height: 140, 
                  borderRadius: 70, 
                  borderWidth: 1, 
                  borderColor: 'rgba(255,255,255,0.05)',
                },
                ring3Style
              ]} 
            />

            {/* Main button */}
            <Pressable
              onPress={handleStart}
              style={({ pressed }) => [
                {
                  width: 120,
                  height: 120,
                  borderRadius: 60,
                  borderWidth: 1,
                  borderColor: 'rgba(255,255,255,0.3)',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: 'rgba(255,255,255,0.03)',
                  transform: [{ scale: pressed ? 0.95 : 1 }],
                }
              ]}
            >
              <Animated.View style={buttonAnimatedStyle}>
                <Text 
                  style={{ 
                    fontSize: 16, 
                    fontWeight: '600', 
                    color: '#ffffff', 
                    letterSpacing: 3,
                  }}
                >
                  START
                </Text>
                {/* Red focus dot */}
                <View 
                  style={{ 
                    width: 6, 
                    height: 6, 
                    borderRadius: 3, 
                    backgroundColor: '#DC2626',
                    marginTop: 8,
                    shadowColor: '#DC2626',
                    shadowOffset: { width: 0, height: 0 },
                    shadowOpacity: 0.8,
                    shadowRadius: 4,
                  }} 
                />
              </Animated.View>
            </Pressable>
          </View>
        </Animated.View>

        {/* Footer navigation */}
        <View className="flex-row justify-between items-center pb-6">
          <TouchableOpacity onPress={handleBack}>
            <Text style={{ fontSize: 13, color: '#71717a', letterSpacing: 1.5, fontWeight: '300' }}>
              BACK
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleStart}>
            <Text style={{ fontSize: 13, color: '#71717a', letterSpacing: 1.5, fontWeight: '300' }}>
              START →
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}