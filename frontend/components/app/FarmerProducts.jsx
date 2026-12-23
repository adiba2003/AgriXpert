import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
} from "react-native";
import { router, useFocusEffect } from "expo-router";
import { apiFetch, getToken } from "@/constants/auth";
import { getProductImage } from "@/constants/productImages";

// ✅ Import all images at the top
import backArrow from "@/assets/back-arrow.png";
import notificationIconImg from "@/assets/notification.png";
import riceImg from "@/assets/rice.png";
import tomatoImg from "@/assets/tomato.png";
import potatoImg from "@/assets/potato.png";
import orderIcon from "@/assets/order.png";
import starIcon from "@/assets/star-icon.webp";
import homeIcon from "@/assets/home-icon.png";
import productsIcon from "@/assets/products-icon.png";
import weatherIcon from "@/assets/weather.png";
import helpIcon from "@/assets/help.png";
import ordersIcon from "@/assets/orders.png";

export default function FarmerProducts() {
  const [activeNav, setActiveNav] = useState("পণ্য");

  const fallbackProducts = [
    {
      productId: 1,
      name: "বাসমতি চাল",
      price: 85,
      available: 500,
      ordersCount: 25,
      rating: 4.8,
      status: "active",
      imageName: "rice.png",
    },
    {
      productId: 2,
      name: "টমেটো",
      price: 60,
      available: 200,
      ordersCount: 18,
      rating: 4.7,
      status: "active",
      imageName: "tomato.png",
    },
    {
      productId: 3,
      name: "আলু",
      price: 40,
      available: 300,
      ordersCount: 12,
      rating: 4.6,
      status: "active",
      imageName: "potato.png",
    },
  ];

  const [products, setProducts] = useState(fallbackProducts);

  const loadProducts = async () => {
    try {
      const token = await getToken();
      const res = await apiFetch(token ? "/api/products/mine" : "/api/products");
      if (!res.ok) return;
      const json = await res.json();
      if (Array.isArray(json.data) && json.data.length > 0) {
        setProducts(json.data);
      } else if (token) {
        const pubRes = await apiFetch("/api/products");
        if (pubRes.ok) {
          const pubJson = await pubRes.json();
          if (Array.isArray(pubJson.data) && pubJson.data.length > 0) {
            setProducts(pubJson.data);
          }
        }
      }
    } catch {
      // keep fallback products
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadProducts();
    }, [])
  );

  const toggleProductStatus = async (product) => {
    const nextStatus = product.status === "paused" ? "active" : "paused";
    try {
      const res = await apiFetch(`/api/products/${product.productId}`, {
        method: "PUT",
        body: JSON.stringify({ status: nextStatus }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        return Alert.alert("ত্রুটি", err.message || "স্ট্যাটাস আপডেট করা যায়নি (কৃষক হিসেবে লগইন করুন)");
      }
      setProducts((prev) =>
        prev.map((p) =>
          p.productId === product.productId ? { ...p, status: nextStatus } : p
        )
      );
    } catch {
      Alert.alert("নেটওয়ার্ক ত্রুটি", "সার্ভারের সাথে সংযোগ হয়নি");
    }
  };

  const handleDeleteProduct = (product) => {
    Alert.alert("পণ্য মুছবেন?", `${product.name} তালিকা থেকে মুছে ফেলতে চান?`, [
      { text: "না", style: "cancel" },
      {
        text: "মুছুন",
        style: "destructive",
        onPress: async () => {
          try {
            const res = await apiFetch(`/api/products/${product.productId}`, {
              method: "DELETE",
            });
            if (!res.ok) {
              const err = await res.json().catch(() => ({}));
              return Alert.alert("ত্রুটি", err.message || "মুছতে ব্যর্থ হয়েছে");
            }
            setProducts((prev) =>
              prev.filter((p) => p.productId !== product.productId)
            );
          } catch {
            Alert.alert("নেটওয়ার্ক ত্রুটি", "সার্ভারের সাথে সংযোগ হয়নি");
          }
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      {/* Scrollable Product List */}
      <ScrollView style={styles.scrollArea}>
        {/* Section Header */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>আমার পণ্য</Text>
            <Text style={styles.sectionSubtitle}>
              আপনার পণ্য তালিকা পরিচালনা করুন
            </Text>
          </View>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => router.push("/NewProduct")}
          >
            <Text style={styles.addButtonText}>+ পণ্য যোগ করুন</Text>
          </TouchableOpacity>
        </View>

        {/* Products */}
        {products.map((product) => {
          const isActive = product.status !== "paused";
          return (
          <View key={product.productId || product._id} style={styles.productCard}>
            <View style={{ flexDirection: "row", alignItems: "center", flex: 1 }}>
              <Image source={getProductImage(product.imageName, product.name)} style={styles.productImage} />
              <View style={{ marginLeft: 10, flex: 1 }}>
                <Text style={styles.productName}>{product.name}</Text>
                <Text style={styles.productDetails}>
                  ৳{product.price}/kg • {product.available}kg উপলব্ধ
                </Text>
                <View style={styles.productStats}>
                  <View style={styles.statRow}>
                    <Image source={orderIcon} style={styles.statIcon} />
                    <Text style={styles.statText}>{product.ordersCount || 0} অর্ডার</Text>
                  </View>
                  <View style={styles.statRow}>
                    <Image source={starIcon} style={styles.statIcon} />
                    <Text style={styles.statText}>{product.rating || 4.5}</Text>
                  </View>
                  <Text style={[styles.activeStatus, !isActive && { color: "#e67e22" }]}>
                    ● {isActive ? "সক্রিয়" : "বিরতি"}
                  </Text>
                </View>
              </View>
            </View>

            {/* Actions: Pause/Activate + Delete */}
            <View style={styles.actionButtons}>
              <TouchableOpacity style={styles.editBtn} onPress={() => toggleProductStatus(product)}>
                <Text style={styles.editText}>{isActive ? "বিরতি" : "চালু"}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.pauseBtn} onPress={() => handleDeleteProduct(product)}>
                <Text style={[styles.pauseText, { color: "#d32f2f" }]}>মুছুন</Text>
              </TouchableOpacity>
            </View>
          </View>
        )})}
      </ScrollView>

      {/* Fixed Bottom Navigation */}
      <View style={styles.bottomNav}>
        {[
          { name: "হোম", image: homeIcon, route: "/FarmerDashboard" },
          { name: "পণ্য", image: productsIcon, route: "/FarmerProducts" },
          { name: "আবহাওয়া", image: weatherIcon, route: "/Calendar" },
          { name: "সহায়তা", image: helpIcon, route: "/FAi" },
          {
            name: "অর্ডার",
            image: ordersIcon,
            notification: 15,
            route: "/FarmerOrders",
          },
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

// ✅ Styles remain the same (except action buttons area updated)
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
  backButton: { marginRight: 10 },
  backIcon: { width: 24, height: 24, resizeMode: "contain" },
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

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
    paddingHorizontal: 5,
  },
  sectionTitle: { fontSize: 18, fontWeight: "bold", color: "#000" },
  sectionSubtitle: { fontSize: 13, color: "#666" },
  addButton: {
    backgroundColor: "#28a745",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  addButtonText: { color: "#fff", fontWeight: "bold", fontSize: 13 },

  scrollArea: { flex: 1, padding: 15, marginBottom: 70 },

  productCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 2,
  },
  productImage: { width: 40, height: 40, resizeMode: "contain" },
  productName: { fontSize: 15, fontWeight: "bold", color: "#000" },
  productDetails: { fontSize: 13, color: "#666" },

  productStats: { flexDirection: "row", marginTop: 5, alignItems: "center" },
  statRow: { flexDirection: "row", alignItems: "center", marginRight: 12 },
  statIcon: { width: 14, height: 14, resizeMode: "contain", marginRight: 4 },
  statText: { fontSize: 12, color: "#666" },
  activeStatus: { fontSize: 12, color: "green", fontWeight: "600" },

  // ⬇️ UPDATED: vertical buttons (Edit on top, Pause below)
  actionButtons: {
    flexDirection: "column",
    alignItems: "flex-end",
  },
  editBtn: {
    backgroundColor: "#e6f0ff",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginBottom: 8, // space before Pause
  },
  editText: { color: "#007bff", fontWeight: "bold" },

  pauseBtn: {
    backgroundColor: "#f5f5f5",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  pauseText: { color: "#555", fontWeight: "bold" },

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
