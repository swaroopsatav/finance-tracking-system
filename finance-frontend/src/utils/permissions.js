export const isViewer = (role) => role === "viewer";
export const isAdmin = (role) => role === "admin";
export const isAnalyst = (role) => role === "analyst";

export const canView = (role) => ["admin", "analyst", "viewer"].includes(role);
export const canEdit = (role) => role === "admin";
export const canCreate = (role) => role !== "viewer";