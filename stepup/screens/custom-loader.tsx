import { useEffect, useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
  Image,
} from "react-native";
import {
  Hammer,
  Pizza,
  Utensils,
  Wrench,
  User,
  Settings,
  Baby,
} from "lucide-react-native";

const { width, height } = Dimensions.get("window");

interface CustomLoaderProps {
  isVisible: boolean;
}

const quotes = [
  "Great things take time to build.",
  "Loading your amazing experience...",
  "Good things come to those who wait.",
  "Crafting something special for you.",
  "Almost there, hang tight!",
  "Building the future, one pixel at a time.",
  "Your journey is about to begin.",
  "Excellence is worth the wait.",
  "Creating magic behind the scenes.",
  "Patience is the key to success.",
];

const iconOptions = [
  { Icon: Pizza, category: "food" },
  { Icon: Utensils, category: "food" },
  { Icon: Hammer, category: "tool" },
  { Icon: Wrench, category: "tool" },
  { Icon: User, category: "human" },
  { Icon: Settings, category: "human" },
  { Icon: Baby, category: "human" },
];

export default function CustomLoader({ isVisible }: CustomLoaderProps) {
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);
  const [selectedIcon, setSelectedIcon] = useState(iconOptions[0]);

  const logoScale = useRef(new Animated.Value(0)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const quoteOpacity = useRef(new Animated.Value(0)).current;
  const iconRotation = useRef(new Animated.Value(0)).current;

  const quoteTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const quoteIntervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!isVisible) {
      logoScale.setValue(0);
      logoOpacity.setValue(0);
      quoteOpacity.setValue(0);
      iconRotation.stopAnimation();
      quoteIntervalRef.current && clearInterval(quoteIntervalRef.current);
      return;
    }

    setSelectedIcon(
      iconOptions[Math.floor(Math.random() * iconOptions.length)]
    );

    Animated.parallel([
      Animated.timing(logoScale, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(logoOpacity, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start();

    setTimeout(() => {
      Animated.timing(quoteOpacity, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }).start();
    }, 1000);

    // Rotation loop
    Animated.loop(
      Animated.timing(iconRotation, {
        toValue: 1,
        duration: 4000,
        useNativeDriver: true,
      })
    ).start();

    // Quote loop every 2.5s
    quoteIntervalRef.current = setInterval(() => {
      Animated.timing(quoteOpacity, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start(() => {
        setCurrentQuoteIndex((prev) => (prev + 1) % quotes.length);
        Animated.timing(quoteOpacity, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }).start();
      });
    }, 2500);

    return () => {
      quoteIntervalRef.current && clearInterval(quoteIntervalRef.current);
    };
  }, [isVisible]);

  const rotateIcon = iconRotation.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  if (!isVisible) return null;

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {/* Logo */}
        <Animated.View
          style={[
            styles.logoContainer,
            {
              transform: [{ scale: logoScale }],
              opacity: logoOpacity,
            },
          ]}
        >
          <Image
            source={require("../assets/images/logo.png")}
            style={styles.logo}
            resizeMode="contain"
          />
        </Animated.View>

        {/* Icon */}
        <Animated.View
          style={{ transform: [{ rotate: rotateIcon }], marginBottom: 20 }}
        >
          <selectedIcon.Icon
            size={32}
            color="#007AFF"
          />
        </Animated.View>

        {/* Quotes */}
        <Animated.View style={[styles.quoteContainer, { opacity: quoteOpacity }]}>
          <Text style={styles.quote}>{quotes[currentQuoteIndex]}</Text>
        </Animated.View>

        {/* Dots */}
        <View style={styles.dotsContainer}>
          <LoadingDots />
        </View>
      </View>
    </View>
  );
}

function LoadingDots() {
  const dot1 = useRef(new Animated.Value(0)).current;
  const dot2 = useRef(new Animated.Value(0)).current;
  const dot3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animateDot = (dot: Animated.Value, delay: number) =>
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(dot, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(dot, {
          toValue: 0,
          duration: 400,
          useNativeDriver: true,
        }),
      ]);

    Animated.loop(
      Animated.parallel([
        animateDot(dot1, 0),
        animateDot(dot2, 200),
        animateDot(dot3, 400),
      ])
    ).start();
  }, []);

  return (
    <View style={styles.dots}>
      {[dot1, dot2, dot3].map((dot, i) => (
        <Animated.View
          key={i}
          style={[
            styles.dot,
            {
              opacity: dot,
              transform: [
                {
                  scale: dot.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.8, 1.2],
                  }),
                },
              ],
            },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "#ffffff",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  content: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
  },
  logoContainer: {
    marginBottom: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    width: 120,
    height: 120,
  },
  quoteContainer: {
    marginBottom: 40,
    paddingHorizontal: 20,
    minHeight: 28,
  },
  quote: {
    fontSize: 16,
    color: "#666666",
    textAlign: "center",
    fontStyle: "italic",
    lineHeight: 24,
  },
  dotsContainer: {
    marginTop: 20,
  },
  dots: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#007AFF",
    marginHorizontal: 4,
  },
});
