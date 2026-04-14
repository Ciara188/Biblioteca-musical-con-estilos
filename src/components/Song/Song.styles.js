import styled from 'styled-components';

export const Card = styled.div`
  background-color: ${({ theme }) => theme.colors.card};
  border-radius: 10px;
  padding: 15px;
  transition: 0.2s;

  &:hover {
    transform: scale(1.05);
  }
`;

export const Image = styled.img`
  width: 100%;
  border-radius: 8px;
`;

export const Title = styled.h3`
  font-size: 16px;
`;

export const Artist = styled.p`
  color: ${({ theme }) => theme.colors.secondaryText};
`;

export const Button = styled.button`
  background-color: ${({ primary, theme }) =>
    primary ? theme.colors.primary : '#333'};

  color: white;
  border: none;
  padding: 5px 10px;
  border-radius: 5px;
  cursor: pointer;
`;