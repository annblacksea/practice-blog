import styled from 'styled-components';

const IconContaiener = ({ className, id, size, margin, ...props }) => (
  <div className={className} {...props}>
    <i className={`fa ${id}`} aria-hidden="true" />
  </div>
);

export const Icon = styled(IconContaiener)`
  font-size: ${({ size = '24px' }) => size};
  margin: ${({ margin = '0' }) => margin};
`;
