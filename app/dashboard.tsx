import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import Animated, { FadeInDown, FadeIn } from "react-native-reanimated";
import {
  Calculator,
  Calendar,
  Type,
  FileText,
  Lock,
  Key,
  Shield,
  Code,
  Package,
  Timer,
  List,
  Image as ImageIcon,
  Video,
  Music,
  File,
  Settings,
  Radio,
  Zap,
  Hash,
  Percent,
  Ruler,
  CaseSensitive,
  FileDigit,
  Link,
  Clock,
  CheckSquare,
  Crop,
  Wand2,
  Film,
  Headphones,
  FileImage,
} from "lucide-react-native";

const { width } = Dimensions.get("window");
const GRID_PADDING = 24;
const GRID_GAP = 16;
const COLUMNS = 2;
const CARD_WIDTH =
  (width - GRID_PADDING * 2 - GRID_GAP * (COLUMNS - 1)) / COLUMNS;

type CategoryId =
  | "calc"
  | "text"
  | "security"
  | "data"
  | "productivity"
  | "image"
  | "video"
  | "audio"
  | "file";

type Tool = {
  id: string;
  name: string;
  icon: any;
  categoryId: CategoryId;
  status: "active" | "idle" | "locked";
  route?: string;
};

const CATEGORIES = [
  { id: "calc", label: "Calculator Tools" },
  { id: "text", label: "Text Tools" },
  { id: "security", label: "Security Tools" },
  { id: "data", label: "Data Tools" },
  { id: "productivity", label: "Productivity Tools" },
  { id: "image", label: "Image Tools" },
  { id: "video", label: "Video Tools" },
  { id: "audio", label: "Audio Tools" },
  { id: "file", label: "File Tools" },
];

const TOOLS: Tool[] = [
  // Calculator Tools
  {
    id: "calc-1",
    name: "SCIENTIFIC CALC",
    icon: Calculator,
    categoryId: "calc",
    status: "active",
    route: "/tools/scientific-calculator",
  },
  {
    id: "calc-2",
    name: "PERCENTAGE",
    icon: Percent,
    categoryId: "calc",
    status: "active",
    route: "/tools/percentage-calculator",
  },
  {
    id: "calc-3",
    name: "DATE CALC",
    icon: Calendar,
    categoryId: "calc",
    status: "active",
    route: "/tools/date-calculator",
  },
  {
    id: "calc-4",
    name: "UNIT CONVERTER",
    icon: Ruler,
    categoryId: "calc",
    status: "active",
    route: "/tools/unit-converter",
  },

  // Text Tools
  {
    id: "text-1",
    name: "CASE CONVERTER",
    icon: CaseSensitive,
    categoryId: "text",
    status: "active",
    route: "/tools/case-converter",
  },
  {
    id: "text-2",
    name: "WORD COUNTER",
    icon: FileDigit,
    categoryId: "text",
    status: "active",
    route: "/tools/word-counter",
  },
  {
    id: "text-3",
    name: "SLUG GENERATOR",
    icon: Link,
    categoryId: "text",
    status: "active",
    route: "/tools/slug-generator",
  },
  {
    id: "text-4",
    name: "NOTES",
    icon: FileText,
    categoryId: "text",
    status: "active",
    route: "/tools/notes",
  },

  // Security Tools
  {
    id: "security-1",
    name: "PASSWORD GEN",
    icon: Key,
    categoryId: "security",
    status: "active",
    route: "/tools/password-generator",
  },
  {
    id: "security-2",
    name: "UUID GENERATOR",
    icon: Hash,
    categoryId: "security",
    status: "active",
    route: "/tools/uuid-generator",
  },
  {
    id: "security-3",
    name: "HASH GENERATOR",
    icon: Shield,
    categoryId: "security",
    status: "active",
    route: "/tools/hash-generator",
  },

  // Data Tools
  {
    id: "data-1",
    name: "JSON FORMATTER",
    icon: Code,
    categoryId: "data",
    status: "active",
    route: "/tools/json-formatter",
  },
  {
    id: "data-2",
    name: "QR CODE GEN",
    icon: Package,
    categoryId: "data",
    status: "active",
    route: "/tools/qr-generator",
  },
  {
    id: "data-3",
    name: "CODE BEAUTIFIER",
    icon: Code,
    categoryId: "data",
    status: "active",
    route: "/tools/code-beautifier",
  },
  {
    id: "data-4",
    name: "REGEX TESTER",
    icon: Code,
    categoryId: "data",
    status: "active",
    route: "/tools/regex-tester",
  },

  // Productivity Tools
  {
    id: "prod-1",
    name: "POMODORO",
    icon: Timer,
    categoryId: "productivity",
    status: "active",
    route: "/tools/pomodoro",
  },
  {
    id: "prod-2",
    name: "TODO LIST",
    icon: CheckSquare,
    categoryId: "productivity",
    status: "active",
    route: "/tools/todo-list",
  },

  // Image Tools
  {
    id: "image-1",
    name: "IMAGE RESIZER",
    icon: Crop,
    categoryId: "image",
    status: "active",
    route: "/tools/image-resizer",
  },
  {
    id: "image-2",
    name: "IMAGE CONVERTER",
    icon: ImageIcon,
    categoryId: "image",
    status: "active",
    route: "/tools/image-converter",
  },
  {
    id: "image-3",
    name: "AI IMAGE GEN",
    icon: Wand2,
    categoryId: "image",
    status: "idle",
    route: "/tools/ai-image-generator",
  },

  // Video Tools
  {
    id: "video-1",
    name: "VIDEO CONVERTER",
    icon: Video,
    categoryId: "video",
    status: "active",
    route: "/tools/video-converter",
  },
  {
    id: "video-2",
    name: "AI VIDEO GEN",
    icon: Film,
    categoryId: "video",
    status: "idle",
    route: "/tools/ai-video-generator",
  },

  // Audio Tools
  {
    id: "audio-1",
    name: "AUDIO CONVERTER",
    icon: Headphones,
    categoryId: "audio",
    status: "active",
    route: "/tools/audio-converter",
  },

  // File Tools (API-based conversions)
  {
    id: "file-1",
    name: "IMAGE → PDF",
    icon: File,
    categoryId: "file",
    status: "idle",
    route: "/tools/image-to-pdf",
  },
  {
    id: "file-2",
    name: "PDF → IMAGE",
    icon: FileImage,
    categoryId: "file",
    status: "idle",
    route: "/tools/pdf-to-image",
  },
  {
    id: "file-3",
    name: "DOC → PDF",
    icon: File,
    categoryId: "file",
    status: "idle",
    route: "/tools/doc-to-pdf",
  },
  {
    id: "file-4",
    name: "PPT → PDF",
    icon: File,
    categoryId: "file",
    status: "idle",
    route: "/tools/ppt-to-pdf",
  },
  {
    id: "file-5",
    name: "XLS → PDF",
    icon: File,
    categoryId: "file",
    status: "idle",
    route: "/tools/xls-to-pdf",
  },
];

