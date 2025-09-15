import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MapPin, List, Filter } from "lucide-react-native";
import { businesses } from "@/src/data/mockData";

export default function ExploreScreen() {
  const [viewMode, setViewMode] = useState<"map" | "list">("map");

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Explore</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.filterButton}>
            <Filter size={20} color="#6B7280" />
          </TouchableOpacity>
          <View style={styles.viewToggle}>
            <TouchableOpacity
              style={[styles.toggleButton, viewMode === "map" && styles.activeToggle]}
              onPress={() => setViewMode("map")}
            >
              <MapPin size={16} color={viewMode === "map" ? "#FFFFFF" : "#6B7280"} />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.toggleButton, viewMode === "list" && styles.activeToggle]}
              onPress={() => setViewMode("list")}
            >
              <List size={16} color={viewMode === "list" ? "#FFFFFF" : "#6B7280"} />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {viewMode === "map" ? (
        <View style={styles.mapContainer}>
          <View style={styles.mapPlaceholder}>
            <MapPin size={48} color="#E5E7EB" />
            <Text style={styles.mapPlaceholderText}>Interactive Map</Text>
            <Text style={styles.mapPlaceholderSubtext}>
              Map integration coming soon
            </Text>
          </View>
        </View>
      ) : (
        <ScrollView style={styles.listContainer}>
          <Text style={styles.listTitle}>All Places ({businesses.length})</Text>
          {businesses.map((business) => (
            <TouchableOpacity key={business.id} style={styles.listItem}>
              <View style={styles.listItemInfo}>
                <Text style={styles.listItemName}>{business.name}</Text>
                <Text style={styles.listItemCategory}>{business.category}</Text>
                <Text style={styles.listItemDistance}>{business.distance}</Text>
              </View>
              <View style={styles.listItemRating}>
                <Text style={styles.ratingText}>{business.rating}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#111827",
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  filterButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  viewToggle: {
    flexDirection: "row",
    backgroundColor: "#F9FAFB",
    borderRadius: 8,
    padding: 2,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  toggleButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },
  activeToggle: {
    backgroundColor: "#E53E3E",
  },
  mapContainer: {
    flex: 1,
  },
  mapPlaceholder: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    margin: 20,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: "#E5E7EB",
    borderStyle: "dashed",
  },
  mapPlaceholderText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#6B7280",
    marginTop: 16,
  },
  mapPlaceholderSubtext: {
    fontSize: 14,
    color: "#9CA3AF",
    marginTop: 4,
  },
  listContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  listTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 16,
  },
  listItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  listItemInfo: {
    flex: 1,
  },
  listItemName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 4,
  },
  listItemCategory: {
    fontSize: 14,
    color: "#E53E3E",
    marginBottom: 2,
  },
  listItemDistance: {
    fontSize: 12,
    color: "#6B7280",
  },
  listItemRating: {
    backgroundColor: "#F6AD55",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
});