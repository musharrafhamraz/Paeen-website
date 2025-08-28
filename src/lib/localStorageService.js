// Local Storage Service for STEM & Robotics BootCamp
const PARTICIPANTS_KEY = 'camp_participants';

// Get all participants from local storage
export const getParticipants = () => {
  try {
    const stored = localStorage.getItem(PARTICIPANTS_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return [];
  }
};

// Add new participant to local storage
export const addParticipant = async (participantData) => {
  try {
    const participants = getParticipants();
    const newParticipant = {
      ...participantData,
      id: Date.now().toString(), // Generate unique ID
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    participants.push(newParticipant);
    localStorage.setItem(PARTICIPANTS_KEY, JSON.stringify(participants));
    
    return newParticipant;
  } catch (error) {
    console.error('Error adding participant:', error);
    throw new Error('Failed to save participant data');
  }
};

// Update existing participant
export const updateParticipant = async (id, updatedData) => {
  try {
    const participants = getParticipants();
    const index = participants.findIndex(p => p.id === id);
    
    if (index === -1) {
      throw new Error('Participant not found');
    }
    
    participants[index] = {
      ...participants[index],
      ...updatedData,
      updatedAt: new Date().toISOString()
    };
    
    localStorage.setItem(PARTICIPANTS_KEY, JSON.stringify(participants));
    return participants[index];
  } catch (error) {
    console.error('Error updating participant:', error);
    throw new Error('Failed to update participant data');
  }
};

// Delete participant
export const deleteParticipant = async (id) => {
  try {
    const participants = getParticipants();
    const filtered = participants.filter(p => p.id !== id);
    localStorage.setItem(PARTICIPANTS_KEY, JSON.stringify(filtered));
    return true;
  } catch (error) {
    console.error('Error deleting participant:', error);
    throw new Error('Failed to delete participant data');
  }
};

// Search participants
export const searchParticipants = async (searchTerm) => {
  try {
    const participants = getParticipants();
    if (!searchTerm) return participants;
    
    const term = searchTerm.toLowerCase();
    return participants.filter(participant =>
      participant.nameOfStudent.toLowerCase().includes(term) ||
      participant.jkName.toLowerCase().includes(term) ||
      participant.schoolName.toLowerCase().includes(term) ||
      participant.sno.toString().includes(term)
    );
  } catch (error) {
    console.error('Error searching participants:', error);
    return [];
  }
};

// Get participants by venue
export const getParticipantsByVenue = async (venue) => {
  try {
    const participants = getParticipants();
    if (!venue) return participants;
    
    return participants.filter(participant => participant.campVenue === venue);
  } catch (error) {
    console.error('Error filtering by venue:', error);
    return [];
  }
};

// Clear all data (for testing/reset)
export const clearAllData = () => {
  try {
    localStorage.removeItem(PARTICIPANTS_KEY);
    return true;
  } catch (error) {
    console.error('Error clearing data:', error);
    return false;
  }
};

// Export data as JSON
export const exportData = () => {
  try {
    const participants = getParticipants();
    const dataStr = JSON.stringify(participants, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = `camp_participants_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    
    return true;
  } catch (error) {
    console.error('Error exporting data:', error);
    return false;
  }
};
