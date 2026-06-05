import { Image } from "react-native";

export const LogoComponent = () => {
  return (
    <Image
      source={require("../assets/images/novalogo.png")}
      style={{ width: "100%", height: "100%", resizeMode: "contain" }}
    />
  );
};
