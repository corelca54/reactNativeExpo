import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Modal,
  TextInput,
  Platform,
  KeyboardAvoidingView,
  ImageBackground,
  Image,
} from 'react-native';

// --- Paleta de Colores ---
const COLORS = {
  primary: '#FF6347',
  secondary: '#4682B4',
  background: '#FFF5EE',
  text: '#2F4F4F',
  textLight: '#FFFFFF',
  border: '#D3D3D3',
  danger: '#DC3545',
  success: '#28a745',
  overlay: 'rgba(0, 0, 0, 0.45)',
  semiTransparentBackground: 'rgba(255, 245, 238, 0.85)',
  // ¡NUEVO! Color explícito para los placeholders
  placeholder: '#A9A9A9', // Un gris oscuro que garantiza la visibilidad
};

const FONT_SIZES = {
  largeTitle: 32,
  title: 24,
  subtitle: 18,
  body: 16,
};

const SPACING = {
  small: 8,
  medium: 16,
  large: 24,
};

// --- Datos de ejemplo ---
const INITIAL_APPOINTMENTS = [];
const INITIAL_MEDICATIONS = [];

// --- URLs de las imágenes ---
const BACKGROUND_IMAGE_URL = 'https://www.toptal.com/designers/subtlepatterns/uploads/leaves.png';
const APPOINTMENT_IMAGE_URL = 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=800&auto=format&fit=crop';
const MEDICATION_IMAGE_URL = 'https://images.unsplash.com/photo-1628771065518-0d82f1938462?q=80&w=800&auto=format&fit=crop';
const MEDICATIONS_HEADER_URL = 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?q=80&w=800&auto=format&fit=crop';
const APPOINTMENTS_HEADER_URL = 'https://images.unsplash.com/photo-1538334356788-7212d2a45339?q=80&w=800&auto=format&fit=crop';
const EMPTY_MEDS_ICON_URL = 'https://img.icons8.com/plasticine/100/pills.png';
const EMPTY_APPOINTMENT_ICON_URL = 'https://img.icons8.com/plasticine/100/planner.png';


