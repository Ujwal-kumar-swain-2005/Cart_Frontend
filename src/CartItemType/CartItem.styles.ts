import styled from "styled-components";

export const Wrapper = styled.div`
  display: flex;
  justify-content: space-between;
  font-family: Arial, Helvetica, sans-serif;
  padding: 12px 0;
  border-bottom: 1px solid #ddd;

  h3 {
    font-size: 1rem;
    margin-bottom: 8px;
    color: #333;
  }

  .information {
    display: flex;
    justify-content: space-between;
    margin-bottom: 8px;
    p {
      margin: 0;
      font-weight: 500;
      color: #555;
    }
  }

  img {
    max-width: 80px;
    object-fit: cover;
    border-radius: 8px;
  }
`;

export const ButtonsWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  p {
    margin: 0;
    font-weight: 600;
    font-size: 1.1rem;
    width: 24px;
    text-align: center;
  }
`;
