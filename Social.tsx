import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, TextInput, Modal, Image, Linking } from 'react-native';
import { useDatabase } from './database';

interface SocialMediaLink {
  id: string;
  platform: string;
  username: string;
  url: string;
  icon: string;
}

interface PostContent {
  id: string;
  type: 'image' | 'video' | 'text';
  title: string;
  description: string;
  imageUri?: string;
  videoUri?: string;
  selectedPlatforms: string[];
  createdAt: string;
}

interface SocialProps {
  onBack: () => void;
}

export default function Social({ onBack }: SocialProps) {
  const { database, isLoaded } = useDatabase();
  const [socialLinks, setSocialLinks] = useState<SocialMediaLink[]>([]);
  const [showAddLink, setShowAddLink] = useState(false);
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [posts, setPosts] = useState<PostContent[]>([]);
  
  // Form states for adding social media links
  const [newLink, setNewLink] = useState({
    platform: '',
    username: '',
    url: '',
  });
  
  // Form states for creating posts
  const [newPost, setNewPost] = useState({
    type: 'text' as 'image' | 'video' | 'text',
    title: '',
    description: '',
    imageUri: '',
    videoUri: '',
    selectedPlatforms: [] as string[],
  });

  const currentUserId = 'user_001'; // In real app, get from authentication

  const availablePlatforms = [
    { name: 'Instagram', icon: '📷', baseUrl: 'https://instagram.com/' },
    { name: 'Facebook', icon: '📘', baseUrl: 'https://facebook.com/' },
    { name: 'Twitter', icon: '🐦', baseUrl: 'https://twitter.com/' },
    { name: 'TikTok', icon: '🎵', baseUrl: 'https://tiktok.com/@' },
    { name: 'YouTube', icon: '📺', baseUrl: 'https://youtube.com/@' },
    { name: 'LinkedIn', icon: '💼', baseUrl: 'https://linkedin.com/in/' },
    { name: 'WhatsApp', icon: '💬', baseUrl: 'https://wa.me/' },
    { name: 'Snapchat', icon: '👻', baseUrl: 'https://snapchat.com/add/' },
  ];

  useEffect(() => {
    if (isLoaded) {
      // Load user's social media links (simulated)
      const userSocialLinks: SocialMediaLink[] = [
        {
          id: 'social_001',
          platform: 'Instagram',
          username: 'freshcafe_lover',
          url: 'https://instagram.com/freshcafe_lover',
          icon: '📷',
        },
        {
          id: 'social_002',
          platform: 'Facebook',
          username: 'John Doe',
          url: 'https://facebook.com/johndoe123',
          icon: '📘',
        },
      ];
      setSocialLinks(userSocialLinks);

      // Load user's posts (simulated)
      const userPosts: PostContent[] = [
        {
          id: 'post_001',
          type: 'image',
          title: 'Amazing Fresh Cafe Experience!',
          description: 'Just had the best cappuccino and avocado toast at Fresh Cafe! The atmosphere is perfect for working and the staff is so friendly. Highly recommend! 🥑☕ #FreshCafe #CoffeeLovers',
          selectedPlatforms: ['Instagram', 'Facebook'],
          createdAt: '2024-11-11T14:30:00Z',
        },
      ];
      setPosts(userPosts);
    }
  }, [isLoaded]);

  const handleAddSocialLink = () => {
    if (!newLink.platform || !newLink.username) {
      Alert.alert('Error', 'Please select a platform and enter your username');
      return;
    }

    const platform = availablePlatforms.find(p => p.name === newLink.platform);
    if (!platform) {
      Alert.alert('Error', 'Please select a valid platform');
      return;
    }

    const fullUrl = newLink.url || `${platform.baseUrl}${newLink.username}`;
    
    const linkId = `social_${Date.now()}`;
    const newSocialLink: SocialMediaLink = {
      id: linkId,
      platform: newLink.platform,
      username: newLink.username,
      url: fullUrl,
      icon: platform.icon,
    };

    setSocialLinks([...socialLinks, newSocialLink]);
    setShowAddLink(false);
    
    // Reset form
    setNewLink({
      platform: '',
      username: '',
      url: '',
    });

    Alert.alert('Success', 'Social media link added successfully!');
  };

  const handleRemoveSocialLink = (linkId: string) => {
    Alert.alert(
      'Remove Link',
      'Are you sure you want to remove this social media link?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => {
            setSocialLinks(socialLinks.filter(link => link.id !== linkId));
          },
        },
      ]
    );
  };

  const handleCreatePost = () => {
    if (!newPost.title || !newPost.description) {
      Alert.alert('Error', 'Please enter a title and description');
      return;
    }

    if (newPost.selectedPlatforms.length === 0) {
      Alert.alert('Error', 'Please select at least one platform to post to');
      return;
    }

    const postId = `post_${Date.now()}`;
    const post: PostContent = {
      id: postId,
      type: newPost.type,
      title: newPost.title,
      description: newPost.description,
      imageUri: newPost.imageUri,
      videoUri: newPost.videoUri,
      selectedPlatforms: newPost.selectedPlatforms,
      createdAt: new Date().toISOString(),
    };

    setPosts([post, ...posts]);
    setShowCreatePost(false);
    
    // Reset form
    setNewPost({
      type: 'text',
      title: '',
      description: '',
      imageUri: '',
      videoUri: '',
      selectedPlatforms: [],
    });

    // Simulate posting to social media platforms
    Alert.alert(
      'Post Created!',
      `Your post "${newPost.title}" will be shared to ${newPost.selectedPlatforms.join(', ')}. In a real app, this would integrate with social media APIs.`,
      [{ text: 'OK' }]
    );
  };

  const handleOpenSocialLink = (url: string) => {
    Linking.openURL(url).catch(() => {
      Alert.alert('Error', 'Could not open the link');
    });
  };

  const togglePlatformSelection = (platform: string) => {
    const isSelected = newPost.selectedPlatforms.includes(platform);
    if (isSelected) {
      setNewPost({
        ...newPost,
        selectedPlatforms: newPost.selectedPlatforms.filter(p => p !== platform),
      });
    } else {
      setNewPost({
        ...newPost,
        selectedPlatforms: [...newPost.selectedPlatforms, platform],
      });
    }
  };

  const simulateImagePicker = () => {
    // Simulate image selection
    setNewPost({
      ...newPost,
      imageUri: 'https://example.com/fresh-cafe-food.jpg',
      type: 'image',
    });
    Alert.alert('Image Selected', 'In a real app, this would open the camera or photo library');
  };

  const simulateVideoPicker = () => {
    // Simulate video selection
    setNewPost({
      ...newPost,
      videoUri: 'https://example.com/fresh-cafe-video.mp4',
      type: 'video',
    });
    Alert.alert('Video Selected', 'In a real app, this would open the camera or video library');
  };

  if (!isLoaded) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack} style={styles.backButton}>
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Social Media</Text>
        </View>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Social Media</Text>
      </View>

      <ScrollView style={styles.content}>
        {/* Connected Social Media Accounts */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>🔗 Connected Accounts</Text>
            <TouchableOpacity
              style={styles.addButton}
              onPress={() => setShowAddLink(true)}
            >
              <Text style={styles.addButtonText}>+ Add</Text>
            </TouchableOpacity>
          </View>
          
          {socialLinks.length > 0 ? (
            socialLinks.map((link) => (
              <TouchableOpacity
                key={link.id}
                style={styles.socialLinkCard}
                onPress={() => handleOpenSocialLink(link.url)}
              >
                <View style={styles.socialLinkInfo}>
                  <Text style={styles.socialLinkIcon}>{link.icon}</Text>
                  <View style={styles.socialLinkDetails}>
                    <Text style={styles.socialLinkPlatform}>{link.platform}</Text>
                    <Text style={styles.socialLinkUsername}>@{link.username}</Text>
                  </View>
                </View>
                <TouchableOpacity
                  style={styles.removeButton}
                  onPress={() => handleRemoveSocialLink(link.id)}
                >
                  <Text style={styles.removeButtonText}>×</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            ))
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>No social media accounts connected</Text>
              <Text style={styles.emptyStateSubtext}>Add your social media accounts to share your Fresh Cafe experiences!</Text>
            </View>
          )}
        </View>

        {/* Create New Post */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>📝 Share Your Experience</Text>
            <TouchableOpacity
              style={styles.createButton}
              onPress={() => setShowCreatePost(true)}
            >
              <Text style={styles.createButtonText}>Create Post</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.sectionDescription}>
            Share your Fresh Cafe moments with your friends and followers!
          </Text>
        </View>

        {/* Recent Posts */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📱 Recent Posts</Text>
          {posts.length > 0 ? (
            posts.map((post) => (
              <View key={post.id} style={styles.postCard}>
                <View style={styles.postHeader}>
                  <Text style={styles.postTitle}>{post.title}</Text>
                  <Text style={styles.postDate}>
                    {new Date(post.createdAt).toLocaleDateString()}
                  </Text>
                </View>
                <Text style={styles.postDescription}>{post.description}</Text>
                <View style={styles.postPlatforms}>
                  <Text style={styles.postPlatformsLabel}>Shared to:</Text>
                  <View style={styles.platformTags}>
                    {post.selectedPlatforms.map((platform) => {
                      const platformInfo = availablePlatforms.find(p => p.name === platform);
                      return (
                        <View key={platform} style={styles.platformTag}>
                          <Text style={styles.platformTagText}>
                            {platformInfo?.icon} {platform}
                          </Text>
                        </View>
                      );
                    })}
                  </View>
                </View>
              </View>
            ))
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>No posts yet</Text>
              <Text style={styles.emptyStateSubtext}>Create your first post to share with your followers!</Text>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Add Social Media Link Modal */}
      <Modal
        visible={showAddLink}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setShowAddLink(false)}>
              <Text style={styles.modalCancelButton}>Cancel</Text>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Add Social Media Link</Text>
            <TouchableOpacity onPress={handleAddSocialLink}>
              <Text style={styles.modalSaveButton}>Save</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalContent}>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Select Platform</Text>
              <View style={styles.platformGrid}>
                {availablePlatforms.map((platform) => (
                  <TouchableOpacity
                    key={platform.name}
                    style={[
                      styles.platformOption,
                      newLink.platform === platform.name && styles.selectedPlatform
                    ]}
                    onPress={() => setNewLink({ ...newLink, platform: platform.name })}
                  >
                    <Text style={styles.platformIcon}>{platform.icon}</Text>
                    <Text style={styles.platformName}>{platform.name}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Account Details</Text>
              <TextInput
                style={styles.input}
                placeholder="Username (without @)"
                value={newLink.username}
                onChangeText={(text) => setNewLink({ ...newLink, username: text })}
              />
              <TextInput
                style={styles.input}
                placeholder="Custom URL (optional)"
                value={newLink.url}
                onChangeText={(text) => setNewLink({ ...newLink, url: text })}
              />
            </View>
          </ScrollView>
        </View>
      </Modal>

      {/* Create Post Modal */}
      <Modal
        visible={showCreatePost}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setShowCreatePost(false)}>
              <Text style={styles.modalCancelButton}>Cancel</Text>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Create Post</Text>
            <TouchableOpacity onPress={handleCreatePost}>
              <Text style={styles.modalSaveButton}>Post</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalContent}>
            {/* Post Type Selection */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Post Type</Text>
              <View style={styles.postTypeSelector}>
                <TouchableOpacity
                  style={[
                    styles.postTypeOption,
                    newPost.type === 'text' && styles.selectedPostType
                  ]}
                  onPress={() => setNewPost({ ...newPost, type: 'text' })}
                >
                  <Text style={styles.postTypeText}>📝 Text</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.postTypeOption,
                    newPost.type === 'image' && styles.selectedPostType
                  ]}
                  onPress={() => setNewPost({ ...newPost, type: 'image' })}
                >
                  <Text style={styles.postTypeText}>📷 Image</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.postTypeOption,
                    newPost.type === 'video' && styles.selectedPostType
                  ]}
                  onPress={() => setNewPost({ ...newPost, type: 'video' })}
                >
                  <Text style={styles.postTypeText}>🎥 Video</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Media Selection */}
            {newPost.type === 'image' && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Image</Text>
                <TouchableOpacity style={styles.mediaButton} onPress={simulateImagePicker}>
                  <Text style={styles.mediaButtonText}>
                    {newPost.imageUri ? '📷 Change Image' : '📷 Select Image'}
                  </Text>
                </TouchableOpacity>
                {newPost.imageUri && (
                  <Text style={styles.mediaSelectedText}>Image selected!</Text>
                )}
              </View>
            )}

            {newPost.type === 'video' && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Video</Text>
                <TouchableOpacity style={styles.mediaButton} onPress={simulateVideoPicker}>
                  <Text style={styles.mediaButtonText}>
                    {newPost.videoUri ? '🎥 Change Video' : '🎥 Select Video'}
                  </Text>
                </TouchableOpacity>
                {newPost.videoUri && (
                  <Text style={styles.mediaSelectedText}>Video selected!</Text>
                )}
              </View>
            )}

            {/* Post Content */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Post Content</Text>
              <TextInput
                style={styles.input}
                placeholder="Post title"
                value={newPost.title}
                onChangeText={(text) => setNewPost({ ...newPost, title: text })}
              />
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="What's on your mind? Share your Fresh Cafe experience..."
                value={newPost.description}
                onChangeText={(text) => setNewPost({ ...newPost, description: text })}
                multiline
                numberOfLines={4}
              />
            </View>

            {/* Platform Selection */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Share To</Text>
              <View style={styles.platformGrid}>
                {socialLinks.map((link) => (
                  <TouchableOpacity
                    key={link.id}
                    style={[
                      styles.shareOption,
                      newPost.selectedPlatforms.includes(link.platform) && styles.selectedShare
                    ]}
                    onPress={() => togglePlatformSelection(link.platform)}
                  >
                    <Text style={styles.shareIcon}>{link.icon}</Text>
                    <Text style={styles.shareName}>{link.platform}</Text>
                    <Text style={styles.shareUsername}>@{link.username}</Text>
                  </TouchableOpacity>
                ))}
              </View>
              {socialLinks.length === 0 && (
                <Text style={styles.noAccountsText}>
                  Add social media accounts to share your posts!
                </Text>
              )}
            </View>
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#ff8c00',
    paddingHorizontal: 20,
    paddingVertical: 15,
    paddingTop: 50,
  },
  backButton: {
    padding: 5,
  },
  backButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  title: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    position: 'absolute',
    left: 0,
    right: 0,
    textAlign: 'center',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: '#666',
  },
  section: {
    marginBottom: 25,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  sectionDescription: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  addButton: {
    backgroundColor: '#ff8c00',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  addButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  createButton: {
    backgroundColor: '#ff8c00',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  createButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  socialLinkCard: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  socialLinkInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  socialLinkIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  socialLinkDetails: {
    flex: 1,
  },
  socialLinkPlatform: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  socialLinkUsername: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  removeButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#ff6b6b',
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  emptyState: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  emptyStateText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
    marginBottom: 5,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
  postCard: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  postHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  postTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  postDate: {
    fontSize: 12,
    color: '#999',
  },
  postDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 10,
  },
  postPlatforms: {
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 10,
  },
  postPlatformsLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 5,
  },
  platformTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 5,
  },
  platformTag: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  platformTagText: {
    fontSize: 11,
    color: '#666',
  },
  // Modal Styles
  modalContainer: {
    flex: 1,
    backgroundColor: '#f8f8f8',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#ff8c00',
    paddingHorizontal: 20,
    paddingVertical: 15,
    paddingTop: 50,
  },
  modalCancelButton: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  modalTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  modalSaveButton: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  modalContent: {
    flex: 1,
    padding: 20,
  },
  platformGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  platformOption: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
    minWidth: 80,
    borderWidth: 2,
    borderColor: '#eee',
  },
  selectedPlatform: {
    borderColor: '#ff8c00',
    backgroundColor: '#fff8f0',
  },
  platformIcon: {
    fontSize: 24,
    marginBottom: 5,
  },
  platformName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
  input: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#eee',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  postTypeSelector: {
    flexDirection: 'row',
    gap: 10,
  },
  postTypeOption: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#eee',
  },
  selectedPostType: {
    borderColor: '#ff8c00',
    backgroundColor: '#fff8f0',
  },
  postTypeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  mediaButton: {
    backgroundColor: '#ff8c00',
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
  },
  mediaButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  mediaSelectedText: {
    fontSize: 14,
    color: '#4caf50',
    textAlign: 'center',
    marginTop: 10,
  },
  shareOption: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
    minWidth: 80,
    borderWidth: 2,
    borderColor: '#eee',
  },
  selectedShare: {
    borderColor: '#ff8c00',
    backgroundColor: '#fff8f0',
  },
  shareIcon: {
    fontSize: 20,
    marginBottom: 5,
  },
  shareName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
  shareUsername: {
    fontSize: 10,
    color: '#666',
    textAlign: 'center',
  },
  noAccountsText: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    fontStyle: 'italic',
    padding: 20,
  },
});
