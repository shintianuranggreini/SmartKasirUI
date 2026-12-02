import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  ScrollView,
  Image,
  StyleSheet,
  StatusBar,
  Alert,
} from 'react-native';

const COLORS = {
  navy: '#142D50',
  orange: '#F76B2B',
  white: '#FFFFFF',
  background: '#F5F7FB',
  gray: '#718096',
  border: '#E2E8F0',
  green: '#16A34A',
};

const PRODUCTS = [
  { id: '1', name: 'Nasi Goreng', category: 'Makanan', price: 25000, image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500' },
  { id: '2', name: 'Mie Goreng', category: 'Makanan', price: 22000, image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500' },
  { id: '3', name: 'Es Kopi Susu', category: 'Minuman', price: 16500, image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500' },
  { id: '4', name: 'Es Teh Manis', category: 'Minuman', price: 8000, image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500' },
  { id: '5', name: 'Kentang Goreng', category: 'Snack', price: 15000, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500' },
  { id: '6', name: 'Pisang Goreng', category: 'Snack', price: 12000, image: 'https://images.unsplash.com/photo-1587132137056-bfbf0166836e?w=500' },
];

const rupiah = value =>
  'Rp' + value.toLocaleString('id-ID');

export default function App() {
  const [page, setPage] = useState('login');
  const [role, setRole] = useState('user');
  const [cart, setCart] = useState({});
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Semua');
  const [selected, setSelected] = useState(null);
  const [paid, setPaid] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const totalItems = Object.values(cart).reduce((a, b) => a + b, 0);

  const totalPrice = PRODUCTS.reduce(
    (sum, p) => sum + p.price * (cart[p.id] || 0), 0
  );

  const filtered = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === 'Semua' || p.category === category)
  );

  const changeCart = (id, amount) => {
    setCart(old => {
      const next = { ...old };
      const quantity = (next[id] || 0) + amount;
      if (quantity <= 0) delete next[id];
      else next[id] = quantity;
      return next;
    });
  };

  const button = (label, action, primary = true) => (
    <TouchableOpacity
      style={[styles.button, primary ? styles.primary : styles.secondary]}
      onPress={action}
    >
      <Text style={[styles.buttonText, !primary && { color: COLORS.navy }]}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  const input = (placeholder, value, setter, secure = false) => (
    <TextInput
      style={styles.input}
      placeholder={placeholder}
      value={value}
      onChangeText={setter}
      secureTextEntry={secure}
      autoCapitalize="none"
    />
  );

  const productCard = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => {
        setSelected(item);
        setPage('detail');
      }}
    >
      <Image source={{ uri: item.image }} style={styles.productImage} />
      <View style={styles.cardContent}>
        <Text style={styles.productName}>{item.name}</Text>
        <Text style={styles.price}>{rupiah(item.price)}</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => changeCart(item.id, 1)}
        >
          <Text style={styles.addText}>+ Tambah</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  const header = (title, subtitle) => (
    <View style={styles.header}>
      <Text style={styles.storeName}>{title}</Text>
      <Text style={styles.welcome}>{subtitle}</Text>
    </View>
  );

  // LOGIN
  if (page === 'login') {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar backgroundColor={COLORS.navy} barStyle="light-content" />
        <View style={styles.auth}>
          <Text style={styles.logo}>SmartKasir</Text>
          <Text style={styles.authTitle}>Selamat Datang!</Text>
          <Text style={styles.subtitle}>Masuk ke akun kamu</Text>
          {input('Email', email, setEmail)}
          {input('Password', password, setPassword, true)}
          {button('Masuk', () => {
            if (!email || !password) {
              Alert.alert('Perhatian', 'Isi email dan password terlebih dahulu.');
              return;
            }
            setPage(role === 'admin' ? 'admin' : 'home');
          })}
          {button('Daftar Akun', () => setPage('register'), false)}
          <TouchableOpacity onPress={() => setRole(role === 'user' ? 'admin' : 'user')}>
            <Text style={styles.link}>
              Mode: {role === 'user' ? 'User' : 'Admin'} (ubah mode)
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // REGISTER
  if (page === 'register') {
    return (
      <SafeAreaView style={styles.container}>
        {header('SmartKasir', 'Buat akun baru')}
        <View style={styles.form}>
          {input('Nama lengkap', name, setName)}
          {input('Email', email, setEmail)}
          {input('Nomor telepon', '', () => {})}
          {input('Password', password, setPassword, true)}
          {button('Daftar Sekarang', () => {
            if (!name || !email || !password) {
              Alert.alert('Perhatian', 'Lengkapi data terlebih dahulu.');
              return;
            }
            Alert.alert('Berhasil', 'Pendaftaran berhasil. Silakan login.');
            setPage('login');
          })}
          {button('Kembali ke Login', () => setPage('login'), false)}
        </View>
      </SafeAreaView>
    );
  }

  // ADMIN DASHBOARD
  if (page === 'admin') {
    return (
      <SafeAreaView style={styles.container}>
        {header('Dashboard Admin', 'Selamat datang, Admin!')}
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Total Penjualan</Text>
            <Text style={styles.statValue}>{rupiah(1250000)}</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Total Transaksi</Text>
            <Text style={styles.statValue}>48 Transaksi</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Total Produk</Text>
            <Text style={styles.statValue}>{PRODUCTS.length} Produk</Text>
          </View>
          <Text style={styles.sectionTitle}>Transaksi Terbaru</Text>
          <Text style={styles.info}>#TRX001 - Rp75.000</Text>
          <Text style={styles.info}>#TRX002 - Rp45.000</Text>
          <Text style={styles.info}>#TRX003 - Rp32.000</Text>
          {button('Buka Dashboard Kasir', () => setPage('home'))}
          {button('Keluar', () => setPage('login'), false)}
        </ScrollView>
      </SafeAreaView>
    );
  }

  // PRODUCT DETAIL
  if (page === 'detail' && selected) {
    return (
      <SafeAreaView style={styles.container}>
        {header('Detail Produk', selected.name)}
        <ScrollView contentContainerStyle={styles.content}>
          <Image source={{ uri: selected.image }} style={styles.detailImage} />
          <Text style={styles.detailTitle}>{selected.name}</Text>
          <Text style={styles.price}>{rupiah(selected.price)}</Text>
          <Text style={styles.info}>Kategori: {selected.category}</Text>
          {button('Tambah ke Keranjang', () => {
            changeCart(selected.id, 1);
            Alert.alert('Berhasil', 'Produk ditambahkan.');
          })}
          {button('Kembali', () => setPage('home'), false)}
        </ScrollView>
      </SafeAreaView>
    );
  }

  // CART / CHECKOUT
  if (page === 'checkout') {
    return (
      <SafeAreaView style={styles.container}>
        {header('Keranjang Belanja', 'Periksa pesanan kamu')}
        <ScrollView contentContainerStyle={styles.content}>
          {PRODUCTS.filter(p => cart[p.id]).map(p => (
            <View key={p.id} style={styles.cartRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.productName}>{p.name}</Text>
                <Text style={styles.price}>{rupiah(p.price)}</Text>
              </View>
              <TouchableOpacity onPress={() => changeCart(p.id, -1)}>
                <Text style={styles.qtyButton}>−</Text>
              </TouchableOpacity>
              <Text style={styles.qty}>{cart[p.id]}</Text>
              <TouchableOpacity onPress={() => changeCart(p.id, 1)}>
                <Text style={styles.qtyButton}>+</Text>
              </TouchableOpacity>
            </View>
          ))}
          <View style={styles.summary}>
            <Text style={styles.info}>Total item: {totalItems}</Text>
            <Text style={styles.totalPrice}>{rupiah(totalPrice)}</Text>
          </View>
          {button('Bayar Sekarang', () => {
            if (totalItems === 0) {
              Alert.alert('Keranjang kosong', 'Tambahkan produk dahulu.');
              return;
            }
            setPaid(true);
            setCart({});
            setPage('success');
          })}
          {button('Kembali Belanja', () => setPage('home'), false)}
        </ScrollView>
      </SafeAreaView>
    );
  }

  // PAYMENT SUCCESS
  if (page === 'success') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.auth}>
          <Text style={styles.successIcon}>✓</Text>
          <Text style={styles.authTitle}>Pembayaran Berhasil!</Text>
          <Text style={styles.subtitle}>Terima kasih sudah berbelanja.</Text>
          {button('Kembali ke Kasir', () => setPage('home'))}
        </View>
      </SafeAreaView>
    );
  }

  // USER / CASHIER DASHBOARD
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={COLORS.navy} barStyle="light-content" />
      {header('SmartKasir Store', 'Selamat Datang!')}
      <View style={styles.searchBox}>
        <TextInput
          style={styles.search}
          placeholder="Cari nama produk..."
          value={search}
          onChangeText={setSearch}
        />
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}
        style={styles.categories}>
        {['Semua', 'Makanan', 'Minuman', 'Snack'].map(c => (
          <TouchableOpacity
            key={c}
            style={[styles.category, category === c && styles.activeCategory]}
            onPress={() => setCategory(c)}
          >
            <Text style={[styles.categoryText, category === c && styles.activeText]}>
              {c}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Daftar Produk</Text>
        <Text style={styles.info}>{filtered.length} produk</Text>
      </View>
      <FlatList
        data={filtered}
        renderItem={productCard}
        keyExtractor={item => item.id}
        numColumns={2}
        columnWrapperStyle={styles.productRow}
        contentContainerStyle={styles.productList}
      />
      <View style={styles.footer}>
        <View style={styles.summaryRow}>
          <View>
            <Text style={styles.totalLabel}>Total item</Text>
            <Text style={styles.totalItems}>{totalItems} item</Text>
          </View>
          <Text style={styles.totalPrice}>{rupiah(totalPrice)}</Text>
        </View>
        <TouchableOpacity
          style={styles.payButton}
          onPress={() => setPage('checkout')}
        >
          <Text style={styles.payText}>▣  Bayar Sekarang  →</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { backgroundColor: COLORS.navy, padding: 16 },
  storeName: { color: COLORS.white, fontSize: 22, fontWeight: 'bold' },
  welcome: { color: '#DCE6F5', marginTop: 8 },
  auth: { flex: 1, justifyContent: 'center', padding: 24 },
  logo: { color: COLORS.navy, fontSize: 30, fontWeight: 'bold', textAlign: 'center', marginBottom: 32 },
  authTitle: { fontSize: 24, fontWeight: 'bold', color: COLORS.navy, textAlign: 'center' },
  subtitle: { textAlign: 'center', color: COLORS.gray, marginVertical: 16 },
  input: { backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border, borderRadius: 12, padding: 16, marginBottom: 16, fontSize: 15 },
  form: { padding: 24 },
  button: { padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 12 },
  primary: { backgroundColor: COLORS.orange },
  secondary: { backgroundColor: '#E9EEF5' },
  buttonText: { color: COLORS.white, fontWeight: 'bold', fontSize: 16 },
  link: { color: COLORS.orange, textAlign: 'center', marginTop: 24, fontWeight: 'bold' },
  content: { padding: 16 },
  statCard: { backgroundColor: COLORS.white, padding: 20, borderRadius: 12, marginBottom: 16, elevation: 2 },
  statLabel: { color: COLORS.gray },
  statValue: { color: COLORS.navy, fontSize: 22, fontWeight: 'bold', marginTop: 8 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: COLORS.navy },
  info: { color: COLORS.gray, marginTop: 8 },
  searchBox: { padding: 16 },
  search: { backgroundColor: COLORS.white, borderRadius: 12, padding: 14, borderWidth: 1, borderColor: COLORS.border },
  categories: { maxHeight: 56, paddingHorizontal: 8 },
  category: { paddingHorizontal: 20, paddingVertical: 12, marginHorizontal: 8, borderRadius: 12, backgroundColor: COLORS.white },
  activeCategory: { backgroundColor: COLORS.navy },
  categoryText: { color: COLORS.gray, fontWeight: '600' },
  activeText: { color: COLORS.white },
  sectionHeader: { paddingHorizontal: 16, paddingVertical: 8, flexDirection: 'row', justifyContent: 'space-between' },
  productList: { paddingHorizontal: 12, paddingBottom: 16 },
  productRow: { justifyContent: 'space-between' },
  card: { width: '48%', backgroundColor: COLORS.white, borderRadius: 12, marginBottom: 16, overflow: 'hidden', elevation: 3, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 4 },
  productImage: { width: '100%', height: 112 },
  cardContent: { padding: 12 },
  productName: { fontSize: 14, fontWeight: 'bold', color: COLORS.navy, minHeight: 36 },
  price: { fontSize: 14, fontWeight: 'bold', color: COLORS.navy, marginTop: 8 },
  addButton: { backgroundColor: COLORS.orange, padding: 12, borderRadius: 8, marginTop: 8, alignItems: 'center', minHeight: 48, justifyContent: 'center' },
  addText: { color: COLORS.white, fontWeight: 'bold' },
  detailImage: { width: '100%', height: 260, borderRadius: 12 },
  detailTitle: { fontSize: 24, color: COLORS.navy, fontWeight: 'bold', marginTop: 16 },
  cartRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.white, padding: 16, borderRadius: 12, marginBottom: 12, gap: 12 },
  qtyButton: { fontSize: 24, color: COLORS.orange, fontWeight: 'bold', padding: 8 },
  qty: { fontSize: 16, fontWeight: 'bold', color: COLORS.navy },
  summary: { backgroundColor: COLORS.white, padding: 16, borderRadius: 12, marginVertical: 16 },
  totalPrice: { fontSize: 22, fontWeight: 'bold', color: COLORS.navy },
  footer: { backgroundColor: COLORS.white, padding: 16, elevation: 8 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  totalLabel: { color: COLORS.gray, fontSize: 13 },
  totalItems: { color: COLORS.navy, fontWeight: 'bold', marginTop: 4 },
  payButton: { backgroundColor: COLORS.orange, padding: 16, borderRadius: 12, alignItems: 'center', minHeight: 52 },
  payText: { color: COLORS.white, fontSize: 16, fontWeight: 'bold' },
  successIcon: { fontSize: 64, color: COLORS.green, textAlign: 'center', marginBottom: 16 },
});