// --- Componente Principal de la Aplicación ---
export default function App() {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [appointments, setAppointments] = useState(INITIAL_APPOINTMENTS);
  const [medications, setMedications] = useState(INITIAL_MEDICATIONS);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [modalType, setModalType] = useState('');
  const [field1, setField1] = useState('');
  const [field2, setField2] = useState('');
  const [field3, setField3] = useState('');
  const [field4, setField4] = useState('');
  const [pendingMedications, setPendingMedications] = useState(0);

  const isMedicationDue = (med) => {
    if (med.taken) return false;
    const now = new Date();
    const [hours, minutes] = med.time.split(':');
    const medTime = new Date();
    medTime.setHours(parseInt(hours, 10));
    medTime.setMinutes(parseInt(minutes, 10));
    medTime.setSeconds(0);
    return now > medTime;
  };

  useEffect(() => {
    const pendingCount = medications.filter(med => isMedicationDue(med)).length;
    setPendingMedications(pendingCount);
  }, [medications]);

  const handleOpenModal = (type) => {
    setModalType(type);
    setIsModalVisible(true);
  };

  const handleCloseModal = () => {
    setIsModalVisible(false);
    setField1(''); setField2(''); setField3(''); setField4('');
  };

  const handleSaveItem = () => {
    if (modalType === 'appointment') {
      if (!field1 || !field2 || !field3) return;
      setAppointments([...appointments, { id: Date.now().toString(), specialist: field1, date: field2, time: field3, location: field4 }]);
    }
    if (modalType === 'medication') {
      if (!field1 || !field2 || !field3 || !field4) return;
      setMedications([...medications, { id: Date.now().toString(), name: field1, dose: field2, time: field3, storageLocation: field4, taken: false }]);
    }
    handleCloseModal();
  };
  
  const toggleMedicationTaken = (id) => {
    setMedications(medications.map(med => med.id === id ? { ...med, taken: !med.taken } : med));
  };

  // --- Funciones de Renderizado ---
  const renderHomeScreen = () => (
    <View style={styles.container}>
      <Text style={styles.largeTitle}>Memoria y Bienestar</Text>
      <Text style={styles.subtitle}>Tu asistente de salud personal</Text>
      <View style={styles.menuContainer}>
        <TouchableOpacity style={styles.menuButton} onPress={() => setCurrentScreen('appointments')}>
          <ImageBackground source={{ uri: APPOINTMENT_IMAGE_URL }} style={styles.menuButtonImage} imageStyle={{ borderRadius: 20 }}>
            <View style={styles.imageOverlay}><Text style={styles.menuButtonText}>Mis citas médicas</Text></View>
          </ImageBackground>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuButton} onPress={() => setCurrentScreen('medications')}>
          <ImageBackground source={{ uri: MEDICATION_IMAGE_URL }} style={styles.menuButtonImage} imageStyle={{ borderRadius: 20 }}>
            <View style={styles.imageOverlay}><Text style={styles.menuButtonText}>Mis medicamentos</Text></View>
          </ImageBackground>
          {pendingMedications > 0 && (
            <View style={styles.notificationBadge}>
              <Text style={styles.notificationText}>{pendingMedications}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderAppointmentsScreen = () => (
    <View style={styles.screenContainer}>
        <Image source={{uri: APPOINTMENTS_HEADER_URL}} style={styles.headerImage} />
        {appointments.length === 0 ? (
          <View style={styles.emptyStateContainer}>
            <Image source={{uri: EMPTY_APPOINTMENT_ICON_URL}} style={styles.emptyStateIcon} />
            <Text style={styles.emptyStateText}>No tienes citas programadas.</Text>
            <Text style={styles.emptyStateSubText}>Usa el botón "+" para agendar tu próxima cita.</Text>
          </View>
        ) : (
          <ScrollView>
              {appointments.map((item) => (
                  <View key={item.id} style={styles.card}>
                      <Text style={styles.cardTitle}>{item.specialist}</Text>
                      <Text style={styles.cardBody}>Fecha: {item.date}</Text>
                      <Text style={styles.cardBody}>Hora: {item.time}</Text>
                      <Text style={styles.cardBody}>Lugar: {item.location}</Text>
                  </View>
              ))}
          </ScrollView>
        )}
    </View>
  );

  const renderMedicationsScreen = () => (
     <View style={styles.screenContainer}>
        <Image source={{uri: MEDICATIONS_HEADER_URL}} style={styles.headerImage} />
        {medications.length === 0 ? (
          <View style={styles.emptyStateContainer}>
            <Image source={{uri: EMPTY_MEDS_ICON_URL}} style={styles.emptyStateIcon} />
            <Text style={styles.emptyStateText}>Aún no tienes medicamentos guardados.</Text>
            <Text style={styles.emptyStateSubText}>Presiona el botón "+" para añadir el primero.</Text>
          </View>
        ) : (
          <ScrollView>
              {medications.map((item) => {
                const isDue = isMedicationDue(item);
                return (
                  <View key={item.id} style={[styles.card, item.taken && styles.cardTaken, isDue && styles.cardDue]}>
                      <Text style={styles.cardTitle}>{item.name}</Text>
                      <Text style={styles.cardBody}>Dosis: {item.dose}</Text>
                      <Text style={styles.cardBody}>Hora: {item.time}</Text>
                      <Text style={[styles.cardBody, {fontWeight: 'bold'}]}>Guardado en: {item.storageLocation}</Text>
                      {isDue && !item.taken && (
                          <Text style={styles.dueText}>¡Es hora de tomar este medicamento!</Text>
                      )}
                      <TouchableOpacity 
                        style={[styles.takenButton, {backgroundColor: item.taken ? COLORS.secondary : COLORS.success}]}
                        onPress={() => toggleMedicationTaken(item.id)}
                      >
                        <Text style={styles.takenButtonText}>{item.taken ? 'Tomado ✓' : 'Marcar como Tomado'}</Text>
                      </TouchableOpacity>
                  </View>
                );
              })}
          </ScrollView>
        )}
    </View>
  );

  const renderHeader = () => {
    if (currentScreen === 'home') return null;
    const title = currentScreen === 'appointments' ? 'Mis Citas' : 'Mis Medicamentos';
    const buttonAction = currentScreen === 'appointments' ? () => handleOpenModal('appointment') : () => handleOpenModal('medication');
    return(
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setCurrentScreen('home')}><Text style={styles.backButton}>{"< Inicio"}</Text></TouchableOpacity>
        <Text style={styles.headerTitle}>{title}</Text>
        <TouchableOpacity style={styles.addButton} onPress={buttonAction}><Text style={styles.addButtonText}>+</Text></TouchableOpacity>
      </View>
    );
  };
  
  // --- MODIFICADO: renderModal ---
  const renderModal = () => (
    <Modal animationType="slide" transparent={true} visible={isModalVisible} onRequestClose={handleCloseModal}>
        <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.modalCenteredView}>
            <View style={styles.modalView}>
                <Text style={styles.modalTitle}>{modalType === 'appointment' ? 'Añadir Cita' : 'Añadir Medicamento'}</Text>
                
                {/* Campos de texto con el color de placeholder definido */}
                <TextInput style={styles.input} placeholder={modalType === 'appointment' ? 'Especialista' : 'Nombre del Medicamento'} value={field1} onChangeText={setField1} placeholderTextColor={COLORS.placeholder} />
                <TextInput style={styles.input} placeholder={modalType === 'appointment' ? 'Fecha (DD/MM/AAAA)' : 'Dosis (Ej: 100mg)'} value={field2} onChangeText={setField2} placeholderTextColor={COLORS.placeholder} />
                <TextInput style={styles.input} placeholder={modalType === 'appointment' ? 'Hora (HH:MM)' : 'Hora de toma (HH:MM)'} value={field3} onChangeText={setField3} placeholderTextColor={COLORS.placeholder} />
                <TextInput style={styles.input} placeholder={modalType === 'appointment' ? 'Lugar' : 'Lugar donde se guarda'} value={field4} onChangeText={setField4} placeholderTextColor={COLORS.placeholder} />
                
                <View style={styles.modalButtonContainer}>
                    <TouchableOpacity style={[styles.modalButton, {backgroundColor: COLORS.secondary}]} onPress={handleCloseModal}><Text style={styles.modalButtonText}>Cancelar</Text></TouchableOpacity>
                    <TouchableOpacity style={[styles.modalButton, {backgroundColor: COLORS.primary}]} onPress={handleSaveItem}><Text style={styles.modalButtonText}>Guardar</Text></TouchableOpacity>
                </View>
            </View>
        </KeyboardAvoidingView>
    </Modal>
  );

  return (
    <ImageBackground source={{ uri: BACKGROUND_IMAGE_URL }} resizeMode="cover" style={styles.appBackground}>
      <SafeAreaView style={styles.safeArea}>
          {renderHeader()}
          {currentScreen === 'home' && renderHomeScreen()}
          {currentScreen === 'appointments' && renderAppointmentsScreen()}
          {currentScreen === 'medications' && renderMedicationsScreen()}
          {renderModal()}
      </SafeAreaView>
    </ImageBackground>
  );
}

