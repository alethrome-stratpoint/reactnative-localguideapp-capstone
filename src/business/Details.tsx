import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Linking,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
//import { useLocalSearchParams, router } from "expo-router";
import {
  ArrowLeft,
  Star,
  MapPin,
  Phone,
  Globe,
  Clock,
  Share,
  Heart,
} from "lucide-react-native";
import { businesses } from "@/src/data/mockData";
//import type { Business } from "@/types/business";

export default function BusinessDetailScreen({ route }: { route: any }) {
  //const { id } = useLocalSearchParams<{ id: string }>();
  const { id } = route.params || {};
  const [isFavorite, setIsFavorite] = useState<boolean>(false);
  
  const business = businesses.find((b) => b.id === id);

  if (!business) {
    return (
      <SafeAreaView style={styles.container}>
        <Text>Business not found</Text>
      </SafeAreaView>
    );
  }

  const handleCall = () => {
    Linking.openURL(`tel:${business.phone}`);
  };

  const handleWebsite = () => {
    Linking.openURL(`https://${business.website}`);
  };

  const handleDirections = () => {
    const encodedAddress = encodeURIComponent(business.address);
    Linking.openURL(`maps://app?daddr=${encodedAddress}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => route.back()}
        >
          <ArrowLeft size={24} color="#111827" />
        </TouchableOpacity>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.actionButton}>
            <Share size={20} color="#6B7280" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => setIsFavorite(!isFavorite)}
          >
            <Heart
              size={20}
              color={isFavorite ? "#E53E3E" : "#6B7280"}
              fill={isFavorite ? "#E53E3E" : "transparent"}
            />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <Image source={{ uri: business.imageUrl }} style={styles.heroImage} />

        <View style={styles.content}>
          <View style={styles.titleSection}>
            <Text style={styles.businessName}>{business.name}</Text>
            <View style={styles.ratingRow}>
              <View style={styles.starsContainer}>
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    color={i < Math.floor(business.rating) ? "#F6AD55" : "#E5E7EB"}
                    fill={i < Math.floor(business.rating) ? "#F6AD55" : "transparent"}
                  />
                ))}
              </View>
              <Text style={styles.ratingText}>{business.rating}</Text>
              <Text style={styles.reviewCount}>({business.reviewCount} reviews)</Text>
            </View>
            <Text style={styles.category}>{business.category}</Text>
            <Text style={styles.priceRange}>{business.priceRange}</Text>
          </View>

          <Text style={styles.description}>{business.description}</Text>

          <View style={styles.infoSection}>
            <TouchableOpacity style={styles.infoRow} onPress={handleDirections}>
              <MapPin size={20} color="#6B7280" />
              <Text style={styles.infoText}>{business.address}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.infoRow} onPress={handleCall}>
              <Phone size={20} color="#6B7280" />
              <Text style={styles.infoText}>{business.phone}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.infoRow} onPress={handleWebsite}>
              <Globe size={20} color="#6B7280" />
              <Text style={styles.infoText}>{business.website}</Text>
            </TouchableOpacity>

            <View style={styles.infoRow}>
              <Clock size={20} color="#6B7280" />
              <View style={styles.hoursContainer}>
                <Text style={[styles.infoText, { color: business.isOpen ? "#10B981" : "#EF4444" }]}>
                  {business.isOpen ? "Open" : "Closed"}
                </Text>
                <Text style={styles.todayHours}>Today: {business.hours.monday}</Text>
              </View>
            </View>
          </View>

          <View style={styles.amenitiesSection}>
            <Text style={styles.sectionTitle}>Amenities</Text>
            <View style={styles.amenitiesGrid}>
              {business.amenities.map((amenity, index) => (
                <View key={index} style={styles.amenityChip}>
                  <Text style={styles.amenityText}>{amenity}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.actionsSection}>
            <TouchableOpacity style={styles.primaryButton}>
              <Text style={styles.primaryButtonText}>Write a Review</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondaryButton}>
              <Text style={styles.secondaryButtonText}>Add Photos</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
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
    paddingVertical: 16,
    backgroundColor: "#FFFFFF",
    zIndex: 1,
  },
  backButton: {
    padding: 8,
  },
  headerActions: {
    flexDirection: "row",
    gap: 12,
  },
  actionButton: {
    padding: 8,
    backgroundColor: "#F9FAFB",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  heroImage: {
    width: "100%",
    height: 250,
    backgroundColor: "#F3F4F6",
  },
  content: {
    padding: 20,
  },
  titleSection: {
    marginBottom: 16,
  },
  businessName: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 8,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  starsContainer: {
    flexDirection: "row",
    marginRight: 8,
  },
  ratingText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    marginRight: 6,
  },
  reviewCount: {
    fontSize: 16,
    color: "#6B7280",
  },
  category: {
    fontSize: 16,
    color: "#E53E3E",
    fontWeight: "600",
    marginBottom: 4,
  },
  priceRange: {
    fontSize: 16,
    color: "#6B7280",
    fontWeight: "600",
  },
  description: {
    fontSize: 16,
    color: "#374151",
    lineHeight: 24,
    marginBottom: 24,
  },
  infoSection: {
    marginBottom: 24,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 16,
  },
  infoText: {
    fontSize: 16,
    color: "#374151",
    marginLeft: 12,
    flex: 1,
  },
  hoursContainer: {
    marginLeft: 12,
    flex: 1,
  },
  todayHours: {
    fontSize: 14,
    color: "#6B7280",
    marginTop: 2,
  },
  amenitiesSection: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 16,
  },
  amenitiesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  amenityChip: {
    backgroundColor: "#F3F4F6",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  amenityText: {
    fontSize: 14,
    color: "#374151",
    fontWeight: "500",
  },
  actionsSection: {
    gap: 12,
    marginBottom: 40,
  },
  primaryButton: {
    backgroundColor: "#E53E3E",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  secondaryButton: {
    backgroundColor: "#F9FAFB",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#374151",
  },
});