import React from 'react';
import styled from 'styled-components';

interface NastyZebraCardProps {
  text?: string;
  afterHoverText?: string;
}

const NastyZebraCard: React.FC<NastyZebraCardProps> = ({
  text,
  afterHoverText
}) => {
  return (
    <StyledWrapper afterHoverText={afterHoverText}>
      <div className="card shadow-2xl text-center"><span className='max-w-[190px]'>
        {text}</span></div>
    </StyledWrapper>
  );
}

interface StyledWrapperProps {
  afterHoverText: string;
}

const StyledWrapper = styled.div<StyledWrapperProps>`
  .card {
    position: relative;
    width: 220px;
    height: 320px;
    background: var(--color-main_color);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 25px;
    font-weight: bold;
    border-radius: 15px;
    cursor: pointer;
  }

  .card::before,
  .card::after {
    position: absolute;
    content: "";
    width: 20%;
    height: 20%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 25px;
    font-weight: bold;
    background-color: var(--color-secondary_color);
    transition: all 0.5s;
  }

  .card::before {
    top: 0;
    right: 0;
    border-radius: 0 15px 0 100%;
  }

  .card::after {
    bottom: 0;
    left: 0;
    border-radius: 0 100%  0 15px;
  }

  .card:hover::before,
  .card:hover::after {
    width: 100%;
    height: 100%;
    border-radius: 15px;
    transition: all 0.5s;
    padding: 20px
  }

  .card:hover::after {
    content: "${props => props.afterHoverText}";
  }
`;

export default NastyZebraCard;