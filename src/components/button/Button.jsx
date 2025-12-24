import styled from 'styled-components';

const ButtonContainer = ({ className, children, width, ...props }) => {
  return (
    <button className={className} {...props}>
      {children}
    </button>
  );
};

export const Button = styled(ButtonContainer)`
  font-size: 18px;
  width: ${({ width = '100%' }) => width};
  height: 32px;
  text-align: center;
  cursor: pointer;
`;
