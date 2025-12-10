export const uploadFile = async (
  file: File,
  type: 'event' | 'avatar' = 'event'
): Promise<string> => {
  const formData = new FormData();
  formData.append(type === 'event' ? 'image' : 'avatar', file);

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/uploads/${
        type === 'event' ? 'events' : 'avatar'
      }`,
      {
        method: 'POST',
        body: formData,
        credentials: 'include',
      }
    );

    const data = await response.json();

    if (data.success && data.data?.url) {
      return data.data.url;
    } else {
      throw new Error(data.message || 'Upload failed');
    }
  } catch (error) {
    console.error('Upload error:', error);
    throw error;
  }
};
