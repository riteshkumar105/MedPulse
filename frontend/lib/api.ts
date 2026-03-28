export async function analyzeSymptoms(data: string | Blob, isAudio: boolean = false) {
  try {
    const url = isAudio ? 'http://localhost:8000/api/checkin/voice' : 'http://localhost:8000/api/checkin/text';
    const formData = new FormData();
    
    if (isAudio && data instanceof Blob) {
      formData.append('file', data, 'audio.webm');
    } else if (!isAudio) {
      formData.append('text', data as string);
    }

    const response = await fetch(url, {
      method: 'POST',
      body: formData,
    });
    
    if (!response.ok) {
      throw new Error('Failed to analyze symptoms');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error analyzing symptoms:', error);
    throw error;
  }
}
