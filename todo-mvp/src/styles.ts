const colorMain = '#c987c0';
const colorLight = '#ffd8fa';
const colorDark = '#7a5375';
const containerBorderRadius = '16px';

export const iconStyle = {
  color: colorDark
}

export const cardContainerStyle = {
  display: 'flex',
  flexDirection: 'column',
  borderRadius: containerBorderRadius,
  backgroundColor: colorMain,
  pt: 2,
}

export const listContainerStyle = {
  ...cardContainerStyle,
  width: '400px',
};

export const tasksContainerStyle = {
  display: 'flex',
  flexDirection: 'column',
  borderBottomLeftRadius: containerBorderRadius,
  borderBottomRightRadius: containerBorderRadius,
  backgroundColor: colorLight,
  px: 2,
  pb: 2
};

export const taskStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: 1,
  borderBottom: `1px solid ${colorDark}`,
  py: 1
};

export const buttonContainerStyle = {
  display: 'flex',
  justifyContent: 'center',
  padding: 2,
  backgroundColor: colorMain,
  borderRadius: containerBorderRadius,
  width: 'fit-content',
  position: 'absolute',
  bottom: 36,
  right: 36,
  color: 'white'
};

export const pageContainerStyle = {
  padding: 4,
  textAlign: 'center',
  backgroundColor: '#f6f1f6',
  minHeight: '100vh',
};
