let currentUserId: number | null = null;
let currentUserName: string | null = null;

export function setCurrentUser(id: number, name: string) {
  currentUserId = id;
  currentUserName = name;
}

export function getCurrentUserId() {
  return currentUserId;
}

export function getCurrentUserName() {
  return currentUserName;
}