import styled from "styled-components";
import Button from "@mui/material/Button";

export const ProductCard = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  padding: 16px;
  text-align: center;
  transition: transform 0.2s ease;
  cursor: pointer;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
  }

  img {
    max-width: 150px;
    height: auto;
    margin-bottom: 10px;
    border-radius: 8px;
    margin-left: auto;
    margin-right: auto;
  }

  h3 {
    font-size: 1rem;
    margin: 10px 0;
    font-weight: 600;
    color: #333;
  }

  p {
    color: #555;
    font-weight: 500;
    margin-bottom: 12px;
  }
`;

export const AddButton = styled(Button)`
  && {
    border-radius: 24px;
    padding: 8px 20px;
    font-weight: 600;
    background-color: #1976d2;
    color: white;

    &:hover {
      background-color: #1565c0;
    }
  }
`;
