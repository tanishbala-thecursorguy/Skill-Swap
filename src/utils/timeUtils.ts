/**
 * Utility functions for handling Indian Standard Time (IST) across the app
 */

/**
 * Convert a date to IST timezone
 */
export const toIST = (date: Date): Date => {
  return new Date(date.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
};

/**
 * Get current time in IST
 */
export const getCurrentIST = (): Date => {
  return toIST(new Date());
};

/**
 * Format time in IST with various options
 */
export const formatISTTime = (
  date: Date, 
  options: {
    showSeconds?: boolean;
    format?: '12h' | '24h';
    showDate?: boolean;
  } = {}
): string => {
  const {
    showSeconds = false,
    format = '12h',
    showDate = false
  } = options;

  const timeOptions: Intl.DateTimeFormatOptions = {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    minute: '2-digit',
    hour12: format === '12h',
  };

  if (showSeconds) {
    timeOptions.second = '2-digit';
  }

  if (showDate) {
    timeOptions.weekday = 'short';
    timeOptions.year = 'numeric';
    timeOptions.month = 'short';
    timeOptions.day = 'numeric';
  }

  return date.toLocaleString('en-IN', timeOptions);
};

/**
 * Format date in IST
 */
export const formatISTDate = (date: Date): string => {
  return date.toLocaleDateString('en-IN', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

/**
 * Format relative time (e.g., "2 hours ago", "Yesterday") in IST
 */
export const formatRelativeTime = (date: Date): string => {
  const now = getCurrentIST();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  
  if (diffInSeconds < 60) {
    return 'Just now';
  }
  
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) {
    return `${diffInMinutes} minute${diffInMinutes === 1 ? '' : 's'} ago`;
  }
  
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) {
    return `${diffInHours} hour${diffInHours === 1 ? '' : 's'} ago`;
  }
  
  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays === 1) {
    return 'Yesterday';
  }
  
  if (diffInDays < 7) {
    return `${diffInDays} days ago`;
  }
  
  // For older dates, show the actual date
  return formatISTDate(date);
};

/**
 * Check if two dates are on the same day in IST
 */
export const isSameDayIST = (date1: Date, date2: Date): boolean => {
  const ist1 = toIST(date1);
  const ist2 = toIST(date2);
  
  return (
    ist1.getFullYear() === ist2.getFullYear() &&
    ist1.getMonth() === ist2.getMonth() &&
    ist1.getDate() === ist2.getDate()
  );
};

/**
 * Get start of day in IST
 */
export const getStartOfDayIST = (date: Date): Date => {
  const ist = toIST(date);
  const startOfDay = new Date(ist);
  startOfDay.setHours(0, 0, 0, 0);
  return startOfDay;
};

/**
 * Get end of day in IST
 */
export const getEndOfDayIST = (date: Date): Date => {
  const ist = toIST(date);
  const endOfDay = new Date(ist);
  endOfDay.setHours(23, 59, 59, 999);
  return endOfDay;
};
