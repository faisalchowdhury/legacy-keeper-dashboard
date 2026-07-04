import Swal from "sweetalert2";

const Toast = Swal.mixin({
  toast: true,
  position: "top-end",
  showConfirmButton: false,
  timer: 3000,
  timerProgressBar: true,
  didOpen: (toast) => {
    toast.onmouseenter = Swal.stopTimer;
    toast.onmouseleave = Swal.resumeTimer;
  },
});

export const showSuccess = (message: string) => {
  Toast.fire({ icon: "success", title: message });
};

export const showError = (message: string) => {
  Toast.fire({ icon: "error", title: message });
};

export const showSuccessAlert = (title: string, html?: string) => {
  return Swal.fire({
    icon: "success",
    title,
    html,
    confirmButtonColor: "#2563eb",
  });
};

export const showErrorAlert = (title: string, text?: string) => {
  return Swal.fire({
    icon: "error",
    title,
    text,
    confirmButtonColor: "#2563eb",
  });
};

export const showConfirm = async (message: string): Promise<boolean> => {
  const result = await Swal.fire({
    title: "Are you sure?",
    text: message,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#2563eb",
    cancelButtonColor: "#6b7280",
    confirmButtonText: "Yes, delete it!",
    cancelButtonText: "Cancel",
  });
  return result.isConfirmed;
};

export const showActionConfirm = async (
  title: string,
  message: string,
  confirmText = "Confirm"
): Promise<boolean> => {
  const result = await Swal.fire({
    title,
    html: message,
    icon: "question",
    showCancelButton: true,
    confirmButtonColor: "#2563eb",
    cancelButtonColor: "#6b7280",
    confirmButtonText: confirmText,
    cancelButtonText: "Cancel",
  });
  return result.isConfirmed;
};

export const showDeleteConfirm = async (title: string, message: string): Promise<boolean> => {
  const result = await Swal.fire({
    title,
    html: message,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#dc2626",
    cancelButtonColor: "#6b7280",
    confirmButtonText: "Yes, delete",
    cancelButtonText: "Cancel",
    focusCancel: true,
  });
  return result.isConfirmed;
};
