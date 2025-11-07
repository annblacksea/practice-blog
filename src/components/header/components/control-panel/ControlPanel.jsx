import { Link, useNavigate } from 'react-router-dom';
import { Icon } from '../../../icon/Icon';
import styled from 'styled-components';

const RightAlignet = styled.div`
  display: flex;
  justify-content: flex-end;
`;

const StyledLink = styled(Link)`
  font-size: 18px;
  width: 100px;
  height: 32px;
  text-align: center;
`;

const StyledButton = styled.div`
  cursor: pointer;
`;

const ControlPanelContainer = ({ className }) => {
  const navigate = useNavigate();

  return (
    <div className={className}>
      <RightAlignet>
        <StyledLink to="/login">Войти</StyledLink>
      </RightAlignet>
      <RightAlignet>
        <StyledButton onClick={() => navigate(-1)}>
          <Icon id="fa-backward" margin="10px 0 0 0" />
        </StyledButton>

        <Link to="/post">
          <Icon id="fa-file-text-o" margin="10px 0 0 17px" />
        </Link>

        <Link to="/users">
          <Icon id="fa-users" margin="10px 0 0 17px" />
        </Link>
      </RightAlignet>
    </div>
  );
};

export const ControlPanel = styled(ControlPanelContainer)``;