export default function DashboardScreen() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState<string>("ALL");

  const filterCategories = [
    "ALL",
    ...CATEGORIES.map((c) => c.id.toUpperCase()),
  ];

  const filteredTools =
    activeFilter === "ALL"
      ? TOOLS
      : TOOLS.filter((tool) => tool.categoryId === activeFilter.toLowerCase());

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "#DC2626"; // Red
      case "idle":
        return "#52525B"; // Gray
      case "locked":
        return "#3F3F46"; // Darker gray
      default:
        return "#52525B";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "active":
        return "READY";
      case "idle":
        return "API";
      case "locked":
        return "LOCKED";
      default:
        return "STANDBY";
    }
  };

  const getCategoryLabel = (categoryId: CategoryId) => {
    return (
      CATEGORIES.find((c) => c.id === categoryId)?.label ||
      categoryId.toUpperCase()
    );
  };

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: "#0a0a0a" }}>
      {/* Corner Frame Markers */}
      <View
        className="absolute top-0 left-0 w-6 h-6 border-l border-t"
        style={{ borderColor: "#27272A" }}
      />
      <View
        className="absolute top-0 right-0 w-6 h-6 border-r border-t"
        style={{ borderColor: "#27272A" }}
      />
      <View
        className="absolute bottom-0 left-0 w-6 h-6 border-l border-b"
        style={{ borderColor: "#27272A" }}
      />
      <View
        className="absolute bottom-0 right-0 w-6 h-6 border-r border-b"
        style={{ borderColor: "#27272A" }}
      />

      {/* Header */}
      <Animated.View
        entering={FadeIn.duration(600)}
        className="flex-row items-center justify-between px-6 py-4"
      >
        <View>
          <Text
            className="text-xs tracking-widest"
            style={{ color: "#71717A" }}
          >
            VERSION 1.0.0
          </Text>
        </View>
        <View className="flex-row items-center gap-2">
          <TouchableOpacity
            onPress={() => router.push("/settings")}
            activeOpacity={0.7}
          >
            <Settings size={16} color="#71717A" />
          </TouchableOpacity>
          <Radio size={14} color="#71717A" />
          <Text
            className="text-sm tracking-widest"
            style={{ color: "#A1A1AA" }}
          >
            _KRONE
          </Text>
        </View>
      </Animated.View>

      {/* Main Content */}
      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Title Section */}
        <Animated.View
          entering={FadeInDown.delay(200).duration(600)}
          className="mb-8"
        >
          <Text
            className="text-3xl font-bold tracking-widest mb-2"
            style={{ color: "#FFFFFF", letterSpacing: 4 }}
          >
            TOOLBOX
          </Text>
          <Text className="text-sm" style={{ color: "#71717A" }}>
            {filteredTools.length} tools available •{" "}
            {TOOLS.filter((t) => t.status === "active").length} ready
          </Text>
        </Animated.View>

        {/* Category Filter */}
        <Animated.View
          entering={FadeInDown.delay(300).duration(600)}
          className="mb-6"
        >
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 12 }}
          >
            {filterCategories.map((category) => (
              <TouchableOpacity
                key={category}
                onPress={() => setActiveFilter(category)}
                activeOpacity={0.7}
                className="px-4 py-2 rounded-sm border"
                style={{
                  backgroundColor:
                    activeFilter === category ? "#DC2626" : "transparent",
                  borderColor:
                    activeFilter === category ? "#DC2626" : "#27272A",
                }}
              >
                <Text
                  className="text-xs font-medium tracking-wider"
                  style={{
                    color: activeFilter === category ? "#FFFFFF" : "#71717A",
                  }}
                >
                  {category}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </Animated.View>

        {/* Tool Grid */}
        <View className="flex-row flex-wrap" style={{ gap: GRID_GAP }}>
          {filteredTools.map((tool, index) => {
            const Icon = tool.icon;
            return (
              <Animated.View
                key={tool.id}
                entering={FadeInDown.delay(400 + index * 50).duration(600)}
                style={{ width: CARD_WIDTH }}
              >
                <TouchableOpacity
                  activeOpacity={0.8}
                  disabled={tool.status === "locked"}
                  onPress={() => tool.route && router.push(tool.route as any)}
                  className="border rounded-sm p-4"
                  style={{
                    backgroundColor: "#0f0f0f",
                    borderColor:
                      tool.status === "active" ? "#27272A" : "#18181B",
                    opacity: tool.status === "locked" ? 0.5 : 1,
                  }}
                >
                  {/* Status Indicator */}
                  <View className="flex-row items-center justify-between mb-4">
                    <View
                      className="w-2 h-2 rounded-full"
                      style={{
                        backgroundColor: getStatusColor(tool.status),
                        shadowColor: getStatusColor(tool.status),
                        shadowOffset: { width: 0, height: 0 },
                        shadowOpacity: tool.status === "active" ? 0.8 : 0.3,
                        shadowRadius: 4,
                      }}
                    />
                    <Text
                      className="text-[9px] tracking-wider"
                      style={{ color: "#52525B" }}
                    >
                      {getStatusText(tool.status)}
                    </Text>
                  </View>

                  {/* Icon */}
                  <View
                    className="items-center justify-center mb-4"
                    style={{ height: 48 }}
                  >
                    <Icon
                      size={32}
                      color={tool.status === "active" ? "#FFFFFF" : "#52525B"}
                      strokeWidth={1.5}
                    />
                  </View>

                  {/* Tool Info */}
                  <View>
                    <Text
                      className="text-xs font-semibold tracking-wider mb-1"
                      style={{ color: "#FFFFFF" }}
                      numberOfLines={2}
                    >
                      {tool.name}
                    </Text>
                    <Text
                      className="text-[9px] tracking-wider"
                      style={{ color: "#52525B" }}
                    >
                      {tool.categoryId.toUpperCase()}
                    </Text>
                  </View>

                  {/* Lock Icon for Locked Tools */}
                  {tool.status === "locked" && (
                    <View className="absolute top-2 right-2">
                      <Lock size={12} color="#52525B" />
                    </View>
                  )}
                </TouchableOpacity>
              </Animated.View>
            );
          })}
        </View>

        {/* System Status Footer */}
        <Animated.View
          entering={FadeInDown.delay(800).duration(600)}
          className="mt-8 p-4 border rounded-sm"
          style={{ backgroundColor: "#0f0f0f", borderColor: "#27272A" }}
        >
          <View className="flex-row items-center justify-between mb-2">
            <Text
              className="text-xs tracking-wider"
              style={{ color: "#71717A" }}
            >
              SYSTEM STATUS
            </Text>
            <View className="flex-row items-center gap-2">
              <View
                className="w-1.5 h-1.5 rounded-full"
                style={{
                  backgroundColor: "#DC2626",
                  shadowColor: "#DC2626",
                  shadowOffset: { width: 0, height: 0 },
                  shadowOpacity: 0.8,
                  shadowRadius: 4,
                }}
              />
              <Text
                className="text-xs tracking-wider"
                style={{ color: "#A1A1AA" }}
              >
                OPERATIONAL
              </Text>
            </View>
          </View>
          <View className="flex-row items-center justify-between">
            <Text className="text-[10px]" style={{ color: "#52525B" }}>
              {TOOLS.filter((t) => t.status === "active").length} ready •{" "}
              {TOOLS.filter((t) => t.status === "idle").length} API •{" "}
              {TOOLS.filter((t) => t.status === "locked").length} locked
            </Text>
            <Zap size={12} color="#DC2626" />
          </View>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}
