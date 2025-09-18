import toast from 'react-hot-toast';

export const showSuccess = (message: string) => {
  toast.success(message, {
    duration: 4000,
    style: {
      background: '#10B981',
      color: '#fff',
    },
    icon: '✅',
  });
};

export const showError = (message: string) => {
  toast.error(message, {
    duration: 5000,
    style: {
      background: '#EF4444',
      color: '#fff',
    },
    icon: '❌',
  });
};

export const showInfo = (message: string) => {
  toast(message, {
    duration: 4000,
    style: {
      background: '#3B82F6',
      color: '#fff',
    },
    icon: 'ℹ️',
  });
};

export const showWarning = (message: string) => {
  toast(message, {
    duration: 4000,
    style: {
      background: '#F59E0B',
      color: '#fff',
    },
    icon: '⚠️',
  });
};

export const showLoading = (message: string) => {
  return toast.loading(message, {
    style: {
      background: '#6B7280',
      color: '#fff',
    },
  });
};

export const dismissToast = (toastId: string) => {
  toast.dismiss(toastId);
};
