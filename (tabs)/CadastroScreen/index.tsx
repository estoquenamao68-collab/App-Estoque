import * as ImagePicker from "expo-image-picker";
import React, { useState } from "react";
import {
    Alert,
    Image,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useProducts } from "@/contexts/product-context";
import { styles } from "./_styles";

export default function CadastroScreen() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [imageUri, setImageUri] = useState<string | null>(null);
  const { addProduct } = useProducts();

  const handlePickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert(
        "Permissão necessária",
        "Precisamos acessar sua galeria para adicionar uma foto.",
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    const cancelled = result.canceled ?? (result as any).cancelled;
    const uri = result.assets?.[0]?.uri ?? (result as any).uri;

    if (!cancelled && uri) {
      setImageUri(uri);
    }
  };

  const handleSave = async () => {
    if (!name.trim() || !price.trim() || !quantity.trim()) {
      Alert.alert("Atenção", "Preencha todos os campos antes de salvar.");
      return;
    }

    const priceValue = parseFloat(price.replace(",", "."));
    const quantityValue = parseInt(quantity, 10);

    if (isNaN(priceValue) || priceValue <= 0) {
      Alert.alert("Atenção", "Informe um preço válido.");
      return;
    }

    if (isNaN(quantityValue) || quantityValue <= 0) {
      Alert.alert("Atenção", "Informe uma quantidade válida.");
      return;
    }

    try {
      await addProduct({
        name: name.trim(),
        price: priceValue,
        quantity: quantityValue,
        imageUri: imageUri || undefined,
      });
      Alert.alert("Sucesso", "Produto salvo com sucesso.");
      setName("");
      setPrice("");
      setQuantity("");
      setImageUri(null);
    } catch (error) {
      Alert.alert("Erro", "Não foi possível salvar o produto.");
      console.error(error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.header}>
          <Text style={styles.title}>Cadastro de Produto</Text>
          <Text style={styles.subtitle}>Informe os dados do novo item</Text>
        </View>

        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="Nome do produto"
            placeholderTextColor="#8A8A8A"
            value={name}
            onChangeText={setName}
          />

          <TextInput
            style={styles.input}
            placeholder="Preço"
            placeholderTextColor="#8A8A8A"
            value={price}
            onChangeText={setPrice}
            keyboardType="decimal-pad"
          />

          <TextInput
            style={styles.input}
            placeholder="Quantidade"
            placeholderTextColor="#8A8A8A"
            value={quantity}
            onChangeText={setQuantity}
            keyboardType="numeric"
          />

          <TouchableOpacity
            style={styles.photoButton}
            onPress={handlePickImage}
          >
            <Text style={styles.photoButtonText}>Adicionar foto</Text>
          </TouchableOpacity>

          {imageUri ? (
            <View style={styles.imagePreviewContainer}>
              <Image source={{ uri: imageUri }} style={styles.imagePreview} />
            </View>
          ) : null}

          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Salvar Produto</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
