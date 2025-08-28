import { 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy,
  serverTimestamp 
} from 'firebase/firestore';
import { db } from './firebase';

const PARTICIPANTS_COLLECTION = 'participants';
const EVENTS_COLLECTION = 'events';
const BLOG_POSTS_COLLECTION = 'blogPosts';
const PROJECTS_COLLECTION = 'projects';

// Check if Firebase is initialized
const isFirebaseInitialized = () => {
  return db !== null;
};

// ===== PARTICIPANTS SERVICES (EXISTING) =====

// Add new participant to Firestore
export const addParticipant = async (participantData) => {
  if (!isFirebaseInitialized()) {
    throw new Error('Firebase is not initialized. Please check your Firebase configuration.');
  }

  try {
    const docRef = await addDoc(collection(db, PARTICIPANTS_COLLECTION), {
      ...participantData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return { id: docRef.id, ...participantData };
  } catch (error) {
    console.error("Error adding participant: ", error);
    throw error;
  }
};

// Get all participants from Firestore
export const getParticipants = async () => {
  if (!isFirebaseInitialized()) {
    console.warn('Firebase is not initialized. Returning empty array.');
    return [];
  }

  try {
    const querySnapshot = await getDocs(collection(db, PARTICIPANTS_COLLECTION));
    const participants = [];
    querySnapshot.forEach((doc) => {
      participants.push({
        id: doc.id,
        ...doc.data()
      });
    });
    
    // Sort by SNO for proper ordering
    return participants.sort((a, b) => (a.sno || 0) - (b.sno || 0));
  } catch (error) {
    console.error("Error getting participants: ", error);
    throw error;
  }
};

// Get participants by venue
export const getParticipantsByVenue = async (venue) => {
  if (!isFirebaseInitialized()) {
    console.warn('Firebase is not initialized. Returning empty array.');
    return [];
  }

  try {
    const q = query(
      collection(db, PARTICIPANTS_COLLECTION), 
      where("campVenue", "==", venue),
      orderBy("sno")
    );
    const querySnapshot = await getDocs(q);
    const participants = [];
    querySnapshot.forEach((doc) => {
      participants.push({
        id: doc.id,
        ...doc.data()
      });
    });
    return participants;
  } catch (error) {
    console.error("Error getting participants by venue: ", error);
    throw error;
  }
};

// Update existing participant
export const updateParticipant = async (id, updatedData) => {
  if (!isFirebaseInitialized()) {
    throw new Error('Firebase is not initialized. Please check your Firebase configuration.');
  }

  try {
    const participantRef = doc(db, PARTICIPANTS_COLLECTION, id);
    await updateDoc(participantRef, {
      ...updatedData,
      updatedAt: serverTimestamp(),
    });
    return { id, ...updatedData };
  } catch (error) {
    console.error("Error updating participant: ", error);
    throw error;
  }
};

// Delete participant
export const deleteParticipant = async (id) => {
  if (!isFirebaseInitialized()) {
    throw new Error('Firebase is not initialized. Please check your Firebase configuration.');
  }

  try {
    await deleteDoc(doc(db, PARTICIPANTS_COLLECTION, id));
    return true;
  } catch (error) {
    console.error("Error deleting participant: ", error);
    throw error;
  }
};

// Search participants
export const searchParticipants = async (searchTerm) => {
  if (!isFirebaseInitialized()) {
    console.warn('Firebase is not initialized. Returning empty array.');
    return [];
  }

  try {
    const allParticipants = await getParticipants();
    
    if (!searchTerm) return allParticipants;
    
    const term = searchTerm.toLowerCase();
    return allParticipants.filter(participant =>
      participant.nameOfStudent?.toLowerCase().includes(term) ||
      participant.jkName?.toLowerCase().includes(term) ||
      participant.schoolName?.toLowerCase().includes(term) ||
      participant.sno?.toString().includes(term)
    );
  } catch (error) {
    console.error("Error searching participants: ", error);
    throw error;
  }
};

// Get participants by status
export const getParticipantsByStatus = async (status) => {
  if (!isFirebaseInitialized()) {
    console.warn('Firebase is not initialized. Returning empty array.');
    return [];
  }

  try {
    const q = query(
      collection(db, PARTICIPANTS_COLLECTION), 
      where("status", "==", status),
      orderBy("sno")
    );
    const querySnapshot = await getDocs(q);
    const participants = [];
    querySnapshot.forEach((doc) => {
      participants.push({
        id: doc.id,
        ...doc.data()
      });
    });
    return participants;
  } catch (error) {
    console.error("Error getting participants by status: ", error);
    throw error;
  }
};

// Get participant statistics
export const getParticipantStats = async () => {
  if (!isFirebaseInitialized()) {
    console.warn('Firebase is not initialized. Returning empty stats.');
    return {
      total: 0,
      byStatus: {},
      byVenue: {}
    };
  }

  try {
    const participants = await getParticipants();
    
    const stats = {
      total: participants.length,
      byStatus: {},
      byVenue: {}
    };

    participants.forEach(participant => {
      // Count by status
      const status = participant.status || 'Unknown';
      stats.byStatus[status] = (stats.byStatus[status] || 0) + 1;
      
      // Count by venue
      const venue = participant.campVenue || 'Unknown';
      stats.byVenue[venue] = (stats.byVenue[venue] || 0) + 1;
    });

    return stats;
  } catch (error) {
    console.error("Error getting participant stats: ", error);
    throw error;
  }
};

// ===== EVENTS SERVICES (NEW) =====

// Add new event to Firestore
export const addEvent = async (eventData) => {
  if (!isFirebaseInitialized()) {
    throw new Error('Firebase is not initialized. Please check your Firebase configuration.');
  }

  try {
    const docRef = await addDoc(collection(db, EVENTS_COLLECTION), {
      ...eventData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return { id: docRef.id, ...eventData };
  } catch (error) {
    console.error("Error adding event: ", error);
    throw error;
  }
};

// Get all events from Firestore
export const getEvents = async () => {
  if (!isFirebaseInitialized()) {
    console.warn('Firebase is not initialized. Returning empty array.');
    return [];
  }

  try {
    const q = query(collection(db, EVENTS_COLLECTION), orderBy("date", "asc"));
    const querySnapshot = await getDocs(q);
    const events = [];
    querySnapshot.forEach((doc) => {
      events.push({
        id: doc.id,
        ...doc.data()
      });
    });
    return events;
  } catch (error) {
    console.error("Error getting events: ", error);
    throw error;
  }
};

// Get featured events (for homepage)
export const getFeaturedEvents = async (limit = 3) => {
  if (!isFirebaseInitialized()) {
    console.warn('Firebase is not initialized. Returning empty array.');
    return [];
  }

  try {
    const q = query(
      collection(db, EVENTS_COLLECTION), 
      where("featured", "==", true),
      orderBy("date", "asc")
    );
    const querySnapshot = await getDocs(q);
    const events = [];
    querySnapshot.forEach((doc) => {
      events.push({
        id: doc.id,
        ...doc.data()
      });
    });
    return events.slice(0, limit);
  } catch (error) {
    console.error("Error getting featured events: ", error);
    throw error;
  }
};

// Update existing event
export const updateEvent = async (id, updatedData) => {
  if (!isFirebaseInitialized()) {
    throw new Error('Firebase is not initialized. Please check your Firebase configuration.');
  }

  try {
    const eventRef = doc(db, EVENTS_COLLECTION, id);
    await updateDoc(eventRef, {
      ...updatedData,
      updatedAt: serverTimestamp(),
    });
    return { id, ...updatedData };
  } catch (error) {
    console.error("Error updating event: ", error);
    throw error;
  }
};

// Delete event
export const deleteEvent = async (id) => {
  if (!isFirebaseInitialized()) {
    throw new Error('Firebase is not initialized. Please check your Firebase configuration.');
  }

  try {
    await deleteDoc(doc(db, EVENTS_COLLECTION, id));
    return true;
  } catch (error) {
    console.error("Error deleting event: ", error);
    throw error;
  }
};

// ===== BLOG POSTS SERVICES (NEW) =====

// Add new blog post to Firestore
export const addBlogPost = async (blogData) => {
  if (!isFirebaseInitialized()) {
    throw new Error('Firebase is not initialized. Please check your Firebase configuration.');
  }

  try {
    const docRef = await addDoc(collection(db, BLOG_POSTS_COLLECTION), {
      ...blogData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return { id: docRef.id, ...blogData };
  } catch (error) {
    console.error("Error adding blog post: ", error);
    throw error;
  }
};

// Get all blog posts from Firestore
export const getBlogPosts = async () => {
  if (!isFirebaseInitialized()) {
    console.warn('Firebase is not initialized. Returning empty array.');
    return [];
  }

  try {
    const q = query(collection(db, BLOG_POSTS_COLLECTION), orderBy("date", "desc"));
    const querySnapshot = await getDocs(q);
    const blogPosts = [];
    querySnapshot.forEach((doc) => {
      blogPosts.push({
        id: doc.id,
        ...doc.data()
      });
    });
    return blogPosts;
  } catch (error) {
    console.error("Error getting blog posts: ", error);
    throw error;
  }
};

// Get featured blog posts (for homepage)
export const getFeaturedBlogPosts = async (limit = 3) => {
  if (!isFirebaseInitialized()) {
    console.warn('Firebase is not initialized. Returning empty array.');
    return [];
  }

  try {
    const q = query(
      collection(db, BLOG_POSTS_COLLECTION), 
      where("featured", "==", true),
      orderBy("date", "desc")
    );
    const querySnapshot = await getDocs(q);
    const blogPosts = [];
    querySnapshot.forEach((doc) => {
      blogPosts.push({
        id: doc.id,
        ...doc.data()
      });
    });
    return blogPosts.slice(0, limit);
  } catch (error) {
    console.error("Error getting featured blog posts: ", error);
    throw error;
  }
};

// Update existing blog post
export const updateBlogPost = async (id, updatedData) => {
  if (!isFirebaseInitialized()) {
    throw new Error('Firebase is not initialized. Please check your Firebase configuration.');
  }

  try {
    const blogRef = doc(db, BLOG_POSTS_COLLECTION, id);
    await updateDoc(blogRef, {
      ...updatedData,
      updatedAt: serverTimestamp(),
    });
    return { id, ...updatedData };
  } catch (error) {
    console.error("Error updating blog post: ", error);
    throw error;
  }
};

// Delete blog post
export const deleteBlogPost = async (id) => {
  if (!isFirebaseInitialized()) {
    throw new Error('Firebase is not initialized. Please check your Firebase configuration.');
  }

  try {
    await deleteDoc(doc(db, BLOG_POSTS_COLLECTION, id));
    return true;
  } catch (error) {
    console.error("Error deleting blog post: ", error);
    throw error;
  }
};

// ===== PROJECTS SERVICES (NEW) =====

// Add new project to Firestore
export const addProject = async (projectData) => {
  if (!isFirebaseInitialized()) {
    throw new Error('Firebase is not initialized. Please check your Firebase configuration.');
  }

  try {
    const docRef = await addDoc(collection(db, PROJECTS_COLLECTION), {
      ...projectData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return { id: docRef.id, ...projectData };
  } catch (error) {
    console.error("Error adding project: ", error);
    throw error;
  }
};

// Get all projects from Firestore
export const getProjects = async () => {
  if (!isFirebaseInitialized()) {
    console.warn('Firebase is not initialized. Returning empty array.');
    return [];
  }

  try {
    const q = query(collection(db, PROJECTS_COLLECTION), orderBy("createdAt", "desc"));
    const querySnapshot = await getDocs(q);
    const projects = [];
    querySnapshot.forEach((doc) => {
      projects.push({
        id: doc.id,
        ...doc.data()
      });
    });
    return projects;
  } catch (error) {
    console.error("Error getting projects: ", error);
    throw error;
  }
};

// Get featured projects (for homepage)
export const getFeaturedProjects = async (limit = 3) => {
  if (!isFirebaseInitialized()) {
    console.warn('Firebase is not initialized. Returning empty array.');
    return [];
  }

  try {
    const q = query(
      collection(db, PROJECTS_COLLECTION), 
      where("featured", "==", true),
      orderBy("createdAt", "desc")
    );
    const querySnapshot = await getDocs(q);
    const projects = [];
    querySnapshot.forEach((doc) => {
      projects.push({
        id: doc.id,
        ...doc.data()
      });
    });
    return projects.slice(0, limit);
  } catch (error) {
    console.error("Error getting featured projects: ", error);
    throw error;
  }
};

// Update existing project
export const updateProject = async (id, updatedData) => {
  if (!isFirebaseInitialized()) {
    throw new Error('Firebase is not initialized. Please check your Firebase configuration.');
  }

  try {
    const projectRef = doc(db, PROJECTS_COLLECTION, id);
    await updateDoc(projectRef, {
      ...updatedData,
      updatedAt: serverTimestamp(),
    });
    return { id, ...updatedData };
  } catch (error) {
    console.error("Error updating project: ", error);
    throw error;
  }
};

// Delete project
export const deleteProject = async (id) => {
  if (!isFirebaseInitialized()) {
    throw new Error('Firebase is not initialized. Please check your Firebase configuration.');
  }

  try {
    await deleteDoc(doc(db, PROJECTS_COLLECTION, id));
    return true;
  } catch (error) {
    console.error("Error deleting project: ", error);
    throw error;
  }
};

// ===== MEMBERS SERVICES (NEW) =====

// Add new member to Firestore
export const addMember = async (memberData) => {
  if (!isFirebaseInitialized()) {
    throw new Error('Firebase is not initialized. Please check your Firebase configuration.');
  }

  try {
    const docRef = await addDoc(collection(db, PARTICIPANTS_COLLECTION), {
      ...memberData,
      status: 'Pending',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return { id: docRef.id, ...memberData };
  } catch (error) {
    console.error("Error adding member: ", error);
    throw error;
  }
};
