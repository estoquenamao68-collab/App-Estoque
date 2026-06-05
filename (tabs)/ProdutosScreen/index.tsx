import * as ImagePicker from "expo-image-picker";
import React, { useState } from "react";
import {
    Alert,
    FlatList,
    Image,
    Modal,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Product, useProducts } from "@/contexts/product-context";
import { styles } from "./_styles";

export default function ProductsScreen() {
  const { products, deleteProduct, updateProduct, loading } = useProducts();
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [editQuantity, setEditQuantity] = useState("");
  const [editImageUri, setEditImageUri] = useState<string | null>(null);

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setEditName(product.name);
    setEditPrice(product.price.toString());
    setEditQuantity(product.quantity.toString());
    setEditImageUri(product.imageUri ?? null);
    setEditModalVisible(true);
  };

  const handlePickEditImage = async () => {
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
      setEditImageUri(uri);
    }
  };

  const handleSaveEdit = async () => {
    if (!editingProduct) {
      return;
    }

    if (!editName.trim() || !editPrice.trim() || !editQuantity.trim()) {
      Alert.alert("Atenção", "Preencha todos os campos antes de salvar.");
      return;
    }

    const priceValue = parseFloat(editPrice.replace(",", "."));
    const quantityValue = parseInt(editQuantity, 10);

    if (isNaN(priceValue) || priceValue <= 0) {
      Alert.alert("Atenção", "Informe um preço válido.");
      return;
    }

    if (isNaN(quantityValue) || quantityValue <= 0) {
      Alert.alert("Atenção", "Informe uma quantidade válida.");
      return;
    }

    try {
      await updateProduct(editingProduct.id, {
        name: editName.trim(),
        price: priceValue,
        quantity: quantityValue,
        imageUri: editImageUri || undefined,
      });
      setEditModalVisible(false);
      setEditingProduct(null);
    } catch (error) {
      Alert.alert("Erro", "Não foi possível atualizar o produto.");
      console.error(error);
    }
  };

  const handleDeleteProduct = async (product: Product) => {
    Alert.alert(
      "Confirmar exclusão",
      `Deseja realmente excluir o produto "${product.name}"?`,
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Excluir",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteProduct(product.id);
              Alert.alert("Sucesso", "Produto excluído com sucesso!");
            } catch (error) {
              Alert.alert(
                "Erro",
                "Não foi possível excluir o produto. Tente novamente.",
              );
              console.error("Error deleting product:", error);
            }
          },
        },
      ],
    );
  };

  const renderProduct = ({ item }: { item: Product }) => (
    <View style={styles.productItem}>
      {item.imageUri ? (
        <Image source={{ uri: item.imageUri }} style={styles.productImage} />
      ) : null}
      <View style={styles.productInfo}>
        <Text style={styles.productName}>{item.name}</Text>
        <View style={styles.productDetails}>
          <Text style={styles.productPrice}>R$ {item.price.toFixed(2)}</Text>
          <Text style={styles.productQuantity}>Qtd: {item.quantity}</Text>
        </View>
      </View>
      <View style={styles.actionButtons}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => handleEditProduct(item)}
        >
          <Text style={styles.editButtonText}>Editar</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => handleDeleteProduct(item)}
        >
          <Text style={styles.deleteButtonText}>Excluir</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const editModal = (
    <Modal
      visible={editModalVisible}
      animationType="slide"
      transparent={true}
      onRequestClose={() => setEditModalVisible(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>Editar produto</Text>
          <TextInput
            style={styles.input}
            placeholder="Nome"
            placeholderTextColor="#999"
            value={editName}
            onChangeText={setEditName}
          />
          <TextInput
            style={styles.input}
            placeholder="Preço"
            placeholderTextColor="#999"
            keyboardType="decimal-pad"
            value={editPrice}
            onChangeText={setEditPrice}
          />
          <TextInput
            style={styles.input}
            placeholder="Quantidade"
            placeholderTextColor="#999"
            keyboardType="number-pad"
            value={editQuantity}
            onChangeText={setEditQuantity}
          />
          <TouchableOpacity
            style={styles.pickImageButton}
            onPress={handlePickEditImage}
          >
            <Text style={styles.pickImageButtonText}>
              {editImageUri ? "Alterar foto" : "Escolher foto"}
            </Text>
          </TouchableOpacity>
          {editImageUri ? (
            <Image source={{ uri: editImageUri }} style={styles.editPreview} />
          ) : null}
          <View style={styles.modalActions}>
            <TouchableOpacity
              style={styles.saveButton}
              onPress={handleSaveEdit}
            >
              <Text style={styles.saveButtonText}>Salvar</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => setEditModalVisible(false)}
            >
              <Text style={styles.cancelButtonText}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Carregando produtos...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Produtos</Text>
        <Text style={styles.subtitle}>Gerencie seu catálogo de produtos</Text>
      </View>

      {products.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Nenhum produto cadastrado</Text>
          <Text style={styles.emptySubText}>
            {"Use a aba 'Cadastrar' para adicionar produtos"}
          </Text>
        </View>
      ) : (
        <FlatList
          data={products}
          keyExtractor={(item) => item.id}
          renderItem={renderProduct}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      )}
      {editModal}
    </SafeAreaView>
  );
}
