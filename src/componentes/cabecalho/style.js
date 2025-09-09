import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  viewHeader: {
    width: "100%",
    height: 80,
    backgroundColor: "#ffffff",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 24,
    paddingHorizontal: 20,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  textHeader: {
    flex: 1,
    color: "#2c3e50",
    fontSize: 28,
    fontWeight: "600",
    letterSpacing: 0.5,
    textAlign: "center",
  },
});

export default styles;