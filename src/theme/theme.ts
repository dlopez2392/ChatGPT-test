export const colors = {
  light: {
    background: '#FFFFFF',
    text: '#111111',
    card: '#F2F5F8',
    primary: '#003CFF',
    danger: '#B00020',
    success: '#1B5E20'
  },
  dark: {
    background: '#000000',
    text: '#FFFFFF',
    card: '#1E1E1E',
    primary: '#7DA6FF',
    danger: '#FF6E6E',
    success: '#8BFF95'
  }
};

export const typeScale = (careMode: boolean) => ({
  title: careMode ? 36 : 28,
  heading: careMode ? 30 : 24,
  body: careMode ? 24 : 18,
  button: careMode ? 26 : 20
});
