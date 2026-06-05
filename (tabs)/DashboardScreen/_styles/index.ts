import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#2D5C2D",
  },
  header: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#3F7A3F",
  },
  title: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "bold",
  },
  subtitle: {
    marginTop: 6,
    color: "#D1E7D1",
    fontSize: 14,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  card: {
    backgroundColor: "#3E7A3E",
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 3,
  },
  cardTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
  },
  cardText: {
    color: "#D1E7D1",
    fontSize: 14,
    lineHeight: 20,
  },
});
