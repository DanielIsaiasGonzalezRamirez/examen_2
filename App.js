import React, { useState, useEffect } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView, Modal, ImageBackground, SafeAreaView, TouchableWithoutFeedback } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const InstagramHome = () => {
  const DEFAULT_LIKES = 1240;
  const LIKE_LIMIT = 1;
  const [likes, setLikes] = useState(DEFAULT_LIKES);
  const [userLikes, setUserLikes] = useState(0);
  const [isSaved, setIsSaved] = useState(false);

  const [storyVisible, setStoryVisible] = useState(false);
  const [views, setViews] = useState(0);
  const [isSeen, setIsSeen] = useState(false);

  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      const nuevaNotif = {
        id: Date.now(),
        mensaje: `A alguien le gusto tu foto #${notifications.length + 1}`,
        leida: false,
      };
      setNotifications((actuales) => [nuevaNotif, ...actuales]);
    }, 5000);
    return () => clearInterval(interval);
  }, [notifications]);

  useEffect(() => {
    const noLeidas = notifications.filter(n => n.leida === false).length;
    setUnreadCount(noLeidas);
  }, [notifications]);

  const marcarLeida = (id) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, leida: true } : n));
  };

  const marcarTodas = () => {
    setNotifications(notifications.map(n => ({ ...n, leida: true })));
  };

  const handleLike = () => {
    if (userLikes < LIKE_LIMIT) {
      setLikes(likes + 1);
      setUserLikes(userLikes + 1);
    } else {
      setLikes(likes - 1);
      setUserLikes(userLikes - 1);
    }
  };

  const toggleSave = () => setIsSaved(!isSaved);
  const openStory = () => { setStoryVisible(true); setViews(views + 1); setIsSeen(true); };
  const closeStory = () => setStoryVisible(false);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logoText}>Instagram</Text>
        <View style={styles.headerIcons}>
           <TouchableOpacity style={styles.badgeContainer} onPress={() => setShowNotifications(true)}>
             <Ionicons name="heart-outline" size={28} color="black" />
             {unreadCount > 0 && (
               <View style={styles.badge}><Text style={styles.badgeText}>{unreadCount}</Text></View>
             )}
           </TouchableOpacity>
           <Ionicons name="paper-plane-outline" size={26} style={{marginLeft: 15}} />
        </View>
      </View>

      <ScrollView>
        <View style={styles.storiesContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.storyItem}>
              <TouchableOpacity 
                onPress={openStory} 
                style={[styles.storyRing, { borderColor: isSeen ? '#dbdbdb' : '#e95950' }]}
              >
                <Image source={require('./assets/profile_dui.jpg')} style={styles.storyAvatar} />
              </TouchableOpacity>
              <Text style={styles.storyUserText}>Tu historia</Text>
            </View>
          </ScrollView>
        </View>

        <View style={styles.post}>
          <View style={styles.postHeader}>
            <Image source={require('./assets/profile_dui.jpg')} style={styles.avatar} />
            <Text style={styles.username}>el_dui_rules</Text>
          </View>
          <Image source={require('./assets/dui.jpg')} style={styles.postImage} />
          <View style={styles.postContent}>
            <View style={styles.actionRow}>
              <View style={styles.leftIcons}>
                <TouchableOpacity onPress={handleLike}>
                  <Ionicons name={userLikes > 0 ? "heart" : "heart-outline"} size={28} color={userLikes > 0 ? "red" : "black"} />
                </TouchableOpacity>
                <Ionicons name="chatbubble-outline" size={26} style={styles.icon} />
                <Ionicons name="paper-plane-outline" size={26} style={styles.icon} />
              </View>
              <TouchableOpacity onPress={toggleSave}>
                <Ionicons name={isSaved ? "bookmark" : "bookmark-outline"} size={26} color="black" />
              </TouchableOpacity>
            </View>
            <Text style={styles.likes}>{likes.toLocaleString()} Me gusta</Text>
            <Text style={styles.caption}>
              <Text style={styles.username}>el_dui_rules </Text>
              Banda. NO me lo van a creer. Ayer pese mi cabeza y PESABA CERO!
            </Text>
          </View>
        </View>
      </ScrollView>

      <Modal visible={showNotifications} transparent={true} animationType="fade">
        <TouchableOpacity 
          style={styles.modalOverlay} 
          activeOpacity={1} 
          onPress={() => setShowNotifications(false)}
        >
          <TouchableWithoutFeedback>
            <View style={styles.dropdownMenu}>
              
              <View style={styles.notifHeader}>
                <Text style={styles.notifTitle}>Actividad ({unreadCount})</Text>
                <TouchableOpacity onPress={marcarTodas}>
                  <Text style={styles.linkText}>Marcar todas</Text>
                </TouchableOpacity>
              </View>
              
              <ScrollView style={styles.dropdownList} showsVerticalScrollIndicator={false}>
                {notifications.map((item) => (
                  <TouchableOpacity 
                    key={item.id} 
                    onPress={() => marcarLeida(item.id)}
                    style={[styles.notifCardDropdown, item.leida ? styles.notifLeida : styles.notifNoLeida]}
                  >
                    <Text style={styles.notifText}>{item.mensaje}</Text>
                  </TouchableOpacity>
                ))}
                {notifications.length === 0 && <Text style={{color: '#999', padding: 10, textAlign: 'center'}}>Esperando actividad...</Text>}
              </ScrollView>

            </View>
          </TouchableWithoutFeedback>
        </TouchableOpacity>
      </Modal>

      <Modal visible={storyVisible} animationType="fade" transparent={false}>
        <ImageBackground source={require('./assets/dui.jpg')} style={styles.fullStoryImage}>
          <TouchableOpacity style={styles.closeStoryBtn} onPress={closeStory}>
            <Text style={styles.closeStoryBtnText}>CERRAR</Text>
          </TouchableOpacity>
        </ImageBackground>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 15, height: 60, borderBottomWidth: 0.5, borderBottomColor: '#dbdbdb', paddingTop: 10},
  headerIcons: { flexDirection: 'row', alignItems: 'center' },
  logoText: { fontSize: 24, fontWeight: 'bold', fontStyle: 'italic' },
  
  badgeContainer: { position: 'relative' },
  badge: { position: 'absolute', right: -5, top: -5, backgroundColor: 'red', borderRadius: 10, width: 18, height: 18, justifyContent: 'center', alignItems: 'center', zIndex: 10 },
  badgeText: { color: 'white', fontSize: 10, fontWeight: 'bold' },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.1)', 
  },
  dropdownMenu: {
    position: 'absolute',
    top: 60,
    right: 15,
    width: 280,
    maxHeight: 350,
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  notifHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15, alignItems: 'center' },
  notifTitle: { fontWeight: 'bold', fontSize: 16 },
  linkText: { color: '#0095f6', fontSize: 13, fontWeight: '600' },
  dropdownList: { maxHeight: 280 },
  notifCardDropdown: { 
    padding: 12, 
    borderRadius: 8, 
    marginBottom: 8, 
    borderWidth: 1 
  },
  notifNoLeida: { backgroundColor: '#e3f2fd', borderColor: '#2196F3' },
  notifLeida: { backgroundColor: '#f5f5f5', borderColor: '#ddd' },
  notifText: { fontSize: 13 },

  storiesContainer: { padding: 10, borderBottomWidth: 0.5, borderBottomColor: '#dbdbdb' },
  storyItem: { alignItems: 'center', marginRight: 15 },
  storyRing: { padding: 3, borderWidth: 3, borderRadius: 45 },
  storyAvatar: { width: 70, height: 70, borderRadius: 35 },
  storyUserText: { fontSize: 12, marginTop: 5 },
  postHeader: { flexDirection: 'row', alignItems: 'center', padding: 10 },
  avatar: { width: 35, height: 35, borderRadius: 17.5, marginRight: 10 },
  username: { fontWeight: 'bold' },
  postImage: { width: '100%', height: 400 },
  postContent: { padding: 10 },
  actionRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  leftIcons: { flexDirection: 'row', alignItems: 'center' },
  icon: { marginLeft: 15 },
  likes: { fontWeight: 'bold', marginBottom: 5 },
  caption: { fontSize: 14 },
  fullStoryImage: { flex: 1, width: '100%', height: '100%' },
  closeStoryBtn: { marginTop: 50, alignSelf: 'flex-end', marginRight: 20, padding: 10, backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: 5 },
  closeStoryBtnText: { color: 'white', fontWeight: 'bold' }
});

export default InstagramHome;