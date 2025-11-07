import { Link } from 'react-router-dom';
import { Icon } from '../../../icon/Icon';
import styled from 'styled-components';

const LargeText = styled.div`
  /* margin-top: 17px; */
  font-size: 48px;
  font-weight: 600;
  line-height: 48px;
`;
const SmallText = styled.div`
  font-size: 18px;
`;

const LogoContainer = ({ className }) => {
  return (
    <Link className={className} to="/">
      <Icon id="fa-code" size="70px" margin="0 10px 0 0" />
      <div>
        <LargeText>Блог</LargeText>
        <SmallText>веб-разработчика</SmallText>
      </div>
    </Link>
  );
};

export const Logo = styled(LogoContainer)`
  display: flex;
  align-items: center;
`;
