import { Link, useNavigate } from 'react-router-dom';
import { Icon } from '../../../icon/Icon';
import styled from 'styled-components';
import { Button } from '../../../button/Button';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectUserLogin,
  selectUserRole,
  selectUserSession,
} from '../../../../selectors';
import { ROLE } from '../../../../constants/role';
import { logout } from '../../../../actions';

const RightAlignet = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
`;

const StyledLogoutIcon = styled.div`
  margin: 0 0 10px 10px;
  cursor: pointer;
`;

const StyledIcon = styled.div`
  cursor: pointer;
`;

const UserName = styled.div`
  font-size: 18px;
  font-weight: bold;
`;

const ControlPanelContainer = ({ className }) => {
  const navigate = useNavigate();
  const roleId = useSelector(selectUserRole);
  const login = useSelector(selectUserLogin);
  const session = useSelector(selectUserSession);
  const dispatch = useDispatch();

  return (
    <div className={className}>
      <RightAlignet>
        {roleId === ROLE.GUEST ? (
          <Button>
            <Link to="/login">Войти</Link>
          </Button>
        ) : (
          <>
            <UserName>{login}</UserName>
            <StyledIcon>
              <Icon
                id="fa-sign-out"
                margin="0 0 0 10px"
                onClick={() => dispatch(logout(session))}
              />
            </StyledIcon>
          </>
        )}
      </RightAlignet>
      <RightAlignet>
        <StyledIcon onClick={() => navigate(-1)}>
          <Icon id="fa-backward" margin="10px 0 0 0" />
        </StyledIcon>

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
