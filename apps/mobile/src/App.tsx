import { COURSE_CATALOG, HERO_METRICS_SNAPSHOTS, SITE_METADATA } from "@juneeth/core";
import { colors } from "@juneeth/tokens";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function App() {
  const telemetry = HERO_METRICS_SNAPSHOTS[0];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.banner}>
        <Text style={styles.bannerText}>{SITE_METADATA.announcementText}</Text>
      </View>

      <Text style={styles.title}>{SITE_METADATA.brandName}</Text>
      <Text style={styles.subtitle}>
        We help leaders build high-performing agile organisations that scale.
      </Text>

      <View style={styles.metricsCard}>
        <Text style={styles.metricsLabel}>{telemetry.label}</Text>
        <Text style={styles.metricsValue}>
          Business Agility: {telemetry.businessAgility}% · PI Predictability:{" "}
          {telemetry.piPredictability}%
        </Text>
      </View>

      <Text style={styles.sectionTitle}>
        SAFe® Courses & Resources ({COURSE_CATALOG.length})
      </Text>
      {COURSE_CATALOG.slice(0, 4).map((course) => (
        <View key={course.id} style={styles.courseCard}>
          <Text style={styles.courseTitle}>{course.title}</Text>
          <Text style={styles.courseMeta}>
            {course.category} · {course.duration} ·{" "}
            {course.priceEur === 0 ? "Free" : `€${course.priceEur}`}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: colors.background,
    padding: 20,
    paddingTop: 48,
  },
  banner: {
    backgroundColor: colors.blueAccent,
    borderRadius: 8,
    padding: 10,
    marginBottom: 16,
  },
  bannerText: {
    color: "#ffffff",
    fontSize: 12,
    fontWeight: "600",
    textAlign: "center",
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: colors.navyPrimary,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 15,
    color: colors.textMuted,
    marginBottom: 18,
  },
  metricsCard: {
    backgroundColor: colors.surfaceSubtle,
    borderRadius: 12,
    padding: 14,
    marginBottom: 20,
  },
  metricsLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.emeraldCta,
    marginBottom: 4,
  },
  metricsValue: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.navyPrimary,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.navyPrimary,
    marginBottom: 10,
  },
  courseCard: {
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
  },
  courseTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.navyPrimary,
    marginBottom: 4,
  },
  courseMeta: {
    fontSize: 13,
    color: colors.textMuted,
  },
});
