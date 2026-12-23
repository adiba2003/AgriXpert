import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  TextInput,
  FlatList,
  ScrollView,
} from "react-native";
import { router } from "expo-router";
import { apiFetch } from "@/constants/auth";

// ✅ Import all images at the top
import backArrow from "@/assets/back-arrow.png";
import notificationIconImg from "@/assets/notification.png";
import robotImg from "@/assets/robot.png";
import homeIcon from "@/assets/home-icon.png";
import productsIcon from "@/assets/products-icon.png";
import weatherIcon from "@/assets/weather.png";
import helpIcon from "@/assets/help.png";
import ordersIcon from "@/assets/orders.png";

export default function FAi() {
  const [activeNav, setActiveNav] = useState("হোম");
  const [messages, setMessages] = useState([
    {
      id: "0",
      sender: "AI",
      text: "হ্যালো! আমি আপনার AI কৃষি সহকারী। আপনার কোনো প্রশ্ন আছে কি?",
    },
  ]);
  const [input, setInput] = useState("");
  const flatListRef = useRef(null);

  useEffect(() => {
    if (flatListRef.current && messages.length > 0) {
      flatListRef.current.scrollToEnd({ animated: true });
    }
  }, [messages]);

  const sendMessage = async (overrideText) => {
    const text = (typeof overrideText === "string" ? overrideText : input).trim();
    if (text === "") return;
    const newMessage = {
      id: Date.now().toString(),
      sender: "You",
      text,
    };
    setMessages((prev) => [...prev, newMessage]);
    if (typeof overrideText !== "string") setInput("");

    try {
      const res = await apiFetch("/api/ai/chat", {
        method: "POST",
        body: JSON.stringify({ message: text }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.reply) {
          setMessages((prev) => [
            ...prev,
            { id: (Date.now() + 1).toString(), sender: "AI", text: data.reply },
          ]);
          return;
        }
      }
    } catch {
      // ignore and show fallback message
    }

    setMessages((prev) => [
      ...prev,
      {
        id: (Date.now() + 1).toString(),
        sender: "AI",
        text: "দয়া করে সার্ভার চালু আছে কিনা দেখুন অথবা ফসলের নাম ও সমস্যাটি বিস্তারিত লিখুন।",
      },
    ]);
  };

  const popularQuestions = [
    { title: "ধানের রোগ", description: "সাধারণ ধান গাছের রোগ শনাক্ত ও প্রতিকার" },
    { title: "সার ব্যবহারের নিয়ম", description: "বিভিন্ন ফসলের জন্য উপযুক্ত সার প্রয়োগ নির্দেশনা" },
    { title: "শীতকালীন সবজি", description: "শীতে কোন সবজিগুলো সবচেয়ে ভালো হয়" },
    { title: "মাটির স্বাস্থ্য", description: "মাটির উর্বরতা বাড়ানো ও রক্ষণাবেক্ষণ" },
    { title: "জৈব কীটনাশক", description: "প্রাকৃতিক কীট নিয়ন্ত্রণের কার্যকর উপায়" },
    { title: "সেচ ব্যবস্থা", description: "কার্যকর পানি ব্যবস্থাপনা পদ্ধতি" },
  ];

  return (
    <View style={styles.container}>

      {/* Scrollable Content */}
      <ScrollView contentContainerStyle={{ padding: 15 }}>
        
        {/* Header with Robot */}
        <View style={styles.scrollHeaderRow}>
          <Image source={robotImg} style={styles.robotImageHeader} />
          <View style={{ marginLeft: 10 }}>
            <Text style={styles.scrollHeaderTitle}>এআই কৃষি সহকারী</Text>
            <Text style={styles.scrollHeaderSubtitle}>
              কৃষি বিষয়ক আপনার যেকোনো প্রশ্নের দ্রুত উত্তর পান
            </Text>
          </View>
        </View>

        {/* Chat List Box */}
        <View style={styles.chatListBox}>
          <FlatList
            ref={flatListRef}
            data={messages}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View
                style={[
                  styles.messageWrapper,
                  item.sender === "You" ? styles.userWrapper : styles.aiWrapper,
                ]}
              >
                {item.sender === "AI" && (
                  <View style={styles.aiProfile}>
                    <Text style={styles.aiProfileText}>AI</Text>
                  </View>
                )}
                <View
                  style={[
                    styles.messageBubble,
                    item.sender === "You" ? styles.userBubble : styles.aiBubble,
                  ]}
                >
                  <Text
                    style={[
                      styles.messageText,
                      item.sender === "You" ? styles.userText : styles.aiText,
                    ]}
                  >
                    {item.text}
                  </Text>
                </View>
              </View>
            )}
          />
        </View>

        {/* Popular Questions */}
        <View style={styles.aiSection}>
          <View style={styles.aiHeader}>
            <Text style={styles.aiTitle}>জনপ্রিয় প্রশ্নসমূহ</Text>
          </View>

          {popularQuestions.map((question, index) => (
            <TouchableOpacity
              key={index}
              style={styles.questionItem}
              onPress={() => sendMessage(question.title)}
            >
              <View style={styles.questionContent}>
                <Text style={styles.questionTitle}>{question.title}</Text>
                <Text style={styles.questionDescription}>
                  {question.description}
                </Text>
              </View>
            </TouchableOpacity>
          ))}

          {/* Input Section */}
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.textInput}
              placeholder="এখানে আপনার প্রশ্ন লিখুন..."
              placeholderTextColor="#999"
              multiline
              value={input}
              onChangeText={setInput}
            />
            <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
              <Text style={styles.sendButtonText}>পাঠান</Text>
            </TouchableOpacity>
          </View>

          {/* Note Box */}
          <View style={styles.noteBox}>
            <Text style={styles.noteText}>
              নোট: এই এআই সহকারী সাধারণ কৃষি বিষয়ক নির্দেশনা দেয়। নির্দিষ্ট সমস্যার জন্য স্থানীয় কৃষি বিশেষজ্ঞদের সাথে পরামর্শ করুন।
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        {[
          { name: "হোম", image: homeIcon, route: "/FarmerDashboard" },
          { name: "পণ্য", image: productsIcon, route: "/FarmerProducts" },
          { name: "আবহাওয়া", image: weatherIcon, route: "/Calendar" },
          { name: "সহায়তা", image: helpIcon, route: "/FAi" },
          { name: "অর্ডার", image: ordersIcon, notification: 15, route: "/FarmerOrders" },
        ].map((item, index) => {
          const isActive = activeNav === item.name;
          return (
            <TouchableOpacity
              key={index}
              style={[styles.navItem, isActive && styles.activeNavItem]}
              onPress={() => {
                setActiveNav(item.name);
                router.push(item.route);
              }}
            >
              <View style={{ position: "relative" }}>
                <Image source={item.image} style={styles.navIcon} />
                {item.notification && (
                  <View style={styles.notificationBadge}>
                    <Text style={styles.notificationText}>
                      {item.notification}
                    </Text>
                  </View>
                )}
              </View>
              <Text style={[styles.navText, isActive && styles.activeNavText]}>
                {item.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}


// ✅ Styles remain unchanged
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  headerSection: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    backgroundColor: "#fff",
  },
  backButton: { marginRight: 10 },
  backIcon: { width: 24, height: 24, resizeMode: "contain" },
  logoBox: {
    backgroundColor: "#28a745",
    width: 50,
    height: 50,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  logoText: { color: "#fff", fontSize: 22, fontWeight: "bold" },
  appTitle: { fontSize: 18, fontWeight: "bold", color: "#000" },
  appSubtitle: { fontSize: 13, color: "#666" },
  notificationIcon: { width: 28, height: 28, resizeMode: "contain" },
  headerNotificationBadge: {
    position: "absolute",
    top: -5,
    right: -5,
    backgroundColor: "red",
    borderRadius: 8,
    paddingHorizontal: 4,
    minWidth: 16,
    height: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  headerNotificationText: { color: "#fff", fontSize: 10, fontWeight: "bold" },
  scrollHeaderRow: { flexDirection: "row", alignItems: "center", marginBottom: 15 },
  robotImageHeader: { width: 50, height: 50 },
  scrollHeaderTitle: { fontSize: 18, fontWeight: "bold", color: "#000" },
  scrollHeaderSubtitle: { fontSize: 14, color: "#666", marginTop: 2 },
  chatListBox: {
    minHeight: 250,
    maxHeight: 500,
    borderWidth: 1,
    borderColor: "#e9ecef",
    borderRadius: 12,
    padding: 12,
    marginBottom: 20,
    backgroundColor: "#f8f9fa",
  },
  messageWrapper: { flexDirection: "row", alignItems: "flex-start", marginVertical: 6 },
  aiWrapper: { justifyContent: "flex-start" },
  userWrapper: { justifyContent: "flex-end" },
  messageBubble: { paddingVertical: 10, paddingHorizontal: 14, borderRadius: 12, maxWidth: "80%" },
  aiBubble: { backgroundColor: "#eaf8ea", marginLeft: 5 },
  userBubble: { backgroundColor: "#d1ecf1", marginLeft: "auto" },
  messageText: { fontSize: 15, lineHeight: 20 },
  aiText: { color: "#155724" },
  userText: { color: "#0c5460" },
  aiProfile: {
    backgroundColor: "#28a745",
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 6,
    marginTop: 5,
  },
  aiProfileText: { color: "#fff", fontWeight: "bold", fontSize: 12 },
  aiSection: {
    backgroundColor: "#f8f9fa",
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: "#e9ecef",
    marginBottom: 15,
  },
  aiHeader: { alignItems: "center", marginBottom: 15 },
  aiTitle: { fontSize: 20, fontWeight: "bold", color: "#2c3e50" },
  questionItem: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#f0f0f0",
  },
  questionContent: { flex: 1 },
  questionTitle: { fontSize: 16, fontWeight: "600", color: "#333", marginBottom: 4 },
  questionDescription: { fontSize: 14, color: "#666", lineHeight: 18 },
  inputContainer: { flexDirection: "row", alignItems: "flex-end", marginTop: 15 },
  textInput: {
    flex: 1,
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#e9ecef",
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    color: "#333",
    minHeight: 50,
    textAlignVertical: "top",
  },
  sendButton: {
    backgroundColor: "#28a745",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    marginLeft: 10,
  },
  sendButtonText: { color: "white", fontSize: 14, fontWeight: "bold" },
  noteBox: {
    backgroundColor: "#fff3cd",
    padding: 12,
    borderRadius: 8,
    marginTop: 20,
    borderWidth: 1,
    borderColor: "#ffeeba",
  },
  noteText: { fontSize: 12, color: "#856404", textAlign: "center" },
  bottomNav: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#ddd",
    paddingVertical: 10,
    paddingHorizontal: 5,
  },
  navItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 6,
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
    backgroundColor: "#fff",
  },
  navIcon: { width: 22, height: 22, marginBottom: 4, resizeMode: "contain" },
  activeNavItem: { borderColor: "#28a745", backgroundColor: "#eaf8ea" },
  navText: { fontSize: 12, color: "#333", textAlign: "center" },
  activeNavText: { color: "#28a745", fontWeight: "bold" },
  notificationBadge: {
    position: "absolute",
    top: -5,
    right: -10,
    backgroundColor: "red",
    borderRadius: 8,
    paddingHorizontal: 4,
    minWidth: 16,
    height: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  notificationText: { color: "#fff", fontSize: 10, fontWeight: "bold" },
});
