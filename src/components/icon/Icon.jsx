import styled from 'styled-components';

const IconContaiener = ({ className, id, size, margin }) => (
  <div className={className}>
    <i className={`fa ${id}`} aria-hidden="true" />
  </div>
);

export const Icon = styled(IconContaiener)`
  font-size: ${({ size = '24px' }) => size};
  margin: ${({ margin = '0' }) => margin};
`;
