let selectedImageUri: string | null = null;

export function setSelectedImageUri(uri: string) {
  selectedImageUri = uri;
}

export function getSelectedImageUri() {
  return selectedImageUri;
}