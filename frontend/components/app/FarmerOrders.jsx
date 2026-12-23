import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  StatusBar,
  Alert,
} from "react-native";
import { router } from "expo-router";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { apiFetch, getToken } from "@/constants/auth";

// ✅ Import all images at the top
import backArrow from "@/assets/back-arrow.png";
import notificationIconImg from "@/assets/notification.png";
import homeIcon from "@/assets/home-icon.png";
import productsIcon from "@/assets/products-icon.png";
import weatherIcon from "@/assets/weather.png";
import helpIcon from "@/assets/help.png";
import ordersIcon from "@/assets/orders.png";

export default function FarmerOrders() {
  const [activeNav, setActiveNav] = useState("অর্ডার");
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const token = await getToken();
      const endpoint = token ? "/api/orders/my" : "/api/orders";
      const res = await apiFetch(endpoint);
      if (res.ok) {
        const json = await res.json();
        if (Array.isArray(json.data)) {
          setOrders(json.data);
          await AsyncStorage.setItem('orders', JSON.stringify(json.data));
          return;
        }
      }
    } catch {
      // fallback to local cache
    }
    try {
      const stored = await AsyncStorage.getItem('orders');
      const parsed = stored ? JSON.parse(stored) : [];
      setOrders(parsed);
    } catch (err) {
      console.log('Error fetching orders:', err);
    }
  };

  const generateRandomOrderId = () => {
    return Math.floor(1000 + Math.random() * 9000).toString();
  };

  const getFarmerOrders = () => {
    const farmerOrders = [];
    
    orders.forEach(order => {
      if (order.items && order.items.length > 0) {
        const itemsByCategory = {};
        order.items.forEach(item => {
          const category = item.category || 'General';
          if (!itemsByCategory[category]) {
            itemsByCategory[category] = {
              orderId: order.orderId + '-' + category,
              originalOrderId: order.orderId,
              displayOrderId: order.displayOrderId || generateRandomOrderId(),
              category: category,
              items: [],
              totalAmount: 0,
              createdAt: order.createdAt,
              deliveryLocation: getRandomLocation(),
              status: order.status || 'pending' // ✅ Use main order status
            };
          }
          itemsByCategory[category].items.push(item);
          itemsByCategory[category].totalAmount += item.price * item.quantity;
        });
        Object.values(itemsByCategory).forEach(catOrder => {
          farmerOrders.push(catOrder);
        });
      }
    });
    
    return farmerOrders;
  };

  const getRandomLocation = () => {
    const locations = ['ঢাকা', 'চট্টগ্রাম', 'সিলেট', 'রাজশাহী', 'খুলনা'];
    return locations[Math.floor(Math.random() * locations.length)];
  };

  const updateOrderStatus = async (order, action, nextStatus, alertTitle, alertMsg) => {
    try {
      await apiFetch(`/api/orders/${order.originalOrderId}/${action}`, {
        method: "PUT",
      }).catch(() => {});

      const updatedOrders = orders.map(mainOrder => {
        if (String(mainOrder.orderId) === String(order.originalOrderId)) {
          return { ...mainOrder, status: nextStatus };
        }
        return mainOrder;
      });

      await AsyncStorage.setItem('orders', JSON.stringify(updatedOrders));
      setOrders(updatedOrders);
      Alert.alert(alertTitle, alertMsg);
    } catch (err) {
      console.log(`Error updating order (${action}):`, err);
      Alert.alert('ত্রুটি', 'অর্ডার আপডেট করতে ব্যর্থ হয়েছে');
    }
  };

  const handleAcceptOrder = (order) =>
    updateOrderStatus(
      order,
      'accept',
      'processing',
      'অর্ডার গ্রহণ',
      `অর্ডার #${order.displayOrderId} গ্রহণ করা হয়েছে এবং প্রক্রিয়াধীন!`
    );

  const handleDeclineOrder = (order) =>
    updateOrderStatus(
      order,
      'decline',
      'declined',
      'অর্ডার প্রত্যাখ্যান',
      `অর্ডার #${order.displayOrderId} প্রত্যাখ্যান করা হয়েছে!`
    );

  const handleCompleteOrder = (order) =>
    updateOrderStatus(
      order,
      'complete',
      'completed',
      'সম্পূর্ণ',
      `অর্ডার #${order.displayOrderId} শিপ/সম্পূর্ণ হিসেবে চিহ্নিত করা হয়েছে!`
    );

  const farmerOrders = getFarmerOrders();
  const newOrders = farmerOrders.filter(order => 
    !orders.find(o => o.orderId === order.originalOrderId && 
      ['processing', 'declined', 'cancelled', 'completed'].includes(o.status))
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#4CAF50" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text style={styles.appName}>কৃষি সহায়তা</Text>
          <Text style={styles.subtitle}>কৃষক তথ্যকেন্দ্র</Text>
        </View>
        <View style={styles.notificationContainer}>
          <Image source={notificationIconImg} style={styles.notificationIcon} />
          {newOrders.length > 0 && (
            <View style={styles.headerNotificationBadge}>
              <Text style={styles.headerNotificationText}>{newOrders.length}</Text>
            </View>
          )}
        </View>
      </View>

      {/* Orders */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.screenTitle}>অর্ডার ব্যবস্থাপনা</Text>
        <Text style={styles.screenSubtitle}>ক্রেতার অর্ডারগুলো প্রক্রিয়া ও অনুসরণ করুন</Text>

        {farmerOrders.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>এখনো কোনো অর্ডার পাওয়া যায়নি</Text>
            <Text style={styles.emptySubtext}>এখানেই ক্রেতার অর্ডারগুলো দেখানো হবে</Text>
          </View>
        ) : (
          farmerOrders.map((order, index) => {
            const mainOrder = orders.find(o => o.orderId === order.originalOrderId);
            const status = mainOrder?.status || 'pending';
            const isNewOrder = status === 'pending';
            const isProcessing = status === 'processing';
            const isCompleted = status === 'completed';
            const isCancelled = status === 'cancelled' || status === 'declined';

            return (
              <View key={order.orderId}>
                <View style={styles.orderCard}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.orderId}>অর্ডার #{order.displayOrderId}</Text>
                    {order.items?.map((item, idx) => (
                      <View key={idx} style={styles.orderProductRow}>
                        <View style={styles.productInfo}>
                          <Text style={styles.orderName}>{item.name} - {item.quantity}kg</Text>
                          <Text style={styles.orderDetails}>৳{item.price * item.quantity} • সরবরাহ: {order.deliveryLocation}</Text>
                        </View>
                      </View>
                    ))}
                  </View>

                  <View style={[
                    styles.statusBadge,
                    isNewOrder && styles.newOrderBadge,
                    isProcessing && styles.processingBadge,
                    isCompleted && { backgroundColor: '#C8E6C9' },
                    isCancelled && styles.declinedBadge
                  ]}>
                    <Text style={styles.badgeText}>
                      {isCompleted ? 'সম্পূর্ণ' : isCancelled ? 'বাতিল' : isProcessing ? 'প্রক্রিয়াকরণ' : 'নতুন অর্ডার'}
                    </Text>
                  </View>
                </View>

                {isNewOrder && (
                  <View style={styles.actionRow}>
                    <TouchableOpacity style={styles.acceptBtn} onPress={() => handleAcceptOrder(order)}>
                      <Text style={styles.acceptText}>অর্ডার গ্রহণ</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.declineBtn} onPress={() => handleDeclineOrder(order)}>
                      <Text style={styles.declineText}>বাতিল</Text>
                    </TouchableOpacity>
                  </View>
                )}

                {isProcessing && (
                  <TouchableOpacity style={styles.shipBtn} onPress={() => handleCompleteOrder(order)}>
                    <Text style={styles.shipText}>শিপ করা হয়েছে (সম্পূর্ণ করুন)</Text>
                  </TouchableOpacity>
                )}

                {index < farmerOrders.length - 1 && <View style={styles.divider} />}
              </View>
            );
          })
        )}
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        {[
          { name: "হোম", image: homeIcon, route: "/FarmerDashboard" },
          { name: "পণ্য", image: productsIcon, route: "/FarmerProducts" },
          { name: "আবহাওয়া", image: weatherIcon, route: "/Calendar" },
          { name: "সহায়তা", image: helpIcon, route: "/FAi" },
          { name: "অর্ডার", image: ordersIcon, notification: newOrders.length, route: "/FarmerOrders" },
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
                {item.notification > 0 && (
                  <View style={styles.notificationBadge}>
                    <Text style={styles.notificationText}>{item.notification}</Text>
                  </View>
                )}
              </View>
              <Text style={[styles.navText, isActive && styles.activeNavText]}>{item.name}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

// ✅ Updated Styles with status colors
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    paddingTop: 10,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  headerText: { flex: 1 },
  appName: { fontSize: 18, fontWeight: "bold", color: "#000" },
  subtitle: { fontSize: 13, color: "#666" },
  notificationContainer: { position: "relative" },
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
  content: { flex: 1, padding: 20, marginBottom: 70 },
  screenTitle: { 
    fontSize: 24, 
    fontWeight: "bold", 
    color: "#2c3e50",
    marginBottom: 4 
  },
  screenSubtitle: { 
    fontSize: 16, 
    color: "#666", 
    marginBottom: 20 
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 60,
    padding: 20,
  },
  emptyText: {
    fontSize: 18,
    color: "#666",
    fontWeight: "600",
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: "#999",
    textAlign: "center",
  },
  orderCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  orderId: { 
    fontSize: 18, 
    fontWeight: "bold", 
    color: "#2c3e50",
    marginBottom: 12 
  },
  orderProductRow: { 
    flexDirection: "row", 
    alignItems: "center",
    marginBottom: 8,
  },
  productInfo: {
    flex: 1,
  },
  orderName: { 
    fontSize: 15, 
    fontWeight: "600", 
    color: "#333",
    marginBottom: 2 
  },
  orderDetails: { 
    fontSize: 13, 
    color: "#666" 
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  newOrderBadge: {
    backgroundColor: "#FFEE93",
  },
  processingBadge: {
    backgroundColor: "#BBDEFB",
  },
  declinedBadge: {
    backgroundColor: "#FFCDD2",
  },
  badgeText: { 
    fontSize: 12, 
    fontWeight: "600", 
    color: "#444" 
  },
  actionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
    gap: 10,
  },
  acceptBtn: {
    flex: 1,
    backgroundColor: "#C8E6C9",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  declineBtn: {
    flex: 1,
    backgroundColor: "#FFCDD2",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  acceptText: { 
    color: "#2e7d32", 
    fontWeight: "600",
    fontSize: 14 
  },
  declineText: { 
    color: "#c62828", 
    fontWeight: "600",
    fontSize: 14 
  },
  shipBtn: {
    backgroundColor: "#E1F5FE",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 16,
  },
  shipText: { 
    color: "#0277bd", 
    fontWeight: "600",
    fontSize: 14 
  },
  divider: {
    height: 1,
    backgroundColor: "#e0e0e0",
    marginVertical: 16,
  },
  bottomNav: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#ddd",
    paddingVertical: 10,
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
    paddingVertical: 8,
    marginHorizontal: 5,
    borderRadius: 10,
  },
  activeNavItem: { backgroundColor: "#eaf8ea" },
  navIcon: { width: 24, height: 24, marginBottom: 4, resizeMode: "contain" },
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