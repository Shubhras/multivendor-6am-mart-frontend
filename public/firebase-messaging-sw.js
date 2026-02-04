importScripts(
  "https://www.gstatic.com/firebasejs/9.0.0/firebase-app-compat.js"
);
importScripts(
  "https://www.gstatic.com/firebasejs/9.0.0/firebase-messaging-compat.js"
);
// // Initialize the Firebase app in the service worker by passing the generated config
const firebaseConfig = {
  apiKey: "AIzaSyBl3JdpswAWRYq_uRYb3re4th7zw46srmw",
  authDomain: "ocass-a1f8f.firebaseapp.com",
  projectId: "ocass-a1f8f",
  storageBucket: "ocass-a1f8f.firebasestorage.app",
  messagingSenderId: "1070944386226",
  appId: "1:1070944386226:web:c074dd7b823bd0c8f69dab",
  measurementId: "G-KSTP4JBZZ4",
};

firebase?.initializeApp(firebaseConfig);

// Retrieve firebase messaging
const messaging = firebase?.messaging();

messaging.onBackgroundMessage(function (payload) {
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
