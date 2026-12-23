import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  TextInput,
  Alert,
} from "react-native";
import { router } from "expo-router";
import { apiFetch, getToken } from "@/constants/auth";
import { PRODUCT_IMAGE_OPTIONS } from "@/constants/productImages";

// ✅ Top-level image imports
import backArrow from "@/assets/back-arrow.png";
import notificationIcon from "@/assets/notification.png";
import cameraIcon from "@/assets/camera.png";
import homeIcon from "@/assets/home-icon.png";
import productsIcon from "@/assets/products-icon.png";
import weatherIcon from "@/assets/weather.png";
import helpIcon from "@/assets/help.png";
import ordersIcon from "@/assets/orders.png";

export default function NewProduct() {
  const [activeNav, setActiveNav] = useState("পণ্য");
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [available, setAvailable] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [imageName, setImageName] = useState("rice.png");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!name.trim() || !category.trim() || !price.trim() || !available.trim() || !location.trim()) {
      return Alert.alert("ত্রুটি", "দয়া করে সব আবশ্যক তথ্য পূরণ করুন");
    }

    const token = await getToken();
    if (!token) {
      return Alert.alert("লগইন প্রয়োজন", "পণ্য যোগ করতে কৃষক অ্যাকাউন্ট দিয়ে লগইন করুন", [
        { text: "লগইন করুন", onPress: () => router.push("/login") },
        { text: "বাতিল", style: "cancel" },
      ]);
    }

    try {
      setSubmitting(true);
      const res = await apiFetch("/api/products", {
        method: "POST",
        body: JSON.stringify({
          name: name.trim(),
          category: category.trim(),
          price: Number(price),
          available: Number(available),
          location: location.trim(),
          description: description.trim(),
          imageName,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        return Alert.alert("ত্রুটি", data.message || "পণ্য যোগ করা যায়নি");
      }
      Alert.alert("সফল!", `${name} সফলভাবে তালিকাভুক্ত হয়েছে`, [
        { text: "পণ্য দেখুন", onPress: () => router.push("/FarmerProducts") },
      ]);
      setName("");
      setCategory("");
      setPrice("");
      setAvailable("");
      setLocation("");
      setDescription("");
    } catch {
      Alert.alert("নেটওয়ার্ক ত্রুটি", "সার্ভারের সাথে সংযোগ সম্ভব হয়নি");
    } finally {
      setSubmitting(false);
    }
  };

  const bottomNavItems = [
    { name: "হোম", img: homeIcon, route: "/FarmerDashboard" },
    { name: "পণ্য", img: productsIcon, route: "/FarmerProducts" },
    { name: "আবহাওয়া", img: weatherIcon, route: "/Calendar" },
    { name: "সহায়তা", img: helpIcon, route: "/Calendar" },
    { name: "অর্ডার", img: ordersIcon, route: "/FarmerOrders", notification: 15 },
  ];

  return (
    <View style={styles.container}>

      {/* Scrollable Form */}
      <ScrollView
        style={styles.scrollArea}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <Text style={styles.sectionTitle}>নতুন পণ্য যোগ করুন</Text>
        <Text style={styles.sectionSubtitle}>
          আপনার ফার্ম পণ্য বিক্রয়ের জন্য তালিকাভুক্ত করুন
        </Text>

        <Text style={styles.label}>পণ্যের নাম</Text>
        <TextInput
          style={styles.input}
          placeholder="যেমন: বাসমতি চাল"
          value={name}
          onChangeText={setName}
        />

        <View style={styles.row}>
          <View style={{ flex: 1, marginRight: 10 }}>
            <Text style={styles.label}>শ্রেণি</Text>
            <TextInput
              style={styles.input}
              placeholder="যেমন: সবজি / ফল / শস্য"
              value={category}
              onChangeText={setCategory}
            />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.label}>দর প্রতি কেজি (৳)</Text>
            <TextInput
              style={styles.input}
              placeholder="85"
              keyboardType="numeric"
              value={price}
              onChangeText={setPrice}
            />
          </View>
        </View>

        <View style={styles.row}>
          <View style={{ flex: 1, marginRight: 10 }}>
            <Text style={styles.label}>উপলব্ধ পরিমাণ (কেজি)</Text>
            <TextInput
              style={styles.input}
              placeholder="500"
              keyboardType="numeric"
              value={available}
              onChangeText={setAvailable}
            />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.label}>অবস্থান</Text>
            <TextInput
              style={styles.input}
              placeholder="যেমন: ঢাকা"
              value={location}
              onChangeText={setLocation}
            />
          </View>
        </View>

        <Text style={styles.label}>বর্ণনা</Text>
        <TextInput
          style={[styles.input, { height: 80, textAlignVertical: "top" }]}
          placeholder="পণ্যের মান, চাষের পদ্ধতি ইত্যাদি বর্ণনা করুন"
          multiline
          value={description}
          onChangeText={setDescription}
        />

        <Text style={styles.label}>পণ্যের ছবি নির্বাচন করুন</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 20 }}>
          {PRODUCT_IMAGE_OPTIONS.map((opt) => (
            <TouchableOpacity
              key={opt.key}
              onPress={() => setImageName(opt.key)}
              style={{
                alignItems: "center",
                padding: 8,
                marginRight: 10,
                borderRadius: 10,
                borderWidth: 2,
                borderColor: imageName === opt.key ? "#28a745" : "#ddd",
                backgroundColor: imageName === opt.key ? "#eaf8ea" : "#fff",
              }}
            >
              <Image source={opt.source} style={{ width: 42, height: 42, resizeMode: "contain" }} />
              <Text style={{ fontSize: 11, marginTop: 4 }}>{opt.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <TouchableOpacity
          style={[styles.submitButton, submitting && { opacity: 0.7 }]}
          onPress={handleSubmit}
          disabled={submitting}
        >
          <Text style={styles.submitButtonText}>
            {submitting ? "সংরক্ষণ হচ্ছে..." : "পণ্য তালিকাভুক্ত করুন"}
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        {bottomNavItems.map((item, index) => {
          const isActive = item.name === activeNav;
          return (
            <TouchableOpacity
              key={index}
              style={[styles.navItem, isActive && styles.activeNavItem]}
              onPress={() => {
                setActiveNav(item.name);
                router.push(item.route);
              }}
            >
              <Image source={item.img} style={styles.navIcon} />
              <Text style={[styles.navText, isActive && styles.activeNavText]}>
                {item.name}
              </Text>
              {item.notification && (
                <View style={styles.navBadge}>
                  <Text style={styles.badgeText}>{item.notification}</Text>
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa" },

  header: {
    backgroundColor: "#fff",
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  logoBox: {
    backgroundColor: "#28a745",
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  logoText: { color: "#fff", fontSize: 20, fontWeight: "bold" },
  backButton: { marginRight: 10 },
  backIcon: { width: 24, height: 24, resizeMode: "contain" },
  appName: { fontSize: 16, fontWeight: "bold", color: "#000" },
  subtitle: { fontSize: 12, color: "#666" },
  notificationIcon: { width: 28, height: 28, resizeMode: "contain" },
  headerNotificationBadge: {
    position: "absolute",
    right: -2,
    top: -4,
    backgroundColor: "red",
    borderRadius: 10,
    paddingHorizontal: 5,
    paddingVertical: 1,
  },
  headerNotificationText: { color: "#fff", fontSize: 10, fontWeight: "bold" },

  scrollArea: { flex: 1, padding: 15 },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000",
    marginBottom: 2,
  },
  sectionSubtitle: { fontSize: 13, color: "#666", marginBottom: 15 },

  label: { fontSize: 14, fontWeight: "600", marginBottom: 5, color: "#333" },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 15,
    fontSize: 13,
  },
  row: { flexDirection: "row", justifyContent: "space-between" },

  imageUpload: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderStyle: "dashed",
    borderRadius: 8,
    padding: 20,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    marginBottom: 20,
  },

  submitButton: {
    backgroundColor: "#28a745",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 20,
  },
  submitButtonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },

  bottomNav: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#ddd",
    paddingVertical: 8,
    paddingHorizontal: 5,
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
  },
  navItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 6,
    marginHorizontal: 3,
    borderRadius: 10,
    position: "relative",
  },
  activeNavItem: { backgroundColor: "#eaf8ea" },
  navIcon: { width: 24, height: 24, marginBottom: 3, resizeMode: "contain" },
  navText: { fontSize: 12, color: "#666", fontWeight: "500" },
  activeNavText: { color: "#4CAF50", fontWeight: "bold" },
  navBadge: {
    position: "absolute",
    top: 2,
    right: 18,
    backgroundColor: "red",
    borderRadius: 10,
    paddingHorizontal: 4,
  },
  badgeText: { color: "#fff", fontSize: 10, fontWeight: "bold" },
});
