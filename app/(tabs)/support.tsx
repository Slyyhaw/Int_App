import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  Linking,
  Alert,
} from 'react-native';
import { 
  MessageCircle, 
  Phone, 
  Video, 
  Mail, 
  Clock, 
  Send,
  Headphones,
  Globe
} from 'lucide-react-native';

export default function SupportScreen() {
  const [message, setMessage] = useState('');
  const [activeChat, setActiveChat] = useState(false);

  const handleZoomCall = () => {
    const zoomMeetingUrl = 'https://zoom.us/j/5551234567?pwd=StateHousing2024';
    Linking.openURL(zoomMeetingUrl).catch(() => {
      Alert.alert('Error', 'Could not open Zoom meeting');
    });
  };

  const handleGoogleMeet = () => {
    const googleMeetUrl = 'https://meet.google.com/shc-support-meet';
    Linking.openURL(googleMeetUrl).catch(() => {
      Alert.alert('Error', 'Could not open Google Meet');
    });
  };

  const handlePhoneCall = () => {
    const phoneNumber = 'tel:+15551234567';
    Linking.openURL(phoneNumber).catch(() => {
      Alert.alert('Error', 'Could not make phone call');
    });
  };

  const handleEmail = () => {
    const emailUrl = 'mailto:support@statehousing.com?subject=Property Inquiry&body=Hello, I need assistance with...';
    Linking.openURL(emailUrl).catch(() => {
      Alert.alert('Error', 'Could not open email client');
    });
  };

  const handleHelpCenter = () => {
    const helpUrl = 'https://statehousing.com/help';
    Linking.openURL(helpUrl).catch(() => {
      Alert.alert('Help Center', 'Visit our website at statehousing.com/help for FAQs and guides');
    });
  };

  const startLiveChat = () => {
    setActiveChat(true);
    // In a real app, this would connect to a live chat service like Intercom, Zendesk, etc.
    Alert.alert('Live Chat', 'Connecting you to our support team...');
  };

  const sendMessage = () => {
    if (message.trim()) {
      // In a real app, this would send the message to your support system
      Alert.alert('Message Sent', 'Your message has been sent to our support team. We\'ll respond within 2 minutes.');
      setMessage('');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Customer Support</Text>
          <Text style={styles.subtitle}>We're here to help you 24/7</Text>
        </View>

        {/* Support Status */}
        <View style={styles.statusCard}>
          <View style={styles.statusIndicator}>
            <View style={styles.onlineIndicator} />
            <Text style={styles.statusText}>Support Team Online</Text>
          </View>
          <View style={styles.responseTime}>
            <Clock size={16} color="#059669" />
            <Text style={styles.responseTimeText}>Avg. response: 2 minutes</Text>
          </View>
        </View>

        {/* Quick Contact Options */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contact Us</Text>
          <View style={styles.contactGrid}>
            <TouchableOpacity style={styles.contactCard} onPress={startLiveChat}>
              <View style={styles.contactIcon}>
                <MessageCircle size={24} color="#FFFFFF" />
              </View>
              <Text style={styles.contactTitle}>Live Chat</Text>
              <Text style={styles.contactSubtitle}>Instant messaging</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.contactCard} onPress={handlePhoneCall}>
              <View style={[styles.contactIcon, { backgroundColor: '#059669' }]}>
                <Phone size={24} color="#FFFFFF" />
              </View>
              <Text style={styles.contactTitle}>Phone Call</Text>
              <Text style={styles.contactSubtitle}>Direct support</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.contactCard} onPress={handleZoomCall}>
              <View style={[styles.contactIcon, { backgroundColor: '#7C3AED' }]}>
                <Video size={24} color="#FFFFFF" />
              </View>
              <Text style={styles.contactTitle}>Zoom Meeting</Text>
              <Text style={styles.contactSubtitle}>Video consultation</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.contactCard} onPress={handleGoogleMeet}>
              <View style={[styles.contactIcon, { backgroundColor: '#DC2626' }]}>
                <Globe size={24} color="#FFFFFF" />
              </View>
              <Text style={styles.contactTitle}>Google Meet</Text>
              <Text style={styles.contactSubtitle}>Video call</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.contactCard} onPress={handleEmail}>
              <View style={[styles.contactIcon, { backgroundColor: '#F59E0B' }]}>
                <Mail size={24} color="#FFFFFF" />
              </View>
              <Text style={styles.contactTitle}>Email</Text>
              <Text style={styles.contactSubtitle}>Written support</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.contactCard} onPress={handleHelpCenter}>
              <View style={[styles.contactIcon, { backgroundColor: '#6366F1' }]}>
                <Headphones size={24} color="#FFFFFF" />
              </View>
              <Text style={styles.contactTitle}>Help Center</Text>
              <Text style={styles.contactSubtitle}>FAQs & guides</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Live Chat Interface */}
        {activeChat && (
          <View style={styles.chatContainer}>
            <View style={styles.chatHeader}>
              <Text style={styles.chatTitle}>Live Chat Support</Text>
              <TouchableOpacity onPress={() => setActiveChat(false)}>
                <Text style={styles.closeChat}>Close</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.chatMessages}>
              <View style={styles.supportMessage}>
                <Text style={styles.supportMessageText}>
                  Hello! I'm here to help you with any questions about our properties. How can I assist you today?
                </Text>
                <Text style={styles.messageTime}>Just now</Text>
              </View>
            </View>

            <View style={styles.chatInputContainer}>
              <TextInput
                style={styles.chatInput}
                placeholder="Type your message..."
                value={message}
                onChangeText={setMessage}
                multiline
                placeholderTextColor="#9CA3AF"
              />
              <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
                <Send size={20} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* FAQ Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
          <View style={styles.faqList}>
            <TouchableOpacity style={styles.faqItem}>
              <Text style={styles.faqQuestion}>How do I schedule a property viewing?</Text>
              <Text style={styles.faqAnswer}>
                You can schedule a viewing through our app or by contacting our support team directly.
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.faqItem}>
              <Text style={styles.faqQuestion}>What documents do I need to buy a property?</Text>
              <Text style={styles.faqAnswer}>
                Typically you'll need ID, proof of income, credit report, and pre-approval letter.
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.faqItem}>
              <Text style={styles.faqQuestion}>How long does the buying process take?</Text>
              <Text style={styles.faqAnswer}>
                The average process takes 30-45 days from offer acceptance to closing.
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Contact Information */}
        <View style={styles.contactInfo}>
          <Text style={styles.contactInfoTitle}>State Housing Company</Text>
          <Text style={styles.contactInfoText}>📞 (555) 123-4567</Text>
          <Text style={styles.contactInfoText}>📧 support@statehousing.com</Text>
          <Text style={styles.contactInfoText}>🏢 123 Main Street, New York, NY 10001</Text>
          <Text style={styles.contactInfoText}>⏰ Available 24/7</Text>
          <Text style={styles.contactInfoText}>🌐 www.statehousing.com</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingTop: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
  },
  statusCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginBottom: 24,
    padding: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  onlineIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10B981',
    marginRight: 8,
  },
  statusText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  responseTime: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  responseTimeText: {
    fontSize: 14,
    color: '#059669',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  contactGrid: {
    paddingHorizontal: 20,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  contactCard: {
    backgroundColor: '#FFFFFF',
    width: '47%',
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  contactIcon: {
    backgroundColor: '#2563EB',
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  contactTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  contactSubtitle: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
  },
  chatContainer: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginBottom: 24,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  chatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  chatTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
  closeChat: {
    fontSize: 16,
    color: '#2563EB',
    fontWeight: '600',
  },
  chatMessages: {
    padding: 16,
    minHeight: 120,
  },
  supportMessage: {
    backgroundColor: '#F3F4F6',
    padding: 12,
    borderRadius: 12,
    borderBottomLeftRadius: 4,
    marginBottom: 8,
  },
  supportMessageText: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 4,
  },
  messageTime: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  chatInputContainer: {
    flexDirection: 'row',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    alignItems: 'flex-end',
  },
  chatInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    maxHeight: 100,
    fontSize: 14,
  },
  sendButton: {
    backgroundColor: '#2563EB',
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  faqList: {
    paddingHorizontal: 20,
    gap: 12,
  },
  faqItem: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  faqQuestion: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 8,
  },
  faqAnswer: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  contactInfo: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginBottom: 24,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  contactInfoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 12,
  },
  contactInfoText: {
    fontSize: 14,
    color: '#4B5563',
    marginBottom: 6,
  },
});