// --- Hoja de Estilos ---
const styles = StyleSheet.create({
  appBackground: { flex: 1 },
  safeArea: { flex: 1, backgroundColor: 'transparent', paddingTop: Platform.OS === 'android' ? 30 : 0 },
  container: { flex: 1, backgroundColor: 'transparent', alignItems: 'center', justifyContent: 'center', padding: SPACING.large },
  screenContainer: { flex: 1, paddingHorizontal: SPACING.medium, backgroundColor: 'transparent' },
  largeTitle: { fontSize: FONT_SIZES.largeTitle, fontWeight: 'bold', color: COLORS.text, textAlign: 'center', marginBottom: SPACING.small },
  subtitle: { fontSize: FONT_SIZES.subtitle, color: COLORS.text, textAlign: 'center', marginBottom: SPACING.large * 2 },
  menuContainer: { width: '100%' },
  menuButton: { height: 160, borderRadius: 20, marginBottom: SPACING.large, elevation: 6, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 5 },
  menuButtonImage: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  imageOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: COLORS.overlay, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  menuButtonText: { color: COLORS.textLight, fontSize: FONT_SIZES.title, fontWeight: 'bold', textAlign: 'center', paddingHorizontal: SPACING.small },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: SPACING.medium, borderBottomWidth: 1, borderBottomColor: COLORS.border, backgroundColor: COLORS.background },
  backButton: { fontSize: FONT_SIZES.subtitle, color: COLORS.primary, fontWeight: '600' },
  headerTitle: { fontSize: FONT_SIZES.title, fontWeight: 'bold', color: COLORS.text },
  addButton: { backgroundColor: COLORS.primary, width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center' },
  addButtonText: { color: COLORS.textLight, fontSize: 30, lineHeight: 34, fontWeight: 'bold' },
  headerImage: { width: '100%', height: 150, borderRadius: 15, marginBottom: SPACING.large, marginTop: SPACING.small },
  card: { backgroundColor: 'white', padding: SPACING.medium, borderRadius: 15, marginBottom: SPACING.medium, borderWidth: 1, borderColor: COLORS.border, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2 },
  cardTaken: { backgroundColor: '#E8F5E9' },
  cardDue: { borderColor: COLORS.danger, borderWidth: 2 },
  cardTitle: { fontSize: FONT_SIZES.subtitle, fontWeight: 'bold', color: COLORS.text, marginBottom: SPACING.small },
  cardBody: { fontSize: FONT_SIZES.body, color: COLORS.text, marginBottom: 4, lineHeight: 22 },
  dueText: { fontSize: FONT_SIZES.body, color: COLORS.danger, fontWeight: 'bold', marginVertical: SPACING.small, textAlign: 'center' },
  takenButton: { marginTop: SPACING.medium, paddingVertical: SPACING.small + 2, borderRadius: 10, alignItems: 'center' },
  takenButtonText: { color: COLORS.textLight, fontSize: FONT_SIZES.body, fontWeight: '600' },
  modalCenteredView: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: 'rgba(0,0,0,0.5)' },
  modalView: { margin: 20, width: '90%', backgroundColor: "white", borderRadius: 20, padding: SPACING.large, alignItems: "center", shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 4, elevation: 5 },
  modalTitle: { fontSize: FONT_SIZES.title, fontWeight: 'bold', marginBottom: SPACING.medium, color: COLORS.text },
  input: { width: '100%', borderWidth: 1, borderColor: COLORS.border, backgroundColor: '#f9f9f9', padding: SPACING.medium, borderRadius: 10, fontSize: FONT_SIZES.body, marginBottom: SPACING.medium },
  modalButtonContainer: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', marginTop: SPACING.medium },
  modalButton: { borderRadius: 10, padding: SPACING.medium, elevation: 2, flex: 0.48, alignItems: 'center' },
  modalButtonText: { color: 'white', fontWeight: 'bold', fontSize: FONT_SIZES.body },
  notificationBadge: { position: 'absolute', top: -5, right: -5, backgroundColor: COLORS.danger, borderRadius: 15, width: 30, height: 30, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: 'white' },
  notificationText: { color: 'white', fontWeight: 'bold' },
  emptyStateContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: SPACING.large, backgroundColor: COLORS.semiTransparentBackground, borderRadius: 20 },
  emptyStateIcon: { width: 100, height: 100, marginBottom: SPACING.medium },
  emptyStateText: { fontSize: FONT_SIZES.subtitle, fontWeight: 'bold', color: COLORS.text, textAlign: 'center', marginBottom: SPACING.small },
  emptyStateSubText: { fontSize: FONT_SIZES.body, color: COLORS.text, textAlign: 'center' },
});

