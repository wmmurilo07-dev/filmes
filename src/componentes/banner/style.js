import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  containerBanner: {
    width: "100%",
    alignItems: "center",
    marginTop: 24,
    marginBottom: 16,
  },
  textBanner: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#4a4a4a",
    textAlign: "center",
    marginBottom: 16,
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  imageBanner: {
    width: "100%",
    height: 200,
    borderRadius: 8,
    backgroundColor: "#f5f5f5",
    borderWidth: 1,
    borderColor: "#e0e0e0",
    alignSelf: "center",
    marginBottom: 16,
    resizeMode: "cover",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
});

export default styles;